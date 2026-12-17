# Build a document using the reusable helper

Requires Python and `python-docx`. The helper reads `style-profile.json` and the template relative to its own skill folder. Assets travel with the skill. It creates a fresh file and does not modify reference documents.

On Windows, if Open Sans is missing, install the two supplied fonts once:

```powershell
python '<skill-folder>\scripts\install_fonts.py'
```

Use the family name **Open Sans**, not unresolved `OpenSans`. Start a fresh Word/export process after installing. Fonts are from Google Fonts and licensed under the included OFL. Check rendered PDFs for font substitution.

Write a UTF-8 JSON specification with actual assignment details. Image paths are relative to the JSON file or absolute. Example structure (illustrative text, not completed evidence):

```json
{
  "cover": {
    "subject": "Database Systems",
    "assignment_label": "Assignment -2",
    "course_code": "<actual course code>",
    "course_name": "<actual course name>",
    "faculty": "<actual faculty>"
  },
  "blocks": [
    {"type": "question", "number": 1},
    {"type": "paragraph", "role": "lead", "text": "<actual question>"},
    {"type": "step", "number": 1, "text": "Creating the table"},
    {"type": "paragraph", "text": "<what was actually done>"},
    {"type": "label", "text": "Commands used:"},
    {"type": "code", "text": "<actual command or code>"},
    {"type": "table", "headers": ["Setting", "Value"], "rows": [["<setting>", "<value>"]]},
    {"type": "image", "path": "screenshots/output.png", "caption": "<actual output shown>", "width_inches": 6.9},
    {"type": "label", "text": "Output:", "underline": true},
    {"type": "paragraph", "text": "<what the result confirms>"},
    {"type": "question", "number": 2},
    {"type": "step", "number": 1, "text": "<next action>"}
  ]
}
```

Optional `cover.name` and `cover.registration` override saved identity. Optional `body_title` adds a title. All five variable cover fields are required; obvious unfilled placeholders are rejected. Never use another course's metadata merely to run the helper.

```powershell
python '<skill-folder>\scripts\assignment_docx.py' --spec 'assignment.json' --output 'DA 2.docx'
```

It refuses an existing output unless `--overwrite` is supplied. Use that only for outputs authorized for replacement. `--font` and `--template` allow a current-task override.

| Block type | Fields / behaviour |
| --- | --- |
| `question` | `number`, optional `title`; formats `Question N:` |
| `case` | `number`, `text`; formats `Case Study N: <text>` |
| `step` | `number`, `text`; formats `Step N: <text>` |
| `label` / `heading` | Exact `text`; optional `underline` |
| `paragraph` | `text`; `role`: `body` (14), `lead` (18), `small` (13), `reference` (12) |
| `bullets` | `items`, simple bullet pattern |
| `code` | Literal `text`, preserves indentation/newlines; optional `size_pt` |
| `table` | `headers`, `rows`; optional `widths_inches` totalling 7.25 in |
| `image` | `path`; optional `caption`, `width_inches`, `max_height_inches`; automatic figure number when caption exists |
| `page_break` | Explicit break for a justified document boundary |

Step numbers are explicit; check they restart per question. The helper does not solve questions, fabricate evidence, infer course metadata, submit work, or export PDFs. Supply genuine evidence and visually check the resulting DOCX/PDF. A passing sample build does not replace checking the actual assignment.
