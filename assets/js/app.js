/**
 * Simgem Lokantası - Ortak Etkileşim & Sayfa Mantığı
 */

(function () {
  "use strict";

  const DATA = window.SIMGEM_DATA;

  // Yardımcı: Ayın gününü biçimlendir ("3 Aralık 2026")
  function formatMonthDay(day) {
    const m = DATA.activeMonth;
    return `${day} ${m.monthName} ${m.year}`;
  }

  // 1. Mobil Navigasyon Çekmecesi
  function initMobileNav() {
    const toggleBtn = document.getElementById("mobileMenuToggle");
    const drawer = document.getElementById("mobileNavDrawer");
    const closeBtn = document.getElementById("mobileNavClose");
    const backdrop = document.getElementById("mobileNavBackdrop");

    if (!toggleBtn || !drawer) return;

    function openDrawer() {
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    toggleBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        closeDrawer();
      }
    });
  }

  // 2. Canlı Çalışma Saati Kontrolü (07:00 – 16:30, Pazar Kapalı)
  function initLiveOpenStatus() {
    const statusPills = document.querySelectorAll("[data-live-status]");
    if (!statusPills.length || !DATA) return;

    const now = new Date();
    const dayIndex = now.getDay(); // 0 = Pazar, 1 = Pazartesi ...
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const todaySchedule = DATA.business.hours.find(
      (h) => h.dayIndex === dayIndex
    );

    if (!todaySchedule) return;

    let isOpen = false;
    let statusText = "Pazar Günleri Kapalı";

    if (!todaySchedule.closed && todaySchedule.open && todaySchedule.close) {
      const [openH, openM] = todaySchedule.open.split(":").map(Number);
      const [closeH, closeM] = todaySchedule.close.split(":").map(Number);
      const openMinutes = openH * 60 + openM;
      const closeMinutes = closeH * 60 + closeM;

      isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;
      statusText = isOpen
        ? `Şu An Açık (${todaySchedule.open} – ${todaySchedule.close})`
        : `Şu An Kapalı (${todaySchedule.open} – ${todaySchedule.close})`;
    }

    statusPills.forEach((pill) => {
      pill.classList.toggle("is-closed", !isOpen);
      const label = pill.querySelector("[data-status-text]");
      if (label) {
        label.textContent = statusText;
      }
    });

    // İletişim sayfasındaki bugünün saat satırını vurgula
    const hourRows = document.querySelectorAll("[data-hour-day]");
    hourRows.forEach((row) => {
      if (Number(row.dataset.hourDay) === dayIndex) {
        row.classList.add("is-today-row");
      }
    });
  }

  // 3. Ana Sayfa - Bugünün Tabldot Önizleme Şeridi
  function initHomeTodayPreview() {
    const previewContainer = document.getElementById("homeTodayPreview");
    if (!previewContainer || !DATA) return;

    const today = new Date().getDate();
    let entry = DATA.monthlyMenu.find((m) => m.day === today);
    if (!entry || entry.closed) {
      entry = DATA.monthlyMenu.find((m) => !m.closed) || DATA.monthlyMenu[0];
    }

    const todayLabel = document.getElementById("homeTodayDateLabel");
    if (todayLabel) {
      const isSunday = new Date().getDay() === 0;
      todayLabel.textContent = isSunday
        ? `Pazartesi Günü Menüsü (${formatMonthDay(entry.day)})`
        : `${formatMonthDay(entry.day)} ${entry.weekday} Menüsü`;
    }

    const slots = [
      { label: "1. Kap · Çorba Çeşidi", title: entry.soup, img: "assets/images/corba-sample.svg" },
      { label: "2. Kap · Yardımcı Yemek", title: entry.side, img: "assets/images/hero-tabldot.svg" },
      { label: "3. Kap · Ana Yemek", title: entry.main, img: "assets/images/anayemek-sample.svg" },
      { label: "4. Kap · Tamamlayıcı", title: entry.extra, img: "assets/images/tatli-sample.svg" }
    ];

    previewContainer.innerHTML = slots
      .map(
        (slot) => `
        <article class="dish-card">
          <div class="dish-image-wrap">
            <img src="${slot.img}" alt="${slot.title}" loading="lazy" />
            <span class="dish-category-badge">${slot.label}</span>
          </div>
          <div class="dish-body">
            <h3 class="dish-title">${slot.title}</h3>
            <p class="dish-desc">Sabah 07:00 – 16:30 arası Simgem Lokantası mutfağında günlük taze hazırlanır.</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  // 4. Günlük Menü Sayfası - Modern Gün Seçici Şeridi & Kategori Filtresi
  function initDailyMenuPage() {
    const grid = document.getElementById("dailyMenuGrid");
    if (!grid || !DATA) return;

    const filterBtns = document.querySelectorAll("[data-filter-cat]");
    const dayPillsContainer = document.getElementById("dailyDayPills");
    const featuredDayEl = document.getElementById("dailyFeaturedDay");
    const prevDayBtn = document.getElementById("prevDayBtn");
    const nextDayBtn = document.getElementById("nextDayBtn");
    const todayDayBtn = document.getElementById("todayDayBtn");
    const activeDayLabel = document.getElementById("selectedDayHeading");

    let activeCategory = "all";
    const todayDate = new Date().getDate();
    const defaultDay =
      DATA.monthlyMenu.find((m) => m.day === todayDate)?.day ||
      DATA.monthlyMenu[0].day;
    let selectedDay = defaultDay;

    function triggerButtonPulse(btn) {
      if (!btn) return;
      btn.classList.remove("is-clicked");
      void btn.offsetWidth;
      btn.classList.add("is-clicked");
    }

    function updateNavButtonStates() {
      const currentIndex = DATA.monthlyMenu.findIndex((m) => m.day === selectedDay);
      if (prevDayBtn) prevDayBtn.disabled = currentIndex <= 0;
      if (nextDayBtn) nextDayBtn.disabled = currentIndex >= DATA.monthlyMenu.length - 1;
      if (todayDayBtn) {
        todayDayBtn.classList.toggle("is-current-today", selectedDay === defaultDay);
      }
    }

    function updateFeaturedDayBanner(dayNum, direction) {
      if (!featuredDayEl) return;
      const entry =
        DATA.monthlyMenu.find((m) => m.day === Number(dayNum)) ||
        DATA.monthlyMenu[0];

      if (activeDayLabel) {
        activeDayLabel.textContent = `${formatMonthDay(entry.day)} · ${entry.weekday}`;
      }

      const animClass =
        direction === "next"
          ? "featured-day-anim-next"
          : direction === "prev"
          ? "featured-day-anim-prev"
          : "featured-day-anim-fade";

      if (entry.closed) {
        featuredDayEl.innerHTML = `
          <div class="closed-day-notice ${animClass}">
            <span class="closed-badge" style="margin-bottom:10px;">İşletmemiz Kapalı</span>
            <h3>${formatMonthDay(entry.day)} Pazar — Hizmet Verilmemektedir</h3>
            <p style="color:var(--text-muted); max-width:520px; margin:0 auto;">
              Simgem Lokantası Pazar günleri kapalıdır. Pazartesi – Cumartesi günleri 07:00 – 16:30 saatleri arasında
              sabah 4 çeşit taze çorba ve günlük tabldot menümüzle hizmetinizdeyiz.
            </p>
          </div>
        `;
        return;
      }

      featuredDayEl.innerHTML = `
        <div class="package-card featured ${animClass}">
          <span class="package-tag">${formatMonthDay(entry.day)}</span>
          <h3>Günün 4 Kap Tabldot Menüsü (${entry.weekday})</h3>
          <p class="package-subtitle">Sabah 07:00'den itibaren 4 çeşit taze çorba ile günlük servis:</p>
          <ul class="package-list">
            <li><span><strong>1. Kap · Çorba Çeşidi:</strong> ${entry.soup}</span></li>
            <li><span><strong>2. Kap · Yardımcı Yemek:</strong> ${entry.side}</span></li>
            <li><span><strong>3. Kap · Ana Yemek:</strong> ${entry.main}</span></li>
            <li><span><strong>4. Kap · Tamamlayıcı:</strong> ${entry.extra}</span></li>
          </ul>
          <div class="package-footer">
            <span class="package-note">Çalışma Saatleri: 07:00 – 16:30</span>
            <a href="${DATA.business.phoneHref}" class="btn btn-primary btn-sm">Sipariş &amp; Bilgi: ${DATA.business.phoneDisplay}</a>
          </div>
        </div>
      `;
    }

    function buildDayPills() {
      if (!dayPillsContainer) return;

      dayPillsContainer.innerHTML = DATA.monthlyMenu
        .map((m) => {
          const isActive = m.day === selectedDay;
          const isToday = m.day === todayDate;
          const shortWeekday = m.weekday.slice(0, 3);
          return `
            <button
              type="button"
              class="day-pill-btn ${isActive ? "active" : ""} ${m.closed ? "is-closed-day" : ""}"
              data-day-pill="${m.day}"
              aria-pressed="${isActive}"
            >
              ${isToday ? '<span class="day-pill-today-dot" title="Bugün"></span>' : ""}
              <span class="day-pill-num">${m.day}</span>
              <span class="day-pill-month">${DATA.activeMonth.monthShort}</span>
              <span class="day-pill-weekday">${m.closed ? "Kapalı" : shortWeekday}</span>
            </button>
          `;
        })
        .join("");

      const pillBtns = dayPillsContainer.querySelectorAll("[data-day-pill]");
      pillBtns.forEach((btn) => {
        btn.addEventListener("click", function () {
          const nextDay = Number(btn.dataset.dayPill);
          if (nextDay === selectedDay) return;
          const direction = nextDay > selectedDay ? "next" : "prev";
          selectDay(nextDay, direction);
        });
      });
    }

    function syncDayPills() {
      if (!dayPillsContainer) return;
      const pillBtns = dayPillsContainer.querySelectorAll("[data-day-pill]");
      pillBtns.forEach((btn) => {
        const isActive = Number(btn.dataset.dayPill) === selectedDay;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      const activeBtn = dayPillsContainer.querySelector(".day-pill-btn.active");
      if (activeBtn) {
        activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    }

    function selectDay(dayNum, direction) {
      selectedDay = dayNum;
      syncDayPills();
      updateNavButtonStates();
      updateFeaturedDayBanner(selectedDay, direction);
    }

    if (prevDayBtn) {
      prevDayBtn.addEventListener("click", function () {
        const idx = DATA.monthlyMenu.findIndex((m) => m.day === selectedDay);
        if (idx > 0) {
          triggerButtonPulse(prevDayBtn);
          selectDay(DATA.monthlyMenu[idx - 1].day, "prev");
        }
      });
    }

    if (nextDayBtn) {
      nextDayBtn.addEventListener("click", function () {
        const idx = DATA.monthlyMenu.findIndex((m) => m.day === selectedDay);
        if (idx < DATA.monthlyMenu.length - 1) {
          triggerButtonPulse(nextDayBtn);
          selectDay(DATA.monthlyMenu[idx + 1].day, "next");
        }
      });
    }

    if (todayDayBtn) {
      todayDayBtn.addEventListener("click", function () {
        if (selectedDay === defaultDay) return;
        const direction = defaultDay > selectedDay ? "next" : "prev";
        selectDay(defaultDay, direction);
      });
    }

    function renderDishes() {
      const filtered = DATA.dailyDishes.filter(
        (d) => activeCategory === "all" || d.category === activeCategory
      );

      grid.innerHTML = filtered
        .map(
          (dish) => `
          <article class="dish-card">
            <div class="dish-image-wrap">
              <img src="${dish.image}" alt="${dish.name}" loading="lazy" />
              <span class="dish-category-badge">${dish.categoryLabel}</span>
            </div>
            <div class="dish-body">
              <h3 class="dish-title">${dish.name}</h3>
              <p class="dish-desc">${dish.description}</p>
              <div class="dish-meta">
                <div class="dish-tags">
                  ${dish.tags
                    .map(
                      (t, i) =>
                        `<span class="dish-tag ${i === 0 ? "highlight" : ""}">${t}</span>`
                    )
                    .join("")}
                </div>
                <span class="dish-kcal">${dish.kcal}</span>
              </div>
            </div>
          </article>
        `
        )
        .join("");
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.filterCat;
        renderDishes();
      });
    });

    buildDayPills();
    syncDayPills();
    updateNavButtonStates();
    updateFeaturedDayBanner(selectedDay, "fade");
    renderDishes();
  }

  // 5. Aylık Menü Sayfası - Yeni Sütun Sırası & Ayın Günleri
  // Sıra: Ay Günü | 1. Çorba Çeşidi | 2. Yardımcı Yemek | 3. Ana Yemek | 4. Tamamlayıcı
  function initMonthlyMenuPage() {
    const tbody = document.getElementById("monthlyTableBody");
    const mobileList = document.getElementById("monthlyMobileList");
    if (!tbody || !mobileList || !DATA) return;

    const weekBtns = document.querySelectorAll("[data-filter-week]");
    const searchInput = document.getElementById("monthlySearchInput");
    const monthTitleEl = document.getElementById("currentMonthTitle");
    const printBtn = document.getElementById("printMonthlyBtn");

    if (monthTitleEl) {
      monthTitleEl.textContent = `${DATA.activeMonth.monthName} ${DATA.activeMonth.year} Aylık Tabldot Menü Listesi`;
    }

    let activeWeek = "all";
    let searchQuery = "";
    const todayDate = new Date().getDate();

    function renderMonthly() {
      const q = searchQuery.trim().toLocaleLowerCase("tr-TR");

      const rows = DATA.monthlyMenu.filter((item) => {
        const weekMatch =
          activeWeek === "all" || String(item.week) === activeWeek;
        const dateText = formatMonthDay(item.day).toLocaleLowerCase("tr-TR");
        const textMatch =
          !q ||
          dateText.includes(q) ||
          item.weekday.toLocaleLowerCase("tr-TR").includes(q) ||
          (!item.closed &&
            (item.soup.toLocaleLowerCase("tr-TR").includes(q) ||
              item.side.toLocaleLowerCase("tr-TR").includes(q) ||
              item.main.toLocaleLowerCase("tr-TR").includes(q) ||
              item.extra.toLocaleLowerCase("tr-TR").includes(q)));
        return weekMatch && textMatch;
      });

      if (!rows.length) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:28px; color:var(--text-muted);">Aradığınız kriterde menü kaydı bulunamadı.</td></tr>`;
        mobileList.innerHTML = `<div class="info-card" style="text-align:center; color:var(--text-muted);">Aradığınız kriterde menü kaydı bulunamadı.</div>`;
        return;
      }

      tbody.innerHTML = rows
        .map((item) => {
          const isToday = item.day === todayDate;
          const dateLabel = formatMonthDay(item.day);

          if (item.closed) {
            return `
              <tr class="is-sunday ${isToday ? "is-today" : ""}">
                <td class="day-cell-date">
                  ${dateLabel}
                  ${isToday ? '<span class="today-badge">Bugün</span>' : ""}
                  <span class="day-cell-name">${item.weekday}</span>
                </td>
                <td colspan="4" style="text-align:center;">
                  <span class="closed-badge">Pazar Günü Kapalı · İşletme Tatili</span>
                </td>
              </tr>
            `;
          }

          return `
            <tr class="${isToday ? "is-today" : ""}">
              <td class="day-cell-date">
                ${dateLabel}
                ${isToday ? '<span class="today-badge">Bugün</span>' : ""}
                <span class="day-cell-name">${item.weekday}</span>
              </td>
              <td>${item.soup}</td>
              <td>${item.side}</td>
              <td><strong>${item.main}</strong></td>
              <td>${item.extra}</td>
            </tr>
          `;
        })
        .join("");

      mobileList.innerHTML = rows
        .map((item) => {
          const isToday = item.day === todayDate;
          const dateLabel = formatMonthDay(item.day);

          if (item.closed) {
            return `
              <article class="monthly-mobile-card ${isToday ? "is-today" : ""}">
                <div class="monthly-mobile-header">
                  <strong>${dateLabel} · ${item.weekday}</strong>
                  <span class="closed-badge">Kapalı</span>
                </div>
                <p style="font-size:0.88rem; color:var(--text-muted);">Pazar günleri işletmemiz kapalıdır.</p>
              </article>
            `;
          }

          return `
            <article class="monthly-mobile-card ${isToday ? "is-today" : ""}">
              <div class="monthly-mobile-header">
                <strong>${dateLabel} · ${item.weekday}</strong>
                ${isToday ? '<span class="today-badge">Bugün</span>' : `<span style="font-size:0.8rem; color:var(--text-muted);">${item.week}. Hafta</span>`}
              </div>
              <div class="monthly-mobile-rows">
                <div class="monthly-mobile-row"><span>Çorba Çeşidi</span><span>${item.soup}</span></div>
                <div class="monthly-mobile-row"><span>Yardımcı Yemek</span><span>${item.side}</span></div>
                <div class="monthly-mobile-row"><span>Ana Yemek</span><span>${item.main}</span></div>
                <div class="monthly-mobile-row"><span>Tamamlayıcı</span><span>${item.extra}</span></div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    weekBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        weekBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeWeek = btn.dataset.filterWeek;
        renderMonthly();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        searchQuery = searchInput.value;
        renderMonthly();
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    renderMonthly();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initLiveOpenStatus();
    initHomeTodayPreview();
    initDailyMenuPage();
    initMonthlyMenuPage();
  });
})();
