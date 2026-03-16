#' Load a 10X sample and create Seurat object
#' @param data_dir path to raw_feature_bc_matrix directory
#' @param condition label for condition metadata ("ctrl" or "stim")
load_sample <- function(data_dir, condition) {
  counts <- Read10X(data.dir = data_dir)
  obj <- CreateSeuratObject(counts = counts, project = condition, min.cells = 3, min.features = 200)
  obj$condition <- condition
  obj
}
