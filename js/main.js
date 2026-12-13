/**
 * ============================================================================
 * ANANYA & ROHAN — INTERACTIVE ROYAL BENGALI WEDDING CONTROLLER
 * ============================================================================
 */
(function () {
  "use strict";

  const DATA = window.WEDDING_DATA;
  if (!DATA) return;

  const RSVP_STORAGE_KEY = "shubho_bibaho_rsvp_v1";
  const MUTE_STORAGE_KEY = "shubho_bibaho_muted";
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --------------------------------------------------------------------------
     DOM HELPERS
     -------------------------------------------------------------------------- */
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  };

  const setText = (id, value) => {
    const node = document.getElementById(id);
    if (node && typeof value === "string") node.textContent = value;
  };

  const createSvgUse = (symbolId) => {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(svgNS, "use");
    use.setAttribute("href", `#${symbolId}`);
    svg.appendChild(use);
    return svg;
  };

  /* --------------------------------------------------------------------------
     AMBIENT MUSIC CONTROLLER (OPTIONAL MP3 OR WARM TANPURA WEB AUDIO FALLBACK)
     -------------------------------------------------------------------------- */
  function createMusicController() {
    const musicBtn = document.getElementById("music-toggle");
    const iconOn = document.getElementById("icon-sound-on");
    const iconOff = document.getElementById("icon-sound-off");

    const hasCustomSrc = Boolean(DATA.audio && DATA.audio.src);
    const audio = hasCustomSrc ? new Audio(DATA.audio.src) : null;
    if (audio) {
      audio.loop = true;
      audio.volume = 0;
    }

    let isMuted = sessionStorage.getItem(MUTE_STORAGE_KEY) === "true";
    let hasStarted = false;
    let useFallbackSynth = !hasCustomSrc;
    let audioCtx = null;
    let synthGain = null;

    if (audio) {
      audio.addEventListener("error", () => {
        useFallbackSynth = true;
      });
    }

    const updateUI = (playing) => {
      if (!musicBtn) return;
      musicBtn.classList.toggle("is-playing", playing);
      musicBtn.setAttribute("aria-pressed", String(playing));
      if (iconOn) iconOn.hidden = !playing;
      if (iconOff) iconOff.hidden = playing;
    };

    const startSynth = () => {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) {
        audioCtx = new Ctx();
        synthGain = audioCtx.createGain();
        synthGain.gain.setValueAtTime(0.0005, audioCtx.currentTime);
        synthGain.gain.exponentialRampToValueAtTime(0.045, audioCtx.currentTime + 2.0);
        synthGain.connect(audioCtx.destination);
        // Warm Pa-Sa-Pa tanpura-inspired drone (D3, A3, D4)
        [146.83, 220.0, 293.66].forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          osc.type = i === 1 ? "triangle" : "sine";
          osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
          g.gain.setValueAtTime(i === 0 ? 0.45 : 0.22, audioCtx.currentTime);
          osc.connect(g);
          g.connect(synthGain);
          osc.start();
        });
      } else {
        audioCtx.resume();
        synthGain.gain.setTargetAtTime(0.045, audioCtx.currentTime, 0.4);
      }
      updateUI(true);
    };

    const fadeIn = () => {
      if (isMuted) {
        updateUI(false);
        return;
      }
      if (useFallbackSynth || !audio) {
        startSynth();
        return;
      }
      audio.volume = 0;
      audio
        .play()
        .then(() => {
          updateUI(true);
          const targetVol = (DATA.audio && DATA.audio.volume) || 0.35;
          if (window.gsap) {
            window.gsap.to(audio, { volume: targetVol, duration: 2 });
          } else {
            audio.volume = targetVol;
          }
        })
        .catch(() => {
          useFallbackSynth = true;
          startSynth();
        });
    };

    const pause = () => {
      if (audio) audio.pause();
      if (audioCtx && synthGain) {
        synthGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.25);
      }
      updateUI(false);
    };

    if (musicBtn) {
      musicBtn.addEventListener("click", () => {
        isMuted = !isMuted;
        sessionStorage.setItem(MUTE_STORAGE_KEY, String(isMuted));
        if (isMuted) {
          pause();
        } else {
          hasStarted = true;
          fadeIn();
        }
      });
    }

    document.addEventListener("visibilitychange", () => {
      if (!hasStarted) return;
      if (document.hidden) {
        pause();
      } else if (!isMuted) {
        fadeIn();
      }
    });

    return {
      startOnOpen: () => {
        hasStarted = true;
        fadeIn();
      },
    };
  }

  /* --------------------------------------------------------------------------
     HYDRATE STATIC CONTENT FROM WEDDING_DATA
     -------------------------------------------------------------------------- */
  function hydrateContent() {
    const c = DATA.couple;
    const s = DATA.scrollInvitation;
    const f = DATA.family;

    setText("splash-invocation", s.invocation);
    setText("splash-names-bn", c.bengaliNames);
    setText("splash-names-en", c.namesCombined);
    setText("splash-date", `${c.weddingDateDisplay} · ${c.cityDisplay}`);

    setText("scroll-invocation", s.invocation);
    setText("scroll-heading", s.heading);
    setText("scroll-body", s.body);
    setText("scroll-bride-parents", f.brideFamily.parents);
    setText("scroll-groom-parents", f.groomFamily.parents);
    setText("scroll-couple-names", c.namesCombined);
    setText("scroll-meta", `${c.weddingDateDisplay} · ${c.weddingTimeDisplay}`);
    setText("scroll-venue", `${DATA.venue.name}, ${c.cityDisplay}`);

    setText("hero-bengali", c.bengaliBlessing);
    setText("hero-tagline", c.tagline);
    setText("hero-bride", c.brideFirst);
    setText("hero-groom", c.groomFirst);
    setText("hero-date-text", c.weddingDateDisplay);
    setText("hero-city-text", c.cityDisplay);
    setText("hero-invite-note", c.heroInviteNote);

    const heroImg = document.getElementById("hero-image");
    if (heroImg && c.heroImage) heroImg.src = c.heroImage;

    // Venue Map
    setText("venue-name", DATA.venue.name);
    setText("venue-address", DATA.venue.address);
    const mapIframe = document.getElementById("venue-map-iframe");
    if (mapIframe && DATA.venue.mapsEmbedUrl) mapIframe.src = DATA.venue.mapsEmbedUrl;
    const dirBtn = document.getElementById("venue-directions-btn");
    if (dirBtn && DATA.venue.mapsLink) dirBtn.href = DATA.venue.mapsLink;
  }

  /* --------------------------------------------------------------------------
     NAVIGATION & HEADER SCROLL STATE
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("nav-toggle");
    const mobileNav = document.getElementById("mobile-nav");

    const updateHeader = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 48);
    };

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

    if (toggle && mobileNav) {
      toggle.addEventListener("click", () => {
        const isOpen = !mobileNav.hidden;
        mobileNav.hidden = isOpen;
        toggle.setAttribute("aria-expanded", String(!isOpen));
      });

      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileNav.hidden = true;
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
     STICKY STORYTELLING + TIMELINE OVERVIEW
     -------------------------------------------------------------------------- */
      function renderStickyStoryDOM() {
        const mediaWrap = document.getElementById("story-media");
        const copyWrap = document.getElementById("story-copy-container");
        const dotsWrap = document.getElementById("story-progress-dots");
        if (!mediaWrap || !copyWrap || !dotsWrap) return;

        const scrim = mediaWrap.querySelector(".story-scrim");

        DATA.story.forEach((step, idx) => {
          const img = el("img", `story-img${idx === 0 ? " is-active" : ""}`);
          img.src = step.image;
          img.alt = step.imageAlt || step.title;
          img.loading = idx === 0 ? "eager" : "lazy";
          img.dataset.storyImg = String(idx);
          mediaWrap.insertBefore(img, scrim);

          const dot = el("button", `story-dot${idx === 0 ? " is-active" : ""}`);
          dot.type = "button";
          dot.setAttribute("aria-label", `View ${step.title}`);
          dot.dataset.storyDot = String(idx);
          dotsWrap.appendChild(dot);

          const box = el("div", `story-step${idx === 0 ? " is-active" : ""}`);
          box.dataset.storyStep = String(idx);
          box.appendChild(el("p", "story-step-bn", step.bengaliTitle || step.chapter));
          box.appendChild(
            el("p", "story-step-meta", `${step.chapter} · ${step.date} · ${step.location}`)
          );
          box.appendChild(el("h2", "story-step-en", step.title));
          box.appendChild(el("p", "story-step-caption", step.summary));
          copyWrap.appendChild(box);
        });

        const activateStep = (targetIdx) => {
          mediaWrap.querySelectorAll("[data-story-img]").forEach((node, idx) => {
            node.classList.toggle("is-active", idx === targetIdx);
          });
          copyWrap.querySelectorAll("[data-story-step]").forEach((node, idx) => {
            node.classList.toggle("is-active", idx === targetIdx);
          });
          dotsWrap.querySelectorAll("[data-story-dot]").forEach((node, idx) => {
            node.classList.toggle("is-active", idx === targetIdx);
          });
        };

        dotsWrap.querySelectorAll("[data-story-dot]").forEach((dot) => {
          dot.addEventListener("click", () => {
            activateStep(Number(dot.dataset.storyDot));
          });
        });

        return activateStep;
      }

      function renderStoryTimeline() {
        const container = document.getElementById("story-timeline");
        if (!container) return;

        DATA.story.forEach((item) => {
          const article = el("article", "timeline-item reveal");

          const media = el("div", "timeline-media");
          const img = el("img");
          img.src = item.image;
          img.alt = item.imageAlt || item.title;
          img.loading = "lazy";
          media.appendChild(img);

          const node = el("div", "timeline-node");
          node.setAttribute("aria-hidden", "true");

          const copy = el("div", "timeline-copy");
          const chapter = el("div", "timeline-chapter");
          chapter.appendChild(el("span", "", item.chapter));
          chapter.appendChild(el("span", "", "•"));
          chapter.appendChild(el("span", "", item.date));

          copy.appendChild(chapter);
          copy.appendChild(el("h3", "timeline-title", item.title));
          copy.appendChild(el("p", "timeline-location", item.location));
          copy.appendChild(el("p", "timeline-summary", item.summary));

          article.appendChild(media);
          article.appendChild(node);
          article.appendChild(copy);
          container.appendChild(article);
        });
      }

      /* --------------------------------------------------------------------------
         COUPLE PROFILES, EVENTS (+ .ICS DOWNLOAD), FAMILY PATRIKA
         -------------------------------------------------------------------------- */
      function renderCoupleProfiles() {
        const container = document.getElementById("couple-split");
        if (!container) return;

        [DATA.profiles.bride, DATA.profiles.groom].forEach((person) => {
          const card = el("article", "profile-card reveal");

          const portraitWrap = el("div", "profile-portrait-wrap");
          const img = el("img");
          img.src = person.portrait;
          img.alt = `${person.name} — ${person.role}`;
          img.loading = "lazy";
          portraitWrap.appendChild(img);

          card.appendChild(portraitWrap);
          card.appendChild(el("p", "profile-role", person.role));
          card.appendChild(el("h3", "profile-name", person.name));
          card.appendChild(el("p", "profile-lineage", person.lineage));
          card.appendChild(el("p", "profile-bio", person.bio));

          const facts = el("dl", "profile-facts");
          person.facts.forEach((fact) => {
            const row = el("div", "fact-row");
            row.appendChild(el("dt", "", fact.label));
            row.appendChild(el("dd", "", fact.value));
            facts.appendChild(row);
          });

          card.appendChild(facts);
          container.appendChild(card);
        });
      }

      function downloadIcs(evt) {
        const ics = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//AnanyaAndRohan//ShubhoBibaho//EN",
          "BEGIN:VEVENT",
          `UID:${evt.id}-${Date.now()}@ananyaandrohan.in`,
          "DTSTAMP:20261201T000000Z",
          `DTSTART;TZID=Asia/Kolkata:${evt.isoStart}`,
          `DTEND;TZID=Asia/Kolkata:${evt.isoEnd}`,
          `SUMMARY:${DATA.couple.namesCombined} — ${evt.name}`,
          `DESCRIPTION:${evt.description}`,
          `LOCATION:${evt.venue}, ${evt.address}`,
          "END:VEVENT",
          "END:VCALENDAR",
        ].join("\r\n");

        const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${evt.id}-ananya-rohan.ics`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }

      function renderEvents() {
        const container = document.getElementById("events-grid");
        if (!container) return;

        DATA.events.forEach((evt) => {
          const card = el(
            "article",
            `event-card reveal${evt.id === "ceremony" ? " is-featured" : ""}`
          );

          const illus = el("div", "event-illustration");
          illus.appendChild(createSvgUse(`motif-${evt.motif || "lotus"}`));
          card.appendChild(illus);

          if (evt.bengaliSub) {
            card.appendChild(el("p", "event-bengali", evt.bengaliSub));
          }
          card.appendChild(el("h3", "event-name", evt.name));
          card.appendChild(el("p", "event-desc", evt.description));

          const meta = el("div", "event-meta");
            [
              ["Date", evt.date],
              ["Time", evt.time],
              ["Venue", evt.venue],
              ["Address", evt.address],
      ].forEach(([label, val]) => {
            const row = el("div", "event-meta-row");
            row.appendChild(el("span", "event-meta-label", label));
            row.appendChild(el("span", "event-meta-val", val));
            meta.appendChild(row);
          });
    card.appendChild(meta);

    const footer = el("div", "event-footer");
    if (evt.dressCode) {
      footer.appendChild(el("span", "dress-pill", `Attire: ${evt.dressCode}`));
    }

    const actions = el("div", "event-actions");
    const calBtn = el("button", "cal-btn", "+ Add to Calendar");
    calBtn.type = "button";
    calBtn.addEventListener("click", () => downloadIcs(evt));

    const mapLink = el("a", "map-link", "Google Maps →");
    mapLink.href = evt.mapsUrl;
    mapLink.target = "_blank";
    mapLink.rel = "noopener noreferrer";
    mapLink.setAttribute("aria-label", `Open ${evt.venue} in Google Maps`);

    actions.appendChild(calBtn);
    actions.appendChild(mapLink);
    footer.appendChild(actions);

    card.appendChild(footer);
    container.appendChild(card);
  });
}

  function renderFamilyInvitation() {
  const f = DATA.family;
  setText("family-salutation", f.salutation);
  setText("family-headline", f.invitationHeadline);
  setText("patrika-couple-names", DATA.couple.namesCombined);
  setText(
    "patrika-wedding-date",
    `${DATA.couple.weddingDateDisplay} · ${DATA.couple.cityDisplay}`
  );
  setText("family-message", f.cardMessage);
  setText("family-deadline", f.rsvpDeadline);

  const cols = document.getElementById("family-columns");
  if (!cols) return;

  const buildBlock = (fam) => {
    const block = el("div", "family-block");
    block.appendChild(el("h4", "", fam.title));
    block.appendChild(el("p", "family-parents", fam.parents));
    if (fam.elders) block.appendChild(el("p", "family-detail", fam.elders));
    if (fam.siblings) block.appendChild(el("p", "family-detail", fam.siblings));
    if (fam.residence) block.appendChild(el("p", "family-detail", fam.residence));
    return block;
  };

  cols.appendChild(buildBlock(f.brideFamily));
  const divider = el("div", "family-divider");
  divider.setAttribute("aria-hidden", "true");
  cols.appendChild(divider);
  cols.appendChild(buildBlock(f.groomFamily));
}

/* --------------------------------------------------------------------------
   WEDDING COUNTDOWN TIMER
   -------------------------------------------------------------------------- */
function initCountdown() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-minutes");
  const secsEl = document.getElementById("cd-seconds");
  const statusEl = document.getElementById("countdown-status");

  const targetMs = new Date(DATA.couple.countdownTarget).getTime();
  if (Number.isNaN(targetMs)) return;

  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

  const tick = () => {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      if (statusEl) {
        statusEl.hidden = false;
        const hoursSince = Math.abs(diff) / (1000 * 60 * 60);
        statusEl.textContent =
          hoursSince < 48
              ? "The celebrations are underway — শুভ বিবাহ!"
              : "Happily Ever After — Thank you for celebrating with us.";
      }
      return false;
    }

    const totalSeconds = Math.floor(diff / 1000);
    daysEl.textContent = pad(Math.floor(totalSeconds / 86400));
    hoursEl.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
    minsEl.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
    secsEl.textContent = pad(totalSeconds % 60);
    return true;
  };

  if (tick()) {
    const timerId = window.setInterval(() => {
      if (!tick()) window.clearInterval(timerId);
    }, 1000);
  }
}

/* --------------------------------------------------------------------------
   PHOTO GALLERY & FULL-SCREEN LIGHTBOX
   -------------------------------------------------------------------------- */
function initGalleryAndLightbox() {
  const grid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("gallery-lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbCounter = document.getElementById("lightbox-counter");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const backdrop = document.getElementById("lightbox-backdrop");

  if (!grid || !lightbox) return;

  let activeIndex = 0;
  let lastTrigger = null;
  let touchStartX = 0;

  const showImage = (index) => {
    const total = DATA.gallery.length;
    activeIndex = (index + total) % total;
    const photo = DATA.gallery[activeIndex];
    lbImg.src = photo.src;
    lbImg.alt = photo.alt;
    lbCaption.textContent = photo.caption;
    lbCounter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
      total
    ).padStart(2, "0")}`;
  };

  const openLightbox = (index, triggerEl) => {
    lastTrigger = triggerEl || document.activeElement;
    showImage(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  DATA.gallery.forEach((photo, idx) => {
    const fig = el("figure", "gallery-item reveal");
    if (photo.size === "tall") fig.classList.add("is-tall");
    if (photo.size === "wide") fig.classList.add("is-wide");
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    fig.setAttribute("aria-label", `View photograph: ${photo.caption}`);

    const img = el("img");
    img.src = photo.src;
    img.alt = photo.alt;
    img.loading = "lazy";

    const overlay = el("figcaption", "gallery-overlay");
    overlay.appendChild(el("span", "gallery-caption", photo.caption));

    fig.appendChild(img);
    fig.appendChild(overlay);

    fig.addEventListener("click", () => openLightbox(idx, fig));
    fig.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx, fig);
      }
    });

    grid.appendChild(fig);
  });

  closeBtn.addEventListener("click", closeLightbox);
  backdrop.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => showImage(activeIndex - 1));
  nextBtn.addEventListener("click", () => showImage(activeIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showImage(activeIndex - 1);
    if (e.key === "ArrowRight") showImage(activeIndex + 1);
  });

  lightbox.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  lightbox.addEventListener(
    "touchend",
    (e) => {
      const delta = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(delta) > 45) {
        showImage(delta > 0 ? activeIndex - 1 : activeIndex + 1);
      }
    },
    { passive: true }
  );
}

