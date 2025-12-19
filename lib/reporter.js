export function printReport(results) {
  console.log("\nRepo Health Report 🏥");
  console.log("────────────────────\n");

  let score = 0;

  results.forEach(r => {
    if (r.status === "pass") score++;
    const icon = r.status === "pass" ? "✅" : r.status === "warn" ? "⚠" : "❌";
    console.log(`${r.label.padEnd(22)} ${icon} ${r.message || ""}`);
  });

  console.log("\n────────────────────");
  console.log(`Overall Readiness: ${score} / ${results.length}\n`);
}
