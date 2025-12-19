#!/usr/bin/env node
import { runAllChecks } from "../lib/runner.js";
import { printReport } from "../lib/reporter.js";

const results = runAllChecks(process.cwd());
printReport(results);
