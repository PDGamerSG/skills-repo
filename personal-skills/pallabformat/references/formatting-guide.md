# Pallab's assignment formatting guide

Inspected on 14 October 2026. `Case Study.docx` supplies page geometry, cover, tables, and screenshot treatment. **Pallab's own documents in `E:\Data\Study Materials\Agile\Lab` supply heading wording, numbering, and writing style**, following his explicit instruction. The current rubric and newer instructions override this profile.

## Font and text sizes

Use **Open Sans**, regular and bold. Pallab's files store `OpenSans`, but that literal face was missing: Word substituted Cambria/Arial and LibreOffice substituted other fonts. Bundled real Open Sans fonts make future documents consistent. Do not assume old PDFs show the intended font.

| Element | Size | Treatment |
| --- | --- | --- |
| Cover course title | 39 pt | Regular, centered, thin line below |
| Cover assignment label | 29 pt | Regular, centered |
| Cover name, registration, course, faculty | 23 pt | Regular, left aligned |
| Assignment title, if useful | 20 pt | Bold, left aligned |
| `Question 1:` / `Case Study 1: ...` | 20 pt | Bold, left aligned |
| `Step 1: ...` / short labels | 20 pt | Bold, left aligned |
| Question text and short setup explanation | 18 pt | Regular, left aligned |
| Detailed explanation, interpretation, conclusion | 14 pt | Regular, left aligned |
| Table text | 13 pt | Header bold; other cells regular |
| Captions and references | 12 pt | Caption centered; references left |
| Code / commands | 12 pt default | Plain, preserve indentation and literal text |

All ordinary text is black. Use 1.08 line spacing and 5 pt after body paragraphs; no first-line indent. Use 5 pt before headings and keep them with the next paragraph. Cover lines use 1.5 spacing. Table paragraphs use single spacing and 2 pt before/after. Bullets use 3 pt after.

These are reusable defaults, not a claim that the reference is uniform. The case study used 18 pt early explanations, 14 pt later explanations, one 13 pt interpretation, and 18/19/20 pt headings. Agile DA 6 and DA 7 commonly use 20 pt bold Question/Step headings; some earlier and Assessment 8 headings are regular 20 pt. Use the clearer 20 pt bold version by default. DA 7 underlines `OUTPUT:`; that is optional for output labels, not every heading.

The 12 pt code default is a practical compact choice: Agile samples contain varied pasted code sizes, including 20 pt and inherited values. Preserve an existing code block's formatting when editing; adapt a new block to readability and the rubric. Do not replace readable code with tiny screenshots or print huge files unless needed by the question.

## Page and cover

- Letter portrait: **8.5 × 11 in**.
- Left **0.75 in**, right **0.50 in**, bottom **0.65 in**.
- Cover top **1.05 in**; body top **0.68 in**.
- Text area width **7.25 in**.
- Header distance **0.32 in**, footer distance **0.30 in**; both empty.
- Black single-line border, **0.5 pt**, **24 pt from the page edge**, all sides.
- Original VIT logo: **6.5 × 2.209 in**, original aspect ratio.
- Cover fields use `NAME =`, `REGISTRATION NUMBER =`, `COURSE CODE =`, `COURSE NAME =`, `FACULTY NAME =`.
- Use `Assignment -N` for lab/DA work, as in the Agile documents. Use `Case Study -N` when the task calls for it.

Start the body on the next page. The template preserves the section break attached to the faculty paragraph; do not lose it when replacing text. Course, faculty, and number are variables. A long course title may wrap naturally; inspect the cover and adjust spacing or its title size only if needed for a readable one-page cover. Do not shrink body text as a substitute for proper page layout.

## Tables

Use **Plain Table 1**, fixed layout, full text width. Two-column tables use **3.10 in + 4.15 in**. For other column counts, distribute widths according to data, within 7.25 in.

The actual style supplies **0.5 pt light grey (`BFBFBF`) outer and inner borders** and **alternate light grey (`F2F2F2`) rows**. Header stays white and appears bold through style inheritance. No direct bold value in a header run does **not** mean the rendered header is regular. First-column body text is regular. There is no coloured header bar or fixed row height. Cell side margins are 0.075 in.

The helper explicitly sets header boldness and banding for reliable rendering. It also repeats the first row after a page break and prevents a row splitting where it fits. Those pagination improvements were absent from the original. Keep short tables with their heading where possible; allow a long table to continue with a repeated header.

## Screenshots

Place real screenshots under the matching `Step N:` or output label, centered and inline. Preserve aspect ratio. Most widths can be **6.4–7.1 in**; use **4–4.5 in** for a small dialog if text remains readable. Cap width at **7.25 in** and keep image plus caption within a page's usable height. Crop unrelated empty space or desktop only; keep settings and output that prove the step.

Caption below: `Figure 1. <short description>`, **12 pt regular**, centered, black, no italics. Use sequential numbers when captions are useful or required. The case study has captions; many Agile screenshots sit directly under a step without captions. Follow the current requirement and avoid duplicating the entire step text in the caption.

Keep image and caption together; keep the heading with the first relevant content. Avoid long chains of `keep with next`, which create mostly empty pages. Do not force every screenshot onto a new page. Do not reuse old evidence simply because it is in a template.

## Source provenance

- Page/cover/table/evidence layout: `E:\Data\Study Materials\Software testing\Lab\Theory DA\Case Study.docx`.
- Heading style: `Agile\Lab\Assessment 6\DA 6.docx`, `Assessment 7\DA 7.docx`, `Assessment 8\Dummy one.docx`, plus DA 3, DA 4, DA 5 and `lab assessment 1\Assessment 2.docx`.
- Scenario headings and short prose: `Agile\Lab\DA 1.1.docx`.
- Files belonging to other students were not treated as Pallab's personal style. Software-testing report headings were excluded from the saved conventions.

Assets and rules are self-contained; these paths are provenance, not dependencies required to use the skill.
