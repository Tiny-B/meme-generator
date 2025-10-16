# Meme Generator — README

Live - [https://tiny-b.github.io/meme-generator/](https://tiny-b.github.io/meme-generator/)

A lightweight single-page application meme and joke generator, using API calls to provide an image, gif or joke.

## Project files

- index.html — Root single-page entry that loads styles and scripts and provides the app root.

  - Contains: head meta, title, favicon, link to styles.css, semantic layout (`<header>`, `<main id="app">`, `<footer>`).
  - Script: loads `script.js` (use `defer` or `type="module"` if needed).

- script.js — Application logic.

  - Responsibilities: DOM initialization, event handlers (text input, button clicks and API calls)

- styles.css — Styling and layout.
  - Contains: root CSS variables for theme, responsive layout.
  - Customization: change `:root` variables or swap fonts in `index.html`.

## Usage

- Display a randomly selected meme in the form of an image.
- Display a randomly selected meme gif using input.
- Click a button to get a random joke and click another button to reveal punchline.

## Accessibility & Best practices

- Use semantic HTML and ARIA attributes for interactive controls.
- Provide `alt` text for images and labels for form controls.
- Ensure controls are keyboard-focusable and have visible focus styles.

## Troubleshooting

- If styles or scripts are not applied: verify paths in `<link>` and `<script>` and check DevTools for 404/CORS errors.
- For layout issues: inspect specificity and use DevTools Styles panel; test with simplified HTML.
- Check console for runtime errors and missing resource warnings.

## Wireframe

- Strayed from original design in the end.

![Initial wireframe](./Images/Untitled.png)

## Screenshot

![Current screenshot](./Images/screen.png)
