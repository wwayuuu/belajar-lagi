document.getElementById("btnWish").addEventListener("click", function() {
  const surprise = document.getElementById("surprise");
  const audio = document.getElementById("audio");

  surprise.classList.remove("hidden");
  audio.play();
});