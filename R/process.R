#' Merge two Seurat objects
merge_samples <- function(ctrl, stim) {
  merge(ctrl, y = stim, add.cell.ids = c("ctrl", "stim"), project = "pbmc")
}

#' Normalize, find variable features, scale, and run PCA
normalize_and_pca <- function(obj) {
  obj <- NormalizeData(obj)
  obj <- FindVariableFeatures(obj, selection.method = "vst", nfeatures = 2000)
  obj <- ScaleData(obj)
  obj <- RunPCA(obj, npcs = 30, verbose = FALSE)
  obj
}

#' Integrate with Harmony on condition
integrate_harmony <- function(obj) {
  obj <- RunHarmony(obj, group.by.vars = "condition", reduction.use = "pca",
                    dims.use = 1:30, verbose = FALSE)
  obj
}

#' Cluster and compute UMAP from harmony embeddings
cluster_cells <- function(obj) {
  obj <- FindNeighbors(obj, reduction = "harmony", dims = 1:20)
  obj <- FindClusters(obj, resolution = 0.5)
  obj <- RunUMAP(obj, reduction = "harmony", dims = 1:20)
  obj
}
