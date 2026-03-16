#' Nature publication theme
nature_theme <- function(base_size = 8) {
  theme_classic(base_size = base_size) %+replace%
    theme(
      axis.line = element_line(color = "black", linewidth = 0.5),
      axis.ticks = element_line(color = "black", linewidth = 0.5),
      axis.text = element_text(color = "black", size = base_size),
      axis.title = element_text(color = "black", size = base_size),
      plot.title = element_text(size = base_size + 1, hjust = 0.5),
      legend.text = element_text(size = base_size - 1),
      legend.title = element_text(size = base_size),
      strip.background = element_blank(),
      strip.text = element_text(size = base_size)
    )
}

#' Save figure as Nature-quality PNG
#' @param p ggplot object
#' @param filename filename (without path)
#' @param width width in inches (default 7 for full-width)
#' @param height height in inches (default 5)
save_figure <- function(p, filename, width = 7, height = 5) {
  path <- file.path("output", "figures", filename)
  ggsave(path, plot = p, width = width, height = height, dpi = 300, bg = "white")
  path
}
