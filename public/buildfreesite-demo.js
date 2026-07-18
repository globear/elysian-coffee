(function () {
  "use strict";

  const config = window.BuildFreeSiteDemo || {};

  const settings = {
    businessName: config.businessName || "Business Name",
    youtubeUrl: config.youtubeUrl || "",
    bookingUrl: config.bookingUrl || "#",
    contactUrl: config.contactUrl || "#",
    topContactLabel: config.topContactLabel || "Message Reed",
    bottomContactLabel:
      config.bottomContactLabel || "Ask me a question",
    buildFreeSiteUrl:
      config.buildFreeSiteUrl || "https://buildfreesite.com",
    topDismissible: config.topDismissible !== false,
    bottomDismissible: config.bottomDismissible !== false
  };

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function getYouTubeVideoId(url) {
    if (!url) return "";

    try {
      const parsed = new URL(url);
      const hostname = parsed.hostname.replace("www.", "");

      if (hostname === "youtu.be") {
        return parsed.pathname.split("/")[1] || "";
      }

      if (parsed.pathname.includes("/embed/")) {
        return parsed.pathname.split("/embed/")[1].split("/")[0];
      }

      if (parsed.pathname.includes("/shorts/")) {
        return parsed.pathname.split("/shorts/")[1].split("/")[0];
      }

      return parsed.searchParams.get("v") || "";
    } catch {
      return url.trim();
    }
  }

  function createStorageKey(sectionName) {
    const normalizedBusinessName = settings.businessName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    return `buildfreesite:${normalizedBusinessName}:${sectionName}:dismissed`;
  }

  function isDismissed(sectionName) {
    try {
      return sessionStorage.getItem(createStorageKey(sectionName)) === "true";
    } catch {
      return false;
    }
  }

  function rememberDismissal(sectionName) {
    try {
      sessionStorage.setItem(
        createStorageKey(sectionName),
        "true"
      );
    } catch {
      // Continue without persistence if sessionStorage is unavailable.
    }
  }

  function trackEvent(eventName) {
    window.dispatchEvent(
      new CustomEvent("buildfreesite:click", {
        detail: {
          eventName,
          businessName: settings.businessName
        }
      })
    );

    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, {
        business_name: settings.businessName
      });
    }
  }

  function addTracking(root) {
    root.querySelectorAll("[data-bfs-event]").forEach((element) => {
      element.addEventListener("click", () => {
        trackEvent(element.dataset.bfsEvent);
      });
    });
  }

  function dismissSection(element, sectionName, eventName) {
    if (!element) return;

    rememberDismissal(sectionName);
    trackEvent(eventName);

    element.classList.add("bfs-is-hiding");

    window.setTimeout(() => {
      element.remove();
    }, 180);
  }

  const videoId = getYouTubeVideoId(settings.youtubeUrl);

  const videoEmbedUrl = videoId
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
        videoId
      )}?rel=0`
    : "";

  const styles = `
    :root {
      --bfs-blue: #3776dd;
      --bfs-blue-hover: #2864c8;
      --bfs-white: #ffffff;
      --bfs-black: #111111;
      --bfs-muted-black: #676767;
      --bfs-border-light: #dddddd;
      --bfs-soft-surface: #f4f4f4;

      --bfs-radius: 14px;
      --bfs-large-radius: 22px;
      --bfs-container: 1200px;
    }

    .bfs-container {
      width: min(calc(100% - 40px), var(--bfs-container));
      margin-inline: auto;
    }

    .bfs-demo-notice,
    .bfs-reed-message {
      transition:
        opacity 180ms ease,
        transform 180ms ease;
    }

    .bfs-is-hiding {
      opacity: 0;
      transform: translateY(-8px);
      pointer-events: none;
    }

    .bfs-demo-notice {
      position: relative;
      z-index: 999;
      width: 100%;
      margin: 0;
      padding: 0;
      background: var(--bfs-white);
      color: var(--bfs-black);
      border-bottom: 1px solid var(--bfs-border-light);
      font-family: inherit;
      box-sizing: border-box;
    }

    .bfs-demo-notice *,
    .bfs-reed-message *,
    .bfs-demo-notice *::before,
    .bfs-demo-notice *::after,
    .bfs-reed-message *::before,
    .bfs-reed-message *::after {
      box-sizing: border-box;
    }

    .bfs-demo-notice__inner {
      min-height: 66px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 26px;
      padding-block: 10px;
      padding-right: 42px;
    }

    .bfs-demo-notice__copy {
      min-width: 0;
      flex: 1;
    }

    .bfs-demo-notice__text {
      margin: 0;
      color: var(--bfs-black);
      font-family: inherit;
      font-size: 15px;
      font-weight: 500;
      line-height: 1.5;
    }

    .bfs-demo-notice__actions {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .bfs-button {
      min-height: 42px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 9px 18px;
      border: 1px solid transparent;
      border-radius: var(--bfs-radius);
      font-family: inherit;
      font-size: 15px;
      font-weight: 600;
      line-height: 1.2;
      text-align: center;
      text-decoration: none;
      cursor: pointer;
      transition:
        background-color 160ms ease,
        border-color 160ms ease,
        color 160ms ease,
        transform 160ms ease;
    }

    .bfs-button:hover {
      transform: translateY(-1px);
    }

    .bfs-button:focus-visible,
    .bfs-powered-link:focus-visible,
    .bfs-dismiss-button:focus-visible {
      outline: 3px solid rgba(55, 118, 221, 0.35);
      outline-offset: 3px;
    }

    .bfs-button--primary {
      background: var(--bfs-blue);
      border-color: var(--bfs-blue);
      color: var(--bfs-white);
    }

    .bfs-button--primary:hover {
      background: var(--bfs-blue-hover);
      border-color: var(--bfs-blue-hover);
      color: var(--bfs-white);
    }

    /* Slightly shorter top booking button */

    .bfs-button--top-primary {
      min-height: 40px;
      padding: 8px 17px;
    }

    .bfs-button--top-secondary {
      min-height: auto;
      padding: 7px 4px;
      background: transparent;
      border: 0;
      border-radius: 0;
      color: var(--bfs-black);
      font-weight: 500;
    }

    .bfs-button--top-secondary:hover {
      color: var(--bfs-blue);
      transform: none;
    }

    .bfs-powered-link {
      color: var(--bfs-muted-black);
      font-family: inherit;
      font-size: 12px;
      line-height: 1.4;
      text-decoration: none;
      white-space: nowrap;
    }

    .bfs-powered-link:hover {
      color: var(--bfs-black);
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .bfs-dismiss-button {
      width: 32px;
      height: 32px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      background: transparent;
      color: var(--bfs-muted-black);
      border: 1px solid transparent;
      border-radius: 999px;
      font-family: Arial, sans-serif;
      font-size: 24px;
      font-weight: 300;
      line-height: 1;
      cursor: pointer;
      transition:
        background-color 160ms ease,
        color 160ms ease,
        border-color 160ms ease;
    }

    .bfs-dismiss-button:hover {
      background: var(--bfs-soft-surface);
      color: var(--bfs-black);
      border-color: var(--bfs-border-light);
    }

    .bfs-demo-notice__dismiss {
      position: absolute;
      top: 50%;
      right: 10px;
      transform: translateY(-50%);
    }

    /* White Reed video section after the existing footer */

    .bfs-reed-message {
      width: 100%;
      margin: 0;
      padding: clamp(46px, 6vw, 76px) 0;
      background: var(--bfs-white);
      color: var(--bfs-black);
      border-top: 1px solid var(--bfs-border-light);
      font-family: inherit;
    }

    .bfs-reed-message__card {
      position: relative;
      padding: clamp(24px, 4vw, 46px);
      padding-right: clamp(56px, 6vw, 72px);
      overflow: hidden;
      background: var(--bfs-white);
      border: 1px solid var(--bfs-border-light);
      border-radius: var(--bfs-large-radius);
    }

    .bfs-reed-message__dismiss {
      position: absolute;
      top: 16px;
      right: 16px;
      z-index: 2;
    }

    .bfs-reed-message__heading {
      margin: 0;
      color: var(--bfs-black);
      font-family: inherit;
      font-size: clamp(30px, 4vw, 48px);
      font-weight: 500;
      line-height: 1.1;
      letter-spacing: -0.035em;
    }

    .bfs-reed-message__actions {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      margin-top: 26px;
    }

    .bfs-button--footer-secondary {
      background: transparent;
      border-color: #cccccc;
      color: var(--bfs-black);
    }

    .bfs-button--footer-secondary:hover {
      background: #f5f5f5;
      border-color: var(--bfs-black);
      color: var(--bfs-black);
    }

    .bfs-video-frame {
      position: relative;
      width: 100%;
      margin-top: 30px;
      overflow: hidden;
      aspect-ratio: 16 / 9;
      background: var(--bfs-soft-surface);
      border: 1px solid var(--bfs-border-light);
      border-radius: 20px;
    }

    .bfs-video-frame iframe {
      width: 100%;
      height: 100%;
      display: block;
      border: 0;
    }

    .bfs-video-placeholder {
      width: 100%;
      height: 100%;
      min-height: 360px;
      display: grid;
      place-items: center;
      padding: 32px;
      color: var(--bfs-muted-black);
      font-size: 15px;
      text-align: center;
    }

    @media (max-width: 900px) {
      .bfs-demo-notice__inner {
        align-items: flex-start;
        flex-direction: column;
        gap: 13px;
        padding-block: 14px;
        padding-right: 48px;
      }

      .bfs-demo-notice__actions {
        width: 100%;
        flex-wrap: wrap;
      }

      .bfs-demo-notice__dismiss {
        top: 12px;
        right: 10px;
        transform: none;
      }
    }

    @media (max-width: 640px) {
      .bfs-container {
        width: min(calc(100% - 28px), var(--bfs-container));
      }

      .bfs-demo-notice__text {
        font-size: 14px;
      }

      .bfs-demo-notice__actions {
        display: grid;
        grid-template-columns: 1fr;
        gap: 9px;
      }

      .bfs-demo-notice__actions .bfs-button {
        width: 100%;
      }

      .bfs-powered-link {
        display: block;
        margin-top: 2px;
        text-align: center;
      }

      .bfs-reed-message {
        padding-block: 34px;
      }

      .bfs-reed-message__card {
        padding: 22px;
        padding-top: 54px;
      }

      .bfs-reed-message__dismiss {
        top: 12px;
        right: 12px;
      }

      .bfs-reed-message__actions {
        display: grid;
        grid-template-columns: 1fr;
        margin-top: 22px;
      }

      .bfs-reed-message__actions .bfs-button {
        width: 100%;
      }

      .bfs-video-frame {
        margin-top: 24px;
        border-radius: 14px;
      }

      .bfs-video-placeholder {
        min-height: 210px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .bfs-demo-notice,
      .bfs-reed-message,
      .bfs-button,
      .bfs-dismiss-button {
        transition: none;
      }

      .bfs-button:hover {
        transform: none;
      }
    }
  `;

  const styleElement = document.createElement("style");
  styleElement.id = "buildfreesite-demo-styles";
  styleElement.textContent = styles;

  if (!document.getElementById(styleElement.id)) {
    document.head.appendChild(styleElement);
  }

  function createTopSection() {
    const topSection = document.createElement("aside");
    topSection.className = "bfs-demo-notice";
    topSection.setAttribute("aria-label", "Website concept notice");

    topSection.innerHTML = `
      <div class="bfs-container bfs-demo-notice__inner">
        <div class="bfs-demo-notice__copy">
          <p class="bfs-demo-notice__text">
            This complimentary website concept was created for
            <strong>${escapeHtml(settings.businessName)}</strong>.
            It is not the business’s official website.
          </p>
        </div>

        <div class="bfs-demo-notice__actions">
          <a
            class="bfs-button bfs-button--primary bfs-button--top-primary"
            href="${escapeHtml(settings.bookingUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            data-bfs-event="demo_notice_booking_click"
          >
            Book a 15-minute call
          </a>

          <a
            class="bfs-button bfs-button--top-secondary"
            href="${escapeHtml(settings.contactUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            data-bfs-event="demo_notice_contact_click"
          >
            ${escapeHtml(settings.topContactLabel)}
          </a>

          <a
            class="bfs-powered-link"
            href="${escapeHtml(settings.buildFreeSiteUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            data-bfs-event="demo_notice_buildfreesite_click"
          >
            Powered by BuildFreeSite.com
          </a>
        </div>
      </div>

      ${
        settings.topDismissible
          ? `
            <button
              class="bfs-dismiss-button bfs-demo-notice__dismiss"
              type="button"
              aria-label="Hide website concept notice"
              title="Hide"
              data-bfs-dismiss="top"
            >
              &times;
            </button>
          `
          : ""
      }
    `;

    return topSection;
  }

  function createBottomSection() {
    const bottomSection = document.createElement("section");
    bottomSection.className = "bfs-reed-message";
    bottomSection.setAttribute(
      "aria-label",
      "A quick message from Reed"
    );

    const videoContent = videoEmbedUrl
      ? `
        <iframe
          src="${escapeHtml(videoEmbedUrl)}"
          title="A quick message from Reed about this website concept"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      `
      : `
        <div class="bfs-video-placeholder">
          Add a valid YouTube URL in the BuildFreeSite configuration.
        </div>
      `;

    bottomSection.innerHTML = `
      <div class="bfs-container">
        <div class="bfs-reed-message__card">
          ${
            settings.bottomDismissible
              ? `
                <button
                  class="bfs-dismiss-button bfs-reed-message__dismiss"
                  type="button"
                  aria-label="Hide Reed video section"
                  title="Hide"
                  data-bfs-dismiss="bottom"
                >
                  &times;
                </button>
              `
              : ""
          }

          <h2 class="bfs-reed-message__heading">
            A quick message from Reed
          </h2>

          <div class="bfs-reed-message__actions">
            <a
              class="bfs-button bfs-button--primary"
              href="${escapeHtml(settings.bookingUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              data-bfs-event="reed_video_booking_click"
            >
              Book a free 15-minute call
            </a>

            <a
              class="bfs-button bfs-button--footer-secondary"
              href="${escapeHtml(settings.contactUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              data-bfs-event="reed_video_contact_click"
            >
              ${escapeHtml(settings.bottomContactLabel)}
            </a>
          </div>

          <div class="bfs-video-frame">
            ${videoContent}
          </div>
        </div>
      </div>
    `;

    return bottomSection;
  }

  function addDismissHandlers(topSection, bottomSection) {
    const topDismissButton = topSection?.querySelector(
      '[data-bfs-dismiss="top"]'
    );

    const bottomDismissButton = bottomSection?.querySelector(
      '[data-bfs-dismiss="bottom"]'
    );

    topDismissButton?.addEventListener("click", () => {
      dismissSection(
        topSection,
        "top",
        "demo_notice_dismiss_click"
      );
    });

    bottomDismissButton?.addEventListener("click", () => {
      dismissSection(
        bottomSection,
        "bottom",
        "reed_video_dismiss_click"
      );
    });
  }

  function insertSections() {
    if (
      document.querySelector(".bfs-demo-notice") ||
      document.querySelector(".bfs-reed-message")
    ) {
      return;
    }

    const header =
      document.querySelector("[data-site-header]") ||
      document.querySelector("#site-header") ||
      document.querySelector(".site-header") ||
      document.querySelector("header");

    const footer =
      document.querySelector("[data-site-footer]") ||
      document.querySelector("#site-footer") ||
      document.querySelector(".site-footer") ||
      document.querySelector("footer");

    let topSection = null;
    let bottomSection = null;

    if (!isDismissed("top")) {
      topSection = createTopSection();

      if (header) {
        header.parentNode.insertBefore(topSection, header);
      } else {
        document.body.insertBefore(
          topSection,
          document.body.firstChild
        );
      }

      addTracking(topSection);
    }

    if (!isDismissed("bottom")) {
      bottomSection = createBottomSection();

      if (footer) {
        footer.insertAdjacentElement("afterend", bottomSection);
      } else {
        document.body.appendChild(bottomSection);
      }

      addTracking(bottomSection);
    }

    addDismissHandlers(topSection, bottomSection);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", insertSections);
  } else {
    insertSections();
  }
})();
