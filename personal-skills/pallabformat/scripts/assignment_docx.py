"""Build a fresh Pallab-style assignment from a JSON content specification."""
import argparse
import json
from pathlib import Path

from docx import Document
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.image.image import Image
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor

SKILL_ROOT = Path(__file__).resolve().parents[1]
PROFILE = json.loads((SKILL_ROOT / "references" / "style-profile.json").read_text(encoding="utf-8"))


def element(parent, tag, **attributes):
    child = parent.find(qn(f"w:{tag}"))
    if child is None:
        child = OxmlElement(f"w:{tag}")
        parent.append(child)
    for key, value in attributes.items():
        child.set(qn(f"w:{key}"), str(value))
    return child


def set_font(owner, font, size, bold=False, underline=False):
    owner.font.name = font
    owner.font.size = Pt(size)
    owner.font.bold = bold
    owner.font.italic = False
    owner.font.underline = underline
    owner.font.color.rgb = RGBColor(0, 0, 0)
    rpr = owner.element.get_or_add_rPr()
    rf = element(rpr, "rFonts", ascii=font, hAnsi=font, cs=font, eastAsia=font)
    for key in ("asciiTheme", "hAnsiTheme", "csTheme", "eastAsiaTheme"):
        rf.attrib.pop(qn(f"w:{key}"), None)


def configure_styles(doc, font):
    sizes, settings = PROFILE["sizes_pt"], PROFILE["paragraph"]
    definitions = {
        "Body": (sizes["body"], False), "Lead": (sizes["lead"], False),
        "Small": (sizes["small"], False), "Reference": (sizes["reference"], False),
        "Title": (sizes["title"], True), "Question": (sizes["question"], True),
        "Step": (sizes["step"], True), "Label": (sizes["label"], True),
        "Caption": (sizes["caption"], False), "Table": (sizes["table"], False),
        "Code": (sizes["code"], False)
    }
    normal = doc.styles["Normal"]
    set_font(normal, font, sizes["body"])
    for role, (size, bold) in definitions.items():
        name = f"PD {role}"
        style = doc.styles[name] if name in doc.styles else doc.styles.add_style(name, WD_STYLE_TYPE.PARAGRAPH)
        style.base_style = normal
        set_font(style, font, size, bold)
        pf = style.paragraph_format
        pf.alignment = WD_ALIGN_PARAGRAPH.LEFT
        pf.left_indent = pf.right_indent = pf.first_line_indent = Inches(0)
        pf.line_spacing = settings["line_spacing"]
        pf.space_before = Pt(0)
        pf.space_after = Pt(settings["after_pt"])
        pf.widow_control = True
        pf.keep_with_next = role in {"Title", "Question", "Step", "Label"}
        pf.keep_together = role in {"Title", "Question", "Step", "Label", "Caption"}
        pf.page_break_before = False
        if pf.keep_with_next:
            pf.space_before = Pt(settings["heading_before_pt"])
        if role == "Caption":
            pf.alignment = WD_ALIGN_PARAGRAPH.CENTER
        if role in {"Table", "Code"}:
            pf.line_spacing = 1
        if role == "Table":
            pf.space_before = Pt(PROFILE["table"]["before_pt"])
            pf.space_after = Pt(PROFILE["table"]["after_pt"])
        if role == "Code":
            pf.space_after = Pt(0)


def clear_assignment_body(doc):
    """Keep cover through its section-break paragraph, and final body sectPr."""
    body = doc.element.body
    cover_end = None
    for child in body:
        if child.tag == qn("w:p") and child.find("./" + qn("w:pPr") + "/" + qn("w:sectPr")) is not None:
            cover_end = child
            break
    if cover_end is None:
        raise ValueError("Template must have a cover/body section break.")
    passed_cover = False
    for child in list(body):
        if child is cover_end:
            passed_cover = True
        elif passed_cover and child.tag != qn("w:sectPr"):
            body.remove(child)


def remove_unused_images(doc):
    used = set()
    for x in doc.element.iter():
        for key in (qn("r:embed"), qn("r:link"), qn("r:id")):
            if x.get(key):
                used.add(x.get(key))
    for rid, rel in list(doc.part.rels.items()):
        if rel.reltype.endswith("/image") and rid not in used:
            doc.part.drop_rel(rid)


