import fs from "fs";
import path from "path";

export function documentationChecks(root) {
  const out = [];
  const readme = path.join(root, "README.md");

  if (!fs.existsSync(readme)) {
    out.push({ label: "README.md", status: "fail", message: "Not found" });
  } else {
    const c = fs.readFileSync(readme, "utf8").toLowerCase();
    out.push({ label: "README.md", status: "pass" });
    if (!c.includes("usage")) out.push({ label: "README Usage", status: "warn", message: "Missing section" });
  }

  ["CONTRIBUTING.md", "CHANGELOG.md"].forEach(f => {
    out.push({
      label: f,
      status: fs.existsSync(path.join(root, f)) ? "pass" : "warn",
      message: "Recommended"
    });
  });

  return out;
}
