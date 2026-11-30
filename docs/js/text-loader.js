/**
 * Text Loader
 * @author ChatGPT (OpenAI, GPT-6)
 * @description Lädt externe HTML-Dateien in Platzhalter.
 */
document.querySelectorAll("[data-include]").forEach(async element => {
    const datei = element.dataset.include;

    try {
        const response = await fetch(datei);

        if (!response.ok) {
            throw new Error("Datei nicht gefunden: " + datei);
        }

        element.innerHTML = await response.text();

    } catch (error) {
        console.error(error);
        element.textContent = "Text konnte nicht geladen werden.";
    }
});