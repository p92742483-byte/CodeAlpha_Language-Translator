# BhashaSetu - Simple Language Translator

A clean, responsive, beginner-friendly language translation website built for everyday use by farmers, students, and workers.

## Features
- **Simple Interface**: Large text box, clear language selectors, Swap button, Translate button, and Copy Result button.
- **Mobile-Friendly**: Works smoothly on both phones and computers with no horizontal scrolling.
- **Example Phrases**: One-tap everyday phrases (such as *"How much does this cost?"* and *"I need water for my crops."*).
- **Free Translation API**: Uses the free MyMemory Translation API (no secret key required), isolated in a single function (`fetchTranslationFromAPI` in `app.js`) so it can be replaced easily.
- **Clear Error Handling**: Shows a clear error message if the translation service is unavailable or offline, without showing the original text as if it were translated.
- **Privacy-First**: No user tracking, no third-party analytics SDKs, and no server-side storage of translations.

## Project Structure
- `index.html` - Main translator page
- `styles.css` - Responsive styles
- `app.js` - Translation API call (`fetchTranslationFromAPI`) and UI interactions
- `favicon.svg` - Site icon
- `privacy.html` - Privacy Policy
- `terms.html` - Terms & Conditions
- `refund.html` - Refund Policy
- `404.html` - Custom 404 page

## How to Run Locally
1. Open a terminal in this project folder.
2. Start a local server:
   ```powershell
   python -m http.server 8080
   ```
3. Open **http://localhost:8080** in your browser.

*Note: Translation requires an active internet connection.*
