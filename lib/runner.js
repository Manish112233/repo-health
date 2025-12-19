import { documentationChecks } from "./checks/documentation.js";
import { legalChecks } from "./checks/legal.js";
import { metadataChecks } from "./checks/metadata.js";
import { gitChecks } from "./checks/git.js";
import { ciChecks } from "./checks/ci.js";
import { releaseChecks } from "./checks/release.js";

export function runAllChecks(root) {
  return [
    ...documentationChecks(root),
    ...legalChecks(root),
    ...metadataChecks(root),
    ...gitChecks(root),
    ...ciChecks(root),
    ...releaseChecks(root)
  ];
}
