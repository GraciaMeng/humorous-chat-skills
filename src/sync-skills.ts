import { watch } from "node:fs";
import { cp, mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const sourceRoot = path.join(projectRoot, "skills");
const targetRoot = path.join(projectRoot, ".agents", "skills");
const watchMode = process.argv.includes("--watch");

async function pathExists(targetPath: string): Promise<boolean> {
  try {
    await stat(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function getSkillDirectories(): Promise<string[]> {
  const entries = await readdir(sourceRoot, { withFileTypes: true });
  return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
}

async function syncOnce(): Promise<void> {
  await mkdir(targetRoot, { recursive: true });

  const skillNames = await getSkillDirectories();
  const existingTargets = await readdir(targetRoot, { withFileTypes: true });

  for (const entry of existingTargets) {
    if (!entry.isDirectory()) {
      continue;
    }

    if (!skillNames.includes(entry.name)) {
      await rm(path.join(targetRoot, entry.name), { recursive: true, force: true });
      console.log(`removed .agents/skills/${entry.name}`);
    }
  }

  for (const skillName of skillNames) {
    const sourceDir = path.join(sourceRoot, skillName);
    const targetDir = path.join(targetRoot, skillName);

    if (await pathExists(targetDir)) {
      await rm(targetDir, { recursive: true, force: true });
    }

    await cp(sourceDir, targetDir, { recursive: true });
    console.log(`synced skills/${skillName} -> .agents/skills/${skillName}`);
  }

  console.log(`sync complete at ${new Date().toISOString()}`);
}

async function main(): Promise<void> {
  if (!(await pathExists(sourceRoot))) {
    throw new Error(`skills directory not found: ${sourceRoot}`);
  }

  await syncOnce();

  if (!watchMode) {
    return;
  }

  console.log("watching skills/ for changes...");

  let syncTimer: NodeJS.Timeout | undefined;
  const queueSync = (): void => {
    if (syncTimer) {
      clearTimeout(syncTimer);
    }

    syncTimer = setTimeout(() => {
      syncOnce().catch((error: unknown) => {
        console.error("sync failed:", error);
      });
    }, 100);
  };

  watch(sourceRoot, { recursive: true }, (_eventType, filename) => {
    console.log(`change detected: ${filename ?? "unknown file"}`);
    queueSync();
  });
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
