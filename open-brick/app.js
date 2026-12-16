/**
 * OpenBrick Companion App Logic (app.js)
 * ======================================
 * BEGINNER CODING GUIDE:
 * ----------------------
 * 1. `STATE` holds all of your profiles, physical NFC bricks, schedules, and stats.
 * 2. Every time you change a setting, `saveLocalState()` saves it to `localStorage`
 *    (Safari's built-in memory on your iPhone) and re-renders the screen.
 * 3. Tapping "Sync iPhone" packages `STATE` into a `shortcuts://run-shortcut` URL
 *    so Apple's Shortcuts app writes `On My iPhone/Shortcuts/OpenBrick/state.json`.
 */

const STORAGE_KEY = "openbrick_app_state_v1";

// Common iOS apps & distracting websites for 1-tap toggling
const PRESET_APPS = [
  "Instagram", "TikTok", "YouTube", "Reddit", "X",
  "Snapchat", "Facebook", "Discord", "Twitch",
  "Netflix", "Threads", "Games", "Mail"
];

const PRESET_WEBSITES = [
  { domain: "youtube.com", service: "youtube" },
  { domain: "reddit.com", service: "reddit" },
  { domain: "instagram.com", service: "instagram" },
  { domain: "tiktok.com", service: "tiktok" },
  { domain: "x.com", service: "twitter" },
  { domain: "netflix.com", service: "netflix" },
  { domain: "twitch.tv", service: "twitch" },
  { domain: "facebook.com", service: "facebook" }
];

const REFLECTION_SENTENCE =
  "I am choosing an emergency unbrick intentionally and will re-brick my phone right after.";

const HOLD_REQUIRED_SECONDS = 60;
const RING_CIRCUMFERENCE = 2 * Math.PI * 60; // ~377px for r=60 SVG circle

/**
 * Default starter state loaded the very first time you open OpenBrick.
 */
function createDefaultState() {
  return {
    version: 1,
    isBricked: false,
    activeProfileId: "deep_focus",
    stagedProfileId: "deep_focus",
    editingProfileId: "deep_focus",
    lockedByTagId: null,
    requireSameTagToUnbrick: false,
    brickedAt: null, // Unix timestamp in milliseconds when locked
    emergencyRemaining: 5,
    nextDns: {
      enabled: false,
      profileId: "",
      apiKey: ""
    },
    profiles: {
      deep_focus: {
        id: "deep_focus",
        name: "Deep Focus",
        focusModeName: "OpenBrick",
        strictMode: true,
        blockWholeBrowsers: false,
        blockedApps: ["Instagram", "TikTok", "YouTube", "Reddit", "X", "Snapchat"],
        blockedWebsites: ["youtube.com", "reddit.com", "instagram.com", "tiktok.com", "x.com"]
      },
      work: {
        id: "work",
        name: "Work / Study",
        focusModeName: "OpenBrick",
        strictMode: true,
        blockWholeBrowsers: false,
        blockedApps: ["Instagram", "TikTok", "YouTube", "Snapchat", "Netflix"],
        blockedWebsites: ["tiktok.com", "instagram.com", "netflix.com"]
      },
      sleep: {
        id: "sleep",
        name: "Night & Sleep",
        focusModeName: "OpenBrick",
        strictMode: true,
        blockWholeBrowsers: true,
        blockedApps: ["Instagram", "TikTok", "YouTube", "Reddit", "X", "Safari", "Chrome", "Mail"],
        blockedWebsites: ["youtube.com", "reddit.com", "instagram.com", "tiktok.com", "x.com"]
      }
    },
    tags: {
      brick_main: {
        id: "brick_main",
        name: "Primary Brick",
        room: "Kitchen / Hallway",
        behavior: "use_staged",
        assignedProfileId: "deep_focus"
      }
    },
    schedules: [
      {
        id: "sched_night",
        label: "Bedtime Auto-Brick",
        time: "22:30",
        days: [0, 1, 2, 3, 4, 5, 6],
        profileId: "sleep",
        enabled: false
      }
    ],
    stats: {
      totalMinutes: 0,
      sessionsCount: 0,
      streakDays: 0,
      lastSessionDate: null,
      history: []
    }
  };
}

let state = loadLocalState();
let liveTimerInterval = null;

// Emergency Hold Challenge runtime variables
let holdTimerId = null;
let holdStartMs = 0;
let stage1Passed = false;

// ==================== 1. STATE LOAD / SAVE / SHORTCUTS BRIDGE ====================

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    return { ...createDefaultState(), ...parsed };
  } catch (err) {
    console.warn("Could not parse saved state, resetting to defaults:", err);
    return createDefaultState();
  }
}

