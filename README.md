# Greeting Page

A simple interactive web page built with HTML, CSS and JavaScript (DOM manipulation).

## Features
- Header shows **"Hello"** initially.
- Four boxes labelled Red, Blue, Green and Yellow. Clicking a box fills its background with that colour.
- An input field for the user's name and a **Greet** button. Clicking it changes the header to **"Hello, [name]"**.

## Files
| File | Purpose |
|------|---------|
| `index.html` | Page structure (header, boxes, input, button) |
| `style.css` | Layout and styling |
| `script.js` | Click handlers that update the DOM |

## How to run
1. Keep all three files in the same folder.
2. Open `index.html` in a browser (or use Live Server in VS Code).

## How it works
- `getElementById` / `querySelectorAll` select the elements.
- The Greet button's click listener sets `greeting.textContent` to `"Hello, " + name`.
- Each box's click listener sets `style.backgroundColor` using its `data-color` attribute.