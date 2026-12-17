(() => {
  "use strict";

  const works = window.PORTFOLIO_WORKS || [];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     輔助函式：Toast 提示與全域狀態
     ======================================================================== */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  /* ========================================================================
     1. 行動版漢堡選單 (Mobile 390px)
     ======================================================================== */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  /* ========================================================================
     2. IntersectionObserver：滾動進場 & 導覽列高亮
     ======================================================================== */
  const revealItems = document.querySelectorAll("[data-reveal]");
  if (!reducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  const navLinks = document.querySelectorAll(".nav-link[data-section]");
  const journeySteps = document.querySelectorAll(".journey-steps li");
  const sectionMap = ["hero", "gallery", "tech-lab", "resume", "contact"];

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.section === id);
          });
          const stepIndexMap = { hero: 0, gallery: 1, "tech-lab": 3, resume: 4, contact: 5 };
          const activeStepIdx = stepIndexMap[id];
          if (activeStepIdx !== undefined) {
            journeySteps.forEach((li, idx) => li.classList.toggle("is-current", idx === activeStepIdx));
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px" }
    );

    sectionMap.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) sectionObserver.observe(sec);
    });
  }

  /* ========================================================================
     3. Hero 原生 HTML5 Canvas 互動粒子背景
     ======================================================================== */
  const heroCanvas = document.getElementById("hero-canvas");
  const canvasModeBtn = document.getElementById("canvas-mode-btn");
  let heroMode = "constellation"; // "constellation" | "orbit"

  function getPrimaryHue() {
    return getComputedStyle(document.documentElement).getPropertyValue("--primary-hue").trim() || "245";
  }

  if (heroCanvas && !reducedMotion) {
    const ctx = heroCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999 };
    const particles = [];

    function resizeHeroCanvas() {
      const rect = heroCanvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      heroCanvas.width = width * dpr;
      heroCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 768 ? 28 : 56;
      particles.length = 0;
      for (let i = 0; i < targetCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
          r: Math.random() * 2 + 1.2
        });
      }
    }

    resizeHeroCanvas();
    window.addEventListener("resize", resizeHeroCanvas);

    window.addEventListener("pointermove", (e) => {
      const rect = heroCanvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });

    function animateHero() {
      ctx.clearRect(0, 0, width, height);
      const hue = getPrimaryHue();

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (heroMode === "orbit") {
          const dx = (pointer.x > 0 ? pointer.x : width * 0.5) - p.x;
          const dy = (pointer.y > 0 ? pointer.y : height * 0.5) - p.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < 260) {
            p.vx += (dy / dist) * 0.03;
            p.vy -= (dx / dist) * 0.03;
          }
          p.vx *= 0.985;
          p.vy *= 0.985;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${hue}, 80%, 72%, 0.7)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const d = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `hsla(${hue}, 80%, 72%, ${(1 - d / 130) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateHero);
    }

    requestAnimationFrame(animateHero);

    if (canvasModeBtn) {
      canvasModeBtn.addEventListener("click", () => {
        heroMode = heroMode === "constellation" ? "orbit" : "constellation";
        canvasModeBtn.textContent = heroMode === "constellation" ? "粒子場域：星網" : "粒子場域：渦流磁場";
        showToast(`已切換為「${heroMode === "constellation" ? "星網連線" : "渦流磁場"}」粒子互動模式`);
      });
    }
  }

  /* ========================================================================
     4. 作品展間渲染、分類篩選與 3 次內進入詳細 Modal
     ======================================================================== */
  const galleryGrid = document.getElementById("gallery-grid");
  const filterTabs = document.querySelectorAll(".filter-tab[data-filter]");
  const countPill = document.getElementById("gallery-count-pill");
  let currentFilter = "all";
  let filteredWorks = [...works];

  function renderGallery(filter) {
    if (!galleryGrid) return;
    currentFilter = filter;
    filteredWorks = filter === "all" ? [...works] : works.filter((w) => w.category === filter);

    if (countPill) {
      countPill.textContent = `目前顯示：${filteredWorks.length} / ${works.length} 件作品`;
    }

    galleryGrid.innerHTML = filteredWorks
      .map(
        (work) => `
      <article class="work-card" data-work-id="${work.id}">
        <div class="work-card-media${work.isPortrait ? " is-portrait" : ""}">
          <img src="${work.image}" alt="${work.title} — ${work.medium}" loading="lazy" />
          <div class="work-card-badges">
            <span class="badge-pill">${work.categoryLabel}</span>
            ${
              work.supportsCompare
                ? '<span class="badge-pill badge-interactive">⇄ 組合作 · 滑桿比對</span>'
                : work.series && work.series.includes("組合作")
                  ? '<span class="badge-pill badge-interactive">❖ 四聯組合作</span>'
                  : work.isPortrait
                    ? '<span class="badge-pill">直式作品</span>'
                    : ""
            }
          </div>
        </div>
        <div class="work-card-body">
          <span class="work-card-medium">${work.medium}</span>
          <h3 class="work-card-title">${work.title}</h3>
          <p class="work-card-excerpt">${work.excerpt}</p>
          <div class="work-card-footer">
            <button type="button" class="btn btn-secondary btn-sm work-open-btn" data-open-work="${work.id}">
              <span>進入展間詳情</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderGallery(tab.dataset.filter);
    });
  });

  renderGallery("all");

  /* ========================================================================
     5. 沉浸式專案詳細 Modal (放大、系列切換、雙聯滑桿比對、鍵盤操作)
     ======================================================================== */
  const modal = document.getElementById("work-modal");
  const modalPanel = modal?.querySelector(".modal-panel");
  const modalTitle = document.getElementById("modal-title");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const modalCategory = document.getElementById("modal-category");
  const modalIndex = document.getElementById("modal-index");
  const modalImg = document.getElementById("modal-img");
  const modalMedium = document.getElementById("modal-medium");
  const modalSeries = document.getElementById("modal-series");
  const modalSource = document.getElementById("modal-source");
  const modalDesc = document.getElementById("modal-description");
  const modalThinking = document.getElementById("modal-thinking");
  const modalTags = document.getElementById("modal-tags");
  const stageModePills = document.getElementById("stage-mode-pills");
  const stageSingleView = document.getElementById("stage-single-view");
  const stageCompareView = document.getElementById("stage-compare-view");
  const toggleZoomBtn = document.getElementById("toggle-zoom-btn");
  const compareSlider = document.getElementById("compare-slider");
  const compareOverlay = document.getElementById("compare-overlay");
  const compareDivider = document.getElementById("compare-divider");

  let activeWorkId = null;
  let lastFocusedTrigger = null;

  function setComparePosition(pct) {
    if (!compareOverlay || !compareDivider) return;
    compareOverlay.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    compareDivider.style.left = `${pct}%`;
  }

  if (compareSlider) {
    compareSlider.addEventListener("input", (e) => {
      setComparePosition(Number(e.target.value));
    });
  }

  function setZoom(zoomed) {
    if (!stageSingleView || !toggleZoomBtn) return;
    stageSingleView.classList.toggle("is-zoomed", zoomed);
    toggleZoomBtn.setAttribute("aria-pressed", String(zoomed));
    toggleZoomBtn.classList.toggle("is-active", zoomed);
    toggleZoomBtn.textContent = zoomed ? "🔍 還原適應大小" : "🔍 細節放大檢視";
  }

  if (toggleZoomBtn) {
    toggleZoomBtn.addEventListener("click", () => {
      const zoomed = !stageSingleView.classList.contains("is-zoomed");
      setZoom(zoomed);
    });
  }

  if (stageSingleView) {
    stageSingleView.addEventListener("click", () => {
      if (stageSingleView.classList.contains("is-zoomed")) {
        setZoom(false);
      }
    });
  }

  function switchStageMode(mode) {
    if (!stageSingleView || !stageCompareView || !toggleZoomBtn) return;
    const isCompare = mode === "compare";
    stageSingleView.hidden = isCompare;
    stageCompareView.hidden = !isCompare;
    stageSingleView.style.display = isCompare ? "none" : "";
    stageCompareView.style.display = isCompare ? "" : "none";
    toggleZoomBtn.hidden = isCompare;
    if (isCompare) setComparePosition(Number(compareSlider?.value || 50));

    stageModePills.querySelectorAll("[data-stage-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.stageMode === mode);
    });
  }

  function openWorkModal(workId, preferCompare = false) {
    const work = works.find((w) => w.id === workId);
    if (!work || !modal) return;

    activeWorkId = workId;
    lastFocusedTrigger = document.activeElement;
    setZoom(false);

    const listForIndex = filteredWorks.some((w) => w.id === workId) ? filteredWorks : works;
    const idx = listForIndex.findIndex((w) => w.id === workId);

    modalCategory.textContent = work.categoryLabel;
    modalIndex.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(listForIndex.length).padStart(2, "0")}`;
    modalTitle.textContent = work.title;
    modalSubtitle.textContent = work.subtitle;
    modalImg.src = work.image;
    modalImg.alt = `${work.title} — ${work.medium}`;
    modalMedium.textContent = work.medium;
    modalSeries.textContent = work.series;
    modalSource.textContent = work.sourceFile;
    modalDesc.textContent = work.description;
    modalThinking.textContent = work.thinking;
    modalTags.innerHTML = work.tags.map((tag) => `<span>#${tag}</span>`).join("");

    // 建立舞台切換按鈕（原圖檢視 / 雙聯滑桿比對 / 同系列快速切換）
    const pills = [];
    pills.push(`<button type="button" class="chip-btn is-active" data-stage-mode="single">高解析原圖</button>`);
    if (work.supportsCompare) {
      pills.push(`<button type="button" class="chip-btn" data-stage-mode="compare">⇄ 雙聯滑桿比對</button>`);
    }
    if (work.relatedIds?.length) {
      work.relatedIds.forEach((relId) => {
        const rel = works.find((w) => w.id === relId);
        if (rel) {
          const shortTitle = rel.title.replace("櫻花・", "").replace("雪豹・", "");
          pills.push(`<button type="button" class="chip-btn" data-jump-work="${rel.id}">切換：${shortTitle}</button>`);
        }
      });
    }
    stageModePills.innerHTML = pills.join("");

    stageModePills.querySelectorAll("[data-stage-mode]").forEach((btn) => {
      btn.addEventListener("click", () => switchStageMode(btn.dataset.stageMode));
    });
    stageModePills.querySelectorAll("[data-jump-work]").forEach((btn) => {
      btn.addEventListener("click", () => openWorkModal(btn.dataset.jumpWork));
    });

    switchStageMode(preferCompare && work.supportsCompare ? "compare" : "single");

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalPanel?.focus();
  }

  function closeWorkModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  function stepModal(delta) {
    const pool = filteredWorks.length ? filteredWorks : works;
    const currentIdx = pool.findIndex((w) => w.id === activeWorkId);
    const nextIdx = (currentIdx + delta + pool.length) % pool.length;
    openWorkModal(pool[nextIdx].id);
  }

  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open-work]");
    if (openBtn) {
      openWorkModal(openBtn.dataset.openWork);
      return;
    }
    if (e.target.closest("[data-close-modal]") || e.target.closest("#modal-close")) {
      closeWorkModal();
    }
  });

  document.getElementById("open-comparison-shortcut")?.addEventListener("click", () => {
    openWorkModal("blossom-kimono-diptych", true);
  });

  document.getElementById("journey-detail-trigger")?.addEventListener("click", (e) => {
    e.preventDefault();
    openWorkModal("blossom-kimono-diptych", true);
  });

  document.getElementById("modal-prev")?.addEventListener("click", () => stepModal(-1));
  document.getElementById("modal-next")?.addEventListener("click", () => stepModal(1));

  document.addEventListener("keydown", (e) => {
    if (!modal || modal.hidden) return;
    if (e.key === "Escape") closeWorkModal();
    if (e.key === "ArrowLeft") stepModal(-1);
    if (e.key === "ArrowRight") stepModal(1);
  });

  /* ========================================================================
     6. 原生技術展示實驗室 (OKLCH 調色盤 + Fluid Typography + Canvas 生成)
     ======================================================================== */
  // 6A. OKLCH 色彩調校
  const hueSlider = document.getElementById("oklch-hue-slider");
  const hueValueEl = document.getElementById("oklch-hue-value");
  const primaryTokenText = document.getElementById("primary-token-text");
  const presetDots = document.querySelectorAll(".preset-dot[data-hue]");

  function applyPrimaryHue(hue) {
    const cleanHue = Math.max(0, Math.min(360, Number(hue)));
    document.documentElement.style.setProperty("--primary-hue", cleanHue);
    if (hueSlider) hueSlider.value = cleanHue;
    if (hueValueEl) hueValueEl.textContent = `${cleanHue}°`;
    if (primaryTokenText) primaryTokenText.textContent = `oklch(72% 0.15 ${cleanHue})`;
    presetDots.forEach((dot) => {
      dot.classList.toggle("is-active", Number(dot.dataset.hue) === cleanHue);
    });
  }

  hueSlider?.addEventListener("input", (e) => applyPrimaryHue(e.target.value));
  presetDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      applyPrimaryHue(dot.dataset.hue);
      showToast(`OKLCH 主色相已切換至 ${dot.dataset.hue}°`);
    });
  });

  // 6B. Fluid Typography 模擬器
  const vwSlider = document.getElementById("fluid-vw-slider");
  const vwValueEl = document.getElementById("fluid-vw-value");
  const vwPresets = document.querySelectorAll("[data-vw]");
  const sampleH1 = document.getElementById("fluid-sample-h1");
  const calcH1 = document.getElementById("calc-h1");
  const calcH2 = document.getElementById("calc-h2");
  const calcH3 = document.getElementById("calc-h3");
  const calcBody = document.getElementById("calc-body");

  function clampVal(minRem, vwCoeff, maxRem, vwPx) {
    const minPx = minRem * 16;
    const maxPx = maxRem * 16;
    const prefPx = (vwCoeff / 100) * vwPx;
    return Math.min(maxPx, Math.max(minPx, prefPx));
  }

  function updateFluidPreview(vwPx) {
    const w = Number(vwPx);
    if (vwSlider) vwSlider.value = w;
    if (vwValueEl) vwValueEl.textContent = `${w}px`;

    const h1Px = clampVal(2.5, 5, 4.5, w);
    const h2Px = clampVal(1.8, 3, 3, w);
    const h3Px = clampVal(1.25, 2, 1.75, w);
    const bodyPx = clampVal(1, 1.2, 1.125, w);

    if (calcH1) calcH1.textContent = `${h1Px.toFixed(1)}px`;
    if (calcH2) calcH2.textContent = `${h2Px.toFixed(1)}px`;
    if (calcH3) calcH3.textContent = `${h3Px.toFixed(1)}px`;
    if (calcBody) calcBody.textContent = `${bodyPx.toFixed(1)}px`;
    if (sampleH1) sampleH1.style.fontSize = `${Math.min(h1Px, 52)}px`;

    vwPresets.forEach((btn) => btn.classList.toggle("is-active", Number(btn.dataset.vw) === w));
  }

  vwSlider?.addEventListener("input", (e) => updateFluidPreview(e.target.value));
  vwPresets.forEach((btn) => btn.addEventListener("click", () => updateFluidPreview(btn.dataset.vw)));
  updateFluidPreview(1440);

  document.getElementById("state-test-btn")?.addEventListener("click", () => {
    showToast("互動狀態驗證：Hover 強調色 + Active 0.98 縮放 + Focus 外框");
  });

  // 6C. 原生 Canvas 創作轉譯實驗室 (網版半調點陣 vs 有機波紋等高線)
  const genCanvas = document.getElementById("generative-canvas");
  const genModeBtns = document.querySelectorAll("[data-gen-mode]");
  const genDensitySlider = document.getElementById("gen-density-slider");
  const genDensityVal = document.getElementById("gen-density-val");
  let genMode = "halftone";
  let genDensity = 18;

  if (genCanvas) {
    const gctx = genCanvas.getContext("2d");
    const gMouse = { x: genCanvas.width * 0.5, y: genCanvas.height * 0.5 };
    let tick = 0;

    genCanvas.addEventListener("pointermove", (e) => {
      const rect = genCanvas.getBoundingClientRect();
      gMouse.x = ((e.clientX - rect.left) / rect.width) * genCanvas.width;
      gMouse.y = ((e.clientY - rect.top) / rect.height) * genCanvas.height;
    });

    genModeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        genMode = btn.dataset.genMode;
        genModeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      });
    });

    genDensitySlider?.addEventListener("input", (e) => {
      genDensity = Number(e.target.value);
      if (genDensityVal) genDensityVal.textContent = genDensity;
    });

    function drawGenerativeLab() {
      const w = genCanvas.width;
      const h = genCanvas.height;
      const hue = getPrimaryHue();
      gctx.fillStyle = "rgba(18, 23, 34, 0.92)";
      gctx.fillRect(0, 0, w, h);

      if (genMode === "halftone") {
        // 靈感自《雪豹四重奏》網版半調網點
        const step = Math.max(12, 36 - genDensity);
        for (let y = step / 2; y < h; y += step) {
          for (let x = step / 2; x < w; x += step) {
            const dist = Math.hypot(x - gMouse.x, y - gMouse.y);
            const wave = Math.sin(dist * 0.03 - tick * 0.05) * 0.5 + 0.5;
            const influence = Math.max(0, 1 - dist / 220);
            const radius = Math.max(1.2, (step * 0.36) * (0.25 + influence * 0.85 + wave * 0.2));
            gctx.beginPath();
            gctx.arc(x, y, radius, 0, Math.PI * 2);
            gctx.fillStyle = `hsla(${Number(hue) + influence * 35}, 82%, ${55 + influence * 25}%, ${0.35 + influence * 0.6})`;
            gctx.fill();
          }
        }
      } else {
        // 靈感自《有機線條與波紋》等高線流場
        const lines = genDensity;
        for (let i = 0; i < lines; i++) {
          const baseY = ((i + 1) / (lines + 1)) * h;
          gctx.beginPath();
          for (let x = 0; x <= w; x += 12) {
            const dist = Math.hypot(x - gMouse.x, baseY - gMouse.y);
            const pull = Math.exp(-(dist * dist) / 14000) * 48;
            const y =
              baseY +
              Math.sin(x * 0.018 + tick * 0.035 + i * 0.45) * 14 +
              (baseY < gMouse.y ? -pull : pull);
            if (x === 0) gctx.moveTo(x, y);
            else gctx.lineTo(x, y);
          }
          gctx.strokeStyle = `hsla(${hue}, 78%, 70%, ${0.28 + (i / lines) * 0.5})`;
          gctx.lineWidth = 1.6;
          gctx.stroke();
        }
      }

      if (!reducedMotion) {
        tick += 1;
        requestAnimationFrame(drawGenerativeLab);
      }
    }

    drawGenerativeLab();
  }

  /* ========================================================================
     7. 動態履歷時序與技能矩陣篩選
     ======================================================================== */
  const timelineTrack = document.getElementById("timeline-track");
  const timelineNodes = document.querySelectorAll(".timeline-node");
  let activeMilestone = 0;

  function selectMilestone(idx) {
    if (!timelineNodes.length) return;
    activeMilestone = Math.max(0, Math.min(timelineNodes.length - 1, idx));
    timelineNodes.forEach((node, i) => {
      node.classList.toggle("is-selected", i === activeMilestone);
    });
    timelineNodes[activeMilestone].scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest", inline: "center" });
  }

  timelineNodes.forEach((node, idx) => {
    node.addEventListener("click", () => selectMilestone(idx));
    node.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectMilestone(idx);
      }
    });
  });

  document.getElementById("timeline-prev")?.addEventListener("click", () => selectMilestone(activeMilestone - 1));
  document.getElementById("timeline-next")?.addEventListener("click", () => selectMilestone(activeMilestone + 1));

  // 技能篩選
  const skillFilterBtns = document.querySelectorAll("[data-skill-cat]");
  const skillItems = document.querySelectorAll(".skill-item[data-cat]");

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.skillCat;
      skillFilterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      skillItems.forEach((item) => {
        item.hidden = cat !== "all" && item.dataset.cat !== cat;
      });
    });
  });

  /* ========================================================================
     8. 聯絡表單互動與一鍵複製 Email
     ======================================================================== */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  copyEmailBtn?.addEventListener("click", async () => {
    const text = copyEmailBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      showToast(`已複製聯絡信箱：${text}`);
    } catch {
      showToast(`聯絡信箱：${text}`);
    }
  });

  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name")?.value.trim();
    const email = document.getElementById("sender-email")?.value.trim();
    const message = document.getElementById("sender-message")?.value.trim();

    if (!name || !email || !message) {
      if (formFeedback) {
        formFeedback.style.color = "oklch(75% 0.16 25)";
        formFeedback.textContent = "請填寫稱呼、信箱與訊息內容後再送出。";
      }
      return;
    }

    if (formFeedback) {
      formFeedback.style.color = "var(--success)";
      formFeedback.textContent = `感謝 ${name}！訊息已於前端 Demo 模擬送出，如需聯繫駱亭羽請來信 b29013922@gmail.com。`;
    }
    showToast("Demo 訊息送出成功！");
    contactForm.reset();
  });
})();
