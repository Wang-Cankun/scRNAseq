#' Add QC metrics to Seurat object
add_qc_metrics <- function(obj) {
  obj[["percent.mt"]] <- PercentageFeatureSet(obj, pattern = "^MT-")
  obj
}

#' Filter cells based on QC thresholds
filter_cells <- function(obj) {
  subset(obj,
    subset = nFeature_RNA > 200 & nFeature_RNA < 5000 & percent.mt < 20
  )
}
