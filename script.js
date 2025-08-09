const input = document.querySelector("input");
const Btn = document.querySelector("button");
const textToSpeech = () => {
  let text = input.value;
  const voice = new SpeechSynthesisUtterance(text);
  window.speechSynthesis.speak(voice);
};
Btn.addEventListener("click", textToSpeech);
