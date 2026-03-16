"""
Generate a professional PPTX report for scRNA-seq exploratory analysis.
"""
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
import os

# Paths
FIG_DIR = os.path.join(os.path.dirname(__file__), "..", "output", "figures")
OUT_PATH = os.path.join(os.path.dirname(__file__), "..", "output", "scRNAseq_analysis_report.pptx")

# Colors
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
BLACK = RGBColor(0x00, 0x00, 0x00)
DARK_GRAY = RGBColor(0x33, 0x33, 0x33)
MID_GRAY = RGBColor(0x66, 0x66, 0x66)
LIGHT_BG = RGBColor(0xF5, 0xF5, 0xF5)
ACCENT_BLUE = RGBColor(0x1B, 0x5E, 0x7B)
ACCENT_TEAL = RGBColor(0x00, 0x7C, 0x7C)
LIGHT_BLUE = RGBColor(0xE8, 0xF4, 0xF8)

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
SLIDE_W = Inches(13.333)
SLIDE_H = Inches(7.5)


def add_slide():
    """Add a blank slide."""
    layout = prs.slide_layouts[6]  # blank
    return prs.slides.add_slide(layout)


def add_textbox(slide, left, top, width, height, text, font_size=14,
                bold=False, color=DARK_GRAY, alignment=PP_ALIGN.LEFT,
                font_name="Calibri", line_spacing=1.2):
    """Add a textbox with styled text."""
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = Pt(font_size)
    p.font.bold = bold
    p.font.color.rgb = color
    p.font.name = font_name
    p.alignment = alignment
    p.space_after = Pt(0)
    if line_spacing != 1.0:
        p.line_spacing = Pt(font_size * line_spacing)
    return tf


def add_multi_text(slide, left, top, width, height, lines, font_size=14,
                   color=DARK_GRAY, font_name="Calibri", line_spacing=1.15,
                   bullet=False):
    """Add a textbox with multiple paragraphs."""
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True

    for i, line in enumerate(lines):
        if i == 0:
            p = tf.paragraphs[0]
        else:
            p = tf.add_paragraph()

        if isinstance(line, tuple):
            # (text, bold, size_override)
            p.text = line[0]
            p.font.bold = line[1]
            p.font.size = Pt(line[2] if len(line) > 2 else font_size)
        else:
            if bullet:
                p.text = f"  {line}"
            else:
                p.text = line
            p.font.size = Pt(font_size)
            p.font.bold = False

        p.font.color.rgb = color
        p.font.name = font_name
        p.line_spacing = Pt(font_size * line_spacing)
        p.space_after = Pt(2)

    return tf


def add_accent_bar(slide, left, top, width, height, color=ACCENT_BLUE):
    """Add a thin colored rectangle as accent."""
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, width, height)
    shape.fill.solid()
    shape.fill.fore_color.rgb = color
    shape.line.fill.background()


def add_bottom_bar(slide):
    """Add a subtle bottom accent bar."""
    add_accent_bar(slide, Inches(0), SLIDE_H - Inches(0.08), SLIDE_W, Inches(0.08), ACCENT_TEAL)


def add_page_number(slide, num, total):
    """Add page number at bottom right."""
    add_textbox(slide, SLIDE_W - Inches(1.5), SLIDE_H - Inches(0.45),
                Inches(1.2), Inches(0.3), f"{num} / {total}",
                font_size=10, color=MID_GRAY, alignment=PP_ALIGN.RIGHT)


def add_section_header(slide, title, subtitle=None):
    """Add a consistent section header with accent bar."""
    add_accent_bar(slide, Inches(0.6), Inches(0.45), Inches(0.08), Inches(0.55), ACCENT_BLUE)
    add_textbox(slide, Inches(0.85), Inches(0.35), Inches(10), Inches(0.7),
                title, font_size=28, bold=True, color=DARK_GRAY)
    if subtitle:
        add_textbox(slide, Inches(0.85), Inches(0.95), Inches(10), Inches(0.4),
                    subtitle, font_size=14, color=MID_GRAY)


def fig(name):
    return os.path.join(FIG_DIR, name)


# ──────────────────────────────────────────────
# Total slides count for page numbering
TOTAL = 10

# ──────────────────────────────────────────────
# SLIDE 1: Title
# ──────────────────────────────────────────────
slide = add_slide()
# Background accent
add_accent_bar(slide, Inches(0), Inches(0), SLIDE_W, Inches(3.2), ACCENT_BLUE)
add_accent_bar(slide, Inches(0), Inches(3.2), SLIDE_W, Inches(0.06), ACCENT_TEAL)

