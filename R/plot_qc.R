#' QC violin plots for a single sample (pre-filter)
plot_qc_violin <- function(obj) {
  # Use & (patchwork operator) instead of + to apply theme to all panels
  p <- VlnPlot(obj, features = c("nFeature_RNA", "nCount_RNA", "percent.mt"),
                ncol = 3, pt.size = 0) &
    nature_theme()
  p
}

#' QC scatter plot: nCount vs percent.mt with filter cutoffs
plot_qc_scatter <- function(ctrl_obj, stim_obj) {
  meta_ctrl <- ctrl_obj@meta.data
  meta_ctrl$sample <- "ctrl"
  meta_stim <- stim_obj@meta.data
  meta_stim$sample <- "stim"
  meta <- rbind(meta_ctrl, meta_stim)

  ggplot(meta, aes(x = nCount_RNA, y = percent.mt, color = sample)) +
    geom_point(size = 0.1, alpha = 0.3) +
    geom_hline(yintercept = 20, linetype = "dashed", color = "red") +
    scale_x_log10() +
    labs(x = "Total UMI counts", y = "Mitochondrial %", color = "Sample") +
    nature_theme() +
    theme(legend.position = "right")
}
