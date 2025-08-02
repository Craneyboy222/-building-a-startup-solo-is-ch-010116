const threshold = 80;
const coverage = require('../coverage/coverage-summary.json');

const { total } = coverage;
const coveragePercentage = (total.lines.covered / total.lines.total) * 100;

if (coveragePercentage < threshold) {
  console.error(`Coverage is below threshold: ${coveragePercentage}% < ${threshold}%`);
  process.exit(1);
} else {
  console.log(`Coverage is acceptable: ${coveragePercentage}% >= ${threshold}%`);
}