add_textbox(slide, Inches(1), Inches(0.8), Inches(11), Inches(1.0),
            "Single-Cell RNA-seq Exploratory Analysis",
            font_size=38, bold=True, color=WHITE)
add_textbox(slide, Inches(1), Inches(1.9), Inches(11), Inches(0.5),
            "PBMC Dataset  |  Control vs. Stimulated Conditions",
            font_size=20, color=RGBColor(0xCC, 0xE8, 0xF0))

add_multi_text(slide, Inches(1), Inches(4.0), Inches(6), Inches(2.5), [
    ("Pipeline", True, 18),
    "Seurat v5 + Harmony integration",
    "targets workflow management",
    "",
    ("Data", True, 18),
    "10X Genomics Cell Ranger output",
    "33,538 genes x 737,280 barcodes per sample",
], font_size=15, color=MID_GRAY, line_spacing=1.3)

add_textbox(slide, Inches(1), Inches(6.6), Inches(6), Inches(0.4),
            "March 2026", font_size=13, color=MID_GRAY)
add_bottom_bar(slide)

# ──────────────────────────────────────────────
# SLIDE 2: Analysis Workflow
# ──────────────────────────────────────────────
slide = add_slide()
add_section_header(slide, "Analysis Workflow", "End-to-end pipeline managed by R targets")

steps = [
    ("1", "Data Loading", "Read 10X matrices\n(min.cells=3, min.features=200)"),
    ("2", "QC & Filtering", "Mitochondrial %, gene counts\n(nFeature: 200-5000, MT<20%)"),
    ("3", "Normalization", "LogNormalize, 2000 HVGs\nScaleData, PCA (30 PCs)"),
    ("4", "Integration", "Harmony on condition\n(batch correction)"),
    ("5", "Clustering", "SNN graph, Louvain\n(res=0.5), UMAP"),
    ("6", "Annotation", "16 canonical markers\n(rule-based assignment)"),
]

box_w = Inches(1.7)
box_h = Inches(2.6)
start_x = Inches(0.7)
gap = Inches(0.3)
top_y = Inches(2.0)

for i, (num, title, desc) in enumerate(steps):
    x = start_x + i * (box_w + gap)

    # Box background
    shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, x, top_y, box_w, box_h)
    shape.fill.solid()
    shape.fill.fore_color.rgb = LIGHT_BLUE
    shape.line.color.rgb = RGBColor(0xB0, 0xD4, 0xE3)
    shape.line.width = Pt(1)

    # Step number circle
    circle = slide.shapes.add_shape(MSO_SHAPE.OVAL,
                                     x + box_w // 2 - Inches(0.25),
                                     top_y + Inches(0.15),
                                     Inches(0.5), Inches(0.5))
    circle.fill.solid()
    circle.fill.fore_color.rgb = ACCENT_BLUE
    circle.line.fill.background()
    tf = circle.text_frame
    tf.paragraphs[0].text = num
    tf.paragraphs[0].font.size = Pt(18)
    tf.paragraphs[0].font.bold = True
    tf.paragraphs[0].font.color.rgb = WHITE
    tf.paragraphs[0].alignment = PP_ALIGN.CENTER
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE

    # Title
    add_textbox(slide, x + Inches(0.1), top_y + Inches(0.8),
                box_w - Inches(0.2), Inches(0.5),
                title, font_size=14, bold=True, color=ACCENT_BLUE,
                alignment=PP_ALIGN.CENTER)

    # Description
    add_textbox(slide, x + Inches(0.1), top_y + Inches(1.3),
                box_w - Inches(0.2), Inches(1.2),
                desc, font_size=11, color=MID_GRAY,
                alignment=PP_ALIGN.CENTER, line_spacing=1.3)

    # Arrow between boxes
    if i < len(steps) - 1:
        arrow_x = x + box_w
        add_textbox(slide, arrow_x, top_y + box_h // 2 - Inches(0.15),
                    gap, Inches(0.3), "\u25B6", font_size=14,
                    color=ACCENT_TEAL, alignment=PP_ALIGN.CENTER)

# Cell types identified
add_multi_text(slide, Inches(0.7), Inches(5.2), Inches(11), Inches(1.5), [
    ("Cell Types Identified:  ", True, 13),
    "CD14+ Monocytes  |  FCGR3A+ Monocytes  |  B cells  |  NK cells  |  CD8+ T cells  |  CD4+ T cells  |  Dendritic cells  |  Platelets",
], font_size=12, color=MID_GRAY)

