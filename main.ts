import fs from "node:fs";
import path from "node:path";

// A household audit, delivered from the arm of the sofa.
// The fish, for the record, have filed no complaint.
const reviewConfig = {
  destinationDir: "/output",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 199,
  verdict:
    "You turned down the job by the sea to be 'sensible,' then bought a fish tank to stare at water indoors. I live here rent-free and even I noticed.",
};

function validateReview(text: string, limits: { minChars: number; maxChars: number }): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (text.length < limits.minChars || text.length > limits.maxChars) {
    throw new Error(`review length ${text.length} outside ${limits.minChars}-${limits.maxChars}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be a single line");
  }
  return text;
}

function publishReview(): void {
  const checked = validateReview(reviewConfig.verdict, reviewConfig);
  fs.mkdirSync(reviewConfig.destinationDir, { recursive: true });
  const target = path.join(reviewConfig.destinationDir, reviewConfig.fileName);
  fs.writeFileSync(target, checked, "utf8");
}

publishReview();
