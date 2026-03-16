#' Dot plot of canonical markers across clusters
plot_dotplot_markers <- function(obj) {
  markers <- c("CD3D", "CD3E", "CD4", "CD8A", "CD8B",
               "MS4A1", "CD79A", "GNLY", "NKG7",
               "CD14", "LYZ", "FCGR3A", "MS4A7",
               "FCER1A", "CST3", "PPBP")
  DotPlot(obj, features = markers, group.by = "cell_type") +
    nature_theme() +
    theme(axis.text.x = element_text(angle = 45, hjust = 1)) +
    ggtitle("Canonical Markers")
}

#' Bar plot of cell type proportions per condition
plot_celltype_proportions <- function(obj) {
  meta <- obj@meta.data
  props <- meta %>%
    group_by(condition, cell_type) %>%
    summarise(n = n(), .groups = "drop") %>%
    group_by(condition) %>%
    mutate(prop = n / sum(n))

  ggplot(props, aes(x = condition, y = prop, fill = cell_type)) +
    geom_col(position = "fill", width = 0.7) +
    labs(x = "Condition", y = "Proportion", fill = "Cell Type") +
    nature_theme() +
    theme(legend.position = "right")
}
