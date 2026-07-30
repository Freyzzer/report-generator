import { createClient } from "@repo/database";

const supabase = createClient();

async function main() {
  console.log("ReportForge Worker started");

  // TODO: Subscribe to report_runs with status "pending"
  // TODO: Process report generation
  // TODO: Generate PDF/Excel/Slides
  // TODO: Upload to Storage
  // TODO: Send email notifications
}

main().catch(console.error);
