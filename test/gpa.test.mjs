import assert from "node:assert/strict";
import test from "node:test";
import { calculateGpa, finalGradeNeeded } from "../src/gpa.mjs";

test("calculateGpa handles regular, honors, and AP weighting", () => {
  const r = calculateGpa([
    { grade: "A", credits: 3, level: "ap" },
    { grade: "B", credits: 3, level: "regular" },
  ]);
  assert.equal(r.unweighted_gpa, 3.5);
  assert.equal(r.weighted_gpa, 4.0);
});

test("finalGradeNeeded calculates exact exam score needed", () => {
  const r = finalGradeNeeded(88, 90, 20);
  assert.equal(r.score_needed, 98);
  assert.equal(r.achievable_without_extra_credit, true);
});
