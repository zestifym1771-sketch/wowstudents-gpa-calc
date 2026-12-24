const GRADE_POINTS = {
  "A+": 4.0, "A": 4.0, "A-": 3.7,
  "B+": 3.3, "B": 3.0, "B-": 2.7,
  "C+": 2.3, "C": 2.0, "C-": 1.7,
  "D+": 1.3, "D": 1.0, "D-": 0.7,
  "F": 0.0,
};

function round2(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/**
 * Calculate unweighted and weighted GPA from courses: [{ grade: "A", credits: 3, level?: "regular"|"honors"|"ap" }]
 */
export function calculateGpa(courses) {
  if (!Array.isArray(courses) || courses.length === 0) {
    throw new Error("Provide at least one course.");
  }
  let totalCredits = 0;
  let unweightedPts = 0;
  let weightedPts = 0;

  for (const c of courses) {
    const grade = String(c.grade || "").trim().toUpperCase();
    const credits = Number(c.credits ?? 1);
    const level = String(c.level || "regular").toLowerCase();
    if (!(grade in GRADE_POINTS)) {
      throw new Error(`Unsupported letter grade: ${grade}`);
    }
    if (!Number.isFinite(credits) || credits <= 0) {
      throw new Error("Credits must be a positive number.");
    }
    const base = GRADE_POINTS[grade];
    const bump = grade === "F" ? 0 : level === "ap" || level === "ib" ? 1.0 : level === "honors" ? 0.5 : 0;
    totalCredits += credits;
    unweightedPts += base * credits;
    weightedPts += (base + bump) * credits;
  }

  return {
    total_credits: round2(totalCredits),
    unweighted_gpa: round2(unweightedPts / totalCredits),
    weighted_gpa: round2(weightedPts / totalCredits),
    web_tools: "https://wowstudents.com/",
    pdf_to_flashcards: "https://wowstudents.com/books/pdf-to-cards/",
  };
}

/**
 * Calculate the exact score needed on a final exam to achieve a target overall grade.
 */
export function finalGradeNeeded(currentPct, targetPct, finalWeightPct) {
  const cur = Number(currentPct);
  const tgt = Number(targetPct);
  const w = Number(finalWeightPct) / 100;
  if (!Number.isFinite(cur) || !Number.isFinite(tgt) || !Number.isFinite(w) || w <= 0 || w > 1) {
    throw new Error("Invalid grade/weight inputs (final weight must be between 1 and 100).");
  }
  const needed = (tgt - cur * (1 - w)) / w;
  return {
    current_grade: round2(cur),
    target_grade: round2(tgt),
    final_weight_pct: round2(w * 100),
    score_needed: round2(needed),
    achievable_without_extra_credit: needed <= 100,
    web_tools: "https://wowstudents.com/",
  };
}
