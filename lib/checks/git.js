import fs from "fs";
import path from "path";

export function gitChecks(root) {
  return [".gitignore", ".editorconfig"].map(f => ({
    label: f,
    status: fs.existsSync(path.join(root, f)) ? "pass" : "warn",
    message: "Recommended"
  }));
}
