#' Annotate cell types based on canonical PBMC markers
annotate_cell_types <- function(obj) {
  markers <- c("CD3D", "CD3E", "CD4", "CD8A", "CD8B",
               "MS4A1", "CD79A", "GNLY", "NKG7",
               "CD14", "LYZ", "FCGR3A", "MS4A7",
               "FCER1A", "CST3", "PPBP")

  avg_exp <- AverageExpression(obj, features = markers, group.by = "seurat_clusters")
  avg_mat <- avg_exp$RNA

  # Assign cell types per cluster based on highest marker expression
  # Thresholds are for log-normalized expression values
  cluster_ids <- colnames(avg_mat)
  cell_type_map <- sapply(cluster_ids, function(cl) {
    exp <- avg_mat[, cl]
    if (exp["CD14"] > 1 & exp["LYZ"] > 1) return("CD14+ Monocytes")
    if (exp["FCGR3A"] > 1 & exp["MS4A7"] > 0.5) return("FCGR3A+ Monocytes")
    if (exp["MS4A1"] > 1 | exp["CD79A"] > 1) return("B cells")
    if (exp["GNLY"] > 1 & exp["NKG7"] > 1 & exp["CD3D"] < 0.5) return("NK cells")
    if (exp["CD8A"] > 1 & exp["CD3D"] > 0.5) return("CD8+ T cells")
    if (exp["CD3D"] > 0.5 & exp["CD4"] > 0) return("CD4+ T cells")
    if (exp["CD3D"] > 0.5) return("T cells")
    if (exp["FCER1A"] > 0.5 | exp["CST3"] > 1) return("Dendritic cells")
    if (exp["PPBP"] > 1) return("Platelets")
    return("Unknown")
  })

  names(cell_type_map) <- levels(obj)
  obj <- RenameIdents(obj, cell_type_map)
  obj$cell_type <- Idents(obj)
  obj
}
