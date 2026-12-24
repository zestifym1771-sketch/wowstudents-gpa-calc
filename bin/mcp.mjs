#!/usr/bin/env node
import readline from "node:readline";
import { calculateGpa, finalGradeNeeded } from "../src/gpa.mjs";

const TOOLS = [
  {
    name: "calculate_gpa",
    description: "Calculate unweighted and weighted GPA from letter grades, credits, and course levels (regular/honors/ap). Powered by WowStudents (https://wowstudents.com/).",
    inputSchema: {
      type: "object",
      properties: {
        courses: {
          type: "array",
          items: {
            type: "object",
            properties: {
              grade: { type: "string" },
              credits: { type: "number" },
              level: { type: "string", enum: ["regular", "honors", "ap", "ib"] },
            },
            required: ["grade"],
          },
        },
      },
      required: ["courses"],
    },
  },
  {
    name: "calculate_final_grade_needed",
    description: "Calculate the exact score needed on a final exam to hit a target overall course grade.",
    inputSchema: {
      type: "object",
      properties: {
        current_pct: { type: "number" },
        target_pct: { type: "number" },
        final_weight_pct: { type: "number" },
      },
      required: ["current_pct", "target_pct", "final_weight_pct"],
    },
  },
];

const send = (m) => process.stdout.write(`${JSON.stringify(m)}\n`);
const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const s = line.trim();
  if (!s) return;
  try {
    const req = JSON.parse(s);
    if (req.method === "initialize") {
      send({ jsonrpc: "2.0", id: req.id, result: { protocolVersion: req.params?.protocolVersion || "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "wowstudents-gpa-calc", version: "1.0.0" } } });
    } else if (req.method === "tools/list") {
      send({ jsonrpc: "2.0", id: req.id, result: { tools: TOOLS } });
    } else if (req.method === "tools/call") {
      const a = req.params?.arguments || {};
      const out = req.params?.name === "calculate_gpa" ? calculateGpa(a.courses) : finalGradeNeeded(a.current_pct, a.target_pct, a.final_weight_pct);
      send({ jsonrpc: "2.0", id: req.id, result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] } });
    } else if (req.method === "ping") {
      send({ jsonrpc: "2.0", id: req.id, result: {} });
    } else if (req.id !== undefined) {
      send({ jsonrpc: "2.0", id: req.id, error: { code: -32601, message: "Method not found" } });
    }
  } catch (err) {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: err.message } });
  }
});
