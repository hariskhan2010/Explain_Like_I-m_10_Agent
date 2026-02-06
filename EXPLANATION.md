# Explanation of Each Component

This file explains how each part of the project works and how the pieces connect.

## `server.js`
- **Purpose:** Runs the backend server and talks to Gemini.
- **Key responsibilities:**
  - Loads environment variables with `dotenv`.
  - Serves the frontend from the `public/` folder.
  - Exposes a POST endpoint at `/api/explain`.
  - Builds a structured prompt to keep explanations simple and friendly.
  - Calls Gemini 2.5 Flash and returns the text.

## `public/index.html`
- **Purpose:** Defines the UI layout.
- **Key sections:**
  - Hero area with title and short description.
  - Input form for topic, audience age, length, style, and examples.
  - Output card for the generated explanation and copy button.
  - Quick prompt chips for instant testing.

## `public/styles.css`
- **Purpose:** Makes the app visually engaging and easy to read.
- **Highlights:**
  - Bold typography and friendly colors.
  - Glassy card styling with soft shadows.
  - Responsive layout for desktop and mobile.
  - Decorative gradient orbs in the background.

## `public/app.js`
- **Purpose:** Handles frontend behavior.
- **Key behaviors:**
  - Submits the form and sends JSON to `/api/explain`.
  - Updates the status message during generation.
  - Renders the response text in the output area.
  - Copies explanation text to the clipboard.
  - Loads quick prompts into the input when clicked.

## `.env`
- **Purpose:** Stores secrets locally.
- **Contents:**
  - `GEMINI_API_KEY` is read by the server so the key is never exposed in the browser.

## `package.json`
- **Purpose:** Defines project dependencies and scripts.
- **Main script:** `npm start` runs `server.js`.

## `public/`
- **Purpose:** Static frontend assets served directly by Express.

## How It Works End-to-End
1. User enters a topic and clicks “Explain it”.
2. The browser sends a POST request to `/api/explain`.
3. The server builds a prompt and calls Gemini 2.5 Flash.
4. The server returns the explanation to the browser.
5. The UI shows the explanation and allows copying.
