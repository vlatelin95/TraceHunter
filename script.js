const targetInput = document.getElementById("target");
const typeSelect = document.getElementById("searchType");
const ownership = document.getElementById("ownership");
const searchButton = document.getElementById("searchButton");
const result = document.getElementById("result");

function detectType(value) {
  const text = value.trim();

  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
    return "email";
  }

  if (/^\+?[0-9\s()-]{7,20}$/.test(text)) {
    return "phone";
  }

  if (/^https?:\/\/\S+$/i.test(text)) {
    return "url";
  }

  if (/^[a-zA-Z0-9._-]+$/.test(text)) {
    return "username";
  }

  return "name";
}

function showResult(message) {
  result.textContent = message;
}

searchButton.addEventListener("click", () => {
  const value = targetInput.value.trim();

  if (!value) {
    showResult("ERROR: Введите данные для проверки.");
    return;
  }

  if (!ownership.checked) {
    showResult("ERROR: Подтвердите право на проверку этих данных.");
    return;
  }

  const detected = detectType(value);
  const selected = typeSelect.value;
  const type = selected === "auto" ? detected : selected;

  if (type === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    showResult("ERROR: Некорректный формат email.");
    return;
  }

  if (type === "phone" &&
      !/^\+?[0-9\s()-]{7,20}$/.test(value)) {
    showResult("ERROR: Некорректный формат номера.");
    return;
  }

  if (type === "url") {
    try {
      const url = new URL(value);
      if (!["http:", "https:"].includes(url.protocol)) {
        throw new Error();
      }
    } catch {
      showResult("ERROR: Некорректный URL.");
      return;
    }
  }

  if (type === "phone") {
    showResult(
      "PHONE DETECTED\n" +
      "Формат номера принят.\n" +
      "Обнаружение владельца номера не выполняется."
    );
    return;
  }

  if (type === "email") {
    showResult(
      "EMAIL DETECTED\n" +
      "Для проверки известных утечек откройте официальный сервис Have I Been Pwned."
    );

    window.open(
      "https://haveibeenpwned.com/",
      "_blank",
      "noopener,noreferrer"
    );
    return;
  }

  let query = value;

  if (type === "username") {
    query = '"' + value + '"';
  }

  if (type === "name") {
    query = '"' + value + '"';
  }

  if (type === "url") {
    query = value;
  }

  const searchUrl =
    "https://www.google.com/search?q=" +
    encodeURIComponent(query);

  showResult(
    "SEARCH INITIALIZED\n" +
    "TYPE: " + type.toUpperCase() + "\n" +
    "SOURCE: Google Search\n" +
    "Открывается поиск публичных упоминаний."
  );

  window.open(
    searchUrl,
    "_blank",
    "noopener,noreferrer"
  );
});

targetInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    searchButton.click();
  }
});
