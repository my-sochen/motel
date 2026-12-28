// Shared chapter end screen for the Motel demo.
// One markup, one heading, one coin line, identical layout in every chapter.
// Each chapter supplies only its own media: an image, or a film.
export const END_CSS = `
.motel-end{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:clamp(12px,3dvh,28px);padding:16px;color:#f0ebdf;background:#080808;text-align:center}
.motel-end[hidden]{display:none!important}
.motel-end .motel-end-media{display:block;width:min(68vw,314px);height:auto;max-height:30dvh;object-fit:contain}
.motel-end .motel-end-film{width:min(92vw,720px);max-height:52dvh;object-fit:contain;background:#000}
.motel-end h2{font:700 clamp(19px,4dvh,28px)/1.2 Arial,sans-serif;margin:0;outline:none}
.motel-end .motel-end-coins{font:400 clamp(13px,2.2dvh,16px)/1.35 Arial,sans-serif;margin:0;opacity:.85}
.motel-end .motel-end-coins[hidden]{display:none!important}
`;

// coins: {status, reward, hadChapterCoins} - the line comes from what the server actually returned.
export function coinLine({ status, reward = 0, hadChapterCoins = false } = {}) {
  if (status === "awarded" || status === "collect-awarded") {
    if (reward === 1) return "מטבע אחד נוסף לארנק האישי";
    if (reward > 1) return `${reward.toLocaleString("he-IL")} מטבעות נוספו לארנק האישי`;
    return "הפרק הושלם";
  }
  if (status === "replayed" || status === "collect-replayed" || status === "completed" || status === "already_processed") {
    return hadChapterCoins ? "הפרק כבר הושלם, המטבעות כבר בארנק" : "לא נוספו מטבעות";
  }
  return "";
}

export function endScreenHTML({ image, imageAlt = "", film = false, heading = "הפרק הושלם" } = {}) {
  const media = film
    ? `<video class="motel-end-media motel-end-film" playsinline preload="auto" aria-hidden="true" tabindex="-1"></video>`
    : `<img class="motel-end-media" alt="${imageAlt}" src="${image || ""}">`;
  return `<section class="motel-end" id="end" hidden aria-label="סיום הפרק">${media}<h2 tabindex="-1">${heading}</h2><p class="motel-end-coins" hidden></p></section>`;
}

export function mountEndScreen(root, options = {}) {
  if (!root) return null;
  if (!root.querySelector("style[data-motel-end]")) {
    const style = document.createElement("style");
    style.setAttribute("data-motel-end", "");
    style.textContent = END_CSS;
    root.append(style);
  }
  let section = root.querySelector(".motel-end");
  if (!section) {
    const host = root.querySelector("main") || root;
    host.insertAdjacentHTML("beforeend", endScreenHTML(options));
    section = root.querySelector(".motel-end");
  }
  const coins = section.querySelector(".motel-end-coins");
  return {
    section,
    show(result) {
      const line = coinLine(result);
      if (coins) {
        coins.textContent = line;
        coins.hidden = line === "";
      }
      section.hidden = false;
      section.querySelector("h2")?.focus?.({ preventScroll: true });
      return section;
    },
    hide() { section.hidden = true; },
    get film() { return section.querySelector("video"); },
  };
}
