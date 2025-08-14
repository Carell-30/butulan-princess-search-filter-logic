# Search Filter Logic — ES6 Mini App

A tiny web app that filters a list of items in real time. Built to satisfy **Category 6: Mini React‑Native‑Like Logic** with **Search Filter Logic**.

## ES6 Concepts Used
- `const` / `let`
- Arrow functions
- Array methods: `filter`, `map`
- String method: `includes`
- Template literals
- Object destructuring
- A small state + render loop to emulate React/React‑Native patterns

## How it works
- We store `state = { query, items }`.
- `setState(patch)` updates state and calls `render()`.
- `render()` computes `filtered = items.filter(...)` then updates the DOM.
- Input updates are **debounced** so we don't re-render too frequently.

## Run locally (Visual Studio Code on macOS)
1. Open the folder in **VS Code**.
2. Install the **Live Server** extension, then click **Go Live** to preview `index.html`.
3. Type in the search box — the list filters instantly.

## Present/explain (script)
- **How I used ES6**: “I used arrow functions and the `filter()` method to create a concise, readable search filter.”
- **Why this concept**: “`filter()` returns a new array without mutating the original, which fits a React‑style state pattern.”
- **Logic**: “Keep a state object, update `query` on input, compute `filtered` with `filter()`, and render with template literals.”
- **Purpose**: “It makes the UI responsive and easy to maintain, following modern patterns.”

## Deploy
- Push this folder to GitHub (instructions in the class handout or see GitHub docs).
