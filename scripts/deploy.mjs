// Publishes the built guide to GitHub Pages.
//   pnpm deploy:pages
// The source lives on main. Pages serves the gh-pages branch, which holds nothing but the
// built page. Needs git with push access to origin.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BRANCH = "gh-pages";
const ROOT = join(import.meta.dirname, "..");
const BUILD = join(ROOT, "dist");

const run = (cmd, args, cwd = ROOT) => execFileSync(cmd, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();

if (!existsSync(join(BUILD, "index.html"))) {
  console.error("dist/index.html is missing. Run `pnpm build` first.");
  process.exit(1);
}

const origin = run("git", ["remote", "get-url", "origin"]);
const work = mkdtempSync(join(tmpdir(), "suit-pages-"));
try {
  run("git", ["clone", "--quiet", "--depth", "1", "--branch", BRANCH, origin, work]);

  // Replace the published files with the fresh build. .nojekyll makes Pages serve the file as it is.
  for (const name of readdirSync(work)) if (name !== ".git") rmSync(join(work, name), { recursive: true, force: true });
  for (const name of readdirSync(BUILD)) copyFileSync(join(BUILD, name), join(work, name));
  writeFileSync(join(work, ".nojekyll"), "");

  run("git", ["add", "--all"], work);
  if (!run("git", ["status", "--porcelain"], work)) {
    console.log("Already up to date: the published page matches this build.");
  } else {
    // Commit as whoever commits to this repository, with the source commit for reference.
    const identity = ["-c", `user.name=${run("git", ["config", "user.name"])}`, "-c", `user.email=${run("git", ["config", "user.email"])}`];
    const source = run("git", ["rev-parse", "--short", "HEAD"]);
    run("git", [...identity, "commit", "--quiet", "-m", `Publish ${new Date().toISOString().slice(0, 10)} from ${source}`], work);
    run("git", ["push", "--quiet", "origin", `HEAD:${BRANCH}`], work);
    console.log("Pushed. GitHub Pages usually updates within a minute.");
  }
  const pages = origin.match(/github\.com[:/]([^/]+)\/(.+?)(?:\.git)?$/);
  if (pages) console.log(`https://${pages[1].toLowerCase()}.github.io/${pages[2]}/`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