function saveLocalState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/**
 * Builds a clean, single-profile JSON snapshot for `OpenBrick/state.json`.
 * WHY ONLY THE SELECTED PROFILE IS EXPORTED:
 * Exporting only your currently selected profile lets `OpenBrick Enforcer` on
 * iPhone check `If state.json contains Current App` in 1 plain-text block —
 * requiring ZERO complicated Dictionary blocks in iOS Shortcuts!
 */
function buildShortcutsStatePayload() {
  const targetId = state.isBricked ? state.activeProfileId : state.stagedProfileId;
  const prof = state.profiles[targetId] || Object.values(state.profiles)[0];

  const appsSet = new Set(prof.blockedApps);
  if (prof.blockWholeBrowsers) {
    appsSet.add("Safari");
    appsSet.add("Chrome");
  }
  if (prof.strictMode) {
    appsSet.add("Settings");
  }

  const nextDnsServices = PRESET_WEBSITES
    .filter((p) => prof.blockedWebsites.includes(p.domain))
    .map((p) => p.service);

  return {
    version: 2,
    profileId: prof.id,
    profileName: prof.name,
    focusModeName: prof.focusModeName || "OpenBrick",
    strictMode: Boolean(prof.strictMode),
    blockedApps: Array.from(appsSet),
    blockedWebsites: [...prof.blockedWebsites],
    nextDnsServices,
    requireSameTagToUnbrick: Boolean(state.requireSameTagToUnbrick),
    emergencyRemaining: state.emergencyRemaining,
    pwaReturnUrl: window.location.origin + window.location.pathname,
    nextDns: { ...state.nextDns }
  };
}

/**
 * Builds the exact `shortcuts://run-shortcut` URL for your current profile rules.
 * Using a real `<a href="shortcuts://...">` link makes it work in BOTH Chrome and Safari on iOS!
 */
function getSyncShortcutHref() {
  const payloadText = JSON.stringify(buildShortcutsStatePayload());
  return (
    "shortcuts://run-shortcut?name=" +
    encodeURIComponent("OpenBrick Sync") +
    "&input=text&text=" +
    encodeURIComponent(payloadText)
  );
}

function updateSyncLinksHref() {
  const syncAnchor = document.getElementById("btn-sync-iphone");
  if (!syncAnchor) return;
  if (state.isBricked) {
    syncAnchor.removeAttribute("href");
  } else {
    syncAnchor.setAttribute("href", getSyncShortcutHref());
  }
}

function syncConfigToIphone(e) {
  if (state.isBricked) {
    if (e) e.preventDefault();
    showToast("🧱 Locked! Unbrick physically before syncing rule changes.");
    return;
  }
  const href = getSyncShortcutHref();
  const syncAnchor = document.getElementById("btn-sync-iphone");
  if (syncAnchor) syncAnchor.setAttribute("href", href);
  showToast("Opening iOS Shortcuts...");
  // If clicked from a <button> (not the <a> tag itself), navigate explicitly
  if (!e || e.currentTarget?.tagName !== "A") {
    window.location.href = href;
  }
}

/**
 * Parses callback query parameters when iOS Shortcuts re-opens this Web App
 * (for example: `?event=unbricked` or `?event=bricked&tag=brick_main`).
 */
function handleShortcutUrlCallbacks() {
  const params = new URLSearchParams(window.location.search);
  const event = params.get("event");
  if (!event) return;

  if (event === "synced") {
    showToast("✅ Synced with iPhone Shortcuts (OpenBrick/state.json)!");
  } else if (event === "bricked") {
    const tagId = params.get("tag") || "brick_main";
    activateBrickLock(tagId, false);
    showToast("🧱 Phone Bricked via physical NFC tag!");
  } else if (event === "unbricked") {
    completeUnbrickSession("NFC Brick Tap");
    showToast("🔓 Phone Unbricked! Session logged.");
  } else if (event === "emergency_done") {
    showToast("🚨 Emergency Unbrick applied on iPhone.");
  }

  // Clean URL bar so refreshing doesn't re-trigger the event
  const cleanUrl = window.location.pathname;
  window.history.replaceState({}, document.title, cleanUrl);
}

// ==================== 2. CORE LOCK / UNLOCK & ANALYTICS ====================

function activateBrickLock(tagId = "brick_main", isPreview = false) {
  const tag = state.tags[tagId] || Object.values(state.tags)[0];
  if (tag && tag.behavior === "unlock_only") {
    showToast("ℹ️ That Brick is set to Unlock-Only.");
    return;
  }

  const targetProfileId =
    tag && tag.behavior === "force_profile" && state.profiles[tag.assignedProfileId]
      ? tag.assignedProfileId
      : state.stagedProfileId;

  state.isBricked = true;
  state.activeProfileId = targetProfileId;
  state.lockedByTagId = tag ? tag.id : "brick_main";
  state.brickedAt = Date.now();
  saveLocalState();
  renderAll();

  if (isPreview) {
    showToast(`🧱 Preview: Bricked in "${state.profiles[targetProfileId].name}" mode!`);
  }
}

