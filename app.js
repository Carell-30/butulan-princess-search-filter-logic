const state = {
  query: "",
  items: [
    { name: "Apple" }, { name: "Banana" }, { name: "Orange" }, { name: "Grapes" },
    { name: "Mango" }, { name: "Pineapple" }, { name: "Watermelon" },
    { name: "Blueberry" }, { name: "Strawberry" }, { name: "Cherry" }
  ]
};

const $ = (sel) => document.querySelector(sel);
const input = $("#search");
const list = $("#list");
const stats = $("#stats");

const debounce = (fn, delay = 180) => {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
};

const setState = (patch) => {
  Object.assign(state, patch);
  render();
};

const render = () => {
  const q = state.query.toLowerCase();
  const filtered = state.items.filter(({ name }) => name.toLowerCase().includes(q));
  stats.textContent = `${filtered.length} / ${state.items.length} match${filtered.length === 1 ? "" : "es"}`;

  list.innerHTML = filtered
    .map(({ name }) => `<li>${name}</li>`)
    .join("");

  if (state.query === "" && document.activeElement !== input) input.focus();
};

input.addEventListener("input", debounce((e) => setState({ query: e.target.value }), 120));

render();

window.__app__ = { state, setState, render };
