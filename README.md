# Explain Like I’m 10 Agent

A web-based “Explain Like I’m 10” assistant that turns complex ideas into clear, friendly explanations using Gemini 2.5 Flash. Built with Express + vanilla HTML/CSS/JS, and a clean UI for quick prompts.

## Features
- Simple, friendly explanations tailored to a 10-year-old audience
- Adjustable length and style
- Optional examples and quick recap
- One-click copy
- Gemini 2.5 Flash via secure server-side API calls

## Tech Stack
- Node.js + Express
- Google Generative AI SDK (`@google/generative-ai`)
- Vanilla HTML/CSS/JS

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Add your API key in `.env`:
   ```bash
   GEMINI_API_KEY=your_real_key_here
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. Open the app in your browser:
   ```
   http://localhost:4000
   ```

## Environment Variables
- `GEMINI_API_KEY`: Your Gemini API key.
- `PORT` (optional): Override the default port (`4000`).

## Project Structure
- `server.js` — Express server + Gemini request handling
- `public/index.html` — App layout and UI
- `public/styles.css` — Visual design and layout
- `public/app.js` — Frontend logic for form, fetch, and UX
- `.env.example` — Sample environment file

## Security Notes
- Keep `.env` private and out of version control
- The API key is never exposed to the browser

## Roadmap Ideas
- Conversation history
- Voice mode (speech-to-text / text-to-speech)
- Reading level slider
- Theme toggles

---

Made with focus on clarity and friendly learning.