function completeUnbrickSession(methodLabel = "Physical Brick") {
  if (state.isBricked && state.brickedAt) {
    const elapsedMinutes = Math.max(1, Math.round((Date.now() - state.brickedAt) / 60000));
    const prof = state.profiles[state.activeProfileId];
    const todayStr = new Date().toISOString().slice(0, 10);

    // Update streak if this is a new day
    if (state.stats.lastSessionDate !== todayStr) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      state.stats.streakDays =
        state.stats.lastSessionDate === yesterday ? state.stats.streakDays + 1 : 1;
      state.stats.lastSessionDate = todayStr;
    }

    state.stats.totalMinutes += elapsedMinutes;
    state.stats.sessionsCount += 1;
    state.stats.history.unshift({
      profileName: prof ? prof.name : "Focus",
      minutes: elapsedMinutes,
      endedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      date: todayStr,
      method: methodLabel
    });
    state.stats.history = state.stats.history.slice(0, 15);
  }

  state.isBricked = false;
  state.lockedByTagId = null;
  state.brickedAt = null;
  saveLocalState();
  renderAll();
}

// ==================== 3. UI RENDERING ====================

function formatDurationHMS(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hrs = String(Math.floor(totalSec / 3600)).padStart(2, "0");
  const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
  const secs = String(totalSec % 60).padStart(2, "0");
  return `${hrs}:${mins}:${secs}`;
}

