---
name: pallabformat
description: Prepare Pallab Das's Word/PDF college assignments, coding digital assessments (DAs) with VS Code screenshots and real outputs, lab records, and case studies in his personal Open Sans format, using his Agile lab Question/Step headings and his Case Study page, table, and screenshot layout. Use when creating or formatting his assignment documents or when he asks for his usual assignment style.
---

# pallabformat

Make a readable assignment that follows Pallab's own documents. Use the supplied questions/rubric for content and this skill for presentation. New user instructions and the current assignment's compulsory format take precedence.

## Coding digital assessments

For programming DAs, including Web Technologies labs, read [coding-da.md](references/coding-da.md) first. Use the DA 6 question, code, output and editable appendix layout in place of the general Agile Step headings and default sizes below. For a small revision, update only the affected material and its dependent evidence.

## References and assets

- Read [formatting-guide.md](references/formatting-guide.md) for measurements, observed variations, and pagination choices.
- Read [headings-and-writing.md](references/headings-and-writing.md) when planning section names and writing explanations. This is based on Pallab's **Agile lab documents**; it replaces the headings/numbering in `Case Study.docx`.
- `references/style-profile.json` stores the defaults used by the generator.
- Start a fresh document from `assets/Pallab Assignment Template.docx`. It contains the original VIT logo, cover layout, page borders, and reusable paragraph styles, with old assignment content removed.
- For a repeatable build, read [generator.md](references/generator.md) and run `scripts/assignment_docx.py`. Editing the template directly is also fine when the document needs a different structure.

## Personal defaults

- Name: **Pallab Das**. Registration number: **[Registration Number]**. Institution: **VIT**. Update these if the user gives different details.
- Use **Open Sans** throughout ordinary assignment text. Pallab calls this `OpenSans`; `Open Sans` is the installed family name. The source documents' literal `OpenSans` caused font substitution, so use the real family and verify the PDF. Supplied regular/bold fonts and their licence are in `assets/fonts/`; on Windows, `scripts/install_fonts.py` installs them per-user when missing.
- Use short, practical headings: **Question 1:**, **Step 1: Setting up the project**, **Step 2: Code**, **Output:**. Restart step numbers for each question. For scenario-based work, use **Case Study 1: <scenario>**, as in Pallab's Agile DA 1.1.
- Type the heading number as part of the text. Do not impose the software-testing report's `1. Question`, `4.1 Test Plan` hierarchy or automatic multilevel numbering.
- Default Question/Step headings are 20 pt bold, black, left aligned. Short explanations use 18 pt; detailed analysis uses 14 pt. Tables use 13 pt, captions and references 12 pt. These are roles, not a rule to change font size halfway through every assignment.
- Keep the large VIT cover: course title 39 pt, assignment label 29 pt, identity/course/faculty lines 23 pt. Use `Assignment -N` for a DA/lab assignment, or the task's actual cover label. Course code, course name, faculty, assignment number, and date must come from the current task; never reuse another course's values by accident.
- Prefer the user's simple filenames, such as `DA 7.docx` / `DA 7.pdf` or `Case Study.docx` / `Case Study.pdf`. Preserve user-edited source files; generate a separate completed copy unless overwriting is explicitly requested.

## Content and evidence

Write in Pallab's short, task-led style: what was created/configured, commands used, and what the output shows. Retain correct technical names and exact file names. Clean up spacing and grammar without turning the work into a formal report. Use natural past tense for completed actions and first person only when supported by what the user or agent actually did.

Follow the question order and explain enough to answer each question. Add theory, results, or a conclusion where required. Avoid adding a generic executive summary, tools chapter, or numbered report structure merely because it appeared in the old case study.

Capture real application/browser screenshots at the stages the question requires. Preserve settings, commands, outputs, and identifiers needed to verify the task. Place each image directly after the matching step or explanation, centered, at its original aspect ratio. Usually use 6.4–7.1 in width; smaller dialogs may use 4–4.5 in; never exceed the 7.25 in text area. Keep captions below the image, 12 pt, black, centered, not italic. Caption only genuine evidence, and make every value agree with the logs/results. Screenshot quantity follows the assignment, not the old document's count.

Repository links, project names, output files, faculty names, and dates are evidence-based. Pallab's known GitHub username is `PDGamerSG`; use an actual repository URL supplied or verified in the task. Do not invent a repository or claim a push, run, screenshot, or result that did not happen. Publishing or submitting work is outside this formatting skill unless the user separately authorizes it.

## Finish the document

Use Letter portrait and the template's margins and thin page border. Keep headings with following content and each screenshot with its caption. Use compact tables with thin grey borders, white header, bold header text, and very light alternate-row shading. Repeat table headers across page breaks. Keep table rows intact when they fit on a page.

Keep headers and footers empty by default. Do not add page numbers, a running registration number, decorative colours, or a redesign without a current requirement.

Export a PDF when requested or when needed to inspect layout. Prefer Microsoft Word for this template if available. Inspect the rendered pages for font substitution, cover overflow, unreadable images, split captions, orphaned headings, and mostly empty pages. Fix those in the new document. Validate the answers and evidence against the question PDF before reporting completion. Do not impose a fixed page count or reduce text sizes to meet an invented limit.