/* --------------------------------------------------------------------------
   RSVP FORM, VALIDATION, PERSISTENCE & WHATSAPP SHARE
   -------------------------------------------------------------------------- */
function initRSVP() {
  const form = document.getElementById("rsvp-form");
  const eventsContainer = document.getElementById("rsvp-events-list");
  const successBox = document.getElementById("rsvp-success");
  const successTitle = document.getElementById("success-title");
  const successCopy = document.getElementById("success-copy");
  const successSummary = document.getElementById("success-summary");
  const editBtn = document.getElementById("rsvp-edit-btn");
  const whatsappBtn = document.getElementById("rsvp-whatsapp-btn");
  const guestCountSelect = document.getElementById("guest-count");

  setText("rsvp-contact-phone", DATA.rsvp.contactPhone);
  setText("rsvp-contact-email", DATA.rsvp.contactEmail);

  if (!form || !eventsContainer) return;

  const eventOptions = [
    ...DATA.events.map((e) => ({
      id: e.id,
      label: e.name,
      sub: e.date.split(",").slice(1).join(",").trim(),
      isDecline: false,
    })),
    {
      id: "decline",
      label: "Regretfully Unable to Attend",
      sub: "Sending our warmest blessings from afar",
      isDecline: true,
    },
  ];

  eventOptions.forEach((opt) => {
    const label = el("label", `check-pill${opt.isDecline ? " is-decline" : ""}`);
    const checkbox = el("input");
    checkbox.type = "checkbox";
    checkbox.name = "events";
    checkbox.value = opt.label;
    checkbox.dataset.eventId = opt.id;

    const textWrap = el("span", "check-pill-text");
    textWrap.appendChild(el("span", "check-pill-name", opt.label));
    textWrap.appendChild(el("span", "check-pill-date", opt.sub));

    label.appendChild(checkbox);
    label.appendChild(textWrap);
    eventsContainer.appendChild(label);
  });

  const allEventInputs = Array.from(
    eventsContainer.querySelectorAll('input[type="checkbox"]')
  );

  const syncCheckStyles = () => {
    allEventInputs.forEach((input) => {
      input.closest(".check-pill").classList.toggle("is-checked", input.checked);
    });
  };

  const clearError = (errorId, fieldInput) => {
    const errNode = document.getElementById(errorId);
    if (errNode) errNode.textContent = "";
    if (fieldInput) {
      const group = fieldInput.closest(".field-group");
      if (group) group.classList.remove("has-error");
    }
  };

  const setError = (errorId, fieldInput, message) => {
    const errNode = document.getElementById(errorId);
    if (errNode) errNode.textContent = message;
    if (fieldInput) {
      const group = fieldInput.closest(".field-group");
      if (group) group.classList.add("has-error");
    }
  };

  allEventInputs.forEach((input) => {
    input.addEventListener("change", () => {
      const isDecline = input.dataset.eventId === "decline";
      if (isDecline && input.checked) {
        allEventInputs.forEach((other) => {
          if (other !== input) other.checked = false;
        });
        if (guestCountSelect) guestCountSelect.value = "1";
      } else if (!isDecline && input.checked) {
        const declineBox = allEventInputs.find(
          (other) => other.dataset.eventId === "decline"
        );
        if (declineBox) declineBox.checked = false;
      }
      syncCheckStyles();
      clearError("error-guest-events");
    });
  });

  const nameInput = document.getElementById("guest-name");
  const emailInput = document.getElementById("guest-email");
  const phoneInput = document.getElementById("guest-phone");
  const dietaryInput = document.getElementById("guest-dietary");
  const messageInput = document.getElementById("guest-message");

  [
    [nameInput, "error-guest-name"],
    [emailInput, "error-guest-email"],
    [phoneInput, "error-guest-phone"],
    [guestCountSelect, "error-guest-count"],
  ].forEach(([input, errId]) => {
    if (!input) return;
    input.addEventListener("input", () => clearError(errId, input));
    input.addEventListener("change", () => clearError(errId, input));
  });

  const renderSuccess = (payload) => {
    const isDeclining = payload.events.includes("Regretfully Unable to Attend");
    successTitle.textContent = isDeclining
      ? "Thank You for Letting Us Know"
      : `We Cannot Wait to Welcome You, ${payload.guestName}`;

    successCopy.textContent = isDeclining
      ? "We will miss having you beside us in Kolkata, and we deeply cherish your blessings as we begin our life together."
      : "Your RSVP has been gracefully recorded. Our hospitality desk has noted your celebrations and dining preferences.";

    successSummary.innerHTML = "";
    const summaryRows = [
      ["Guest Name", payload.guestName],
      ["Email", payload.guestEmail],
      ["Phone", payload.guestPhone],
      ["Party Size", isDeclining ? "Unable to attend" : `${payload.guestCount} Guest(s)`],
      ["Celebrations", payload.events.join(", ")],
      ["Dietary Note", payload.dietary],
    ];
    if (payload.message) summaryRows.push(["Blessing / Note", payload.message]);

    summaryRows.forEach(([k, v]) => {
      const row = el("div");
      row.appendChild(el("dt", "", k));
      row.appendChild(el("dd", "", v));
      successSummary.appendChild(row);
    });

    if (whatsappBtn && DATA.rsvp.whatsappNumber) {
      const waText = encodeURIComponent(
        `নমস্কার! RSVP for ${DATA.couple.namesCombined} (${DATA.couple.weddingDateDisplay}):\n` +
        `Name: ${payload.guestName}\n` +
        `Guests: ${isDeclining ? "0 (Unable to attend)" : payload.guestCount}\n` +
        `Events: ${payload.events.join(", ")}\n` +
        `Dietary: ${payload.dietary}` +
        (payload.message ? `\nNote: ${payload.message}` : "")
      );
      whatsappBtn.href = `https://wa.me/${DATA.rsvp.whatsappNumber}?text=${waText}`;
      whatsappBtn.hidden = false;
    } else if (whatsappBtn) {
      whatsappBtn.hidden = true;
    }

    form.hidden = true;
    successBox.hidden = false;
  };

  const populateFormFromPayload = (payload) => {
    nameInput.value = payload.guestName || "";
    emailInput.value = payload.guestEmail || "";
    phoneInput.value = payload.guestPhone || "";
    guestCountSelect.value = payload.guestCount || "";
    dietaryInput.value =
      payload.dietary || "No Restrictions / Traditional Bengali Feast";
    messageInput.value = payload.message || "";

    allEventInputs.forEach((box) => {
      box.checked = (payload.events || []).includes(box.value);
    });
    syncCheckStyles();
  };

  try {
    const savedRaw = localStorage.getItem(RSVP_STORAGE_KEY);
    if (savedRaw) {
      const saved = JSON.parse(savedRaw);
      if (saved && saved.guestName) {
        populateFormFromPayload(saved);
        renderSuccess(saved);
      }
    }
  } catch (_) {
    // Ignore storage parse errors
  }

  if (editBtn) {
    editBtn.addEventListener("click", () => {
      successBox.hidden = true;
      form.hidden = false;
      nameInput.focus();
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    let valid = true;

    const guestName = nameInput.value.trim();
    const guestEmail = emailInput.value.trim();
    const guestPhone = phoneInput.value.trim();
    const guestCount = guestCountSelect.value;
    const selectedEvents = allEventInputs
      .filter((box) => box.checked)
      .map((box) => box.value);
    const isDeclining = selectedEvents.includes("Regretfully Unable to Attend");

    if (guestName.length < 2) {
      setError("error-guest-name", nameInput, "Please enter your full name.");
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(guestEmail)) {
      setError("error-guest-email", emailInput, "Please enter a valid email address.");
      valid = false;
    }

    const phoneDigits = guestPhone.replace(/\D/g, "");
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setError(
        "error-guest-phone",
        phoneInput,
        "Please enter a valid phone number (7–15 digits)."
      );
      valid = false;
    }

    if (!isDeclining && !guestCount) {
      setError(
        "error-guest-count",
        guestCountSelect,
        "Please select the number of guests attending."
      );
      valid = false;
    }

    if (selectedEvents.length === 0) {
      setError(
        "error-guest-events",
        null,
        "Please select at least one celebration or let us know if you cannot attend."
      );
      valid = false;
    }

    if (!valid) return;

    const payload = {
      guestName,
      guestEmail,
      guestPhone,
      guestCount: isDeclining ? "0" : guestCount,
      events: selectedEvents,
      dietary: dietaryInput.value,
      message: messageInput.value.trim(),
      submittedAt: new Date().toISOString(),
    };

    const submitBtn = document.getElementById("rsvp-submit-btn");
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.querySelector(".btn-label").textContent = "Recording RSVP...";
    }

    if (DATA.rsvp.submitEndpoint) {
      try {
        await fetch(DATA.rsvp.submitEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
      } catch (_) {
        // Graceful offline fallback
      }
    }

    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {
      // Ignore quota errors
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.querySelector(".btn-label").textContent = "Send Your RSVP";
    }

    renderSuccess(payload);
  });
}

