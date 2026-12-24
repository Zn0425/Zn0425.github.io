// Lightweight editorial enhancements: reading progress bar, TOC spy, and Figure 1 metric toggle
(function () {
  // 1. Reading progress bar
  const bar = document.getElementById("readingProgress");
  if (bar) {
    const updateBar = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = pct.toFixed(1) + "%";
    };
    window.addEventListener("scroll", updateBar, { passive: true });
    updateBar();
  }

  // 2. Table of Contents active heading tracker
  const tocLinks = Array.from(document.querySelectorAll(".toc-list a"));
  if (tocLinks.length > 0) {
    const headings = tocLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const onScroll = () => {
      let currentId = headings[0]?.id;
      const offset = 130;
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= offset) {
          currentId = h.id;
        }
      }
      tocLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === "#" + currentId);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 3. Interactive metric switcher for Figure 1 (MFU vs Throughput vs Step Time)
  const pills = Array.from(document.querySelectorAll(".chart-pill"));
  const charts = Array.from(document.querySelectorAll("[data-chart-view]"));
  if (pills.length > 0 && charts.length > 0) {
    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const target = pill.getAttribute("data-target");
        pills.forEach((p) => p.classList.toggle("active", p === pill));
        charts.forEach((c) => {
          c.style.display = c.getAttribute("data-chart-view") === target ? "block" : "none";
        });
      });
    });
  }
})();
