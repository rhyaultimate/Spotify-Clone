// ============================
// Music Player - script.js
// ============================

document.addEventListener("DOMContentLoaded", () => {

  // ============================
  // 🎵 ADD YOUR SONGS HERE 🎵
  // ============================
  // Order matters: songList[0] plays for the 1st music-card on the page,
  // songList[1] for the 2nd card, and so on (in the order they appear in HTML).
  // Put your .mp3 files inside a "songs" folder next to your index.html.
  const songList = [
    "song/1.mp3",
    "song/2.mp3",
    "song/3.mp3",
    "song/4.mp3",
    "song/5.mp3"
    // add more paths here as needed...
  ];

  // ---- Elements ----
  const playBtn = document.getElementById("play");
  const shuffleBtn = document.getElementById("shuffle");
  const repeatBtn = document.getElementById("repeat");
  const forwardBtn = document.getElementById("forword");
  const backwardBtn = document.getElementById("backword");
  const progressBar = document.getElementById("progressbar");

  const nowImg = document.querySelector(".now-bar img");
  const nowTitle = document.querySelector(".img-title-info");
  const nowDesc = document.querySelector(".img-des-info");

  const musicCards = document.querySelectorAll(".music-card");

  // ---- Player State ----
  let isPlaying = false;
  let isShuffle = false;
  let isRepeat = false;
  let progressInterval = null;

  // Build a simple playlist from all cards on the page
  // Song for each card comes from songList (by position/index) defined above.
  const playlist = Array.from(musicCards).map((card, i) => {
    return {
      img: card.querySelector("img").getAttribute("src"),
      title: card.querySelector(".img-title")?.textContent || "Unknown Title",
      desc: card.querySelector(".img-discription")?.textContent || "",
      audio: card.getAttribute("data-audio") || songList[i] || "", // uses data-audio if present, else songList
      card: card
    };
  });

  let currentIndex = 0;

  // Single Audio object reused for every track
  const audio = new Audio();

  // ---- Helper: Load a track into the bottom player bar ----
  function loadTrack(index) {
    if (!playlist.length) return;

    // wrap index around playlist length
    currentIndex = (index + playlist.length) % playlist.length;
    const track = playlist[currentIndex];

    nowImg.src = track.img;
    nowTitle.textContent = track.title;
    nowDesc.textContent = track.desc;

    if (track.audio) {
      audio.src = track.audio;
    } else {
      console.warn("No audio file set for this card. Add data-audio='songs/xyz.mp3' in the HTML.");
    }

    resetProgress();
    playTrack();
  }

  // ---- Play / Pause ----
  function playTrack() {
    if (!audio.src) return; // no song loaded yet
    audio.play().catch((err) => console.warn("Playback blocked:", err));
    isPlaying = true;
    playBtn.classList.remove("fa-play");
    playBtn.classList.add("fa-pause");
  }

  function pauseTrack() {
    audio.pause();
    isPlaying = false;
    playBtn.classList.remove("fa-pause");
    playBtn.classList.add("fa-play");
  }

  function togglePlay() {
    if (!playlist.length) return;
    isPlaying ? pauseTrack() : playTrack();
  }

  // ---- Progress Bar synced with real audio ----
  audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
      progressBar.value = (audio.currentTime / audio.duration) * 100;
    }
  });

  audio.addEventListener("ended", () => {
    if (isRepeat) {
      audio.currentTime = 0;
      playTrack();
    } else {
      nextTrack();
    }
  });

  function resetProgress() {
    progressBar.value = 0;
  }

  // ---- Next / Previous ----
  function nextTrack() {
    if (isShuffle) {
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * playlist.length);
      } while (randomIndex === currentIndex && playlist.length > 1);
      loadTrack(randomIndex);
    } else {
      loadTrack(currentIndex + 1);
    }
  }

  function prevTrack() {
    loadTrack(currentIndex - 1);
  }

  // ---- Shuffle / Repeat Toggle Styling ----
  function toggleShuffle() {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("active-btn", isShuffle);
  }

  function toggleRepeat() {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle("active-btn", isRepeat);
  }

  // ---- Event Listeners: Player Controls ----
  playBtn.addEventListener("click", togglePlay);
  forwardBtn.addEventListener("click", nextTrack);
  backwardBtn.addEventListener("click", prevTrack);
  shuffleBtn.addEventListener("click", toggleShuffle);
  repeatBtn.addEventListener("click", toggleRepeat);

  // ---- Progress Bar: manual seek ----
  progressBar.addEventListener("input", () => {
    if (audio.duration) {
      audio.currentTime = (progressBar.value / 100) * audio.duration;
    }
  });

  // ---- Click on any song card (or its play icon) to play that song ----
  musicCards.forEach((card, index) => {
    const playIcon = card.querySelector(".music-play-btn");

    const handlePlayClick = (e) => {
      e.stopPropagation();
      loadTrack(index);
    };

    if (playIcon) {
      playIcon.addEventListener("click", handlePlayClick);
    }
    card.addEventListener("click", handlePlayClick);
  });

  // ---- Search bar: simple filter on song title ----
  const searchInput = document.querySelector(".input-box");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.trim().toLowerCase();

      playlist.forEach((track) => {
        const titleText = track.title.toLowerCase();
        track.card.style.display = titleText.includes(query) ? "" : "none";
      });
    });
  }

  // ---- "Create Playlist" / "Browse podcasts" buttons (basic UX feedback) ----
  document.querySelectorAll(".box button").forEach((btn) => {
    btn.addEventListener("click", () => {
      alert(`"${btn.textContent.trim()}" — feature coming soon!`);
    });
  });

  // Load the very first track by default (paused, progress at 0)
  if (playlist.length) {
    currentIndex = 0;
    const first = playlist[0];
    nowImg.src = first.img;
    nowTitle.textContent = first.title;
    nowDesc.textContent = first.desc;
    if (first.audio) audio.src = first.audio;
  }

});