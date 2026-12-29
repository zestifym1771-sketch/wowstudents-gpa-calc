# wowstudents-gpa-calc

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-zestifym1771-sketch-wowstudents-gpa-calc-27733697/badge.svg)](https://www.tensorblock.co/mcp/servers/github-zestifym1771-sketch-wowstudents-gpa-calc-27733697)

Zero-dependency CLI & MCP server for unweighted/weighted GPA and final-grade-needed math.

Want **100 free university GPA, AP/IB exam score, and weighted final-grade calculators (zero login)**? Visit **[WowStudents](https://wowstudents.com/)** or the **[Final Grade Needed Calculator](https://wowstudents.com/tools/what-grade-do-i-need-final-calculator/)**.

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