/* --------------------------------------------------------------------------
   GSAP + SCROLLTRIGGER EXPERIENCES (SCROLL UNROLL, PETALS, STICKY STORY)
   -------------------------------------------------------------------------- */
function initExperientialAnimations(activateStoryStep) {
  const scrollSheet = document.getElementById("scroll-sheet");
  const sheetContent = document.getElementById("scroll-sheet-content");
  const scrollRibbon = document.getElementById("scroll-ribbon");
  const rodBottom = document.getElementById("rod-bottom");
  const sheetShimmer = document.getElementById("sheet-shimmer");
  const scrollSection = document.getElementById("scroll-reveal");
  const unrollBtn = document.getElementById("scroll-unroll-btn");
  const petalsLayer = document.getElementById("petals-layer");

  const measureSheetHeight = () => {
    if (!sheetContent) return 440;
    sheetContent.style.minHeight = "";
    const maxAvailable = Math.max(300, window.innerHeight - 170);
    return Math.min(sheetContent.scrollHeight, maxAvailable);
  };

  // Fallback if GSAP is unavailable or reduced-motion is preferred
  if (
    prefersReduced ||
    typeof window.gsap === "undefined" ||
    typeof window.ScrollTrigger === "undefined"
  ) {
    if (scrollRibbon) scrollRibbon.style.display = "none";
    if (scrollSheet) scrollSheet.style.height = "auto";
    if (unrollBtn) unrollBtn.style.display = "none";
    return;
  }

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  // Lenis Smooth Scroll
  let lenis = null;
  if (typeof window.Lenis !== "undefined") {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Royal Parchment Scroll Unroll (Pinned Scrub)
  let scrollTl = null;
  let unrollScrollTarget = 0;

  const buildScrollTimeline = () => {
    if (!scrollSection || !scrollSheet) return;
    if (scrollTl) {
      if (scrollTl.scrollTrigger) scrollTl.scrollTrigger.kill();
      scrollTl.kill();
    }

    const fullH = measureSheetHeight();
    if (sheetContent) sheetContent.style.minHeight = `${fullH}px`;
    gsap.set(scrollSheet, { height: 0 });
    if (scrollRibbon) gsap.set(scrollRibbon, { x: 0, opacity: 1 });
    if (rodBottom) gsap.set(rodBottom, { y: 0 });
    if (sheetShimmer) gsap.set(sheetShimmer, { x: "-120%" });

    const scrubDist = Math.round(window.innerHeight * 1.25);
    scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: scrollSection,
        start: "top top",
        end: `+=${scrubDist}`,
        scrub: true,
        pin: true,
        invalidateOnRefresh: true,
      },
    });
    unrollScrollTarget = scrubDist;

    if (scrollRibbon) {
      scrollTl.to(scrollRibbon, { x: 56, opacity: 0, duration: 10, ease: "power1.in" }, 0);
    }
    scrollTl.to(scrollSheet, { height: fullH, duration: 80, ease: "none" }, 10);
    if (rodBottom) {
      scrollTl.to(rodBottom, { y: 6, duration: 4, ease: "power1.out" }, 90);
      scrollTl.to(rodBottom, { y: 0, duration: 6, ease: "power2.inOut" }, 94);
    }
    if (sheetShimmer) {
      scrollTl.to(sheetShimmer, { x: "240%", duration: 10, ease: "power1.inOut" }, 90);
    }
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      buildScrollTimeline();
      ScrollTrigger.refresh();
    });
  } else {
    buildScrollTimeline();
  }

  if (unrollBtn) {
    unrollBtn.addEventListener("click", () => {
      const y = scrollSection.offsetTop + (unrollScrollTarget || window.innerHeight);
      if (lenis) {
        lenis.scrollTo(y, { duration: 1.5 });
      } else {
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    });
  }

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      buildScrollTimeline();
      ScrollTrigger.refresh();
    }, 200);
  });

  // Hero Scroll Zoom + Swaying Garland + Falling Petals
  gsap.fromTo(
    ".hero-bg-img",
    { scale: 1 },
    {
      scale: 1.1,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    }
  );

  gsap.to(".hero-garland", {
    rotation: 2.5,
    duration: 3.4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  if (petalsLayer) {
    const count = window.innerWidth < 768 ? 14 : 26;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = `petal${i % 3 === 0 ? " is-marigold" : ""}`;
      p.style.left = `${Math.random() * 100}%`;
      const size = 10 + Math.random() * 11;
      p.style.width = `${size}px`;
      p.style.height = `${size * 1.25}px`;
      petalsLayer.appendChild(p);

      gsap.to(p, {
        y: "115vh",
        x: (Math.random() - 0.5) * 140,
        rotation: 160 + Math.random() * 240,
        duration: 7 + Math.random() * 6,
        delay: Math.random() * 5,
        repeat: -1,
        ease: "none",
      });
    }
  }

  // Sticky Scrollytelling Our Story Crossfade (4 Chapters)
  const storySection = document.getElementById("our-story");
  const totalChapters = DATA.story.length;
  let currentStep = 0;

  if (storySection && activateStoryStep && totalChapters > 1) {
    ScrollTrigger.create({
      trigger: storySection,
      start: "top top",
      end: `+=${totalChapters * 480}`,
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        const nextStep = Math.min(
          totalChapters - 1,
          Math.floor(self.progress * totalChapters)
        );
        if (nextStep !== currentStep) {
          currentStep = nextStep;
          activateStoryStep(nextStep);
        }
      },
    });
  }
}

