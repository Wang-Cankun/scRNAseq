const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun,
  Header, Footer, AlignmentType, LevelFormat, TableOfContents, HeadingLevel,
  BorderStyle, WidthType, ShadingType, VerticalAlign, PageNumber, PageBreak
} = require("docx");

const figDir = path.join(__dirname, "output", "figures");
const outFile = path.join(__dirname, "output", "scRNAseq_Analysis_Report.docx");

// Helper: load image
const img = (name) => fs.readFileSync(path.join(figDir, name));

// Helper: paragraph shorthand
const p = (text, opts = {}) => new Paragraph({
  spacing: { after: opts.afterSpacing || 120 },
  alignment: opts.align || AlignmentType.LEFT,
  ...opts.extra,
  children: Array.isArray(text)
    ? text
    : [new TextRun({ text, size: opts.size || 22, font: "Arial", ...opts.run })]
});

// Helper: bold label + normal text
const labelP = (label, text) => new Paragraph({
  spacing: { after: 80 },
  children: [
    new TextRun({ text: label, bold: true, size: 22, font: "Arial" }),
    new TextRun({ text, size: 22, font: "Arial" })
  ]
});

// Table styling
const thinBorder = { style: BorderStyle.SINGLE, size: 1, color: "999999" };
const cellBorders = { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder };
const headerShading = { fill: "2C5F7C", type: ShadingType.CLEAR };
const altShading = { fill: "F5F8FA", type: ShadingType.CLEAR };
const noShading = { fill: "FFFFFF", type: ShadingType.CLEAR };

const headerCell = (text, width) => new TableCell({
  borders: cellBorders, width: { size: width, type: WidthType.DXA },
  shading: headerShading, verticalAlign: VerticalAlign.CENTER,
  children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
    new TextRun({ text, bold: true, size: 20, font: "Arial", color: "FFFFFF" })
  ]})]
});

const dataCell = (text, width, isAlt = false) => new TableCell({
  borders: cellBorders, width: { size: width, type: WidthType.DXA },
  shading: isAlt ? altShading : noShading, verticalAlign: VerticalAlign.CENTER,
  children: [new Paragraph({ spacing: { before: 40, after: 40 }, children: [
    new TextRun({ text, size: 20, font: "Arial" })
  ]})]
});

// Figure with caption
const figure = (filename, caption, figNum, w = 540, h = 386) => [
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 240, after: 80 }, children: [
    new ImageRun({ type: "png", data: img(filename), transformation: { width: w, height: h },
      altText: { title: caption, description: caption, name: filename } })
  ]}),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 240 }, children: [
    new TextRun({ text: `Figure ${figNum}. `, bold: true, size: 20, font: "Arial", color: "333333" }),
    new TextRun({ text: caption, size: 20, font: "Arial", italics: true, color: "333333" })
  ]})
];

