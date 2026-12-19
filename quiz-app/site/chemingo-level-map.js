(() => {
  "use strict";
  const observers = new WeakMap();

  function render({ map, route, line, levels, records, savedRuns, canPlay, onSelect, statusFor, focusPosition = null, progress }) {
    map.replaceChildren();
    const offsets = levels.length === 5 ? [0, .58, 1, .64, .1] : levels.length === 4 ? [0, .58, 1, .58] : levels.map((_, index) => index % 2 ? .62 : 0);
    const completed = levels.filter(level => records[level.id]).length;
    if (progress) progress.textContent = `${completed}/${levels.length} complete`;
    levels.forEach((level, position) => {
      const record = records[level.id], saved = savedRuns[level.id], unlocked = canPlay(position);
      const row = document.createElement("article"); row.className = "level";
      row.style.setProperty("--offset", offsets[position] ?? 0);
      if (unlocked && record) row.dataset.cleared = "";
      else if (unlocked) row.dataset.ready = "";
      const button = document.createElement("button"); button.type = "button";
      button.textContent = record ? "✓" : String(position + 1); button.disabled = !unlocked;
      button.setAttribute("aria-label", `Level ${position + 1}: ${level.title}${unlocked ? "" : ", locked"}`);
      button.addEventListener("click", () => onSelect(position));
      const copy = document.createElement("div"); copy.className = "level-copy";
      const title = document.createElement("h2"); title.textContent = level.title; copy.append(title);
      if (level.description) { const description = document.createElement("p"); description.textContent = level.description; copy.append(description); }
      const state = document.createElement("p"); state.className = "level-state";
      state.textContent = statusFor({ level, position, record, saved, unlocked, count: level.questions.length }); copy.append(state);
      row.append(button, copy); map.append(row);
      if (focusPosition === position) button.focus();
    });
    const state = { map, route, line, levels, records };
    draw(state);
    const observed = observers.get(route);
    if (observed) observed.state = state;
    else {
      const observerState = { state };
      const resize = () => draw(observerState.state);
      if (typeof ResizeObserver === "function") { const observer = new ResizeObserver(resize); observer.observe(route); observerState.observer = observer; }
      else window.addEventListener("resize", resize);
      observers.set(route, observerState);
    }
  }

  function draw({ map, route, line, levels, records }) {
    const bounds = line.getBoundingClientRect(), context = line.getContext("2d");
    if (!context || !bounds.width || !bounds.height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const theme = window.getComputedStyle(route);
    const track = theme.getPropertyValue("--route-soft").trim() || "#e9dff4";
    const cleared = theme.getPropertyValue("--route-highlight").trim() || "#a384d1";
    const upcoming = theme.getPropertyValue("--route-border").trim() || "#c6b2e1";
    line.width = Math.round(bounds.width * ratio); line.height = Math.round(bounds.height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const points = Array.from(map.children, row => {
      const node = row.firstElementChild.getBoundingClientRect();
      return { x: node.left + node.width / 2 - bounds.left, y: node.top + node.height / 2 - bounds.top };
    });
    let completed = 0; while (completed < levels.length && records[levels[completed].id]) completed++;
    for (let i = 1; i < points.length; i++) {
      const from = points[i - 1], to = points[i], bend = (to.y - from.y) * .56;
      context.beginPath(); context.moveTo(from.x, from.y); context.bezierCurveTo(from.x, from.y + bend, to.x, to.y - bend, to.x, to.y);
      context.lineCap = "round"; context.strokeStyle = track; context.lineWidth = 8; context.setLineDash([]); context.stroke();
      context.strokeStyle = i <= completed ? cleared : upcoming; context.lineWidth = i <= completed ? 3 : 2; context.setLineDash(i <= completed ? [] : [1, 6]); context.stroke();
    }
  }

  window.ChemingoLevelMap = { render };
})();