function formatTotalMinutes(mins) {
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function renderDashboard() {
  const heroCard = document.getElementById("hero-status-card");
  const statusLabel = document.getElementById("status-label");
  const lockedBadge = document.getElementById("locked-by-badge");
  const caption = document.getElementById("hero-caption");
  const stagedSelect = document.getElementById("select-staged-profile");
  const chipsWrap = document.getElementById("active-protection-chips");
  const btnSimTap = document.getElementById("btn-simulate-tap");
  const btnEmerg = document.getElementById("btn-open-emergency");

  // Populate profile dropdown
  stagedSelect.innerHTML = "";
  for (const prof of Object.values(state.profiles)) {
    const opt = document.createElement("option");
    opt.value = prof.id;
    opt.textContent = `${prof.name} (${prof.blockedApps.length} apps, ${prof.blockedWebsites.length} sites)`;
    if (prof.id === (state.isBricked ? state.activeProfileId : state.stagedProfileId)) {
      opt.selected = true;
    }
    stagedSelect.appendChild(opt);
  }
  stagedSelect.disabled = state.isBricked;

  const currentProf =
    state.profiles[state.isBricked ? state.activeProfileId : state.stagedProfileId] ||
    Object.values(state.profiles)[0];

  // Protection summary chips
  chipsWrap.innerHTML = "";
  if (currentProf) {
    const pills = [
      `📵 ${currentProf.blockedApps.length} Apps Blocked`,
      currentProf.blockWholeBrowsers
        ? "🌐 All Browsers Blocked"
        : `🌐 ${currentProf.blockedWebsites.length} Websites Listed`,
      currentProf.strictMode ? "🔒 Strict Mode ON" : "🔓 Strict Mode Off",
      `🔕 Focus: ${currentProf.focusModeName}`
    ];
    for (const text of pills) {
      const span = document.createElement("span");
      span.className = "prot-chip";
      span.textContent = text;
      chipsWrap.appendChild(span);
    }
  }

  if (state.isBricked) {
    heroCard.classList.add("is-bricked");
    statusLabel.textContent = "BRICKED";
    const lockTag = state.tags[state.lockedByTagId];
    lockedBadge.textContent = lockTag ? `Locked via ${lockTag.name}` : "Locked via OpenBrick";
    caption.textContent =
      "Distracting apps & notifications are locked. Walk over and tap your physical 3D-printed OpenBrick to unlock.";
    btnSimTap.textContent = "🛜 Simulate Physical NFC Unbrick";
    btnEmerg.classList.remove("hidden");
    document.getElementById("emerg-count-inline").textContent = state.emergencyRemaining;
    startLiveStopwatch();
  } else {
    heroCard.classList.remove("is-bricked");
    statusLabel.textContent = "UNBRICKED";
    lockedBadge.textContent = "Ready to Tap";
    caption.textContent =
      "Choose a Focus Profile below, then tap the top back edge of your iPhone to your 3D-printed OpenBrick.";
    btnSimTap.textContent = "🛜 Simulate NFC Tap (Preview Lock)";
    btnEmerg.classList.add("hidden");
    stopLiveStopwatch();
    document.getElementById("live-timer").textContent = "00:00:00";
  }

  // Stats cards
  document.getElementById("stat-streak").textContent = state.stats.streakDays;
  document.getElementById("stat-total-time").textContent = formatTotalMinutes(state.stats.totalMinutes);
  document.getElementById("stat-sessions").textContent = state.stats.sessionsCount;
  document.getElementById("stat-emergency").textContent = state.emergencyRemaining;

  // Recent History
  const histList = document.getElementById("history-list");
  histList.innerHTML = "";
  if (state.stats.history.length === 0) {
    const empty = document.createElement("li");
    empty.className = "muted-sm";
    empty.textContent = "No completed focus sessions yet — tap Simulate NFC Tap or pair your physical Brick!";
    histList.appendChild(empty);
  } else {
    for (const item of state.stats.history) {
      const li = document.createElement("li");
      li.className = "list-item";
      li.innerHTML = `
        <div>
          <div class="list-item-title">${escapeHtml(item.profileName)} • ${formatTotalMinutes(item.minutes)}</div>
          <div class="list-item-meta">${escapeHtml(item.date)} at ${escapeHtml(item.endedAt)} (${escapeHtml(item.method)})</div>
        </div>
        <span class="badge-count">+${item.minutes}m</span>
      `;
      histList.appendChild(li);
    }
  }
}

function startLiveStopwatch() {
  stopLiveStopwatch();
  const update = () => {
    const elapsed = state.brickedAt ? Date.now() - state.brickedAt : 0;
    document.getElementById("live-timer").textContent = formatDurationHMS(elapsed);
  };
  update();
  liveTimerInterval = setInterval(update, 1000);
}

function stopLiveStopwatch() {
  if (liveTimerInterval) {
    clearInterval(liveTimerInterval);
    liveTimerInterval = null;
  }
}

function renderProfilesTab() {
  const lockBanner = document.getElementById("profiles-lock-banner");
  lockBanner.classList.toggle("hidden", !state.isBricked);

  if (!state.profiles[state.editingProfileId]) {
    state.editingProfileId = Object.keys(state.profiles)[0];
  }
  const prof = state.profiles[state.editingProfileId];

  // Render profile selector pills
  const pillsContainer = document.getElementById("profile-pills");
  pillsContainer.innerHTML = "";
  for (const p of Object.values(state.profiles)) {
    const btn = document.createElement("button");
    btn.className = "profile-pill" + (p.id === prof.id ? " active" : "");
    btn.textContent = p.name;
    btn.addEventListener("click", () => {
      state.editingProfileId = p.id;
      saveLocalState();
      renderProfilesTab();
    });
    pillsContainer.appendChild(btn);
  }

  const nameIn = document.getElementById("prof-name");
  const focusIn = document.getElementById("prof-focus-mode");
  const strictIn = document.getElementById("prof-strict");
  const browsersIn = document.getElementById("prof-block-browsers");

  nameIn.value = prof.name;
  focusIn.value = prof.focusModeName || "OpenBrick";
  strictIn.checked = Boolean(prof.strictMode);
  browsersIn.checked = Boolean(prof.blockWholeBrowsers);

  // Disable editing while Bricked so user can't cheat!
  const locked = state.isBricked;
  nameIn.disabled = locked;
  focusIn.disabled = locked;
  strictIn.disabled = locked;
  browsersIn.disabled = locked;
  document.getElementById("btn-new-profile").disabled = locked;
  document.getElementById("btn-delete-profile").disabled =
    locked || Object.keys(state.profiles).length <= 1;
  document.getElementById("btn-save-sync-profile").disabled = locked;

  // Render App Chips (union of presets + any custom apps in this profile)
  const allApps = Array.from(new Set([...PRESET_APPS, ...prof.blockedApps]));
  const appsGrid = document.getElementById("app-presets-grid");
  appsGrid.innerHTML = "";
  for (const appName of allApps) {
    const selected = prof.blockedApps.includes(appName);
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "selectable-chip" + (selected ? " selected" : "");
    chip.textContent = (selected ? "✕ " : "+ ") + appName;
    chip.disabled = locked;
    chip.addEventListener("click", () => {
      if (state.isBricked) return;
      if (selected) {
        prof.blockedApps = prof.blockedApps.filter((a) => a !== appName);
      } else {
        prof.blockedApps.push(appName);
      }
      saveLocalState();
      renderAll();
    });
    appsGrid.appendChild(chip);
  }
  document.getElementById("blocked-apps-count").textContent = `${prof.blockedApps.length} blocked`;

  // Render Website Chips
  const allDomains = Array.from(
    new Set([...PRESET_WEBSITES.map((w) => w.domain), ...prof.blockedWebsites])
  );
  const sitesGrid = document.getElementById("site-presets-grid");
  sitesGrid.innerHTML = "";
  for (const domain of allDomains) {
    const selected = prof.blockedWebsites.includes(domain);
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "selectable-chip" + (selected ? " selected" : "");
    chip.textContent = (selected ? "✕ " : "+ ") + domain;
    chip.disabled = locked;
    chip.addEventListener("click", () => {
      if (state.isBricked) return;
      if (selected) {
        prof.blockedWebsites = prof.blockedWebsites.filter((d) => d !== domain);
      } else {
        prof.blockedWebsites.push(domain);
      }
      saveLocalState();
      renderAll();
    });
    sitesGrid.appendChild(chip);
  }
  document.getElementById("blocked-sites-count").textContent =
    prof.blockWholeBrowsers ? "All Browsers" : `${prof.blockedWebsites.length} sites`;

  // NextDNS optional card
  const ndToggle = document.getElementById("nextdns-enabled");
  const ndFields = document.getElementById("nextdns-fields");
  ndToggle.checked = Boolean(state.nextDns.enabled);
  ndToggle.disabled = locked;
  ndFields.classList.toggle("hidden", !state.nextDns.enabled);
  document.getElementById("nextdns-profile-id").value = state.nextDns.profileId || "";
  document.getElementById("nextdns-api-key").value = state.nextDns.apiKey || "";
  document.getElementById("nextdns-profile-id").disabled = locked;
  document.getElementById("nextdns-api-key").disabled = locked;
}

function renderBricksAndSchedulesTab() {
  const locked = state.isBricked;
  const sameTagChk = document.getElementById("chk-same-tag-only");
  sameTagChk.checked = Boolean(state.requireSameTagToUnbrick);
  sameTagChk.disabled = locked;

  // Populate profile dropdowns in Tag & Schedule forms
  for (const selectId of ["new-tag-profile", "new-sched-profile"]) {
    const sel = document.getElementById(selectId);
    sel.innerHTML = "";
    for (const prof of Object.values(state.profiles)) {
      const opt = document.createElement("option");
      opt.value = prof.id;
      opt.textContent = prof.name;
      sel.appendChild(opt);
    }
  }

  // Render Registered NFC Bricks
  const tagsList = document.getElementById("tags-list");
  tagsList.innerHTML = "";
  const behaviorLabels = {
    use_staged: "Uses Dashboard Profile",
    force_profile: "Forces Assigned Profile",
    unlock_only: "Unlock-Only Station"
  };

  for (const tag of Object.values(state.tags)) {
    const assignedProf = state.profiles[tag.assignedProfileId];
    const div = document.createElement("div");
    div.className = "list-item";
    div.innerHTML = `
      <div>
        <div class="list-item-title">🛜 ${escapeHtml(tag.name)} <code>${escapeHtml(tag.id)}</code></div>
        <div class="list-item-meta">${escapeHtml(tag.room)} • ${behaviorLabels[tag.behavior] || tag.behavior}${
          tag.behavior === "force_profile" && assignedProf ? ` (${escapeHtml(assignedProf.name)})` : ""
        }</div>
      </div>
    `;
    if (Object.keys(state.tags).length > 1 && !locked) {
      const delBtn = document.createElement("button");
      delBtn.className = "btn btn-ghost btn-xs text-danger";
      delBtn.textContent = "Remove";
      delBtn.addEventListener("click", () => {
        delete state.tags[tag.id];
        saveLocalState();
        renderAll();
      });
      div.appendChild(delBtn);
    }
    tagsList.appendChild(div);
  }

  // Render Auto-Brick Schedules
  const schedList = document.getElementById("schedules-list");
  schedList.innerHTML = "";
  for (const sched of state.schedules) {
    const prof = state.profiles[sched.profileId];
    const div = document.createElement("div");
    div.className = "list-item";
    div.innerHTML = `
      <div>
        <div class="list-item-title">⏰ ${escapeHtml(sched.time)} — ${escapeHtml(sched.label)}</div>
        <div class="list-item-meta">Locks into ${prof ? escapeHtml(prof.name) : "Focus"} (Physical NFC tap to unlock)</div>
      </div>
    `;
    const rightWrap = document.createElement("div");
    rightWrap.style.display = "flex";
    rightWrap.style.alignItems = "center";
    rightWrap.style.gap = "0.5rem";

    const chk = document.createElement("input");
    chk.type = "checkbox";
    chk.className = "toggle-switch";
    chk.checked = Boolean(sched.enabled);
    chk.disabled = locked;
    chk.addEventListener("change", () => {
      sched.enabled = chk.checked;
      saveLocalState();
    });
    rightWrap.appendChild(chk);

    if (!locked) {
      const del = document.createElement("button");
      del.className = "btn btn-ghost btn-xs text-danger";
      del.textContent = "✕";
      del.addEventListener("click", () => {
        state.schedules = state.schedules.filter((s) => s.id !== sched.id);
        saveLocalState();
        renderAll();
      });
      rightWrap.appendChild(del);
    }
    div.appendChild(rightWrap);
    schedList.appendChild(div);
  }
}

function renderSetupWizardDynamicBoxes() {
  // Show exact Tag IDs for Shortcuts NFC Automation input
  const tagLines = Object.values(state.tags).map(
    (t) => `${t.name} (${t.room}) -> Pass Text: "${t.id}"`
  );
  document.getElementById("wizard-tag-ids").textContent = tagLines.join("  |  ");

  // Compute union of all apps watched across all profiles + Strict Mode apps
  const unionSet = new Set(["Settings", "Shortcuts"]);
  for (const prof of Object.values(state.profiles)) {
    prof.blockedApps.forEach((a) => unionSet.add(a));
    if (prof.blockWholeBrowsers) {
      unionSet.add("Safari");
      unionSet.add("Chrome");
    }
  }
  document.getElementById("wizard-union-apps").textContent = Array.from(unionSet).join(", ");
}

function renderAll() {
  renderDashboard();
  renderProfilesTab();
  renderBricksAndSchedulesTab();
  renderSetupWizardDynamicBoxes();
  updateSyncLinksHref();
}

// ==================== 4. EMERGENCY UNBRICK (60s HOLD + MINDFUL TYPING) ====================

function openEmergencyModal() {
  if (state.emergencyRemaining <= 0) {
    showToast("🚫 0 Emergency Unbricks left! You must tap your physical OpenBrick.");
    return;
  }
  stage1Passed = false;
  resetHoldTimer("Stage 1 of 2: Press and hold continuously for 60 seconds. Lifting early resets to 60s.");
  document.getElementById("modal-emerg-left").textContent = state.emergencyRemaining;
  document.getElementById("emerg-stage-1").classList.remove("hidden");
  document.getElementById("emerg-stage-2").classList.add("hidden");
  document.getElementById("reflection-target").textContent = REFLECTION_SENTENCE;
  document.getElementById("input-reflection").value = "";
  document.getElementById("btn-confirm-emergency").disabled = true;
  document.getElementById("emergency-modal").classList.remove("hidden");
}

function closeEmergencyModal() {
  resetHoldTimer("");
  document.getElementById("emergency-modal").classList.add("hidden");
}

function startHoldTimer(e) {
  if (e) e.preventDefault();
  if (stage1Passed || holdTimerId) return;

  holdStartMs = Date.now();
  document.getElementById("hold-status-msg").textContent =
    "Keep holding still... do not lift your thumb or switch apps.";

  holdTimerId = setInterval(() => {
    const elapsedSec = (Date.now() - holdStartMs) / 1000;
    const remaining = Math.max(0, Math.ceil(HOLD_REQUIRED_SECONDS - elapsedSec));
    const progress = Math.min(1, elapsedSec / HOLD_REQUIRED_SECONDS);

    document.getElementById("hold-countdown").textContent = `${remaining}s`;
    document.getElementById("hold-ring-circle").style.strokeDashoffset =
      String(RING_CIRCUMFERENCE * (1 - progress));

    if (elapsedSec >= HOLD_REQUIRED_SECONDS) {
      clearInterval(holdTimerId);
      holdTimerId = null;
      stage1Passed = true;
      document.getElementById("emerg-stage-1").classList.add("hidden");
      document.getElementById("emerg-stage-2").classList.remove("hidden");
      document.getElementById("input-reflection").focus();
    }
  }, 100);
}

function resetHoldTimer(customMessage) {
  if (holdTimerId) {
    clearInterval(holdTimerId);
    holdTimerId = null;
  }
  if (!stage1Passed) {
    document.getElementById("hold-countdown").textContent = `${HOLD_REQUIRED_SECONDS}s`;
    document.getElementById("hold-ring-circle").style.strokeDashoffset = String(RING_CIRCUMFERENCE);
    if (customMessage) {
      document.getElementById("hold-status-msg").textContent = customMessage;
    }
  }
}

function executeEmergencyUnbrick() {
  if (!stage1Passed || state.emergencyRemaining <= 0) return;
  const typed = document.getElementById("input-reflection").value.trim();
  if (typed !== REFLECTION_SENTENCE) return;

  state.emergencyRemaining -= 1;
  completeUnbrickSession("Emergency Unbrick");
  closeEmergencyModal();

  // Trigger the dedicated 3-block `OpenBrick Emergency` Shortcut (<0.2s execution!)
  const shortcutUrl =
    "shortcuts://run-shortcut?name=" +
    encodeURIComponent("OpenBrick Emergency") +
    "&input=text&text=UNLOCKED";

  showToast(`🚨 Emergency Unbrick used (${state.emergencyRemaining} remaining).`);
  setTimeout(() => {
    window.location.href = shortcutUrl;
  }, 350);
}

// ==================== 5. HELPERS & EVENT LISTENERS ====================

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = String(str ?? "");
  return div.innerHTML;
}

