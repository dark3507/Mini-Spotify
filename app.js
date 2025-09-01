const songs = [
  {
    title: "Ed Sheeran",
    artist: "Artist A",
    src: "music/ytmp3free.cc_ed-sheeran-sapphire-official-music-video-youtubemp3free.org.mp3",
    cover: "img/song1.jpg"
  },
  {
    title: "FMK",
    artist: "Artist B",
    src: "music/ytmp3free.cc_fmk-emilia-nicki-nicole-tiago-pzk-masna-remix-official-video-youtubemp3free.org.mp3",
    cover: "img/song2.jpg"
  },
  {
    title: "Morat",
    artist: "Artist C",
    src: "music/ytmp3free.cc_morat-camilo-me-toca-a-mi-video-oficial-youtubemp3free.org.mp3",
    cover: "img/song3.jpg"
  },
    {
    title: "Ricardo Montaner",
    artist: "Artist D",
    src: "music/ytmp3free.cc_ricardo-montaner-hector-montaner-lo-que-te-de-la-gana-youtubemp3free.org.mp3",
    cover: "img/song4.jpg"
    },
    {
    title: "Quevedo",
    artist: "Artist E",
    src: "music/ytmp3free.cc_tuchat-quevedo-official-video-youtubemp3free.org.mp3",
    cover: "img/song5.jpg"
    }
  

    

];

// referencias a elementos del HTML 
const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const titleEl = document.getElementById("title");
const artistEl = document.getElementById("artist");
const playBtn = document.getElementById("play");
const playIcon = playBtn.querySelector("i");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let index = 0; // canción actual (empieza en la primera)

function loadSong(i){
  // normalizar el índice para que nunca salga del rango
  index = ((i % songs.length) + songs.length) % songs.length;
  const s = songs[index];

  // se llena el reproductor y la UI con los datos de la canción
  audio.src = s.src;             // pone la ruta del mp3 en el <audio>
  cover.src = s.cover;           // cambia la imagen de portada
  titleEl.textContent = s.title; // muestra el título
  artistEl.textContent = s.artist; // muestra el artista
}

loadSong(0); // carga la primera (índice 0)


let isPlaying = false;

function playSong() {
    isPlaying = true;
    audio.play();
    playIcon.classList.remove("fa-play");  // quitar icono de play
    playIcon.classList.add("fa-pause");    // poner icono de pause
}

function pauseSong() {
    isPlaying = false;
    audio.pause();
    playIcon.classList.remove("fa-pause"); // quitar icono de pause
    playIcon.classList.add("fa-play");     // poner icono de play
}


playBtn.addEventListener("click", () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

nextBtn.addEventListener("click", () => {
    loadSong(index + 1);
    playSong(); // reproduce automáticamente
});

prevBtn.addEventListener("click", () => {
    loadSong(index - 1);
    playSong(); // reproduce automáticamente
});


const progress = document.getElementById("progress");

// Actualiza la barra mientras se reproduce
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
  }
});

// Permite adelantar/atrasar al mover la barra
progress.addEventListener("input", () => {
  if (audio.duration) {
    audio.currentTime = (progress.value / 100) * audio.duration;
  }
});






