const translateBtn = document.getElementById("translateBtn");
const swapBtn = document.getElementById("swapBtn");
const copyBtn = document.getElementById("copyBtn");
const speakBtn = document.getElementById("speakBtn");


// TRANSLATE BUTTON
translateBtn.addEventListener("click", translateText);


// SWAP LANGUAGES
swapBtn.addEventListener("click", () => {

  const sourceLang =
    document.getElementById("sourceLang");

  const targetLang =
    document.getElementById("targetLang");

  let temp = sourceLang.value;

  sourceLang.value = targetLang.value;

  targetLang.value = temp;
});


// TRANSLATION FUNCTION
async function translateText() {

  const inputText =
    document.getElementById("inputText").value;

  const sourceLang =
    document.getElementById("sourceLang").value;

  const targetLang =
    document.getElementById("targetLang").value;

  const outputText =
    document.getElementById("outputText");

  if (inputText.trim() === "") {

    outputText.innerText =
      "Please enter text.";

    return;
  }

  outputText.innerText =
    "Translating...";

  try {

    const response = await fetch(
      `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(inputText)}`
    );

    const data = await response.json();

    outputText.innerText =
      data[0][0][0];
  }

  catch (error) {

    console.log(error);

    outputText.innerText =
      "Translation failed.";
  }
}


// COPY BUTTON
copyBtn.addEventListener("click", () => {

  const outputText =
    document.getElementById("outputText").innerText;

  navigator.clipboard.writeText(outputText);

  alert("Translated text copied!");
});


// SPEAK BUTTON
speakBtn.addEventListener("click", () => {

  const text =
    document.getElementById("outputText").innerText;

  if (
    text === "" ||
    text === "Translation will appear here..." ||
    text === "Translation failed."
  ) {

    alert("Nothing to speak!");

    return;
  }

  const speech =
    new SpeechSynthesisUtterance();

  speech.text = text;

  const targetLang =
    document.getElementById("targetLang").value;


  // LANGUAGE SUPPORT

  if (targetLang === "hi") {

    alert("Hindi speech may not be supported in this browser.");

    speech.lang = "hi-IN";
  }

  else if (targetLang === "fr") {

    speech.lang = "fr-FR";
  }

  else if (targetLang === "de") {

    speech.lang = "de-DE";
  }

  else if (targetLang === "es") {

    speech.lang = "es-ES";
  }

  else {

    speech.lang = "en-US";
  }

  speech.rate = 1;
  speech.pitch = 1;
  speech.volume = 1;

  window.speechSynthesis.speak(speech);
});