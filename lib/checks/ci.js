import fs from "fs";
import path from "path";

export function ciChecks(root) {
  const wf = path.join(root, ".github", "workflows");
  return [{
    label: "GitHub Actions",
    status: fs.existsSync(wf) ? "pass" : "fail",
    message: "CI missing"
  }];
}
