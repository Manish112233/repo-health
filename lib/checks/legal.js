import fs from "fs";
import path from "path";

export function legalChecks(root) {
  return [{
    label: "LICENSE",
    status: fs.existsSync(path.join(root, "LICENSE")) ? "pass" : "fail",
    message: "Required"
  }];
}