let toastTimeout = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => el.classList.add("hidden"), 3200);
}

function bindEvents() {
  // Bottom Tab Navigation
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-panel").forEach((panel) => {
        panel.classList.toggle("active", panel.id === `tab-${target}`);
      });
    });
  });

  // Sync to iPhone Buttons
  document.getElementById("btn-sync-iphone").addEventListener("click", syncConfigToIphone);
  document.getElementById("btn-save-sync-profile").addEventListener("click", syncConfigToIphone);
  document.getElementById("btn-test-sync-wizard").addEventListener("click", syncConfigToIphone);

  // Dashboard Staged Profile selector
  document.getElementById("select-staged-profile").addEventListener("change", (e) => {
    if (state.isBricked) return;
    state.stagedProfileId = e.target.value;
    saveLocalState();
    renderAll();
  });

  // Simulate NFC Tap (Great for testing on desktop or before printing!)
  document.getElementById("btn-simulate-tap").addEventListener("click", () => {
    if (state.isBricked) {
      completeUnbrickSession("Simulated NFC Tap");
      showToast("🔓 Preview: Phone Unbricked!");
    } else {
      activateBrickLock("brick_main", true);
    }
  });

  // Clear History
  document.getElementById("btn-clear-history").addEventListener("click", () => {
    state.stats.history = [];
    saveLocalState();
    renderDashboard();
  });

  // Profile Editor Inputs
  document.getElementById("prof-name").addEventListener("input", (e) => {
    if (state.isBricked) return;
    state.profiles[state.editingProfileId].name = e.target.value || "Untitled Profile";
    saveLocalState();
    renderDashboard();
  });

  document.getElementById("prof-focus-mode").addEventListener("input", (e) => {
    if (state.isBricked) return;
    state.profiles[state.editingProfileId].focusModeName = e.target.value || "OpenBrick";
    saveLocalState();
  });

  document.getElementById("prof-strict").addEventListener("change", (e) => {
    if (state.isBricked) return;
    state.profiles[state.editingProfileId].strictMode = e.target.checked;
    saveLocalState();
    renderDashboard();
  });

  document.getElementById("prof-block-browsers").addEventListener("change", (e) => {
    if (state.isBricked) return;
    state.profiles[state.editingProfileId].blockWholeBrowsers = e.target.checked;
    saveLocalState();
    renderAll();
  });

  // Add Custom App
  document.getElementById("btn-add-custom-app").addEventListener("click", () => {
    if (state.isBricked) return;
    const input = document.getElementById("input-custom-app");
    const val = input.value.trim();
    if (!val) return;
    const prof = state.profiles[state.editingProfileId];
    if (!prof.blockedApps.includes(val)) prof.blockedApps.push(val);
    input.value = "";
    saveLocalState();
    renderAll();
  });

  // Add Custom Website Domain
  document.getElementById("btn-add-custom-site").addEventListener("click", () => {
    if (state.isBricked) return;
    const input = document.getElementById("input-custom-site");
    const val = input.value.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    if (!val) return;
    const prof = state.profiles[state.editingProfileId];
    if (!prof.blockedWebsites.includes(val)) prof.blockedWebsites.push(val);
    input.value = "";
    saveLocalState();
    renderAll();
  });

  // Create & Delete Profile
  document.getElementById("btn-new-profile").addEventListener("click", () => {
    if (state.isBricked) return;
    const id = "prof_" + Date.now().toString(36);
    state.profiles[id] = {
      id,
      name: "Custom Focus",
      focusModeName: "OpenBrick",
      strictMode: true,
      blockWholeBrowsers: false,
      blockedApps: ["Instagram", "TikTok", "YouTube"],
      blockedWebsites: ["youtube.com", "tiktok.com"]
    };
    state.editingProfileId = id;
    saveLocalState();
    renderAll();
  });

  document.getElementById("btn-delete-profile").addEventListener("click", () => {
    if (state.isBricked || Object.keys(state.profiles).length <= 1) return;
    delete state.profiles[state.editingProfileId];
    const remainingId = Object.keys(state.profiles)[0];
    state.editingProfileId = remainingId;
    if (!state.profiles[state.stagedProfileId]) state.stagedProfileId = remainingId;
    if (!state.profiles[state.activeProfileId]) state.activeProfileId = remainingId;
    saveLocalState();
    renderAll();
  });

  // NextDNS Local Settings
  document.getElementById("nextdns-enabled").addEventListener("change", (e) => {
    if (state.isBricked) return;
    state.nextDns.enabled = e.target.checked;
    saveLocalState();
    renderProfilesTab();
  });
  document.getElementById("nextdns-profile-id").addEventListener("input", (e) => {
    state.nextDns.profileId = e.target.value.trim();
    saveLocalState();
  });
  document.getElementById("nextdns-api-key").addEventListener("input", (e) => {
    state.nextDns.apiKey = e.target.value.trim();
    saveLocalState();
  });

  // Multi-Tag Physical Bricks & Same-Tag Toggle
  document.getElementById("chk-same-tag-only").addEventListener("change", (e) => {
    if (state.isBricked) return;
    state.requireSameTagToUnbrick = e.target.checked;
    saveLocalState();
  });

  document.getElementById("btn-add-tag").addEventListener("click", () => {
    if (state.isBricked) return;
    const nameIn = document.getElementById("new-tag-name");
    const roomIn = document.getElementById("new-tag-room");
    const name = nameIn.value.trim();
    if (!name) {
      showToast("Enter a nickname for your physical Brick first.");
      return;
    }
    const slug = "brick_" + name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
    const id = state.tags[slug] ? `${slug}_${Object.keys(state.tags).length + 1}` : slug;
    state.tags[id] = {
      id,
      name,
      room: roomIn.value.trim() || "Home",
      behavior: document.getElementById("new-tag-behavior").value,
      assignedProfileId: document.getElementById("new-tag-profile").value
    };
    nameIn.value = "";
    roomIn.value = "";
    saveLocalState();
    renderAll();
    showToast(`Added physical Brick "${name}" (ID: ${id})`);
  });

  // Add Auto-Brick Schedule
  document.getElementById("btn-add-schedule").addEventListener("click", () => {
    if (state.isBricked) return;
    const labelIn = document.getElementById("new-sched-label");
    const timeVal = document.getElementById("new-sched-time").value || "22:00";
    const profId = document.getElementById("new-sched-profile").value;
    state.schedules.push({
      id: "sched_" + Date.now().toString(36),
      label: labelIn.value.trim() || "Daily Auto-Brick",
      time: timeVal,
      days: [0, 1, 2, 3, 4, 5, 6],
      profileId: profId,
      enabled: true
    });
    labelIn.value = "";
    saveLocalState();
    renderAll();
  });

  // Setup Wizard Helpers
  document.getElementById("btn-copy-path").addEventListener("click", () => {
    navigator.clipboard?.writeText("openbrick_rules.txt");
    showToast("Copied filename: openbrick_rules.txt");
  });

  document.getElementById("btn-download-state").addEventListener("click", () => {
    const jsonStr = JSON.stringify(buildShortcutsStatePayload(), null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "state.json";
    a.click();
    URL.revokeObjectURL(a.href);
    showToast("Downloaded starter state.json!");
  });

  // Emergency Unbrick Modal & Anti-Cheat Listeners
  document.getElementById("btn-open-emergency").addEventListener("click", openEmergencyModal);
  document.getElementById("btn-close-emergency").addEventListener("click", closeEmergencyModal);

  const holdBtn = document.getElementById("btn-hold-60s");
  holdBtn.addEventListener("pointerdown", startHoldTimer);
  ["pointerup", "pointerleave", "pointercancel", "touchend", "touchcancel"].forEach((evtName) => {
    holdBtn.addEventListener(evtName, () => {
      if (holdTimerId) {
        resetHoldTimer("Released too early — timer reset back to 60 seconds!");
      }
    });
  });

  // Anti-cheat: if user switches apps or locks screen during the 60s hold, reset immediately!
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && holdTimerId) {
      resetHoldTimer("App left foreground — timer reset back to 60 seconds!");
    }
  });
  window.addEventListener("blur", () => {
    if (holdTimerId) {
      resetHoldTimer("Focus lost — timer reset back to 60 seconds!");
    }
  });

  // Stage 2: Mindful exact-match typing with paste/drop blocked
  const reflInput = document.getElementById("input-reflection");
  ["paste", "drop"].forEach((evtName) => {
    reflInput.addEventListener(evtName, (e) => {
      e.preventDefault();
      showToast("Copy-paste is disabled — type mindfully.");
    });
  });

  reflInput.addEventListener("input", () => {
    const val = reflInput.value;
    let matchedChars = 0;
    for (let i = 0; i < val.length && i < REFLECTION_SENTENCE.length; i++) {
      if (val[i] === REFLECTION_SENTENCE[i]) matchedChars++;
      else break;
    }
    const pct = Math.round((matchedChars / REFLECTION_SENTENCE.length) * 100);
    const exact = val.trim() === REFLECTION_SENTENCE;
    document.getElementById("reflection-progress").textContent = exact
      ? "✅ Reflection complete — Emergency Unbrick unlocked."
      : `${pct}% matched (must match character-for-character)`;
    document.getElementById("btn-confirm-emergency").disabled = !exact;
  });

  document.getElementById("btn-confirm-emergency").addEventListener("click", executeEmergencyUnbrick);
}

// Register offline Service Worker so the Home Screen app works in Airplane Mode
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

// Boot the app!
bindEvents();
handleShortcutUrlCallbacks();
renderAll();
