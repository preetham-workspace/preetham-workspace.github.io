// Fill GITHUB_USER once connected (e.g. "preetham-madabattula")
// Every Download APK and GitHub link activates automatically.
const GITHUB_USER = "preetham-workspace";

const APP_DETAILS = {
  chronotype: {
    name: "ChronoType",
    repo: "chronotype",
    meta: "Android · Kotlin · Jetpack Compose",
    img: "assets/chronotype.png",
    alt: "ChronoType Android app preview showing clock widget customization",
    description:
      "A customizable time widget studio built for Android home screens. Pick a typeface, dial in scale, tracking, slant, and backdrop color or photo, then pin it directly in four sizes.",
    features: [
      "60 bundled font styles with live typography controls (scale, letter spacing, slant)",
      "Four home-screen widget sizes (4×2, 2×2, 4×1, 2×1) with custom backdrop colors or blurred photos",
      "Auto day/night theme adaptation and one-tap contrast guard",
      "Live Open-Meteo weather (no API key required) and 3-city world clock layout",
      "Shareable style codes, PNG cards, and swipeable Desk Clock mode"
    ]
  },
  selah: {
    name: "Selah",
    repo: "selah",
    meta: "Android · Kotlin · Material You · Offline-first",
    img: "assets/selah.png",
    alt: "Selah Android app dark home screen",
    description:
      "A calm, offline-only Christian song lyrics app designed for quick reading without clutter, ads, or an internet connection.",
    features: [
      "100% offline local storage for hymns and worship songs",
      "Material You dynamic theming with clean dark mode",
      "Fast title and lyric search with voice search icon",
      "English and Telugu section grouping",
      "Home-screen widgets for quick access"
    ]
  },
  crashpulse: {
    name: "CrashPulse",
    repo: "crashpulse",
    meta: "Android · Kotlin · Logcat & ExitInfo · Developer utility",
    img: "assets/crashpulse.png",
    alt: "CrashPulse Android app showing crash filters and log import actions",
    description:
      "An on-device Android crash inspector for developers. Read real crash logs, ANRs, and logcat output straight from your phone, then copy, share, or export them as text files.",
    features: [
      "Filter logs by Fatal, ANR, Native, and Error events",
      "Supports one-time ADB READ_LOGS grant, ExitInfo, shared logs, and .log file import",
      "Paste raw stack traces straight from the clipboard",
      "Search by app name, package, or exception message",
      "Built-in test exception trigger for verifying log capture"
    ]
  },
  rollknob: {
    name: "RollKnob",
    repo: "rollknob",
    meta: "Android · Kotlin · Accessibility Overlay · Reading utility",
    img: "assets/rollknob.png",
    alt: "RollKnob Android app showing color swatches and scroll speed controls",
    description:
      "A quiet floating control knob that stays tucked at the edge of your display until you want hands-free scrolling through articles, feeds, docs, or recipes.",
    features: [
      "One tap starts smooth auto-scrolling; tap again to pause immediately",
      "Long-press and drag anywhere; snaps neatly to screen edges",
      "Double-tap expands a quick action menu",
      "7 knob color swatches including Graphite, Blue, Green, Amber, Red, and Indigo",
      "3 speed presets plus fine-tuned custom speed slider (px/s)"
    ]
  }
};

function getLinks(id) {
  const info = APP_DETAILS[id];
  if (!GITHUB_USER || !info) return null;
  const repoUrl = `https://github.com/${GITHUB_USER}/${info.repo}`;
  return {
    repoUrl,
    apkUrl: `${repoUrl}/releases/latest`
  };
}

