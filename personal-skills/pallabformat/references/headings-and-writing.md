# Headings and writing from Pallab's Agile lab work

Use the question/step pattern rather than software-testing report numbering. Preserve mandatory question numbers from the rubric.

## Numbering and labels

Typical structure in DA 6, DA 7, and Assessment 8:

```text
Question 1:
<question text, when required>
Github Repo:
<actual repository URL, when relevant>
Step 1: Setting up the project
<short explanation and real screenshot>
Step 2: Code
<actual file name / code>
Step 3: Running the program
Commands used:
<actual commands>
Output:
<result and screenshot>

Question 2:
Step 1: ...
```

`Step N: <short action>` follows the real task order and restarts for each question. Do not copy the example's step count. Use normal spaces after colons; fix missing spaces, tabs, and accidental blank lines from the samples.

Observed wording to retain or adapt:

- `Step 1: Created the repo` / `Step 1: Initialize the project`
- `Step 2: Code` / `Step 2: Writing the code`
- `Step 3: Pushing code to github`
- `Step 5: Jenkins Config`
- `Step 6: Building the pipeline`
- `Stage View:` / `Commands used:` / `Code:` / `Output:`
- Literal file labels such as `App.java`, `pom.xml`, `Jenkinsfile`, `Dockerfile`, `deployment.yaml`.

Use proper technical spelling (`GitHub`, `HTML`, `JMeter`) while keeping simple names. Either `Github Repo:` or `GitHub Repo:` keeps the personal pattern; be consistent within an assignment. `OUTPUT:` with underline is an optional DA 7 variant. Do not add `4.1`, `5.1`, or `6. Results` by default.

For scenario assignments, DA 1.1 uses:

```text
Case Studies
Case Study 1: New Project Version Control Setup
Scenario: <scenario from the question, if applicable>
Tasks:
<required actions>
<work and screenshot>

Case Study 2: Tracking Daily Code Changes
```

Use this variant when the question is organised into cases. Theory-only assignments can keep `Question 1:` with a direct answer instead of invented implementation steps. If a rubric specifically requires Aim/Procedure/Result, use those labels.

## Student voice

Pallab's samples use short explanations tied to a visible action, such as `Changed the name` and `Both the branch are made and the latest code is already pushed`. Keep the direct style and correct grammar: `Both branches are created, and the latest code is pushed to GitHub.` Claim that only if current evidence supports it.

Prefer one to three useful sentences before the screenshot: what was done, the command/setting if relevant, and what the output confirms. After actually creating a JMeter plan: `Created the Test Plan and added the Thread Group. It uses 20 users, a 10-second ramp-up and 5 loops.` Under its real output: `All 100 requests completed successfully. The Summary Report shows 0.00% errors.` Values must come from the current run, never from the example.

Keep necessary explanations in a theory answer or analysis. Do not artificially shorten required reasoning. Avoid formal report boilerplate, invented struggles, deliberate grammar mistakes, or claims about concealing authorship. Personal presentation comes from document conventions and clear student language.

## File and project naming

Use simple filenames such as `DA 6.docx`, `DA 7.pdf`, and `Case Study.docx` when appropriate. Preserve edited sources unless replacing them is requested; use `DA 7 Completed.docx` or another clear new name when needed.

Cover labels include `Assignment -6`, `Assignment -7`, `Assignment -8`. GitHub names vary (`[Registration Number]-Lab-Assessment-3`, `Assessment-6-Question-1`); these are examples, not repositories to create automatically. Use actual current names and URLs. Preserve exact case of filenames, commands, configuration keys, and identifiers.
