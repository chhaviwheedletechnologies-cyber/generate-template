import json
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Preformatted
from reportlab.lib.units import mm

INPUT_JSON = "Pasted code(2).json"
OUTPUT_PDF = "website_pages_export.pdf"

def build_pdf(input_json=INPUT_JSON, output_pdf=OUTPUT_PDF):
    with open(input_json, "r", encoding="utf-8") as f:
        data = json.load(f)

    doc = SimpleDocTemplate(
        output_pdf,
        pagesize=A4,
        leftMargin=16 * mm,
        rightMargin=16 * mm,
        topMargin=16 * mm,
        bottomMargin=16 * mm,
    )

    styles = getSampleStyleSheet()
    title_style = styles["Title"]
    heading_style = styles["Heading2"]
    normal_style = styles["BodyText"]

    code_style = ParagraphStyle(
        "CodeBlock",
        parent=styles["Code"],
        fontName="Courier",
        fontSize=7.5,
        leading=9,
        backColor=colors.HexColor("#F5F5F5"),
        borderColor=colors.HexColor("#DDDDDD"),
        borderWidth=0.5,
        borderPadding=6,
        leftIndent=0,
        rightIndent=0,
        spaceBefore=6,
        spaceAfter=6,
    )

    story = []

    site_meta = data.get("site_meta", {})
    routing = data.get("routing", [])
    pages = data.get("pages", [])

    story.append(Paragraph("Website JSON to PDF Export", title_style))
    story.append(Spacer(1, 8))

    story.append(Paragraph(f"<b>Title:</b> {site_meta.get('title', '-')}", normal_style))
    story.append(Paragraph(f"<b>Business Type:</b> {site_meta.get('business_type', '-')}", normal_style))
    story.append(Paragraph(f"<b>Tech:</b> {site_meta.get('tech', '-')}", normal_style))
    story.append(Paragraph(f"<b>Total Pages:</b> {site_meta.get('total_pages', '-')}", normal_style))
    story.append(Spacer(1, 12))

    story.append(Paragraph("Routing", heading_style))
    for item in routing:
        line = f"• {item.get('page_name','-')} | Path: {item.get('path','-')} | File: {item.get('file_name','-')}"
        story.append(Paragraph(line, normal_style))
    story.append(PageBreak())

    for i, page in enumerate(pages, start=1):
        story.append(Paragraph(f"{i}. {page.get('name', 'Untitled')}", heading_style))
        story.append(Paragraph(f"<b>File:</b> {page.get('file_name', '-')}", normal_style))
        story.append(Paragraph(f"<b>Route:</b> {page.get('route', '-')}", normal_style))
        story.append(Spacer(1, 8))

        code_text = page.get("code", "")
        story.append(Preformatted(code_text, code_style))

        if i != len(pages):
            story.append(PageBreak())

    doc.build(story)
    print(f"PDF created successfully: {output_pdf}")

if __name__ == "__main__":
    build_pdf()