def paragraph(doc, text, role="Body", underline=False):
    p = doc.add_paragraph(style=f"PD {role}")
    run = p.add_run(str(text))
    if underline:
        run.underline = True
    return p


def add_table(doc, block, font):
    cfg, max_width = PROFILE["table"], PROFILE["page"]["content_width_inches"]
    headers, rows = block["headers"], block.get("rows", [])
    if not headers or any(len(row) != len(headers) for row in rows):
        raise ValueError("Table rows must have the same number of cells as headers.")
    widths = block.get("widths_inches")
    if widths is None:
        widths = cfg["two_column_widths_inches"] if len(headers) == 2 else [max_width / len(headers)] * len(headers)
    if len(widths) != len(headers) or any(w <= 0 for w in widths) or abs(sum(widths) - max_width) > 0.02:
        raise ValueError(f"Table widths must be positive and total {max_width} inches.")
    table = doc.add_table(rows=1 + len(rows), cols=len(headers))
    table.style = cfg["style"]
    table.autofit = False
    table.alignment = WD_TABLE_ALIGNMENT.LEFT
    pr = table._tbl.tblPr
    element(pr, "tblW", w=round(max_width * 1440), type="dxa")
    element(pr, "tblLook", val="04A0", firstRow="1", lastRow="0", firstColumn="1", lastColumn="0", noHBand="0", noVBand="1")
    borders = element(pr, "tblBorders")
    for edge in ["top", "left", "bottom", "right", "insideH", "insideV"]:
        element(borders, edge, val="single", sz=round(cfg["border_pt"] * 8), space=0, color=cfg["border_color"])
    margins = element(pr, "tblCellMar")
    for edge in ["left", "right"]:
        element(margins, edge, w=round(cfg["cell_side_margin_inches"] * 1440), type="dxa")
    for edge in ["top", "bottom"]:
        element(margins, edge, w=0, type="dxa")
    for col, width in zip(table.columns, widths):
        col.width = Inches(width)
    for i, (row, values) in enumerate(zip(table.rows, [headers] + rows)):
        trpr = row._tr.get_or_add_trPr()
        if cfg["prevent_row_split"]:
            element(trpr, "cantSplit")
        if i == 0 and cfg["repeat_header"]:
            element(trpr, "tblHeader")
        fill = cfg["band_color"] if i % 2 else cfg["header_fill"]
        for j, (cell, value) in enumerate(zip(row.cells, values)):
            cell.width = Inches(widths[j])
            element(cell._tc.get_or_add_tcPr(), "shd", val="clear", color="auto", fill=fill)
            cell.text = str(value)
            for p in cell.paragraphs:
                p.style = doc.styles["PD Table"]
                for r in p.runs:
                    set_font(r, font, PROFILE["sizes_pt"]["table"], bold=(i == 0 and cfg["header_bold"]))
    return table


def add_image(doc, block, spec_dir, figure_number):
    path = Path(block["path"])
    if not path.is_absolute():
        path = spec_dir / path
    if not path.is_file():
        raise ValueError(f"Screenshot not found: {path}")
    source = Image.from_file(str(path))
    cfg = PROFILE["screenshot"]
    width = float(block.get("width_inches", cfg["default_width_inches"]))
    max_height = float(block.get("max_height_inches", cfg["max_height_inches"]))
    if width <= 0 or max_height <= 0:
        raise ValueError("Image dimensions must be positive.")
    width = min(width, PROFILE["page"]["content_width_inches"])
    max_height = min(max_height, cfg["max_height_inches"])
    width = min(width, max_height * source.px_width / source.px_height)
    caption = block.get("caption")
    p = doc.add_paragraph(style="PD Body")
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_after = Pt(0 if caption else PROFILE["paragraph"]["after_pt"])
    p.paragraph_format.keep_with_next = bool(caption)
    p.paragraph_format.keep_together = True
    p.add_run().add_picture(str(path), width=Inches(width))
    if caption:
        figure_number += 1
        paragraph(doc, f"{cfg['caption_prefix']} {figure_number}. {caption}", "Caption")
    return figure_number


