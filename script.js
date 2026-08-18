const card = document.querySelector(".anime-card");
const video = card.querySelector(".preview");
const playButton = card.querySelector(".play-button");

card.addEventListener("mouseenter", function () {
    video.play();
});

card.addEventListener("mouseleave", function () {
    video.pause();
    video.currentTime = 0;
});

playButton.addEventListener("click", function () {
    window.location.href = "watch.html";
});
playButton.addEventListener("click", function () {
    window.location.href = "watch.html";
});