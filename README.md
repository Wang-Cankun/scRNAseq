# scRNAseq: PBMC Control vs Stimulated Analysis

Single-cell RNA-seq analysis of human PBMCs comparing control and stimulated conditions using Seurat v5 with Harmony batch integration.

## Overview

This pipeline performs:

- Quality control and cell filtering
- Normalization and dimensionality reduction (PCA)
- Batch-effect correction across conditions (Harmony)
- Unsupervised clustering and UMAP visualization
- Cell type annotation using canonical PBMC markers
- Comparative visualization of cell type composition

## Repository Structure

```
.
├── _targets.R          # Pipeline definition (targets workflow)
├── R/
│   ├── load_data.R     # 10X data loading
│   ├── qc_filter.R     # QC metrics and cell filtering
│   ├── process.R       # Normalization, PCA, Harmony, clustering
│   ├── annotate.R      # Cell type annotation (marker-based)
│   ├── plot_theme.R    # Nature publication theme and figure export
│   ├── plot_qc.R       # QC violin and scatter plots
│   ├── plot_umap.R     # UMAP and feature plots
│   └── plot_markers.R  # Dot plot and cell type proportions
├── data/               # Raw 10X matrices (not tracked; see Data section)
├── output/
│   └── figures/        # Publication-quality figures (300 dpi PNG)
└── _targets/           # Pipeline cache (not tracked)
```

## Data

Raw feature-barcode matrices are not included in this repository due to size.

**To reproduce**, place the following 10X Cell Ranger output directories under `data/`:

```
data/
├── ctrl_raw_feature_bc_matrix/
│   ├── barcodes.tsv.gz
│   ├── features.tsv.gz
│   └── matrix.mtx.gz
└── stim_raw_feature_bc_matrix/
    ├── barcodes.tsv.gz
    ├── features.tsv.gz
    └── matrix.mtx.gz
```

## Methods

### Quality Control

Cells were filtered using the following thresholds:

| Metric | Threshold |
|--------|-----------|
| Min genes per cell | > 200 |
| Max genes per cell | < 5,000 |
| Max mitochondrial % | < 20% |

### Processing

1. **Normalization**: Log-normalization via `NormalizeData()`
2. **Feature selection**: Top 2,000 variable features (VST method)
3. **Scaling**: `ScaleData()` across all genes
4. **Dimensionality reduction**: PCA (30 components)
5. **Integration**: Harmony on condition (`group.by.vars = "condition"`)
6. **Clustering**: Shared nearest neighbor graph (20 Harmony dimensions), Louvain algorithm (resolution = 0.5)
7. **Visualization**: UMAP from Harmony embeddings (20 dimensions)

### Cell Type Annotation

Cell types were assigned per cluster based on average expression of canonical markers:

- **CD4+ T cells**: CD3D, CD4
- **CD8+ T cells**: CD3D, CD8A
- **B cells**: MS4A1, CD79A
- **NK cells**: GNLY, NKG7
- **CD14+ Monocytes**: CD14, LYZ
- **FCGR3A+ Monocytes**: FCGR3A, MS4A7
- **Dendritic cells**: FCER1A, CST3
- **Platelets**: PPBP

## Reproducing the Analysis

### Requirements

- R >= 4.3
- [Seurat](https://satijalab.org/seurat/) v5
- [harmony](https://github.com/immunogenomics/harmony)
- [targets](https://docs.ropensci.org/targets/)
- ggplot2, dplyr

### Run the pipeline

```r
# Install dependencies
install.packages(c("Seurat", "harmony", "targets", "ggplot2", "dplyr"))

# Execute the full pipeline
library(targets)
tar_make()
```

### Inspect results

```r
# View pipeline status
tar_visnetwork()

# Load any target
annotated <- tar_read(annotated)
```

## Figures

All figures are exported at 300 dpi in PNG format, styled for Nature publication standards.

| Figure | Description |
|--------|-------------|
| `01_qc_violin_ctrl.png` | QC violin plots (control) |
| `01_qc_violin_stim.png` | QC violin plots (stimulated) |
| `02_qc_scatter.png` | UMI count vs mitochondrial % |
| `03_umap_cluster.png` | UMAP colored by cluster |
| `04_umap_condition.png` | UMAP split by condition |
| `05_umap_celltype.png` | UMAP colored by cell type |
| `06_dotplot_markers.png` | Canonical marker dot plot |
| `07_celltype_proportions.png` | Cell type proportions per condition |
| `08_feature_plots.png` | Feature plots for key markers |

## License

MIT License. See [LICENSE](LICENSE) for details.