def build(spec, spec_dir, template, font):
    doc = Document(template)
    clear_assignment_body(doc)
    cover = spec.get("cover", {})
    required = ["subject", "assignment_label", "course_code", "course_name", "faculty"]
    for key in required:
        value = str(cover.get(key, "")).strip()
        if not value or any(marker in value for marker in ["<", ">", "[", "]", "{{", "}}"]):
            raise ValueError(f"Set actual cover.{key}; unfilled placeholders are not allowed.")
    identity, sizes = PROFILE["identity"], PROFILE["sizes_pt"]
    texts = [cover["subject"], cover["assignment_label"],
             "NAME = " + cover.get("name", identity["name"]),
             "REGISTRATION NUMBER = " + cover.get("registration", identity["registration"]),
             "COURSE CODE = " + cover["course_code"], "COURSE NAME = " + cover["course_name"],
             "FACULTY NAME = " + cover["faculty"]]
    if len(doc.paragraphs) != 8:
        raise ValueError("Template must contain the logo and seven cover paragraphs before its body.")
    for i, text in enumerate(texts, start=1):
        p = doc.paragraphs[i]
        p.clear()  # retains pPr and the faculty paragraph's section break
        role = "cover_subject" if i == 1 else "cover_assignment" if i == 2 else "cover_details"
        set_font(p.add_run(text), font, sizes[role])
        p.paragraph_format.line_spacing = PROFILE["paragraph"]["cover_line_spacing"]
        p.paragraph_format.keep_with_next = False
        p.paragraph_format.keep_together = True
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER if i < 3 else WD_ALIGN_PARAGRAPH.LEFT
    for x in doc.element.iter(qn("w:rFonts")):
        for key in ("ascii", "hAnsi", "cs", "eastAsia"):
            x.set(qn(f"w:{key}"), font)
    configure_styles(doc, font)
    if spec.get("body_title"):
        paragraph(doc, spec["body_title"], "Title")
    figure_number = 0
    for block in spec.get("blocks", []):
        kind = block["type"]
        if kind == "question":
            title = " " + str(block["title"]) if block.get("title") else ""
            paragraph(doc, f"Question {block['number']}:{title}", "Question")
        elif kind == "case":
            paragraph(doc, f"Case Study {block['number']}: {block['text']}", "Question")
        elif kind == "step":
            paragraph(doc, f"Step {block['number']}: {block['text']}", "Step")
        elif kind in {"label", "heading"}:
            paragraph(doc, block["text"], "Label", block.get("underline", False))
        elif kind == "paragraph":
            role = block.get("role", "body").title()
            if role not in {"Body", "Lead", "Small", "Reference"}:
                raise ValueError(f"Unknown paragraph role: {role}")
            paragraph(doc, block["text"], role)
        elif kind == "bullets":
            for item in block["items"]:
                p = paragraph(doc, "• " + str(item))
                p.paragraph_format.space_after = Pt(PROFILE["paragraph"]["bullet_after_pt"])
        elif kind == "code":
            for line in block["text"].splitlines() or [""]:
                p = paragraph(doc, line, "Code")
                if block.get("size_pt"):
                    p.runs[0].font.size = Pt(block["size_pt"])
        elif kind == "table":
            add_table(doc, block, font)
        elif kind == "image":
            figure_number = add_image(doc, block, spec_dir, figure_number)
        elif kind == "page_break":
            doc.add_page_break()
        else:
            raise ValueError(f"Unknown block type: {kind}")
    remove_unused_images(doc)
    props = doc.core_properties
    props.author = cover.get("name", identity["name"])
    props.last_modified_by = props.author
    props.title = spec.get("body_title", cover["assignment_label"])
    props.subject = cover["course_name"]
    props.comments = props.keywords = ""
    return doc


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--spec", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--template", type=Path, default=SKILL_ROOT / "assets" / "Pallab Assignment Template.docx")
    parser.add_argument("--font", default=PROFILE["font"])
    parser.add_argument("--overwrite", action="store_true")
    args = parser.parse_args()
    if args.output.exists() and not args.overwrite:
        parser.error(f"Output exists; choose a new name or explicitly use --overwrite: {args.output}")
    if args.output.resolve() == args.template.resolve():
        parser.error("Output must not overwrite the template.")
    try:
        spec = json.loads(args.spec.read_text(encoding="utf-8-sig"))
        doc = build(spec, args.spec.resolve().parent, args.template, args.font)
    except (ValueError, KeyError, FileNotFoundError) as exc:
        parser.error(str(exc))
    args.output.parent.mkdir(parents=True, exist_ok=True)
    doc.save(args.output)
    print(f"Created: {args.output.resolve()}")


if __name__ == "__main__":
    main()
