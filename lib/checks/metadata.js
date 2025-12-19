import fs from "fs";
import path from "path";

export function metadataChecks(root) {
  const out = [];
  const pkgPath = path.join(root, "package.json");

  if (!fs.existsSync(pkgPath)) {
    return [{ label: "package.json", status: "fail", message: "Not found" }];
  }

  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));

  out.push({ label: "package.json", status: "pass" });
  ["name", "version", "description"].forEach(k => {
    out.push({
      label: `pkg.${k}`,
      status: pkg[k] ? "pass" : "warn",
      message: "Missing"
    });
  });

  out.push({
    label: "scripts.test",
    status: pkg.scripts?.test ? "pass" : "warn",
    message: "Missing"
  });

  return out;
}
