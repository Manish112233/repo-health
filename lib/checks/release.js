import fs from "fs";
import path from "path";

export function releaseChecks(root) {
  const pkgPath = path.join(root, "package.json");
  if (!fs.existsSync(pkgPath)) return [];

  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));

  return [{
    label: "Entry point",
    status: pkg.main ? "pass" : "warn",
    message: "main not defined"
  }];
}