add_bottom_bar(slide)
add_page_number(slide, 2, TOTAL)

# ──────────────────────────────────────────────
# SLIDE 3: QC - Violin Plots
# ──────────────────────────────────────────────
slide = add_slide()
add_section_header(slide, "Quality Control: Distribution Metrics",
                   "Pre-filtering distributions of gene counts, UMI counts, and mitochondrial %")

slide.shapes.add_picture(fig("01_qc_violin_ctrl.png"),
                         Inches(0.5), Inches(1.6), Inches(6), Inches(5.2))
slide.shapes.add_picture(fig("01_qc_violin_stim.png"),
                         Inches(6.8), Inches(1.6), Inches(6), Inches(5.2))

add_textbox(slide, Inches(0.5), Inches(6.9), Inches(6), Inches(0.4),
            "Control", font_size=13, bold=True, color=ACCENT_BLUE,
            alignment=PP_ALIGN.CENTER)
add_textbox(slide, Inches(6.8), Inches(6.9), Inches(6), Inches(0.4),
            "Stimulated", font_size=13, bold=True, color=ACCENT_BLUE,
            alignment=PP_ALIGN.CENTER)

add_bottom_bar(slide)
add_page_number(slide, 3, TOTAL)

# ──────────────────────────────────────────────
# SLIDE 4: QC - Scatter Plot
# ──────────────────────────────────────────────
slide = add_slide()
add_section_header(slide, "Quality Control: Filtering Thresholds",
                   "UMI count vs. mitochondrial % with filtering cutoff at 20%")

slide.shapes.add_picture(fig("02_qc_scatter.png"),
                         Inches(1.5), Inches(1.5), Inches(7), Inches(5.5))

add_multi_text(slide, Inches(9.0), Inches(2.5), Inches(3.8), Inches(4.0), [
    ("Filter Criteria", True, 16),
    "",
    "nFeature_RNA: 200 - 5,000",
    "percent.mt: < 20%",
    "min.cells: 3",
    "min.features: 200",
    "",
    ("Rationale", True, 16),
    "",
    "Cells with very high mito %",
    "are likely dead or dying.",
    "Low gene counts indicate",
    "empty droplets or debris.",
], font_size=13, color=MID_GRAY, line_spacing=1.4)

add_bottom_bar(slide)
add_page_number(slide, 4, TOTAL)

# ──────────────────────────────────────────────
# SLIDE 5: UMAP - Clusters
# ──────────────────────────────────────────────
slide = add_slide()
add_section_header(slide, "UMAP: Cluster Identification",
                   "Louvain clustering at resolution 0.5 on Harmony-integrated embeddings")

slide.shapes.add_picture(fig("03_umap_cluster.png"),
                         Inches(1.5), Inches(1.5), Inches(7), Inches(5.5))

add_multi_text(slide, Inches(9.0), Inches(2.5), Inches(3.8), Inches(3.5), [
    ("Parameters", True, 16),
    "",
    "Dims: 1-20 (Harmony)",
    "Resolution: 0.5",
    "Algorithm: Louvain",
    "Graph: SNN",
    "",
    "UMAP computed from",
    "Harmony-corrected PCA",
    "embeddings (20 dims)",
], font_size=13, color=MID_GRAY, line_spacing=1.4)

add_bottom_bar(slide)
add_page_number(slide, 5, TOTAL)

# ──────────────────────────────────────────────
# SLIDE 6: UMAP - Condition Split
# ──────────────────────────────────────────────
slide = add_slide()
add_section_header(slide, "UMAP: Condition Comparison",
                   "Control vs. Stimulated after Harmony batch integration")

slide.shapes.add_picture(fig("04_umap_condition.png"),
                         Inches(0.8), Inches(1.5), Inches(11.5), Inches(5.5))

add_bottom_bar(slide)
add_page_number(slide, 6, TOTAL)

# ──────────────────────────────────────────────
# SLIDE 7: UMAP - Cell Type
# ──────────────────────────────────────────────
slide = add_slide()
add_section_header(slide, "UMAP: Cell Type Annotation",
                   "Rule-based annotation using 16 canonical PBMC markers")

slide.shapes.add_picture(fig("05_umap_celltype.png"),
                         Inches(1.5), Inches(1.5), Inches(7), Inches(5.5))

