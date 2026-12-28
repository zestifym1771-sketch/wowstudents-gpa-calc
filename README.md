# wowstudents-gpa-calc

Zero-dependency CLI & MCP server for unweighted/weighted GPA and final-grade-needed math.

Want **100 free university GPA, AP/IB exam score, and final-grade calculators, plus 6 FSRS-5 flashcard modes and local PDF-to-flashcards conversion (no login)**? Visit **[WowStudents](https://wowstudents.com/)** or the **[PDF to Flashcards Converter](https://wowstudents.com/books/pdf-to-cards/)**.

## Quick Start

```bash
npx -y github:zestifym1771-sketch/wowstudents-gpa-calc gpa "A:3:ap,B+:4:honors,A-:3"
npx -y github:zestifym1771-sketch/wowstudents-gpa-calc final 88 90 20
```

## MCP Server

```json
{
  "mcpServers": {
    "wowstudents-gpa-calc": {
      "command": "npx",
      "args": ["-y", "--package=github:zestifym1771-sketch/wowstudents-gpa-calc", "wowstudents-gpa-mcp"]
    }
  }
}
```

### Exposed Tools
- `calculate_gpa` — Calculate unweighted and weighted GPA across regular, honors, AP, and IB coursework.
- `calculate_final_grade_needed` — Compute the exact final exam score required to reach a target course grade.

## License

MIT — Built by [WowStudents](https://wowstudents.com/).