/* --------------------------------------------------------------------------
   SPLASH DOOR OPENING
   -------------------------------------------------------------------------- */
function initSplash(music, activateStoryStep) {
  const splash = document.getElementById("splash");
  const openBtn = document.getElementById("open-invite-btn");
  const mainContent = document.getElementById("main-content");
  const header = document.getElementById("site-header");

  const revealMain = () => {
    document.body.classList.remove("is-locked");
    if (mainContent) mainContent.classList.add("is-revealed");
    if (header) header.classList.add("is-active");
    initExperientialAnimations(activateStoryStep);
    initScrollReveal();
  };

  if (!openBtn || !splash) {
    revealMain();
    return;
  }

  openBtn.addEventListener("click", () => {
    music.startOnOpen();
    document.body.classList.remove("is-locked");
    if (mainContent) mainContent.classList.add("is-revealed");
    if (header) header.classList.add("is-active");

    if (prefersReduced || typeof window.gsap === "undefined") {
      splash.classList.add("is-opening");
      window.setTimeout(() => {
        splash.style.display = "none";
        initExperientialAnimations(activateStoryStep);
        initScrollReveal();
      }, 700);
      return;
    }

    const tl = window.gsap.timeline({
      onComplete: () => {
        splash.style.display = "none";
        initExperientialAnimations(activateStoryStep);
        initScrollReveal();
      },
    });

    tl.to(".splash-content, .splash-garland, .splash-overlay", {
      opacity: 0,
      duration: 0.45,
      ease: "power2.out",
    })
      .to(".door-half--left", { xPercent: -100, duration: 1.05, ease: "power3.inOut" }, 0.15)
      .to(".door-half--right", { xPercent: 100, duration: 1.05, ease: "power3.inOut" }, 0.15);
  });
}

/* --------------------------------------------------------------------------
   SCROLL REVEAL OBSERVER
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );

  items.forEach((node) => observer.observe(node));
}

/* --------------------------------------------------------------------------
   BOOT
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  hydrateContent();
  initNavigation();
  const activateStoryStep = renderStickyStoryDOM();
  renderStoryTimeline();
  renderCoupleProfiles();
  renderEvents();
  renderFamilyInvitation();
  initCountdown();
  initGalleryAndLightbox();
  initRSVP();
  const music = createMusicController();
  initSplash(music, activateStoryStep);
});
}) ();
