
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const cover = document.getElementById('cover');
const progress = document.getElementById('progress');
const progressContainer = document.getElementById('progress-container');

// 1. Song Data (Isme ab 4 gaane bilkul sahi format me hain)
const songs = [
    {
        title: 'Summer Breeze',
        artist: 'Lo-Fi Chill',
        audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        coverSrc: 'https://picsum.photos/250?random=1'
    },
    {
        title: 'Retro Wave',
        artist: 'Synth Master',
        audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        coverSrc: 'https://picsum.photos/250?random=2'
    },
    {
        title: 'Midnight Drive',
        artist: 'Neon Nights',
        audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        coverSrc: 'https://picsum.photos/250?random=3'
    },
    {
        title: 'Urban Rainy Day',
        artist: 'Coffee Shop Vibes',
        audioSrc: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        coverSrc: 'https://picsum.photos/250?random=4'
    }
];

// Keep track of the current song index
let songIndex = 0;

// 2. Load the initial song details into the DOM
function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.audioSrc;
    cover.src = song.coverSrc;
}

loadSong(songs[songIndex]);

// 3. Play & Pause logic
let isPlaying = false;

function playSong() {
    isPlaying = true;
    playBtn.innerText = '固'; // Pause icon
    audio.play();
}

function pauseSong() {
    isPlaying = false;
    playBtn.innerText = '▶'; // Play icon
    audio.pause();
}

// Toggle play/pause button
playBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// 4. Next and Previous Track functions
function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1; 
    }
    loadSong(songs[songIndex]);
    if (isPlaying) audio.play();
}

function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
        songIndex = 0; 
    }
    loadSong(songs[songIndex]);
    if (isPlaying) audio.play();
}

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

// 5. Update Progress Bar automatically
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
}

audio.addEventListener('timeupdate', updateProgress);

// 6. Click on Progress Bar to skip ahead/back
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
}

progressContainer.addEventListener('click', setProgress);

// 7. Auto-play next song when current one finishes
audio.addEventListener('ended', nextSong);