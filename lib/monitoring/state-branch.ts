/**
 * Keeps the scheduled jobs' state on the "monitoring-data" branch, because main only accepts commits that passed the
 * required check. Paths are the same as on main. Pushes are normal pushes: if the branch moved, the job fails instead
 * of overwriting it. Used by scripts/monitoring/state-branch.ts.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { MonitoredSource, MonitoredSourceRegistry } from "@/types/monitoring";

export const STATE_BRANCH = "monitoring-data";

export const STATE_JOBS = {
  gsc: { dir: "data/gsc-snapshots", message: "chore(gsc): weekly Search Console snapshot" },
  "source-monitor": { dir: "data/knowledge-base/monitoring", message: "chore(monitoring): scheduled source-monitor update" },
} as const;
export type StateJob = keyof typeof STATE_JOBS;

const REGISTRY = "registry.json";
const BOT = ["-c", "user.name=github-actions[bot]", "-c", "user.email=github-actions[bot]@users.noreply.github.com"];

const git = (cwd: string, ...args: string[]): string => execFileSync("git", args, { cwd, encoding: "utf-8" }).trim();

function stateBranchExists(root: string): boolean {
  // A missing branch prints nothing and exits 0; a network or auth error throws, so it is never taken for "missing".
  return git(root, "ls-remote", "--heads", "origin", `refs/heads/${STATE_BRANCH}`) !== "";
}

/** Runs fn in a temporary worktree of the state branch. When the branch is missing, it starts as an empty orphan. */
function withStateTree<T>(root: string, exists: boolean, fn: (tree: string) => T): T {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "monitoring-data-"));
  const tree = path.join(temp, "tree");
  const initBranch = `${STATE_BRANCH}-init`;
  try {
    if (exists) {
      const ref = `refs/remotes/origin/${STATE_BRANCH}`;
      git(root, "fetch", "--quiet", "origin", `+refs/heads/${STATE_BRANCH}:${ref}`);
      git(root, "worktree", "add", "--quiet", "--detach", tree, ref);
    } else {
      git(root, "worktree", "add", "--quiet", "--orphan", "-b", initBranch, tree);
    }
    return fn(tree);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
    git(root, "worktree", "prune");
    if (!exists && git(root, "branch", "--list", initBranch)) git(root, "branch", "-D", initBranch);
  }
}

/**
 * main owns which sources exist and how they are read; the state branch owns the check history. The more recent
 * history wins, so a manual recheck committed to main is kept. A source paused on main stays paused.
 */
export function mergeRegistryState(main: MonitoredSourceRegistry, state: MonitoredSourceRegistry): MonitoredSourceRegistry {
  return {
    ...main,
    sources: main.sources.map((source): MonitoredSource => {
      const saved = state.sources.find((s) => s.id === source.id);
      if (!saved || (saved.lastCheckedAt ?? "") <= (source.lastCheckedAt ?? "")) return source;
      return {
        ...source,
        status: source.status === "paused" ? "paused" : saved.status === "paused" ? source.status : saved.status,
        consecutiveFailures: saved.consecutiveFailures,
        totalChecks: saved.totalChecks,
        successfulChecks: saved.successfulChecks,
        failedChecks: saved.failedChecks,
        lastCheckedAt: saved.lastCheckedAt,
        lastSuccessfulFetchAt: saved.lastSuccessfulFetchAt,
        lastChangedAt: saved.lastChangedAt,
        lastContentHash: saved.lastContentHash,
        lastHttpStatus: saved.lastHttpStatus,
        lastError: saved.lastError,
      };
    }),
  };
}

/** Copies the job's saved state into the checkout. With nothing saved yet, main's own copy is the starting point. */
export function restoreState(job: StateJob, root: string = process.cwd()): string {
  const { dir } = STATE_JOBS[job];
  if (!stateBranchExists(root)) return `${STATE_BRANCH} does not exist yet; starting from main's copy of ${dir}`;
  return withStateTree(root, true, (tree) => {
    const from = path.join(tree, dir);
    const to = path.join(root, dir);
    if (!fs.existsSync(from)) return `${STATE_BRANCH} has no ${dir} yet; starting from main's copy`;
    if (job === "gsc") {
      fs.cpSync(from, to, { recursive: true });
    } else {
      const read = (file: string) => JSON.parse(fs.readFileSync(file, "utf-8")) as MonitoredSourceRegistry;
      const merged = mergeRegistryState(read(path.join(to, REGISTRY)), read(path.join(from, REGISTRY)));
      // Change records: a file already on main wins, because it may carry a human review decision.
      fs.cpSync(from, to, { recursive: true, force: false, filter: (src) => path.basename(src) !== REGISTRY });
      fs.writeFileSync(path.join(to, REGISTRY), JSON.stringify(merged, null, 2) + "\n");
    }
    return `restored ${dir} from ${STATE_BRANCH} (${git(tree, "rev-parse", "--short", "HEAD")})`;
  });
}

/** Commits the job's directory to the state branch. Does nothing when the branch already has the same content. */
export function saveState(job: StateJob, root: string = process.cwd()): string {
  const { dir, message } = STATE_JOBS[job];
  const exists = stateBranchExists(root);
  return withStateTree(root, exists, (tree) => {
    if (!exists) {
      fs.writeFileSync(
        path.join(tree, "README.md"),
        "# monitoring-data\n\nState written by the GSC Monitor and Source Monitor workflows. Never merge this branch into main; see docs/monitoring.md there.\n"
      );
      // Vercel reads this file from the pushed commit: no preview build for a branch that has no app.
      fs.writeFileSync(path.join(tree, "vercel.json"), JSON.stringify({ git: { deploymentEnabled: false } }, null, 2) + "\n");
      git(tree, "add", "README.md", "vercel.json");
    }
    fs.cpSync(path.join(root, dir), path.join(tree, dir), { recursive: true });
    git(tree, "add", "--", dir);
    if (!git(tree, "status", "--porcelain")) return `no change in ${dir}; nothing to commit`;
    git(tree, ...BOT, "commit", "--quiet", "-m", message);
    git(tree, "push", "--quiet", "origin", `HEAD:refs/heads/${STATE_BRANCH}`);
    return `pushed ${dir} to ${STATE_BRANCH} (${git(tree, "rev-parse", "--short", "HEAD")})`;
  });
}
