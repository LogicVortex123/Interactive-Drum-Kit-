const drums = document.querySelectorAll(".drum");

drums.forEach(drum => {
  const soundId = drum.getAttribute("data-sound");
  const audio = document.getElementById(soundId);

  drum.addEventListener("mouseenter", () => {
    audio.currentTime = 0; // restart sound
    audio.play();
  });
});
