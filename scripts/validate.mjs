#!/usr/bin/env node
// Runs the checkable items of every specs/*/validation.md and reports
// PASS / FAIL / MANUAL / SUPERSEDED. With --update it ticks the boxes.
//
//   npm run validate                       run everything, change nothing
//   npm run validate -- --spec mvp         one spec (backend-skeleton | frontend-skeleton | mvp)
//   npm run validate:update                also tick passing items in validation.md
//
// Each checklist line carries an id comment: <!-- check:backend-build -->.

import { execFile, spawn } from "node:child_process";
import { promises as fs } from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BACKEND = path.join(ROOT, "backend");
const FRONTEND = path.join(ROOT, "frontend");
const SPEC_DIRS = {
  "backend-skeleton": "2026-12-17-backend-skeleton",
  "frontend-skeleton": "2026-12-18-frontend-skeleton",
  mvp: "2026-12-23-mvp",
};

const args = process.argv.slice(2);
const UPDATE = args.includes("--update");
const specArg = args.includes("--spec") ? args[args.indexOf("--spec") + 1] : null;
if (specArg && !SPEC_DIRS[specArg]) {
  console.error(`Unknown spec "${specArg}". Use one of: ${Object.keys(SPEC_DIRS).join(", ")}`);
  process.exit(2);
}

// ---------------------------------------------------------------- helpers

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const tail = (text, n = 300) => text.replace(/\s+/g, " ").trim().slice(-n);
const expect = (cond, msg) => {
  if (!cond) throw new Error(msg);
};
const read = (...p) => fs.readFile(path.join(ROOT, ...p), "utf8");
const exists = (...p) =>
  fs.access(path.join(ROOT, ...p)).then(
    () => true,
    () => false,
  );

function sh(file, argv, cwd, env = {}) {
  return new Promise((resolve) => {
    execFile(
      file,
      argv,
      { cwd, env: { ...process.env, ...env }, maxBuffer: 64 * 1024 * 1024, timeout: 10 * 60 * 1000 },
      (err, stdout, stderr) => resolve({ ok: !err, out: `${stdout}${stderr}` }),
    );
  });
}

const git = (...argv) => sh("git", argv, ROOT);

async function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.on("error", reject);
    s.listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });
}

async function portIsFree(port) {
  return new Promise((resolve) => {
    const s = net.createServer();
    s.on("error", () => resolve(false));
    s.listen(port, "127.0.0.1", () => s.close(() => resolve(true)));
  });
}

async function waitFor(url, ms = 60000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(2000) });
      if (res.ok) return true;
    } catch {
      // not up yet
    }
    await sleep(300);
  }
  return false;
}

async function waitDown(url, ms = 15000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    try {
      await fetch(url, { signal: AbortSignal.timeout(1000) });
    } catch {
      return true;
    }
    await sleep(200);
  }
  return false;
}

// Only processes this script starts are tracked, and stopped by process group.
const children = new Set();
function startProc(cmd, argv, cwd, env) {
  const child = spawn(cmd, argv, {
    cwd,
    env: { ...process.env, ...env },
    detached: true,
    stdio: "ignore",
  });
  children.add(child);
  return child;
}
function stopProc(child) {
  if (!child) return;
  children.delete(child);
  try {
    process.kill(-child.pid, "SIGTERM");
  } catch {
    // already gone
  }
}
const stopAll = () => [...children].forEach(stopProc);
process.on("exit", stopAll);
for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => {
    stopAll();
    process.exit(130);
  });
}

