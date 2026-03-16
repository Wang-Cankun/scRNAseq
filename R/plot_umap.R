#' UMAP colored by cluster
plot_umap_cluster <- function(obj) {
  DimPlot(obj, reduction = "umap", label = TRUE, label.size = 3) +
    nature_theme() +
    NoLegend() +
    ggtitle("Clusters")
}

#' UMAP colored by condition, split view
plot_umap_condition <- function(obj) {
  DimPlot(obj, reduction = "umap", group.by = "condition", split.by = "condition") +
    nature_theme() +
    ggtitle("Condition")
}

#' UMAP colored by cell type
plot_umap_celltype <- function(obj) {
  DimPlot(obj, reduction = "umap", group.by = "cell_type", label = TRUE, label.size = 3,
          repel = TRUE) +
    nature_theme() +
    ggtitle("Cell Types")
}

#' Feature plots for key markers
plot_feature_plots <- function(obj) {
  FeaturePlot(obj, features = c("CD3D", "MS4A1", "CD14", "NKG7"),
              ncol = 2, order = TRUE) &
    nature_theme()
}
