library(targets)

tar_option_set(packages = c("Seurat", "harmony", "ggplot2", "dplyr"))

tar_source("R/")

list(
  # Load data
  tar_target(raw_ctrl, load_sample("data/ctrl_raw_feature_bc_matrix", "ctrl")),
  tar_target(raw_stim, load_sample("data/stim_raw_feature_bc_matrix", "stim")),

  # QC metrics
  tar_target(qc_ctrl, add_qc_metrics(raw_ctrl)),
  tar_target(qc_stim, add_qc_metrics(raw_stim)),

  # Filter
  tar_target(filtered_ctrl, filter_cells(qc_ctrl)),
  tar_target(filtered_stim, filter_cells(qc_stim)),

  # QC figures (pre-filter)
  tar_target(fig_qc_violin_ctrl, save_figure(plot_qc_violin(qc_ctrl), "01_qc_violin_ctrl.png")),
  tar_target(fig_qc_violin_stim, save_figure(plot_qc_violin(qc_stim), "01_qc_violin_stim.png")),
  tar_target(fig_qc_scatter, save_figure(plot_qc_scatter(qc_ctrl, qc_stim), "02_qc_scatter.png")),

  # Process
  tar_target(merged, merge_samples(filtered_ctrl, filtered_stim)),
  tar_target(normalized, normalize_and_pca(merged)),
  tar_target(integrated, integrate_harmony(normalized)),
  tar_target(clustered, cluster_cells(integrated)),

  # Annotate
  tar_target(annotated, annotate_cell_types(clustered)),

  # Figures: UMAP and analysis
  tar_target(fig_umap_cluster, save_figure(plot_umap_cluster(annotated), "03_umap_cluster.png")),
  tar_target(fig_umap_condition, save_figure(plot_umap_condition(annotated), "04_umap_condition.png")),
  tar_target(fig_umap_celltype, save_figure(plot_umap_celltype(annotated), "05_umap_celltype.png")),
  tar_target(fig_dotplot, save_figure(plot_dotplot_markers(annotated), "06_dotplot_markers.png", width = 7, height = 5)),
  tar_target(fig_proportions, save_figure(plot_celltype_proportions(annotated), "07_celltype_proportions.png", width = 3.5, height = 5)),
  tar_target(fig_features, save_figure(plot_feature_plots(annotated), "08_feature_plots.png", width = 7, height = 7))
)
