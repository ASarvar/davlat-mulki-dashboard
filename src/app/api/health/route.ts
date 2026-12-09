import { prisma } from "@/lib/prisma";
import { STALE_RUN_HOURS } from "@/server/services/runProgress";
import pkg from "../../../../package.json";

/**
 * GET /api/health — sessiyasiz holat endpoint'i (monitoring hub uchun).
 * Kontrakt: { status: "ok"|"degraded"|"down", version, uptimeSec, checks: { <nom>: { status, ... } } }
 *
 * - `db`   — o'z bazamiz. Ishlamasa ilova ishlamaydi → "down" (HTTP 503).
 * - `sync` — worker'ning bilvosita belgisi: osilib qolgan run yoki uzoq vaqt yangi run
 *   bo'lmasligi. Sayt baribir ochiladi, shuning uchun faqat "degraded".
 *
 * ⚠️ Xato matni chiqarilmaydi — faqat qisqa kod (ulanish satri sizib chiqmasin).
 * ⚠️ middleware.ts `matcher` da `api/health` ochiq qoldirilgan.
 */
export const dynamic = "force-dynamic";

type Status = "ok" | "degraded" | "down";
type Component = { status: Status; latencyMs?: number; error?: string; [k: string]: unknown };

const startedAt = Date.now();
const PROBE_TIMEOUT_MS = 3000;
// Kunlik to'liq sync 03:00 da (worker.ts). 30 soatdan ortiq yangi run bo'lmasa — worker to'xtagan bo'lishi mumkin.
const MAX_RUN_GAP_HOURS = 30;

function errorCode(e: unknown): string {
  if (e instanceof Error && e.message === "timeout") return "timeout";
  const code = (e as { code?: unknown } | null)?.code;
  return typeof code === "string" ? code : "error";
}

async function withTimeout<T>(fn: () => Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      fn(),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("timeout")), PROBE_TIMEOUT_MS);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

async function checkDb(): Promise<Component> {
  const t0 = performance.now();
  try {
    await withTimeout(() => prisma.$queryRaw`SELECT 1`);
    return { status: "ok", latencyMs: Math.round(performance.now() - t0) };
  } catch (e) {
    return { status: "down", error: errorCode(e) };
  }
}

async function checkSync(): Promise<Component | null> {
  try {
    const [last, active] = await withTimeout(() =>
      Promise.all([
        prisma.syncRun.findFirst({ orderBy: { createdAt: "desc" }, select: { createdAt: true, status: true } }),
        prisma.syncRun.findFirst({
          where: { status: { in: ["QUEUED", "RUNNING"] } },
          orderBy: { createdAt: "asc" },
          select: { createdAt: true, startedAt: true, progressAt: true },
        }),
      ]),
    );
    // Hali birorta run bo'lmagan (yangi o'rnatilgan baza) — baholab bo'lmaydi
    if (!last) return null;

    const now = Date.now();
    const lastRunHours = Math.round(((now - last.createdAt.getTime()) / 3_600_000) * 10) / 10;
    const info = { lastRunHours, lastRunStatus: last.status };

    if (active) {
      const progress = (active.progressAt ?? active.startedAt ?? active.createdAt).getTime();
      const idleHours = (now - progress) / 3_600_000;
      if (idleHours >= STALE_RUN_HOURS) return { status: "degraded", error: "stale_run", ...info };
    }
    if (lastRunHours > MAX_RUN_GAP_HOURS) return { status: "degraded", error: "no_recent_run", ...info };
    return { status: "ok", ...info };
  } catch (e) {
    return { status: "degraded", error: errorCode(e) };
  }
}

export async function GET() {
  const db = await checkDb();
  // Baza ishlamasa, sync holatini o'qib bo'lmaydi — alohida xato ko'rsatmaymiz
  const sync = db.status === "ok" ? await checkSync() : null;
  const checks: Record<string, Component> = sync ? { db, sync } : { db };

  const statuses = Object.values(checks).map((c) => c.status);
  const status: Status = statuses.includes("down") ? "down" : statuses.includes("degraded") ? "degraded" : "ok";

  return Response.json(
    {
      status,
      version: process.env.APP_VERSION ?? pkg.version,
      uptimeSec: Math.round((Date.now() - startedAt) / 1000),
      checks,
    },
    { status: status === "down" ? 503 : 200, headers: { "Cache-Control": "no-store" } },
  );
}
