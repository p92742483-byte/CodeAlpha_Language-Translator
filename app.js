// ============================================================================
// 1. TRANSLATION API FUNCTION (Replace this function if you switch APIs)
// ============================================================================
/**
 * Calls the free MyMemory Translation API (no API key required).
 * @param {string} text - The text to translate.
 * @param {string} sourceLang - Source language code (e.g., "en").
 * @param {string} targetLang - Target language code (e.g., "hi").
 * @returns {Promise<string>} The translated text.
 */
async function fetchTranslationFromAPI(text, sourceLang, targetLang) {
  const endpoint = "https://api.mymemory.translated.net/get";
  const url = `${endpoint}?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(sourceLang)}|${encodeURIComponent(targetLang)}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Translation service returned an error.");
  }

  const data = await response.json();

  // Check that the API returned a valid translation
  if (!data || !data.responseData || typeof data.responseData.translatedText !== "string") {
    throw new Error("Invalid response from translation service.");
  }

  if (data.responseStatus && Number(data.responseStatus) !== 200) {
    throw new Error(data.responseDetails || "Translation service is currently unavailable.");
  }

  return data.responseData.translatedText;
}

// ============================================================================
// 2. MOBILE MENU TOGGLE
// ============================================================================
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// ============================================================================
// 3. TRANSLATOR ELEMENTS & HELPER FUNCTIONS
// ============================================================================
const sourceLangSelect = document.getElementById("sourceLang");
const targetLangSelect = document.getElementById("targetLang");
const swapBtn = document.getElementById("swapBtn");
const sourceTextInput = document.getElementById("sourceText");
const translateBtn = document.getElementById("translateBtn");
const statusMessage = document.getElementById("statusMessage");
const translatedOutput = document.getElementById("translatedOutput");
const copyBtn = document.getElementById("copyBtn");
const exampleButtons = document.querySelectorAll(".example-btn");

/**
 * Displays a success or error message above the result box.
 */
function showStatus(message, type) {
  if (!statusMessage) return;
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${type}`;
}

/**
 * Clears any visible status message.
 */
function clearStatus() {
  if (!statusMessage) return;
  statusMessage.textContent = "";
  statusMessage.className = "status-message";
}

// ============================================================================
// 4. MAIN TRANSLATE ACTION
// ============================================================================
async function handleTranslate() {
  clearStatus();
  const text = sourceTextInput.value.trim();
  const fromLang = sourceLangSelect.value;
  const toLang = targetLangSelect.value;

  if (!text) {
    showStatus("Please type or select some text to translate.", "error");
    return;
  }

  if (fromLang === toLang) {
    showStatus("Please choose two different languages.", "error");
    return;
  }

  // Disable button while waiting for the API
  translateBtn.disabled = true;
  translateBtn.textContent = "Translating...";
  translatedOutput.textContent = "";

  try {
    const translated = await fetchTranslationFromAPI(text, fromLang, toLang);
    translatedOutput.textContent = translated;
    showStatus("Translation complete.", "success");
  } catch (err) {
    // Do NOT show the original text as if it were translated
    translatedOutput.textContent = "";
    showStatus("Could not translate right now. Please check your internet connection and try again.", "error");
  } finally {
    translateBtn.disabled = false;
    translateBtn.textContent = "Translate";
  }
}

if (translateBtn) {
  translateBtn.addEventListener("click", handleTranslate);
}

// ============================================================================
// 5. SWAP LANGUAGES, COPY RESULT, AND EXAMPLE PHRASES
// ============================================================================
if (swapBtn) {
  swapBtn.addEventListener("click", () => {
    const temp = sourceLangSelect.value;
    sourceLangSelect.value = targetLangSelect.value;
    targetLangSelect.value = temp;
    clearStatus();
  });
}

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const resultText = translatedOutput.textContent.trim();
    if (!resultText) {
      showStatus("There is no translated text to copy yet.", "error");
      return;
    }

    try {
      await navigator.clipboard.writeText(resultText);
      showStatus("Translated text copied to clipboard.", "success");
    } catch (err) {
      showStatus("Could not copy automatically. Please select and copy the text manually.", "error");
    }
  });
}

exampleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const phrase = button.getAttribute("data-phrase");
    if (phrase && sourceTextInput) {
      sourceTextInput.value = phrase;
      handleTranslate();
    }
  });
});
