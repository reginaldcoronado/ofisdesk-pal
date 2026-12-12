/* ==========================================================================
   CORONA ECOSYSTEM SHARED BRIDGE + KID-FRIENDLY AI BUDDY + HOW-TO + PWA INSTALL
   Drop identically into corona-cut, corona-forge, ofisdesk-pal & Portfolio Hub
   ========================================================================== */
(function (global) {
  "use strict";

  // 1. Unicode-Safe Base64URL Encode / Decode
  function encodePayload(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodePayload(encoded) {
    if (!encoded) return null;
    try {
      if (encoded.startsWith("%7B") || encoded.startsWith("{")) {
        return JSON.parse(decodeURIComponent(encoded));
      }
      const b64 = encoded.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((encoded.length + 3) % 4);
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) {
      console.warn("[CoronaBridge] Payload decode skipped:", e);
      return null;
    }
  }

  // Friendly Grade-4 names so kids understand every look & speed immediately
  const FRIENDLY_LOOKS = {
    "neutral-rec709": "Natural & True Colors",
    "cinematic-teal-orange": "Cool Action Movie Colors",
    "crisp-tech-review": "Super Bright & Sharp",
    "vintage-film-grain": "Warm Retro Story Look"
  };

  // 2. Co-Adaptive Simple AI Buddies (Plain English for Grade 4+ Creators)
  const SimpleAI = {
    analyzeCutStage(canvas, sceneMeta = {}, incomingForgeAI = null) {
      let avgLuma = 128;
      let contrastSpread = 50;
      if (canvas && canvas.width && canvas.height) {
        try {
          const sample = document.createElement("canvas");
          sample.width = 64;
          sample.height = 36;
          const sctx = sample.getContext("2d");
          sctx.drawImage(canvas, 0, 0, 64, 36);
          const pixels = sctx.getImageData(0, 0, 64, 36).data;
          let sum = 0, min = 255, max = 0;
          for (let i = 0; i < pixels.length; i += 4) {
            const y = Math.round(0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2]);
            sum += y;
            if (y < min) min = y;
            if (y > max) max = y;
          }
          avgLuma = Math.round(sum / (pixels.length / 4));
          contrastSpread = max - min;
        } catch (e) {}
      }

      const durationSec = Number(sceneMeta.durationSec) || 30;
      const recommendedLut =
        incomingForgeAI && incomingForgeAI.hookStyle === "Bold Outcome"
          ? "cinematic-teal-orange"
          : avgLuma < 85
            ? "cinematic-teal-orange"
            : contrastSpread > 180
              ? "crisp-tech-review"
              : "neutral-rec709";

      const friendlyLookName = FRIENDLY_LOOKS[recommendedLut] || "Natural & True Colors";
      const recommendedBpm =
        incomingForgeAI && incomingForgeAI.recommendedBpm
          ? incomingForgeAI.recommendedBpm
          : durationSec <= 30
            ? 124
            : 104;

      const lightNote =
        avgLuma < 85
          ? "Your picture looks a little dark! Let's brighten it up and add \"" + friendlyLookName + "\"."
          : avgLuma > 210
            ? "Your picture is super bright! Try \"" + friendlyLookName + "\" so details stay clear."
            : "Great lighting! Try the \"" + friendlyLookName + "\" look so your colors pop on phones and TVs.";

      const kidMessage = incomingForgeAI
        ? "Got your story plan from Corona Forge! " + lightNote
        : lightNote;

      return {
        sourceAgent: "CoronaCut-LookBuddy-v1",
        avgLuma,
        contrastSpread,
        recommendedLut,
        friendlyLookName,
        recommendedBpm,
        estimatedPomodoros: Math.max(1, Math.ceil(durationSec / 25)),
        safeZoneLock: "90-action-80-title",
        kidHeadline: "Color & Look Buddy",
        kidMessage,
        kidButtonLabel: "Try " + friendlyLookName,
        pacingHint: durationSec <= 30 ? "Quick 2.5s exciting start, then 4s scenes" : "Steady 5s scenes with clear title borders",
        adaptedFromForge: incomingForgeAI || null
      };
    },

    analyzeForgeTimeline(forgeMeta = {}, incomingCutAI = null) {
      const title = String(forgeMeta.title || "My Video");
      const bpm = (incomingCutAI && incomingCutAI.recommendedBpm) || Number(forgeMeta.bpm) || 120;
      const durationSec = Number(forgeMeta.durationSec) || 30;
      const beatIntervalSec = Number((60 / bpm).toFixed(2));
      const hookStyle = /how|secret|why|fast|review|build|cool|fun/i.test(title) ? "Pattern Interrupt" : "Bold Outcome";
      const speedLabel = bpm >= 118 ? "Fast & Energetic" : "Calm & Steady";

      const kidMessage = incomingCutAI
        ? "Got your picture from Corona Cut! I matched a " + speedLabel.toLowerCase() + " music beat and kept your words inside the TV safe border."
        : "Your video is " + durationSec + " seconds long! Match your clips to a " + speedLabel.toLowerCase() + " beat so it feels fun to watch.";

      return {
        sourceAgent: "CoronaForge-StoryBuddy-v1",
        hookStyle,
        recommendedBpm: bpm,
        beatIntervalSec,
        targetDurationSec: durationSec,
        safeZoneRespected: Boolean(incomingCutAI && incomingCutAI.safeZoneLock),
        recommendedCutLut: (incomingCutAI && incomingCutAI.recommendedLut) || "crisp-tech-review",
        kidHeadline: "Story & Beat Buddy",
        kidMessage,
        kidButtonLabel: "Match Clips to Music Beat",
        pacingHint: `Change clips every ${(beatIntervalSec * 4).toFixed(1)} seconds to match the beat`,
        adaptedFromCut: incomingCutAI || null
      };
    }
  };

  // 3. Universal 1-Click PWA "Install App" Engine (Disabled when enableInstall: false)
  let deferredInstallPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById("corona-install-fab");
    if (btn) btn.innerHTML = "📲 Install App (1-Click)";
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    const btn = document.getElementById("corona-install-fab");
    if (btn) btn.style.display = "none";
  });

  function ensureDynamicManifest(appName) {
    if (document.querySelector('link[rel="manifest"]')) return;
    try {
      const cleanName = (appName || document.title || "Creative Studio").split("—")[0].trim();
      const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="110" fill="#1d4ed8"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui,sans-serif" font-size="240" font-weight="900" fill="#ffffff">C</text></svg>`;
      const iconUrl = "data:image/svg+xml;base64," + btoa(iconSvg);
      const manifestObj = {
        name: cleanName,
        short_name: cleanName.slice(0, 18),
        start_url: window.location.pathname || "/",
        scope: "/",
        display: "standalone",
        background_color: "#0b0f19",
        theme_color: "#1d4ed8",
        icons: [
          { src: iconUrl, sizes: "192x192", type: "image/svg+xml", purpose: "any maskable" },
          { src: iconUrl, sizes: "512x512", type: "image/svg+xml", purpose: "any maskable" }
        ]
      };
      const blob = new Blob([JSON.stringify(manifestObj)], { type: "application/manifest+json" });
      const link = document.createElement("link");
      link.rel = "manifest";
      link.href = URL.createObjectURL(blob);
      document.head.appendChild(link);
    } catch (e) {}
  }

  function mountInstallButton(appName) {
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    if (isStandalone || document.getElementById("corona-install-fab")) return;

    ensureDynamicManifest(appName);

    if (!document.getElementById("corona-install-styles")) {
      const style = document.createElement("style");
      style.id = "corona-install-styles";
      style.textContent = `
        .corona-install-fab {
          position: fixed; bottom: 18px; left: 18px; z-index: 9998;
          background: linear-gradient(135deg, #7c3aed, #2563eb); color: #ffffff;
          border: 2px solid #ffffff; border-radius: 999px; padding: 12px 18px;
          font-family: system-ui, -apple-system, sans-serif; font-size: 15px; font-weight: 800;
          cursor: pointer; box-shadow: 0 10px 25px rgba(0,0,0,0.45);
          display: inline-flex; align-items: center; gap: 8px; transition: transform 0.15s ease;
        }
        .corona-install-fab:hover { transform: scale(1.05); }
      `;
      document.head.appendChild(style);
    }

    const cleanName = (appName || document.title || "this App").split("—")[0].trim();

    const installModal = document.createElement("div");
    installModal.className = "corona-howto-backdrop";
    installModal.innerHTML = `
      <div class="corona-howto-card" role="dialog" aria-modal="true" aria-label="Install ${cleanName}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h2 style="margin:0;font-size:20px;color:#ffffff;">📲 Install ${cleanName} on Your Device</h2>
          <button type="button" data-close-install style="background:#374151;color:#fff;border:none;border-radius:10px;padding:6px 12px;font-weight:700;cursor:pointer;">✕ Close</button>
        </div>
        <p style="margin:0 0 12px 0;font-size:15px;color:#cbd5e1;">Put an icon right on your Home Screen or Desktop so you can open it anytime like a real app!</p>
        <div class="corona-howto-step">
          <div>
            <strong>📱 iPhone or iPad (Safari)</strong>
            <span>1. Tap the <b>Share</b> button (square with up arrow ⬆️) at the bottom or top.<br>2. Scroll down and tap <b>"Add to Home Screen"</b> ➕.</span>
          </div>
        </div>
        <div class="corona-howto-step">
          <div>
            <strong>💻 Computer (Chrome or Edge) or Android</strong>
            <span>1. Click the <b>Install App</b> icon (💻⬇️) on the right side of your browser address bar, or open the <b>⋮ menu → "Install app / Add to Home screen"</b>.</span>
          </div>
        </div>
        <div style="margin-top:12px;text-align:right;">
          <button type="button" data-close-install style="background:#10b981;color:#052e16;border:none;border-radius:12px;padding:10px 18px;font-size:15px;font-weight:800;cursor:pointer;">👍 Got It!</button>
        </div>
      </div>
    `;

    const triggerInstall = async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === "accepted") {
          deferredInstallPrompt = null;
          installBtn.style.display = "none";
        }
      } else {
        installModal.classList.add("open");
      }
    };

    const installBtn = document.createElement("button");
    installBtn.type = "button";
    installBtn.id = "corona-install-fab";
    installBtn.className = "corona-install-fab";
    installBtn.innerHTML = deferredInstallPrompt ? "📲 Install App (1-Click)" : "📲 Install App";
    installBtn.addEventListener("click", triggerInstall);

    document.querySelectorAll("[data-install-trigger]").forEach(el => el.addEventListener("click", triggerInstall));
    installModal.querySelectorAll("[data-close-install]").forEach(el => el.addEventListener("click", () => installModal.classList.remove("open")));
    installModal.addEventListener("click", (e) => { if (e.target === installModal) installModal.classList.remove("open"); });

    document.body.appendChild(installBtn);
    document.body.appendChild(installModal);
  }

  // 4. Universal Grade-4 "How to Do It" Guided Button & Spotlight Modal
  function mountHowToGuide(config) {
    const appTitle = (config && config.appTitle) || "Creative Studio";
    const steps = (config && config.steps) || [
      { emoji: "1️⃣", title: "Pick Your File", text: "Click the big upload button or drag your picture right onto the screen.", targetSelector: "" },
      { emoji: "2️⃣", title: "Ask Your AI Buddy", text: "Tap the AI Buddy button to pick cool colors or match your music beat.", targetSelector: "" },
      { emoji: "3️⃣", title: "Save or Share", text: "Save your finished work to your computer or scan the Magic QR Code!", targetSelector: "" }
    ];

    if (!document.getElementById("corona-howto-styles")) {
      const style = document.createElement("style");
      style.id = "corona-howto-styles";
      style.textContent = `
        .corona-howto-fab {
          position: fixed; bottom: 18px; right: 18px; z-index: 9998;
          background: linear-gradient(135deg, #2563eb, #10b981); color: #ffffff;
          border: 2px solid #ffffff; border-radius: 999px; padding: 12px 20px;
          font-family: system-ui, -apple-system, sans-serif; font-size: 16px; font-weight: 800;
          cursor: pointer; box-shadow: 0 10px 25px rgba(0,0,0,0.45);
          display: inline-flex; align-items: center; gap: 8px; transition: transform 0.15s ease;
        }
        .corona-howto-fab:hover { transform: scale(1.05); }
        .corona-howto-backdrop {
          position: fixed; inset: 0; background: rgba(7, 10, 18, 0.82); z-index: 9999;
          display: none; align-items: center; justify-content: center; padding: 16px;
        }
        .corona-howto-backdrop.open { display: flex; }
        .corona-howto-card {
          background: #111827; color: #f9fafb; border: 2px solid #38bdf8;
          border-radius: 18px; max-width: 540px; width: 100%; padding: 22px;
          font-family: system-ui, -apple-system, sans-serif; box-shadow: 0 20px 50px rgba(0,0,0,0.65);
        }
        .corona-howto-step {
          background: #1f2937; border: 1px solid #374151; border-radius: 12px;
          padding: 12px 14px; margin-bottom: 10px; display: flex; align-items: center;
          justify-content: space-between; gap: 12px;
        }
        .corona-howto-step strong { display: block; font-size: 16px; color: #7dd3fc; margin-bottom: 2px; }
        .corona-howto-step span { font-size: 14px; color: #e5e7eb; line-height: 1.4; }
        .corona-howto-showbtn {
          background: #10b981; color: #052e16; border: none; border-radius: 10px;
          padding: 8px 12px; font-weight: 800; font-size: 13px; cursor: pointer; white-space: nowrap;
        }
        .corona-howto-spotlight {
          outline: 4px solid #facc15 !important; outline-offset: 4px !important;
          box-shadow: 0 0 0 8px rgba(250, 204, 21, 0.35) !important;
          transition: outline 0.2s ease;
        }
      `;
      document.head.appendChild(style);
    }

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "corona-howto-fab";
    btn.innerHTML = "❓ How to Do It (3 Easy Steps)";

    const modal = document.createElement("div");
    modal.className = "corona-howto-backdrop";
    modal.innerHTML = `
      <div class="corona-howto-card" role="dialog" aria-modal="true" aria-label="How to use ${appTitle}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h2 style="margin:0;font-size:20px;color:#ffffff;">🌟 How to Use ${appTitle}</h2>
          <button type="button" data-close-howto style="background:#374151;color:#fff;border:none;border-radius:10px;padding:6px 12px;font-weight:700;cursor:pointer;">✕ Close</button>
        </div>
        <p style="margin:0 0 14px 0;font-size:15px;color:#cbd5e1;">Follow these 3 easy steps—you can't break anything!</p>
        <div>
          ${steps.map((s, idx) => `
            <div class="corona-howto-step">
              <div>
                <strong>${s.emoji || (idx + 1) + "."} ${s.title}</strong>
                <span>${s.text}</span>
              </div>
              ${s.targetSelector ? `<button type="button" class="corona-howto-showbtn" data-spotlight="${s.targetSelector}">👆 Show Me</button>` : ""}
            </div>
          `).join("")}
        </div>
        <div style="margin-top:14px;text-align:right;">
          <button type="button" data-close-howto style="background:#2563eb;color:#fff;border:none;border-radius:12px;padding:10px 18px;font-size:15px;font-weight:800;cursor:pointer;">👍 Got It, Let's Create!</button>
        </div>
      </div>
    `;

    const openModal = () => modal.classList.add("open");
    const closeModal = () => modal.classList.remove("open");

    btn.addEventListener("click", openModal);
    document.querySelectorAll("[data-howto-trigger]").forEach(el => el.addEventListener("click", openModal));
    modal.querySelectorAll("[data-close-howto]").forEach(el => el.addEventListener("click", closeModal));
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

    modal.querySelectorAll("[data-spotlight]").forEach(spotBtn => {
      spotBtn.addEventListener("click", () => {
        const sel = spotBtn.getAttribute("data-spotlight");
        const target = sel ? document.querySelector(sel) : null;
        closeModal();
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.classList.add("corona-howto-spotlight");
          setTimeout(() => target.classList.remove("corona-howto-spotlight"), 3200);
        }
      });
    });

    document.body.appendChild(btn);
    document.body.appendChild(modal);

    // Mount 📲 Install App button unless explicitly disabled (e.g., Portfolio Hub)
    if (!config || config.enableInstall !== false) {
      mountInstallButton(appTitle);
    }
  }

  // 5. Build Shareable Magic Pass URL (#forge=, #cut=, or ?forge_scene=)
  function buildHandoffUrl(targetBaseUrl, channelKey, payload, useQuery = false) {
    const packet = {
      schema: "corona-ecosystem-handoff-v15-ai",
      ts: Date.now(),
      ...payload
    };
    const encoded = useQuery
      ? encodeURIComponent(JSON.stringify(packet))
      : encodePayload(packet);
    const cleanBase = targetBaseUrl.split("#")[0].split("?")[0];
    return useQuery
      ? `${cleanBase}?${channelKey}=${encoded}`
      : `${cleanBase}#${channelKey}=${encoded}`;
  }

  // 6. Consume Incoming Hash or Query Payload & Clean Address Bar
  function consumeHandoff(channelKeys = ["forge", "cut", "forge_scene"]) {
    const url = new URL(window.location.href);
    const hashRaw = url.hash.replace(/^#/, "");
    const hashParams = new URLSearchParams(hashRaw);

    for (const key of channelKeys) {
      const fromHash = hashParams.get(key);
      if (fromHash) {
        const data = decodePayload(fromHash);
        if (data) {
          window.history.replaceState({}, document.title, url.origin + url.pathname + url.search);
          return { channel: key, data };
        }
      }
      const fromQuery = url.searchParams.get(key);
      if (fromQuery) {
        const data = decodePayload(fromQuery);
        if (data) {
          url.searchParams.delete(key);
          const nextSearch = url.searchParams.toString();
          window.history.replaceState({}, document.title, url.origin + url.pathname + (nextSearch ? "?" + nextSearch : ""));
          return { channel: key, data };
        }
      }
    }
    return null;
  }

  // 7. Compact 480px WebP Thumbnail Packer (~6–14 KB)
  function packWebPThumb(sourceCanvas, maxWidth = 480, quality = 0.78) {
    if (!sourceCanvas) return null;
    const w = sourceCanvas.width || 1280;
    const h = sourceCanvas.height || 720;
    const scale = Math.min(1, maxWidth / w);
    const tmp = document.createElement("canvas");
    tmp.width = Math.max(1, Math.round(w * scale));
    tmp.height = Math.max(1, Math.round(h * scale));
    tmp.getContext("2d").drawImage(sourceCanvas, 0, 0, tmp.width, tmp.height);
    try {
      return tmp.toDataURL("image/webp", quality);
    } catch (e) {
      return null;
    }
  }

  // 8. Pure-JS QR Code Canvas Renderer (Byte Mode, ECC-L, Auto Version 1–14)
  const QR_CORE = (function () {
    const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x; LOG[x] = i;
      x = (x << 1) ^ (x & 128 ? 285 : 0);
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

    function polyMul(a, b) {
      const r = new Uint8Array(a.length + b.length - 1);
      for (let i = 0; i < a.length; i++)
        for (let j = 0; j < b.length; j++)
          r[i + j] ^= EXP[LOG[a[i]] + LOG[b[j]]];
      return r;
    }
    function rsGen(deg) {
      let g = new Uint8Array([1]);
      for (let i = 0; i < deg; i++) g = polyMul(g, new Uint8Array([1, EXP[i]]));
      return g;
    }
    function rsEncode(data, ecLen) {
      const gen = rsGen(ecLen);
      const res = new Uint8Array(data.length + ecLen);
      res.set(data);
      for (let i = 0; i < data.length; i++) {
        const coef = res[i];
        if (coef !== 0) {
          for (let j = 0; j < gen.length; j++) res[i + j] ^= EXP[LOG[gen[j]] + LOG[coef]];
        }
      }
      return res.slice(data.length);
    }

    const SPEC = {
      1: [19, 7, 1], 2: [34, 10, 1], 3: [55, 15, 1], 4: [80, 20, 1],
      5: [108, 26, 1], 6: [136, 18, 2], 7: [156, 20, 2], 8: [194, 24, 2],
      9: [232, 30, 2], 10: [274, 18, 4], 11: [324, 20, 4], 12: [370, 24, 4],
      13: [428, 26, 4], 14: [461, 30, 4]
    };
    const ALIGN = {
      1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34],
      7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50],
      11: [6, 30, 54], 12: [6, 32, 58], 13: [6, 34, 62], 14: [6, 26, 46, 66]
    };

    function encodeMatrix(text) {
      const bytes = new TextEncoder().encode(text);
      let ver = 1;
      while (ver <= 14 && SPEC[ver][0] < bytes.length + (ver < 10 ? 2 : 3)) ver++;
      if (ver > 14) throw new Error("QR code text is too long; use the link button instead.");

      const [totalData, ecPerBlock, blocks] = SPEC[ver];
      const bits = [];
      const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
      pushBits(4, 4);
      pushBits(bytes.length, ver < 10 ? 8 : 16);
      bytes.forEach(b => pushBits(b, 8));
      pushBits(0, Math.min(4, totalData * 8 - bits.length));
      while (bits.length % 8) bits.push(0);

      const cw = new Uint8Array(totalData);
      for (let i = 0; i < bits.length / 8; i++) {
        let v = 0;
        for (let b = 0; b < 8; b++) v = (v << 1) | bits[i * 8 + b];
        cw[i] = v;
      }
      const pads = [0xec, 0x11];
      for (let i = bits.length / 8, p = 0; i < totalData; i++, p++) cw[i] = pads[p % 2];

      const shortLen = Math.floor(totalData / blocks);
      const longBlocks = totalData % blocks;
      const dataBlocks = [], ecBlocks = [];
      let offset = 0;
      for (let b = 0; b < blocks; b++) {
        const len = shortLen + (b >= blocks - longBlocks ? 1 : 0);
        const slice = cw.slice(offset, offset + len);
        offset += len;
        dataBlocks.push(slice);
        ecBlocks.push(rsEncode(slice, ecPerBlock));
      }
      const stream = [];
      for (let i = 0; i < shortLen + 1; i++)
        for (let b = 0; b < blocks; b++) if (i < dataBlocks[b].length) stream.push(dataBlocks[b][i]);
      for (let i = 0; i < ecPerBlock; i++)
        for (let b = 0; b < blocks; b++) stream.push(ecBlocks[b][i]);

      const size = ver * 4 + 17;
      const mod = Array.from({ length: size }, () => new Int8Array(size));
      const res = Array.from({ length: size }, () => new Uint8Array(size));

      const setFn = (r, c, dark) => {
        if (r >= 0 && r < size && c >= 0 && c < size) { mod[r][c] = dark ? 1 : -1; res[r][c] = 1; }
      };
      const finder = (r, c) => {
        for (let dr = -1; dr <= 7; dr++)
          for (let dc = -1; dc <= 7; dc++) {
            const on = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 &&
              (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
            setFn(r + dr, c + dc, on);
          }
      };
      finder(0, 0); finder(0, size - 7); finder(size - 7, 0);

      const al = ALIGN[ver];
      for (const r of al) for (const c of al) {
        if (res[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++)
          for (let dc = -2; dc <= 2; dc++)
            setFn(r + dr, c + dc, Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0));
      }
      for (let i = 8; i < size - 8; i++) { setFn(6, i, i % 2 === 0); setFn(i, 6, i % 2 === 0); }
      setFn(size - 8, 8, true);

      for (let i = 0; i < 9; i++) { if (i !== 6) { res[8][i] = 1; res[i][8] = 1; } }
      for (let i = 0; i < 8; i++) { res[8][size - 1 - i] = 1; res[size - 1 - i][8] = 1; }
      if (ver >= 7) {
        for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {
          res[i][size - 11 + j] = 1; res[size - 11 + j][i] = 1;
        }
      }

      let bitIdx = 0, up = true;
      for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        for (let step = 0; step < size; step++) {
          const r = up ? size - 1 - step : step;
          for (let dx = 0; dx < 2; dx++) {
            const c = right - dx;
            if (res[r][c]) continue;
            const rawBit = bitIdx < stream.length * 8 ? ((stream[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1) : 0;
            bitIdx++;
            const masked = rawBit ^ (((r + c) % 2 === 0) ? 1 : 0);
            mod[r][c] = masked ? 1 : -1;
          }
        }
        up = !up;
      }

      const fmt = 0b111011111000100;
      const fBits = Array.from({ length: 15 }, (_, i) => (fmt >> (14 - i)) & 1);
      const c1 = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
      c1.forEach(([r, c], i) => { mod[r][c] = fBits[i] ? 1 : -1; });
      for (let i = 0; i < 7; i++) mod[size - 1 - i][8] = fBits[i] ? 1 : -1;
      for (let i = 0; i < 8; i++) mod[8][size - 8 + i] = fBits[7 + i] ? 1 : -1;

      if (ver >= 7) {
        const VER_BITS = {
          7: 0x07c94, 8: 0x085bc, 9: 0x09a99, 10: 0x0a4d3,
          11: 0x0bbf6, 12: 0x0c762, 13: 0x0d847, 14: 0x0e60d
        }[ver];
        for (let i = 0; i < 18; i++) {
          const bit = ((VER_BITS >> i) & 1) ? 1 : -1;
          const r = Math.floor(i / 3), c = size - 11 + (i % 3);
          mod[r][c] = bit; mod[c][r] = bit;
        }
      }
      return mod;
    }

    return { encodeMatrix };
  })();

  function renderQR(canvas, text, opts = {}) {
    const scale = opts.scale || 5;
    const quiet = opts.quiet || 4;
    const fg = opts.fg || "#0b0e14";
    const bg = opts.bg || "#ffffff";
    const matrix = QR_CORE.encodeMatrix(text);
    const total = matrix.length + quiet * 2;
    canvas.width = total * scale;
    canvas.height = total * scale;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = fg;
    for (let r = 0; r < matrix.length; r++) {
      for (let c = 0; c < matrix.length; c++) {
        if (matrix[r][c] === 1) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
    return canvas;
  }

  // 9. Native Webcam / Image QR Scanner
  async function scanQRFromSource(videoOrImageEl) {
    if ("BarcodeDetector" in global) {
      const detector = new global.BarcodeDetector({ formats: ["qr_code"] });
      const hits = await detector.detect(videoOrImageEl);
      if (hits && hits.length > 0) return hits[0].rawValue;
    }
    if (typeof global.jsQR === "function") {
      const w = videoOrImageEl.videoWidth || videoOrImageEl.naturalWidth || videoOrImageEl.width;
      const h = videoOrImageEl.videoHeight || videoOrImageEl.naturalHeight || videoOrImageEl.height;
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      const ctx = c.getContext("2d");
      ctx.drawImage(videoOrImageEl, 0, 0, w, h);
      const imgData = ctx.getImageData(0, 0, w, h);
      const code = global.jsQR(imgData.data, w, h);
      if (code && code.data) return code.data;
    }
    return null;
  }

  global.CoronaBridge = {
    FRIENDLY_LOOKS,
    SimpleAI,
    mountInstallButton,
    mountHowToGuide,
    encodePayload,
    decodePayload,
    buildHandoffUrl,
    consumeHandoff,
    packWebPThumb,
    renderQR,
    scanQRFromSource
  };
})(window);