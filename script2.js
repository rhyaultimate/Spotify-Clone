const songs = [
    {
        name: "Barsaat",
        artist: "Artist Name",
        file: "song/1.mp3",
        image: "image/1.jpeg"
    },
    {
        name: "Kaliyani",
        artist: "Artist Name",
        file: "song/2.mp3",
        image: "image/3.jpeg"
    },
    {
        name: "Solmate",
        artist: "Artist Name",
        file: "song/3.mp3",
        image: "image/17.jpeg"
    }
];

const playlist = document.getElementById("playlist");
const playButton = document.getElementById("play");
const nextButton = document.getElementById("forword");
const previousButton = document.getElementById("backword");
const progressbar = document.getElementById("progressbar");

const playerImage = document.querySelector(".now-bar img");
const playerTitle = document.querySelector(".img-title-info");
const playerDescription = document.querySelector(".img-des-info");

const audio = new Audio();

let currentSong = 0;

// Playlist ke songs HTML mein dikhana
songs.forEach(function (song, index) {
    const songDiv = document.createElement("div");

    songDiv.classList.add("song");

    songDiv.innerHTML = `
        <img src="${song.image}" alt="${song.name}">

        <div class="song-info">
            <h3>${song.name}</h3>
            <p>${song.artist}</p>
        </div>

        <button class="song-play-button">
            <i class="fa-solid fa-play"></i>
        </button>
    `;

    const songButton = songDiv.querySelector(".song-play-button");

    songButton.addEventListener("click", function () {
        playSong(index);
    });

    playlist.appendChild(songDiv);
});

// Song play karna
function playSong(index) {
    currentSong = index;

    audio.src = songs[currentSong].file;
    audio.play();

    playerTitle.innerText = songs[currentSong].name;
    playerDescription.innerText = songs[currentSong].artist;
    playerImage.src = songs[currentSong].image;

    playButton.classList.remove("fa-play");
    playButton.classList.add("fa-pause");

    console.log("Playing:", songs[currentSong].name);
}

// Play aur pause button
playButton.addEventListener("click", function () {
    if (!audio.src) {
        playSong(currentSong);
        return;
    }

    if (audio.paused) {
        audio.play();

        playButton.classList.remove("fa-play");
        playButton.classList.add("fa-pause");
    } else {
        audio.pause();

        playButton.classList.remove("fa-pause");
        playButton.classList.add("fa-play");
    }
});

// Next song
function nextSong() {
    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    playSong(currentSong);
}

nextButton.addEventListener("click", nextSong);

// Previous song
function previousSong() {
    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    playSong(currentSong);
}

previousButton.addEventListener("click", previousSong);

// Progress bar update
audio.addEventListener("timeupdate", function () {
    if (!audio.duration) return;

    progressbar.value =
        (audio.currentTime / audio.duration) * 100;
});

// Progress bar se song aage-peeche karna
progressbar.addEventListener("input", function () {
    if (!audio.duration) return;

    audio.currentTime =
        (progressbar.value / 100) * audio.duration;
});

// Song khatam hone par next song
audio.addEventListener("ended", nextSong);