/**
 * Usage: npx tsx scripts/monitoring/state-branch.ts <restore|save> <gsc|source-monitor>
 *
 * "restore" copies a job's latest state from the monitoring-data branch into the checkout; it is also how to refresh
 * the local files before running a report or a review by hand. "save" is for the workflows: it commits and pushes.
 */
import { restoreState, saveState, STATE_JOBS, type StateJob } from "../../lib/monitoring/state-branch";

const [action, job] = process.argv.slice(2);
if ((action !== "restore" && action !== "save") || !job || !(job in STATE_JOBS)) {
  console.error("Usage: state-branch.ts <restore|save> <gsc|source-monitor>");
  process.exit(1);
}
console.log(`[state-branch] ${(action === "restore" ? restoreState : saveState)(job as StateJob)}`);