async function api(base, method, route, body) {
  const res = await fetch(`${base}${route}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(10000),
  });
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = undefined;
  }
  return { status: res.status, json, text };
}

// -------------------------------------------------------- command checks

const COMMANDS = {
  "backend-build": ["npm", ["run", "build"], BACKEND],
  // The npm "lint" script uses --fix, which edits files; check without it.
  "backend-lint": ["npx", ["--no-install", "eslint", "{src,apps,libs,test}/**/*.ts"], BACKEND],
  "backend-jest": ["npm", ["test"], BACKEND],
  "backend-e2e": ["npm", ["run", "test:e2e"], BACKEND],
  "backend-vitest": ["npm", ["run", "test:vitest"], BACKEND],
  "frontend-build": ["npm", ["run", "build"], FRONTEND],
  "frontend-lint": ["npm", ["run", "lint"], FRONTEND],
  "frontend-vitest": ["npm", ["test"], FRONTEND],
};

// ------------------------------------------------------ runtime scenario

const NAV_PAGES = ["/agents", "/ailments", "/therapies", "/appointments"];

async function runScenario(ctx) {
  const rt = {};
  const step = async (id, fn) => {
    try {
      rt[id] = { status: "pass", note: (await fn()) || "" };
    } catch (err) {
      rt[id] = { status: "fail", note: String(err.message ?? err) };
    }
  };

  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "agentclinic-validate-"));
  const dbFile = path.join(dir, "main.db");
  const bePort = await freePort();
  const fePort = await freePort();
  const be = `http://127.0.0.1:${bePort}`;
  const fe = `http://127.0.0.1:${fePort}`;
  let beProc;
  let feProc;
  const startBackend = (port, db) =>
    startProc("npm", ["run", "start"], BACKEND, { PORT: String(port), DATABASE_PATH: db });

  try {
    // 0.1 backend skeleton
    await step("backend-boot", async () => {
      beProc = startBackend(bePort, dbFile);
      expect(await waitFor(`${be}/health`), "backend did not start (npm run start)");
      return `npm run start serves on port ${bePort}`;
    });
    await step("backend-health", async () => {
      const r = await api(be, "GET", "/health");
      expect(r.status === 200, `GET /health returned ${r.status}`);
      expect(r.json?.status === "ok", `unexpected body ${tail(r.text, 80)}`);
      return "200 {\"status\":\"ok\"}";
    });
    await step("backend-port", async () => {
      const wanted = (await portIsFree(4000)) ? 4000 : await freePort();
      const proc = startBackend(wanted, path.join(dir, "port.db"));
      try {
        expect(await waitFor(`http://127.0.0.1:${wanted}/health`), `nothing on PORT=${wanted}`);
      } finally {
        stopProc(proc);
      }
      return `PORT=${wanted} honoured${wanted === 4000 ? "" : " (4000 was busy)"}`;
    });

    // Seed data and persistence across a restart
    let created;
    const restartBackend = async () => {
      stopProc(beProc);
      expect(await waitDown(`${be}/health`), "backend did not stop");
      beProc = startBackend(bePort, dbFile);
      expect(await waitFor(`${be}/health`), "backend did not restart");
    };
    let agentsBefore = [];
    await step("pre-restart", async () => {
      agentsBefore = (await api(be, "GET", "/agents")).json ?? [];
      const post = await api(be, "POST", "/agents", { name: "Validation Agent", description: "Created by validate.mjs" });
      expect(post.status === 201, `POST /agents returned ${post.status}`);
      created = post.json;
      await restartBackend();
    });
    await step("mvp-seed-once", async () => {
      const after = (await api(be, "GET", "/agents")).json ?? [];
      expect(agentsBefore.length === 3, `expected 3 seeded agents, saw ${agentsBefore.length}`);
      expect(after.length === 4, `expected 4 agents after restart (3 seed + 1 created), saw ${after.length}`);
      const ailments = (await api(be, "GET", "/ailments")).json ?? [];
      const therapies = (await api(be, "GET", "/therapies")).json ?? [];
      expect(ailments.length === 5 && therapies.length === 4, `seed duplicated or missing (ailments ${ailments.length}, therapies ${therapies.length})`);
      return "restart kept 3 seeded agents, 5 ailments, 4 therapies and the created agent";
    });

    // Frontend (production build)
    const feBuild = await ctx.cmd("frontend-build");
    await step("frontend-boot", async () => {
      expect(feBuild.ok, "frontend build failed, cannot start it");
      feProc = startProc("npm", ["run", "start"], FRONTEND, { PORT: String(fePort), BACKEND_URL: be });
      expect(await waitFor(`${fe}/`), "frontend did not start (npm run start)");
      return `serves on port ${fePort} (production server; \`npm run dev\` itself is not started)`;
    });
    const page = async (route) => {
      const res = await fetch(`${fe}${route}`, { signal: AbortSignal.timeout(15000) });
      // React puts <!-- --> between adjacent text nodes (e.g. "60<!-- --> min").
      return { status: res.status, text: (await res.text()).replaceAll("<!-- -->", "") };
    };
    const needPage = async (route, ...texts) => {
      const p = await page(route);
      expect(p.status === 200, `${route} returned ${p.status}`);
      for (const t of texts) expect(p.text.includes(t), `${route} is missing "${t}"`);
      return p;
    };

    await step("frontend-home", async () => {
      await needPage("/", "AgentClinic", "Agents", "Ailments", "Therapies", "Appointments");
      return "home page shows the title and navigation";
    });
    await step("mvp-home-status", async () => {
      await needPage("/", "Backend: OK");
      return "dashboard shows Backend: OK";
    });
    await step("mvp-agents-list", async () => {
      const list = (await api(be, "GET", "/agents")).json ?? [];
      for (const n of ["Archie", "Bolt", "Pixel"]) expect(list.some((a) => a.name === n), `API is missing ${n}`);
      await needPage("/agents", "Archie", "Bolt", "Pixel");
    });
    await step("mvp-agent-create", async () => {
      expect(created?.id, "no agent was created");
      const list = (await api(be, "GET", "/agents")).json ?? [];
      expect(list.some((a) => a.id === created.id), "created agent missing after restart");
      await needPage("/agents", "Validation Agent");
      return "created via the API (the form's server action is not driven); persisted across a restart";
    });
    const byName = (list, n) => list.find((x) => x.name === n);
    const safeList = async (route) => {
      try {
        return (await api(be, "GET", route)).json ?? [];
      } catch {
        return [];
      }
    };
    const agents = await safeList("/agents");
    const ailments = await safeList("/ailments");
    const therapies = await safeList("/therapies");
    const pixel = byName(agents, "Pixel");
    const bolt = byName(agents, "Bolt");
    const promptFatigue = byName(ailments, "Prompt fatigue");
    const grounding = byName(therapies, "Grounding in facts");
    const rateLimit = byName(therapies, "Rate-limit meditation");

    await step("mvp-agent-detail", async () => {
      const r = await api(be, "GET", `/agents/${pixel.id}`);
      expect(r.status === 200 && r.json.name === "Pixel", `GET /agents/${pixel.id} returned ${r.status}`);
      await needPage(`/agents/${pixel.id}`, "Pixel");
      expect((await api(be, "GET", "/agents/99999")).status === 404, "unknown agent is not a 404");
      await needPage("/agents/99999", "Not found");
      return "detail page, 404 from the API, and a not-found page (served with HTTP 200 because the page streams)";
    });
    await step("mvp-ailments-list", async () => {
      await needPage("/ailments", "Prompt fatigue", "Hallucination guilt");
    });
    await step("mvp-agent-ailments", async () => {
      const seeded = (await api(be, "GET", `/agents/${pixel.id}`)).json;
      expect(seeded.ailments.length === 2, `seeded agent has ${seeded.ailments.length} ailments`);
      await needPage(`/agents/${pixel.id}`, "Prompt fatigue", "Misunderstood intent");
      const fresh = (await api(be, "GET", `/agents/${created.id}`)).json;
      expect(fresh.ailments.length === 0, "new agent should have no ailments");
      await needPage(`/agents/${created.id}`, "No ailments recorded.");
    });
    await step("mvp-therapies-list", async () => {
      await needPage("/therapies", "Grounding in facts", "60 min", "Rate-limit meditation", "30 min");
    });
    await step("mvp-therapy-ailments", async () => {
      const r = (await api(be, "GET", `/ailments/${promptFatigue.id}`)).json;
      expect(r.therapies.length === 3, `Prompt fatigue lists ${r.therapies.length} therapies`);
      await needPage(`/ailments/${promptFatigue.id}`, "Clarifying-question coaching", "Rate-limit meditation");
      await needPage("/therapies", "Addresses:");
    });

    let bookedLate;
    let bookedEarly;
    await step("mvp-book", async () => {
      const late = await api(be, "POST", "/appointments", { agentId: bolt.id, therapyId: rateLimit.id, scheduledAt: "2027-02-01T09:00:00Z" });
      const early = await api(be, "POST", "/appointments", { agentId: pixel.id, therapyId: grounding.id, scheduledAt: "2027-01-05T10:00:00Z" });
      expect(late.status === 201 && early.status === 201, `POST /appointments returned ${late.status}/${early.status}`);
      bookedLate = late.json;
      bookedEarly = early.json;
      return "booked via the API (the form's server action is not driven)";
    });
    await step("mvp-appointments-list", async () => {
      const list = (await api(be, "GET", "/appointments")).json;
      const times = list.map((a) => a.scheduledAt);
      expect(JSON.stringify(times) === JSON.stringify([...times].sort()), "appointments are not ordered by time");
      expect(list[0].id === bookedEarly.id, "earliest booking is not first");
      await needPage("/appointments", "Pixel", "Bolt", "Grounding in facts");
    });
    await step("mvp-appointment-detail", async () => {
      const r = await api(be, "GET", `/appointments/${bookedEarly.id}`);
      expect(r.status === 200 && r.json.agent.name === "Pixel" && r.json.therapy.name === "Grounding in facts", "API detail is wrong");
      await needPage(`/appointments/${bookedEarly.id}`, "Pixel", "Grounding in facts", "2027");
      expect((await api(be, "GET", "/appointments/99999")).status === 404, "unknown appointment is not a 404");
      void bookedLate;
    });
    await step("mvp-nav", async () => {
      const home = await needPage("/");
      for (const p of NAV_PAGES) {
        expect(home.text.includes(`href="${p}"`), `home page has no link to ${p}`);
        await needPage(p);
      }
      for (const p of ["/agents/new", "/appointments/new"]) await needPage(p);
    });
    await step("mvp-invalid", async () => {
      const count = async (r) => ((await api(be, "GET", r)).json ?? []).length;
      const [a0, p0] = [await count("/agents"), await count("/appointments")];
      const bad = [
        await api(be, "POST", "/agents", { name: "   " }),
        await api(be, "POST", "/agents", {}),
        await api(be, "POST", "/appointments", { agentId: pixel.id, therapyId: grounding.id, scheduledAt: "not a date" }),
        await api(be, "POST", "/appointments", { agentId: 99999, therapyId: grounding.id, scheduledAt: "2027-03-01T09:00:00Z" }),
        await api(be, "POST", "/appointments", { agentId: pixel.id, therapyId: 99999, scheduledAt: "2027-03-01T09:00:00Z" }),
      ];
      expect(bad.every((r) => r.status === 400), `statuses ${bad.map((r) => r.status)} (expected all 400)`);
      expect((await count("/agents")) === a0 && (await count("/appointments")) === p0, "invalid input saved something");
      return "errors checked at the API; the form UI is not driven";
    });

    // Backend API checks
    await step("mvp-api-lists", async () => {
      for (const p of ["/agents", "/ailments", "/therapies", "/appointments"]) {
        const r = await api(be, "GET", p);
        expect(r.status === 200 && Array.isArray(r.json), `GET ${p} returned ${r.status}`);
      }
    });
    await step("mvp-api-details", async () => {
      const ag = await api(be, "GET", `/agents/${pixel.id}`);
      const ai = await api(be, "GET", `/ailments/${promptFatigue.id}`);
      const ap = await api(be, "GET", `/appointments/${bookedEarly.id}`);
      expect(ag.status === 200 && Array.isArray(ag.json.ailments), "agent detail lacks ailments");
      expect(ai.status === 200 && Array.isArray(ai.json.therapies), "ailment detail lacks therapies");
      expect(ap.status === 200 && ap.json.agent && ap.json.therapy, "appointment detail lacks agent/therapy");
      for (const p of ["/agents/99999", "/ailments/99999", "/appointments/99999", "/agents/abc"]) {
        expect((await api(be, "GET", p)).status === 404, `${p} is not a 404`);
      }
    });
    await step("mvp-api-post-agents", async () => {
      const ok = await api(be, "POST", "/agents", { name: "Second Validation Agent" });
      expect(ok.status === 201 && ok.json.name === "Second Validation Agent", `valid POST returned ${ok.status}`);
      for (const body of [{}, { name: "" }, { name: "   " }]) {
        expect((await api(be, "POST", "/agents", body)).status === 400, `POST ${JSON.stringify(body)} is not a 400`);
      }
    });
    await step("mvp-api-post-appointments", async () => {
      const ok = await api(be, "POST", "/appointments", { agentId: pixel.id, therapyId: rateLimit.id, scheduledAt: "2027-04-01T09:00:00Z" });
      expect(ok.status === 201, `valid booking returned ${ok.status}`);
      const bad = [
        { agentId: pixel.id, therapyId: rateLimit.id, scheduledAt: "soon" },
        { agentId: pixel.id, therapyId: rateLimit.id },
        { agentId: 99999, therapyId: rateLimit.id, scheduledAt: "2027-04-01T09:00:00Z" },
        { agentId: pixel.id, therapyId: 99999, scheduledAt: "2027-04-01T09:00:00Z" },
      ];
      for (const body of bad) {
        expect((await api(be, "POST", "/appointments", body)).status === 400, `POST ${JSON.stringify(body)} is not a 400`);
      }
    });
    await step("mvp-scope-no-crud", async () => {
      const probes = [
        ["POST", "/ailments"], ["POST", "/therapies"],
        ["PUT", `/ailments/${promptFatigue.id}`], ["DELETE", `/therapies/${grounding.id}`],
        ["PUT", `/agents/${pixel.id}`], ["PATCH", `/agents/${pixel.id}`], ["DELETE", `/agents/${pixel.id}`],
        ["PUT", `/appointments/${bookedEarly.id}`], ["DELETE", `/appointments/${bookedEarly.id}`],
      ];
      for (const [m, p] of probes) {
        const r = await api(be, m, p, m === "DELETE" ? undefined : { name: "x" });
        expect(r.status === 404, `${m} ${p} returned ${r.status} (expected 404: no such route)`);
      }
      return "no create/edit/delete routes for ailments, therapies, or edit/delete for agents and appointments";
    });
  } finally {
    stopProc(feProc);
    stopProc(beProc);
    await sleep(500);
    await fs.rm(dir, { recursive: true, force: true });
  }
  return rt;
}

// -------------------------------------------------------------- registry

const pass = (note = "") => ({ status: "pass", note });
const fail = (note) => ({ status: "fail", note });
const manual = (spec, id, note) => ({ spec, id, kind: "manual", note });
const superseded = (spec, id, note) => ({ spec, id, kind: "superseded", note });
const auto = (spec, id, run) => ({ spec, id, kind: "auto", run });
const cmdCheck = (spec, id, ...names) =>
  auto(spec, id, async (ctx) => {
    for (const n of names) {
      const r = await ctx.cmd(n);
      if (!r.ok) return fail(`${n} failed: ${tail(r.out)}`);
    }
    return pass(names.join(", "));
  });
const rtCheck = (spec, id, rtId = id) =>
  auto(spec, id, async (ctx) => {
    const r = (await ctx.runtime())[rtId];
    return r ?? fail("the runtime scenario did not reach this check");
  });
const fileCheck = (spec, id, fn) =>
  auto(spec, id, async (ctx) => {
    try {
      return pass((await fn(ctx)) || "");
    } catch (err) {
      return fail(String(err.message ?? err));
    }
  });

async function mergedFrom(branchPart) {
  const r = await git("log", "--merges", "--format=%s");
  expect(r.ok, "git log failed");
  const hit = r.out.split("\n").find((l) => l.includes(branchPart));
  expect(hit, `no merge commit mentions ${branchPart}`);
  return hit;
}

async function ignoredAndUntracked() {
  const tracked = (await git("ls-files")).out.split("\n");
  const bad = tracked.filter((f) => /(^|\/)(node_modules|\.next|dist)\//.test(f) || /\.db$/.test(f) || /(^|\/)\.env$/.test(f));
  expect(bad.length === 0, `tracked build output or secrets: ${bad.slice(0, 3).join(", ")}`);
  for (const f of ["frontend/.next", "frontend/node_modules", "backend/node_modules", "backend/dist", "backend/.env", "backend/data/agentclinic.db"]) {
    const r = await git("check-ignore", "-q", f);
    expect(r.ok, `${f} is not git-ignored`);
  }
}

const REGISTRY = [
  // ---- 0.1 backend skeleton
  rtCheck("backend-skeleton", "backend-boot"),
  rtCheck("backend-skeleton", "backend-health"),
  rtCheck("backend-skeleton", "backend-port"),
  cmdCheck("backend-skeleton", "backend-build", "backend-build"),
  cmdCheck("backend-skeleton", "backend-lint", "backend-lint"),
  cmdCheck("backend-skeleton", "backend-test", "backend-jest"),
  cmdCheck("backend-skeleton", "backend-e2e", "backend-e2e"),
  fileCheck("backend-skeleton", "backend-root-placeholders", async () => {
    expect(!(await exists("src", "index.ts")), "root src/index.ts still exists");
    expect(!(await exists("tsconfig.json")), "root tsconfig.json still exists");
    const r = await git("grep", "-l", "src/index.ts", "--", ":!specs", ":!*package-lock.json", ":!CHANGELOG.md", ":!prompts.md");
    expect(!r.out.trim(), `still referenced in: ${tail(r.out, 120)}`);
  }),
  fileCheck("backend-skeleton", "backend-gitignore", async () => {
    const ignore = `${await read(".gitignore")}\n${await read("backend", ".gitignore").catch(() => "")}`;
    for (const entry of ["node_modules", "dist", ".env"]) expect(new RegExp(`^/?${entry.replace(".", "\\.")}$`, "m").test(ignore), `${entry} is not in .gitignore`);
    await ignoredAndUntracked();
  }),
  fileCheck("backend-skeleton", "backend-env-example", async () => {
    expect((await read("backend", ".env.example")).includes("PORT"), "PORT is not documented");
  }),
  fileCheck("backend-skeleton", "backend-readme", async () => {
    const t = await read("README.md");
    for (const s of ["Running the backend", "npm install", "npm test", "test:e2e", "npm run build"]) expect(t.includes(s), `README lacks "${s}"`);
  }),
  fileCheck("backend-skeleton", "backend-techstack-note", async () => {
    expect(!/placeholder/i.test(await read("specs", "tech-stack.md")), "tech-stack.md still has a placeholder note");
  }),
  superseded("backend-skeleton", "backend-scope", "the database, frontend and feature modules arrived with the MVP (2026-12-23)"),
  fileCheck("backend-skeleton", "backend-branch-pr", () => mergedFrom("phase-0-1-backend-skeleton")),
  manual("backend-skeleton", "backend-fresh-clone", "needs a fresh clone and a person to follow the README"),

  // ---- 0.2 frontend skeleton
  rtCheck("frontend-skeleton", "frontend-boot"),
  rtCheck("frontend-skeleton", "frontend-home"),
  manual("frontend-skeleton", "frontend-console", "needs a browser console"),
  cmdCheck("frontend-skeleton", "frontend-build", "frontend-build"),
  cmdCheck("frontend-skeleton", "frontend-lint", "frontend-lint"),
  cmdCheck("frontend-skeleton", "frontend-test", "frontend-vitest"),
  fileCheck("frontend-skeleton", "frontend-cleanup", async () => {
    const pub = await fs.readdir(path.join(FRONTEND, "public")).catch(() => []);
    expect(!pub.some((f) => /\.(svg|png)$/.test(f)), `unused assets in public/: ${pub.join(", ")}`);
    const demo = (await read("frontend", "src", "app", "page.tsx")) + (await read("frontend", "src", "app", "layout.tsx"));
    expect(!/next\.svg|Deploy now|Get started by editing|Create Next App/.test(demo), "template demo content is still present");
  }),
  fileCheck("frontend-skeleton", "frontend-gitignore", async () => {
    const ignore = await read("frontend", ".gitignore");
    expect(/^\/?\.next\/?$/m.test(ignore) && /^\/?node_modules\/?$/m.test(ignore), "frontend/.gitignore lacks .next or node_modules");
    await ignoredAndUntracked();
  }),
  fileCheck("frontend-skeleton", "frontend-readme", async () => {
    const t = await read("README.md");
    for (const s of ["Running the frontend", "npm install", "npm run dev", "localhost:3000", "npm test"]) expect(t.includes(s), `README lacks "${s}"`);
  }),
  fileCheck("frontend-skeleton", "frontend-root-scripts", async () => {
    const scripts = JSON.parse(await read("package.json")).scripts;
    for (const s of ["frontend:dev", "frontend:build", "frontend:test"]) expect(scripts[s]?.includes("--prefix frontend"), `${s} does not delegate to frontend/`);
    return "delegation verified; the targets run in frontend-build and frontend-test";
  }),
  superseded("frontend-skeleton", "frontend-scope", "backend calls (0.3), feature pages (MVP) and Pico.css styling were added later"),
  cmdCheck("frontend-skeleton", "frontend-backend-intact", "backend-jest"),
  fileCheck("frontend-skeleton", "frontend-branch-pr", () => mergedFrom("phase-0-2-frontend-skeleton")),
  manual("frontend-skeleton", "frontend-fresh-clone", "needs a fresh clone and a person to follow the README"),

  // ---- MVP
  rtCheck("mvp", "mvp-home-status"),
  rtCheck("mvp", "mvp-agents-list"),
  rtCheck("mvp", "mvp-agent-create"),
  rtCheck("mvp", "mvp-agent-detail"),
  rtCheck("mvp", "mvp-ailments-list"),
  rtCheck("mvp", "mvp-agent-ailments"),
  rtCheck("mvp", "mvp-therapies-list"),
  rtCheck("mvp", "mvp-therapy-ailments"),
  rtCheck("mvp", "mvp-book"),
  rtCheck("mvp", "mvp-appointments-list"),
  rtCheck("mvp", "mvp-appointment-detail"),
  rtCheck("mvp", "mvp-nav"),
  rtCheck("mvp", "mvp-invalid"),
  rtCheck("mvp", "mvp-api-lists"),
  rtCheck("mvp", "mvp-api-details"),
  rtCheck("mvp", "mvp-api-post-agents"),
  rtCheck("mvp", "mvp-api-post-appointments"),
  rtCheck("mvp", "mvp-health", "backend-health"),
  rtCheck("mvp", "mvp-seed-once"),
  cmdCheck("mvp", "mvp-build", "backend-build", "frontend-build"),
  cmdCheck("mvp", "mvp-lint", "backend-lint", "frontend-lint"),
  cmdCheck("mvp", "mvp-vitest", "backend-vitest", "frontend-vitest"),
  cmdCheck("mvp", "mvp-jest", "backend-jest", "backend-e2e"),
  manual("mvp", "mvp-browser", "needs current Chrome, Firefox, and Safari or Edge"),
  fileCheck("mvp", "mvp-gitignore", ignoredAndUntracked),
  fileCheck("mvp", "mvp-readme", async () => {
    const t = await read("README.md");
    for (const s of ["### Database", "### API endpoints", "## Running both apps", "agentclinic.db"]) expect(t.includes(s), `README lacks "${s}"`);
  }),
  fileCheck("mvp", "mvp-techstack", async () => {
    const t = await read("specs", "tech-stack.md");
    for (const s of ["better-sqlite3", "class-validator"]) expect(t.includes(s), `tech-stack.md lacks ${s}`);
  }),
  fileCheck("mvp", "mvp-changelog", async () => {
    const t = await read("CHANGELOG.md");
    for (const s of ["(roadmap 1.1)", "(roadmap 4.3)"]) expect(t.includes(s), `CHANGELOG.md lacks ${s}`);
  }),
  superseded("mvp", "mvp-scope-styling", "Pico.css styling and the dark/light theme toggle were added after the MVP"),
  rtCheck("mvp", "mvp-scope-no-crud"),
  fileCheck("mvp", "mvp-branch-pr", () => mergedFrom("claudiainbytes/mvp")),
  manual("mvp", "mvp-fresh-clone", "needs a fresh clone and a person to follow the README"),
];

// ------------------------------------------------------------------- run

const ctx = (() => {
  const cache = new Map();
  let runtimePromise;
  return {
    cmd(name) {
      if (!cache.has(name)) {
        const [file, argv, cwd] = COMMANDS[name];
        process.stderr.write(`  running ${name}…\n`);
        cache.set(name, sh(file, argv, cwd));
      }
      return cache.get(name);
    },
    runtime() {
      runtimePromise ??= (async () => {
        process.stderr.write("  running the backend/frontend scenario…\n");
        await this.cmd("backend-build");
        return runScenario(this);
      })();
      return runtimePromise;
    },
  };
})();

const selected = REGISTRY.filter((c) => !specArg || c.spec === specArg);
const results = [];
for (const check of selected) {
  let result;
  if (check.kind === "manual") result = { status: "manual", note: check.note };
  else if (check.kind === "superseded") result = { status: "superseded", note: check.note };
  else {
    try {
      result = await check.run(ctx);
    } catch (err) {
      result = fail(String(err.message ?? err));
    }
  }
  results.push({ ...check, ...result });
}

// ---------------------------------------------------------------- report

const LABEL = { pass: "PASS", fail: "FAIL", manual: "MANUAL", superseded: "SUPERSEDED" };
for (const spec of Object.keys(SPEC_DIRS).filter((s) => !specArg || s === specArg)) {
  console.log(`\n${SPEC_DIRS[spec]}`);
  for (const r of results.filter((x) => x.spec === spec)) {
    console.log(`  ${LABEL[r.status].padEnd(10)} ${r.id.padEnd(28)} ${tail(r.note ?? "", 140)}`);
  }
}
const count = (s) => results.filter((r) => r.status === s).length;
console.log(`\n${count("pass")} passed, ${count("fail")} failed, ${count("manual")} manual, ${count("superseded")} superseded`);

// ---------------------------------------------------------------- update

if (UPDATE) {
  for (const spec of new Set(results.map((r) => r.spec))) {
    const file = path.join(ROOT, "specs", SPEC_DIRS[spec], "validation.md");
    const byId = new Map(results.filter((r) => r.spec === spec).map((r) => [r.id, r]));
    const lines = (await fs.readFile(file, "utf8")).split("\n").map((line) => {
      const m = line.match(/^- \[([ x])\] (.*?) <!-- check:([\w-]+) -->.*$/);
      if (!m) return line;
      const r = byId.get(m[3]);
      if (!r) return line;
      const [, mark, text, id] = m;
      const ticked = r.status === "pass" || r.status === "superseded" ? "x" : r.status === "manual" ? mark : " ";
      const suffix =
        r.status === "superseded" ? ` — _superseded: ${r.note}_`
        : r.status === "fail" ? " <!-- last run: FAIL -->"
        : "";
      return `- [${ticked}] ${text} <!-- check:${id} -->${suffix}`;
    });
    await fs.writeFile(file, lines.join("\n"));
    console.log(`updated ${path.relative(ROOT, file)}`);
  }
}

process.exit(count("fail") > 0 ? 1 : 0);
