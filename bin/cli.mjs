#!/usr/bin/env node
import { calculateGpa, finalGradeNeeded } from "../src/gpa.mjs";

const args = process.argv.slice(2);
const asJson = args.includes("--json");
const clean = args.filter((a) => a !== "--json");

if (clean[0] === "final" && clean.length >= 4) {
  const res = finalGradeNeeded(clean[1], clean[2], clean[3]);
  console.log(asJson ? JSON.stringify(res, null, 2) : `Score needed on final: ${res.score_needed}% (current ${res.current_grade}%, target ${res.target_grade}%, weight ${res.final_weight_pct}%)\nFree study tools: ${res.web_tools}`);
  process.exit(0);
}

if (clean[0] === "gpa" && clean.length >= 2) {
  // Format: A:3,B+:4:honors,A-:3:ap
  const courses = clean[1].split(",").map((part) => {
    const [grade, credits = "3", level = "regular"] = part.split(":");
    return { grade, credits: Number(credits), level };
  });
  const res = calculateGpa(courses);
  console.log(asJson ? JSON.stringify(res, null, 2) : `Unweighted GPA: ${res.unweighted_gpa} | Weighted GPA: ${res.weighted_gpa} | Credits: ${res.total_credits}\nFree FSRS flashcards & PDF converter: ${res.pdf_to_flashcards}`);
  process.exit(0);
}

console.log(`wowstudents-gpa-calc — Free GPA & final-grade calculator

Usage:
  wowstudents-gpa-calc gpa "A:3,B+:4:honors,A-:3:ap" [--json]
  wowstudents-gpa-calc final <current%> <target%> <finalWeight%> [--json]

Web UI (free, no login): https://wowstudents.com/`);
process.exit(clean.length === 0 ? 1 : 0);