// Wire card links automatically
for (const id of Object.keys(APP_DETAILS)) {
  const links = getLinks(id);
  const apkEl = document.querySelector(`[data-apk-link="${id}"]`);
  const repoEl = document.querySelector(`[data-repo-link="${id}"]`);
  if (links) {
    if (apkEl) {
      apkEl.href = links.apkUrl;
      apkEl.removeAttribute("aria-disabled");
    }
    if (repoEl) {
      repoEl.href = links.repoUrl;
      repoEl.removeAttribute("aria-disabled");
    }
  } else {
    // Open the inspection dialog smoothly until GitHub is connected
    const fallback = (e) => {
      e.preventDefault();
      openDialog(id);
    };
    apkEl?.addEventListener("click", fallback);
    repoEl?.addEventListener("click", fallback);
  }
}

// Theme toggle respecting system preference
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const storedTheme = localStorage.getItem("app-lab-theme");
if (storedTheme === "light" || storedTheme === "dark") {
  root.dataset.theme = storedTheme;
}

themeToggle.addEventListener("click", () => {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const current = root.dataset.theme || (prefersDark ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("app-lab-theme", next);
});

// Search
const searchInput = document.getElementById("search-input");
const appCards = [...document.querySelectorAll(".app-card")];
const appsSection = document.getElementById("apps");
const emptyState = document.getElementById("empty-state");
const countLabel = document.getElementById("result-count");

searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  let shown = 0;
  for (const card of appCards) {
    const text = (card.dataset.search + " " + card.innerText).toLowerCase();
    const show = !q || text.includes(q);
    card.hidden = !show;
    if (show) shown++;
  }
  appsSection.hidden = shown === 0;
  emptyState.hidden = shown > 0;
  countLabel.textContent = `${String(shown).padStart(2, "0")} app${shown === 1 ? "" : "s"}`;
});

// Native modal dialog for app details
const dialog = document.getElementById("app-dialog");
const dialogImg = document.getElementById("dialog-img");
const dialogTitle = document.getElementById("dialog-title");
const dialogMeta = document.getElementById("dialog-meta");
const dialogDesc = document.getElementById("dialog-desc");
const dialogFeatures = document.getElementById("dialog-features");
const dialogApkLink = document.getElementById("dialog-apk-link");
const dialogGithubLink = document.getElementById("dialog-github-link");
const dialogPendingNote = document.getElementById("dialog-pending-note");

function openDialog(id) {
  const info = APP_DETAILS[id];
  if (!info) return;

  dialogImg.src = info.img;
  dialogImg.alt = info.alt;
  dialogTitle.textContent = info.name;
  dialogMeta.textContent = info.meta;
  dialogDesc.textContent = info.description;
  dialogFeatures.innerHTML = "";
  for (const feat of info.features) {
    const li = document.createElement("li");
    li.textContent = feat;
    dialogFeatures.appendChild(li);
  }

  const links = getLinks(id);
  if (links) {
    dialogApkLink.href = links.apkUrl;
    dialogGithubLink.href = links.repoUrl;
    dialogApkLink.removeAttribute("aria-disabled");
    dialogGithubLink.removeAttribute("aria-disabled");
    dialogPendingNote.hidden = true;
  } else {
    dialogApkLink.href = "#";
    dialogGithubLink.href = "#";
    dialogApkLink.setAttribute("aria-disabled", "true");
    dialogGithubLink.setAttribute("aria-disabled", "true");
    dialogPendingNote.hidden = false;
  }

  dialog.showModal();
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-open]");
  if (trigger) openDialog(trigger.dataset.open);
});

// Allow clicking the preview well directly to inspect the app
for (const well of document.querySelectorAll(".preview-well")) {
  well.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openDialog(well.dataset.open);
    }
  });
}

dialog.addEventListener("close", () => {
  dialog.returnValue = "";
});

// Fallback for browsers without dialog closedby="any"
if (!("closedBy" in HTMLDialogElement.prototype)) {
  const outside = (e) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  dialog.addEventListener("pointerdown", (e) => { pressedOutside = outside(e); });
  dialog.addEventListener("pointerup", (e) => { if (pressedOutside && outside(e)) dialog.close(); });
}