// Build document
const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Title", name: "Title", basedOn: "Normal",
        run: { size: 52, bold: true, color: "1A3A52", font: "Arial" },
        paragraph: { spacing: { before: 0, after: 120 }, alignment: AlignmentType.CENTER } },
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 30, bold: true, color: "1A3A52", font: "Arial" },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, color: "2C5F7C", font: "Arial" },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 23, bold: true, color: "3A7CA5", font: "Arial" },
        paragraph: { spacing: { before: 200, after: 120 }, outlineLevel: 2 } },
    ]
  },
  numbering: {
    config: [
      { reference: "bullet-methods", levels: [
        { level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }
      ]},
      { reference: "bullet-markers", levels: [
        { level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }
      ]},
      { reference: "bullet-summary", levels: [
        { level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }
      ]},
      { reference: "num-pipeline", levels: [
        { level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }
      ]}
    ]
  },
  sections: [
    // ── TITLE PAGE ──
    {
      properties: {
        page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } }
      },
      children: [
        p("", { afterSpacing: 2400 }),
        p("", { afterSpacing: 2400 }),
        new Paragraph({ heading: HeadingLevel.TITLE, spacing: { after: 200 }, children: [
          new TextRun({ text: "Single-Cell RNA-seq", font: "Arial" })
        ]}),
        new Paragraph({ heading: HeadingLevel.TITLE, spacing: { after: 400 }, children: [
          new TextRun({ text: "Exploratory Analysis Report", font: "Arial" })
        ]}),
        p("", { afterSpacing: 100 }),
        // Decorative line
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 400 }, children: [
          new TextRun({ text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", color: "2C5F7C", size: 24, font: "Arial" })
        ]}),
        p("Human PBMC Dataset: Control vs. Stimulated Conditions", { align: AlignmentType.CENTER, size: 24, run: { color: "555555" } }),
        p("Seurat v5 | Harmony Integration | targets Pipeline", { align: AlignmentType.CENTER, size: 22, run: { color: "777777" } }),
        p("", { afterSpacing: 1800 }),
        p("March 16, 2026", { align: AlignmentType.CENTER, size: 22, run: { color: "555555" } }),
        p("Generated with R/Seurat Computational Pipeline", { align: AlignmentType.CENTER, size: 20, run: { color: "999999" } }),
      ]
    },
    // ── TOC PAGE ──
    {
      properties: {
        page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } }
      },
      headers: {
        default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [
          new TextRun({ text: "scRNA-seq Analysis Report", size: 18, font: "Arial", color: "999999", italics: true })
        ]})] })
      },
      footers: {
        default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
          new TextRun({ text: "Page ", size: 18, font: "Arial", color: "999999" }),
          new TextRun({ children: [PageNumber.CURRENT], size: 18, font: "Arial", color: "999999" }),
          new TextRun({ text: " of ", size: 18, font: "Arial", color: "999999" }),
          new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, font: "Arial", color: "999999" })
        ]})] })
      },
      children: [
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Table of Contents")] }),
        new TableOfContents("Table of Contents", { hyperlink: true, headingStyleRange: "1-3" }),
        new Paragraph({ children: [new PageBreak()] }),

        // ── 1. INTRODUCTION ──
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("1. Introduction")] }),
        p("Single-cell RNA sequencing (scRNA-seq) enables transcriptomic profiling at single-cell resolution, revealing cellular heterogeneity within complex tissues. This report presents an exploratory analysis of a human peripheral blood mononuclear cell (PBMC) dataset comprising two conditions: control (ctrl) and stimulated (stim)."),
        p("The analysis pipeline includes quality control filtering, data normalization, batch integration using Harmony, unsupervised clustering, and manual cell type annotation based on canonical marker gene expression. All computations were managed using the R targets package for reproducibility."),

        // ── 2. DATA OVERVIEW ──
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("2. Data Overview")] }),
        p("The input data consists of 10X Genomics Cell Ranger raw feature-barcode matrices from two experimental conditions."),

        new Table({
          columnWidths: [3120, 6240],
          rows: [
            new TableRow({ tableHeader: true, children: [
              headerCell("Parameter", 3120), headerCell("Value", 6240)
            ]}),
            ...([
              ["Data Source", "10X Genomics Cell Ranger raw feature-barcode matrices"],
              ["Species", "Human (Homo sapiens)"],
              ["Conditions", "Control (ctrl) and Stimulated (stim)"],
              ["Raw Barcodes", "737,280 per sample (unfiltered)"],
              ["Total Features", "33,538 genes (Ensembl gene IDs)"],
              ["Gene Annotation", "67,946 rows (gene_id, gene_name, biotype, description)"],
              ["File Format", "Sparse matrix (barcodes.tsv.gz, features.tsv.gz, matrix.mtx.gz)"],
            ]).map(([k, v], i) => new TableRow({ children: [
              dataCell(k, 3120, i % 2 === 0), dataCell(v, 6240, i % 2 === 0)
            ]}))
          ]
        }),

        // ── 3. METHODS ──
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("3. Methods")] }),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.1 Analysis Pipeline")] }),
        p("The complete analysis was implemented as a directed acyclic graph (DAG) using the R targets package, ensuring full reproducibility and caching of intermediate results. The pipeline comprises 26 targets organized in five stages:"),
        ...[
          "Data Loading: Read 10X sparse matrices into Seurat objects for each condition",
          "Quality Control & Filtering: Compute per-cell QC metrics and apply filtering thresholds",
          "Normalization & Integration: Log-normalize, identify HVGs, run PCA, and integrate with Harmony",
          "Clustering & Annotation: Graph-based clustering followed by manual cell type assignment",
          "Visualization: Generate publication-quality figures for all analysis stages"
        ].map(t => new Paragraph({
          numbering: { reference: "num-pipeline", level: 0 },
          spacing: { after: 60 },
          children: [new TextRun({ text: t, size: 22, font: "Arial" })]
        })),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.2 Quality Control")] }),
        p("Three QC metrics were computed for each cell:"),
        ...[
          "nFeature_RNA: Number of detected genes per cell",
          "nCount_RNA: Total UMI count per cell",
          "percent.mt: Percentage of reads mapping to mitochondrial genes (MT-* prefix)"
        ].map(t => new Paragraph({
          numbering: { reference: "bullet-methods", level: 0 },
          spacing: { after: 60 },
          children: [new TextRun({ text: t, size: 22, font: "Arial" })]
        })),
        p(""),
        p("Cells were retained if they met all of the following criteria:"),

        new Table({
          columnWidths: [3120, 3120, 3120],
          rows: [
            new TableRow({ tableHeader: true, children: [
              headerCell("Metric", 3120), headerCell("Minimum", 3120), headerCell("Maximum", 3120)
            ]}),
            new TableRow({ children: [
              dataCell("nFeature_RNA", 3120), dataCell("200", 3120), dataCell("5,000", 3120)
            ]}),
            new TableRow({ children: [
              dataCell("percent.mt", 3120, true), dataCell("--", 3120, true), dataCell("20%", 3120, true)
            ]}),
          ]
        }),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.3 Normalization & Dimensionality Reduction")] }),
        p("Post-filtering, data were processed using the standard Seurat v5 workflow:"),
        ...[
          "NormalizeData(): Log-normalization with scale factor 10,000",
          "FindVariableFeatures(): Top 2,000 highly variable genes (HVGs) using the vst method",
          "ScaleData(): Centering and scaling of gene expression values",
          "RunPCA(): Principal component analysis retaining the top 30 components"
        ].map(t => new Paragraph({
          numbering: { reference: "bullet-markers", level: 0 },
          spacing: { after: 60 },
          children: [new TextRun({ text: t, size: 22, font: "Arial" })]
        })),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.4 Batch Integration")] }),
        p("Batch effects between the control and stimulated conditions were corrected using Harmony (Korsunsky et al., 2019). Harmony was applied in PCA space using the first 30 principal components, with the condition variable as the grouping factor. This approach adjusts the PCA embedding to remove condition-specific variation while preserving biological heterogeneity."),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.5 Clustering")] }),
        p("Cell clustering was performed on the Harmony-corrected embedding:"),
        ...[
          "FindNeighbors(): Shared nearest-neighbor graph constructed using Harmony dimensions 1\u201320",
          "FindClusters(): Louvain community detection with resolution parameter 0.5",
          "RunUMAP(): Two-dimensional UMAP embedding computed from Harmony dimensions 1\u201320"
        ].map(t => new Paragraph({
          numbering: { reference: "bullet-summary", level: 0 },
          spacing: { after: 60 },
          children: [new TextRun({ text: t, size: 22, font: "Arial" })]
        })),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("3.6 Cell Type Annotation")] }),
        p("Cell types were manually annotated based on average expression of 16 canonical PBMC marker genes per cluster. A hierarchical decision tree was applied with the following logic:"),

        new Table({
          columnWidths: [2800, 3280, 3280],
          rows: [
            new TableRow({ tableHeader: true, children: [
              headerCell("Cell Type", 2800), headerCell("Primary Markers", 3280), headerCell("Decision Rule", 3280)
            ]}),
            ...([
              ["CD14+ Monocytes", "CD14, LYZ", "CD14 > 1 AND LYZ > 1"],
              ["FCGR3A+ Monocytes", "FCGR3A, MS4A7", "FCGR3A > 1 AND MS4A7 > 0.5"],
              ["B cells", "MS4A1, CD79A", "MS4A1 > 1 OR CD79A > 1"],
              ["NK cells", "GNLY, NKG7", "GNLY > 1 AND NKG7 > 1 AND CD3D < 0.5"],
              ["CD8+ T cells", "CD8A, CD3D", "CD8A > 1 AND CD3D > 0.5"],
              ["CD4+ T cells", "CD3D, CD4", "CD3D > 0.5 AND CD4 > 0"],
              ["T cells", "CD3D", "CD3D > 0.5"],
              ["Dendritic cells", "FCER1A, CST3", "FCER1A > 0.5 OR CST3 > 1"],
              ["Platelets", "PPBP", "PPBP > 1"],
            ]).map(([type, markers, rule], i) => new TableRow({ children: [
              dataCell(type, 2800, i % 2 === 0),
              dataCell(markers, 3280, i % 2 === 0),
              dataCell(rule, 3280, i % 2 === 0)
            ]}))
          ]
        }),
        p("Rules were applied in the order shown above; the first matching rule determined the cell type assignment. Clusters not matching any rule were labeled \u201cUnknown.\u201d", { extra: { spacing: { before: 120, after: 120 } } }),

        // ── 4. RESULTS ──
        new Paragraph({ children: [new PageBreak()] }),
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("4. Results")] }),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.1 Quality Control")] }),
        p("Pre-filtering QC distributions were assessed using violin plots and scatter plots. The violin plots display the distribution of detected genes (nFeature_RNA), total UMI counts (nCount_RNA), and mitochondrial gene percentage (percent.mt) for each sample before filtering."),

        ...figure("01_qc_violin_ctrl.png", "Quality control violin plots for the control (ctrl) sample showing distributions of nFeature_RNA, nCount_RNA, and percent.mt prior to filtering.", "1", 500, 357),
        ...figure("01_qc_violin_stim.png", "Quality control violin plots for the stimulated (stim) sample showing distributions of nFeature_RNA, nCount_RNA, and percent.mt prior to filtering.", "2", 500, 357),
        ...figure("02_qc_scatter.png", "Scatter plot of total UMI count (nCount_RNA) versus mitochondrial gene percentage (percent.mt) for both samples. The red dashed line indicates the 20% mitochondrial content threshold used for filtering.", "3", 540, 386),

        p("Both samples exhibited similar QC metric distributions, with the majority of cells falling within acceptable quality ranges. The scatter plot confirmed that high mitochondrial content was primarily associated with low-quality cells, validating the chosen filtering thresholds."),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.2 Clustering")] }),
        p("After quality filtering, normalization, PCA, Harmony integration, and graph-based clustering, cells were projected onto a two-dimensional UMAP embedding. Louvain clustering at resolution 0.5 identified distinct cell populations."),

        ...figure("03_umap_cluster.png", "UMAP embedding of all cells colored by Seurat cluster identity. Each cluster is labeled with its numeric identifier.", "4", 540, 386),
        ...figure("04_umap_condition.png", "UMAP embedding split by experimental condition (control vs. stimulated), demonstrating successful batch integration by Harmony.", "5", 540, 386),

        p("The split UMAP visualization demonstrates that Harmony integration successfully removed batch effects between conditions, as cells from both conditions co-localize within the same clusters. This indicates that the observed cluster structure reflects biological cell types rather than technical artifacts."),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.3 Cell Type Annotation")] }),
        p("Manual cell type annotation using canonical marker genes identified the major PBMC populations, including T cell subsets (CD4+ and CD8+), B cells, NK cells, monocyte subsets (CD14+ and FCGR3A+), dendritic cells, and platelets."),

        ...figure("05_umap_celltype.png", "UMAP embedding colored by annotated cell type. Labels are positioned at the centroid of each cell type cluster with repel to avoid overlap.", "6", 540, 386),
        ...figure("06_dotplot_markers.png", "Dot plot showing expression of 16 canonical marker genes across annotated cell types. Dot size represents the percentage of cells expressing each marker; color intensity represents average expression level.", "7", 540, 386),

        p("The dot plot validates the cell type annotations by confirming that the expected marker genes are enriched in the corresponding cell types. For example, CD3D and CD3E are highly expressed in T cell populations, MS4A1 and CD79A in B cells, and CD14 and LYZ in CD14+ monocytes."),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.4 Cell Type Composition")] }),
        p("Cell type proportions were compared between the control and stimulated conditions to assess potential shifts in cellular composition upon stimulation."),

        ...figure("07_celltype_proportions.png", "Stacked bar plot showing the proportion of each annotated cell type within the control and stimulated conditions.", "8", 480, 343),

        p("The proportional analysis reveals the relative abundance of each cell population in both conditions. Any differences in cell type proportions between control and stimulated samples may reflect condition-specific effects on cell survival, proliferation, or differentiation."),

        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("4.5 Marker Gene Expression Patterns")] }),
        p("Feature plots displaying the expression of four key marker genes on the UMAP embedding provide spatial context for cell type identification."),

        ...figure("08_feature_plots.png", "Feature plots showing expression of CD3D (T cells), MS4A1 (B cells), CD14 (monocytes), and NKG7 (NK cells) on the UMAP embedding. Color intensity reflects gene expression level per cell.", "9", 540, 386),

        p("The feature plots demonstrate clear spatial segregation of marker gene expression, consistent with the cell type annotations. CD3D marks the T cell regions, MS4A1 marks B cells, CD14 marks the monocyte population, and NKG7 marks NK cells."),

        // ── 5. SUMMARY ──
        new Paragraph({ children: [new PageBreak()] }),
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("5. Summary")] }),
        p("This exploratory scRNA-seq analysis of human PBMCs under control and stimulated conditions successfully identified the major immune cell populations and characterized their marker gene expression profiles. Key findings include:"),
        p(""),
        ...[
          "Quality control filtering effectively removed low-quality cells while retaining the majority of the data",
          "Harmony integration successfully corrected batch effects between conditions, enabling unbiased clustering",
          "Graph-based clustering at resolution 0.5 identified biologically meaningful cell populations",
          "Manual annotation using 16 canonical markers resolved nine cell types: CD4+ T cells, CD8+ T cells, B cells, NK cells, CD14+ monocytes, FCGR3A+ monocytes, dendritic cells, platelets, and generic T cells",
          "Cell type proportions between conditions can be compared to identify stimulation-responsive populations",
          "The targets pipeline ensures full reproducibility of all analysis steps"
        ].map(t => new Paragraph({
          numbering: { reference: "bullet-summary", level: 0 },
          spacing: { after: 80 },
          children: [new TextRun({ text: t, size: 22, font: "Arial" })]
        })),

        // ── 6. SOFTWARE & REFERENCES ──
        new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("6. Software & References")] }),

        new Table({
          columnWidths: [3120, 6240],
          rows: [
            new TableRow({ tableHeader: true, children: [
              headerCell("Software", 3120), headerCell("Purpose", 6240)
            ]}),
            ...([
              ["R (v4.x)", "Statistical computing environment"],
              ["Seurat v5", "scRNA-seq data analysis framework"],
              ["Harmony", "Batch integration in PCA embedding space"],
              ["ggplot2", "Publication-quality figure generation"],
              ["targets", "Pipeline management and reproducibility"],
            ]).map(([k, v], i) => new TableRow({ children: [
              dataCell(k, 3120, i % 2 === 0), dataCell(v, 6240, i % 2 === 0)
            ]}))
          ]
        }),

        p("", { afterSpacing: 200 }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("References")] }),
        p("1. Hao Y, et al. (2024). Dictionary learning for integrative, multimodal and scalable single-cell analysis. Nature Biotechnology, 42:293\u2013304.", { size: 20 }),
        p("2. Korsunsky I, et al. (2019). Fast, sensitive and accurate integration of single-cell data with Harmony. Nature Methods, 16:1289\u20131296.", { size: 20 }),
        p("3. Landau WM (2021). The targets R package: a dynamic Make-like function-oriented pipeline toolkit for reproducibility and high-performance computing. Journal of Open Source Software, 6(57):2959.", { size: 20 }),
      ]
    }
  ]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(outFile, buffer);
  console.log(`Report saved to: ${outFile}`);
  console.log(`File size: ${(buffer.length / 1024).toFixed(1)} KB`);
});
