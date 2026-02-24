const defaultPlaylist = [
    {
        title: "Amen",
        artist: "Drake Ft Teezo Touchdown ",
        src: "Drake - Amen ft Teezo Touchdown.mp3", 
        duration: "02:21" 
    },
    {
        title: "Black Friday (Alright Remix)",
        artist: "J. Cole",
        src: "J. Cole - Black Friday (Alright Remix).mp3", 
        duration: "03:08"
    },
    {
        title: "8am in Charlotte",
        artist: "Drake",
        src: "Drake - 8am in Charlotte.mp3", 
        duration: "04:26"
    }
];

let playlist = [...defaultPlaylist];
let currentTrackIndex = 0;
let isPlaying = false;
let audio = new Audio();
let userUploadedCount = 0;


const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const progressContainer = document.getElementById('progressContainer');
const progressBar = document.getElementById('progressBar');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const playlistItemsEl = document.getElementById('playlistItems');
const volumeSlider = document.getElementById('volumeSlider');
const fileInput = document.getElementById('fileInput');
const albumArtWrapper = document.getElementById('albumArtWrapper');


function init() {
    renderPlaylist();
    loadTrack(currentTrackIndex);
    audio.volume = volumeSlider.value / 100;
}



function loadTrack(index) {
    const track = playlist[index];
    titleEl.textContent = track.title;
    artistEl.textContent = track.artist;
    audio.src = track.src;
    
   
    progressBar.style.width = '0%';
    currentTimeEl.textContent = '0:00';
    durationEl.textContent = '0:00';
    
    
    updateActivePlaylistItem();
}

function playTrack() {
    isPlaying = true;
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
    albumArtWrapper.classList.add('playing');
    audio.play().catch(e => console.log("Playback error:", e));
}

function pauseTrack() {
    isPlaying = false;
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
    albumArtWrapper.classList.remove('playing');
    audio.pause();
}

function togglePlay() {
    if (isPlaying) {
        pauseTrack();
    } else {
        playTrack();
    }
}

function prevTrack() {
    currentTrackIndex--;
    if (currentTrackIndex < 0) {
        currentTrackIndex = playlist.length - 1;
    }
    loadTrack(currentTrackIndex);
    if (isPlaying) playTrack();
}

function nextTrack() {
    currentTrackIndex++;
    if (currentTrackIndex > playlist.length - 1) {
        currentTrackIndex = 0;
    }
    loadTrack(currentTrackIndex);
    if (isPlaying) playTrack();
}

function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    if (isNaN(duration)) return;

    const progressPercent = (currentTime / duration) * 100;
    progressBar.style.width = `${progressPercent}%`;

    
    const currentMinutes = Math.floor(currentTime / 60);
    let currentSeconds = Math.floor(currentTime % 60);
    if (currentSeconds < 10) currentSeconds = `0${currentSeconds}`;
    currentTimeEl.textContent = `${currentMinutes}:${currentSeconds}`;

    const durationMinutes = Math.floor(duration / 60);
    let durationSeconds = Math.floor(duration % 60);
    if (durationSeconds < 10) durationSeconds = `0${durationSeconds}`;
    
    
    if (durationSeconds) {
        durationEl.textContent = `${durationMinutes}:${durationSeconds}`;
    }
}

function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
}

function setVolume() {
    audio.volume = volumeSlider.value / 100;
}



function renderPlaylist() {
    playlistItemsEl.innerHTML = '';
    playlist.forEach((track, index) => {
        const li = document.createElement('li');
        li.classList.add('playlist-item');
        if (index === currentTrackIndex) li.classList.add('active');
        
        li.innerHTML = `
            <div class="item-info">
                <span class="item-title">${track.title}</span>
                <span class="item-artist">${track.artist}</span>
            </div>
            <span class="item-duration">${track.duration || '--:--'}</span>
        `;

        li.addEventListener('click', () => {
            currentTrackIndex = index;
            loadTrack(currentTrackIndex);
            playTrack();
        });

        playlistItemsEl.appendChild(li);
    });
}

function updateActivePlaylistItem() {
    const items = document.querySelectorAll('.playlist-item');
    items.forEach((item, index) => {
        if (index === currentTrackIndex) {
            item.classList.add('active');
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            item.classList.remove('active');
        }
    });
}



fileInput.addEventListener('change', function(e) {
    const files = Array.from(e.target.files);
    
    files.forEach(file => {
        const objectUrl = URL.createObjectURL(file);
        const newTrack = {
            title: file.name.replace(/\.[^/.]+$/, ""), 
            artist: "Local File",
            src: objectUrl,
            duration: "--:--" 
        };
        
        playlist.push(newTrack);
        userUploadedCount++;
    });

    renderPlaylist();
});



playBtn.addEventListener('click', togglePlay);
prevBtn.addEventListener('click', prevTrack);
nextBtn.addEventListener('click', nextTrack);

audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', nextTrack); 

progressContainer.addEventListener('click', setProgress);
volumeSlider.addEventListener('input', setVolume);


init();