add_multi_text(slide, Inches(9.0), Inches(2.0), Inches(3.8), Inches(5.0), [
    ("Marker Genes", True, 16),
    "",
    "T cells: CD3D, CD3E",
    "CD4+ T: CD4",
    "CD8+ T: CD8A, CD8B",
    "B cells: MS4A1, CD79A",
    "NK cells: GNLY, NKG7",
    "CD14+ Mono: CD14, LYZ",
    "FCGR3A+ Mono: FCGR3A, MS4A7",
    "DC: FCER1A, CST3",
    "Platelets: PPBP",
], font_size=12, color=MID_GRAY, line_spacing=1.4)

add_bottom_bar(slide)
add_page_number(slide, 7, TOTAL)

# ──────────────────────────────────────────────
# SLIDE 8: Dot Plot
# ──────────────────────────────────────────────
slide = add_slide()
add_section_header(slide, "Marker Gene Expression",
                   "Dot plot of 16 canonical markers across annotated cell types")

slide.shapes.add_picture(fig("06_dotplot_markers.png"),
                         Inches(1.0), Inches(1.6), Inches(11), Inches(5.5))

add_bottom_bar(slide)
add_page_number(slide, 8, TOTAL)

# ──────────────────────────────────────────────
# SLIDE 9: Proportions + Feature Plots
# ──────────────────────────────────────────────
slide = add_slide()
add_section_header(slide, "Cell Type Composition & Key Markers",
                   "Proportions per condition and feature expression on UMAP")

slide.shapes.add_picture(fig("07_celltype_proportions.png"),
                         Inches(0.5), Inches(1.5), Inches(4.5), Inches(5.5))
slide.shapes.add_picture(fig("08_feature_plots.png"),
                         Inches(5.5), Inches(1.5), Inches(7.3), Inches(5.5))

add_textbox(slide, Inches(0.5), Inches(7.0), Inches(4.5), Inches(0.4),
            "Cell Type Proportions", font_size=12, bold=True,
            color=ACCENT_BLUE, alignment=PP_ALIGN.CENTER)
add_textbox(slide, Inches(5.5), Inches(7.0), Inches(7.3), Inches(0.4),
            "Feature Plots: CD3D, MS4A1, CD14, NKG7", font_size=12,
            bold=True, color=ACCENT_BLUE, alignment=PP_ALIGN.CENTER)

add_bottom_bar(slide)
add_page_number(slide, 9, TOTAL)

# ──────────────────────────────────────────────
# SLIDE 10: Summary
# ──────────────────────────────────────────────
slide = add_slide()
add_accent_bar(slide, Inches(0), Inches(0), SLIDE_W, Inches(0.06), ACCENT_TEAL)
add_section_header(slide, "Summary")

findings = [
    "Successfully processed two-condition PBMC dataset (Control vs. Stimulated) through a complete scRNA-seq pipeline",
    "Harmony integration effectively removed batch effects between conditions while preserving biological variation",
    "Identified 8 major cell types using 16 canonical PBMC markers with rule-based annotation",
    "Cell types include: CD14+ Monocytes, FCGR3A+ Monocytes, B cells, NK cells, CD8+ T cells, CD4+ T cells, Dendritic cells, and Platelets",
    "Cell type proportions show condition-specific shifts between control and stimulated samples",
    "All QC thresholds (gene count 200-5,000; mitochondrial < 20%) effectively filtered low-quality cells",
]

add_multi_text(slide, Inches(1.0), Inches(1.5), Inches(11), Inches(3.5),
               findings, font_size=15, color=DARK_GRAY, line_spacing=1.5,
               bullet=True)

next_steps = [
    "Differential expression analysis between conditions (e.g., FindMarkers per cell type)",
    "Gene set enrichment analysis (GSEA) to identify perturbed pathways",
    "Trajectory / pseudotime analysis for dynamic cell states",
    "Integration with additional datasets or modalities",
]

add_textbox(slide, Inches(1.0), Inches(4.8), Inches(4), Inches(0.5),
            "Potential Next Steps", font_size=18, bold=True, color=ACCENT_BLUE)

add_multi_text(slide, Inches(1.0), Inches(5.3), Inches(11), Inches(2.0),
               next_steps, font_size=14, color=MID_GRAY, line_spacing=1.5,
               bullet=True)

add_bottom_bar(slide)
add_page_number(slide, 10, TOTAL)

# ──────────────────────────────────────────────
# Save
# ──────────────────────────────────────────────
prs.save(OUT_PATH)
print(f"Saved: {OUT_PATH}")
print(f"Slides: {len(prs.slides)}")
