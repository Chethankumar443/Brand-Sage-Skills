import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const siteDir = path.resolve(import.meta.dirname, "..");
const docsDir = path.resolve(siteDir, "..", "docs");
const remote = "https://github.com/Chethankumar443/Chethankumar443.github.io.git";

if (!fs.existsSync(path.join(docsDir, "index.html"))) {
  console.error("docs/index.html is missing. Run npm run build first.");
  process.exit(1);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sage-pages-"));
const git = (args, cwd = tmp) => execFileSync("git", args, { cwd, stdio: "inherit" });

try {
  git(["clone", remote, tmp], process.cwd());
  for (const entry of fs.readdirSync(tmp)) {
    if (entry !== ".git") fs.rmSync(path.join(tmp, entry), { recursive: true, force: true });
  }
  for (const entry of fs.readdirSync(docsDir)) {
    fs.cpSync(path.join(docsDir, entry), path.join(tmp, entry), { recursive: true });
  }
  git(["add", "-A"]);
  const status = execFileSync("git", ["status", "--porcelain"], { cwd: tmp, encoding: "utf8" }).trim();
  if (!status) {
    console.log("Root Pages repo is already up to date.");
  } else {
    git(["commit", "-m", "Sync Sage site from Brand-Sage-Skills"]);
    git(["push", "origin", "main"]);
    console.log("Synced docs/ to Chethankumar443.github.io.");
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
