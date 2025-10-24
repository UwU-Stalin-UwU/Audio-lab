const audio = document.getElementById('audio');
const playPauseBtn = document.getElementById('play-pause');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const shuffleBtn = document.getElementById('shuffle');
const vol = document.getElementById('volume');
const titleEl = document.getElementById('track-title');
const artistEl = document.getElementById('track-artist');
const seek = document.getElementById('seek');
const curT = document.getElementById('current');
const durT = document.getElementById('duration');
const tabs = document.querySelectorAll('.tab');
const views = document.querySelectorAll('.view');
const playlistList = document.getElementById('playlist-list');

let playlist = [
  {src: 'audiofiles/Nigga Rap - (BassBoosted).mp3', title: 'Nigga Rap', artist: 'F*cking niggers', cover: 'covers/GOOOOOOOOAL_001.webp'},
  {src: 'audiofiles/its-rucka-im-osama-part-4.mp3', title: 'Osama', artist: 'Ruka ruka', cover: 'covers/osama.jpg'},
  {src: 'audiofiles/DAVEX_-_Fartcore_79301527.mp3', title: 'Fartcore', artist: 'Orbit', cover: 'covers/fartcore.jpg'}
];

let current = 0;
let isShuffle = false;

function fmt(t) {
  if (!isFinite(t)) return '0:00';
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return m + ':' + (s < 10 ? '0' + s : s);
}

function loadTrack(index) {
  const track = playlist[index];
  audio.src = track.src;
  titleEl.textContent = track.title;
  artistEl.textContent = track.artist;
  document.querySelector('.cover img').src = track.cover;
  audio.load();
  highlightPlaying(index);
}

function buildPlaylist() {
  playlistList.innerHTML = '';
  playlist.forEach((track, index) => {
    const li = document.createElement('li');
    li.className = 'playlist-item';
    li.dataset.index = index;

    const img = document.createElement('img');
    img.className = 'playlist-cover';
    img.src = track.cover;
    img.alt = track.title;

    const meta = document.createElement('div');
    meta.className = 'playlist-meta';

    const t = document.createElement('div');
    t.className = 'playlist-title';
    t.textContent = track.title;

    const a = document.createElement('div');
    a.className = 'playlist-artist';
    a.textContent = track.artist;

    meta.appendChild(t);
    meta.appendChild(a);

    const actions = document.createElement('div');
    actions.className = 'playlist-actions';

    const playBtn = document.createElement('button');
    playBtn.textContent = '▶︎';
    playBtn.addEventListener('click', () => {
      current = index;
      loadTrack(current);
      audio.play();
      playPauseBtn.textContent = '⏸';
    });

    actions.appendChild(playBtn);

    li.appendChild(img);
    li.appendChild(meta);
    li.appendChild(actions);

    li.addEventListener('click', (e) => {
      if (e.target.tagName.toLowerCase() === 'button') return;
      current = index;
      loadTrack(current);
      audio.play();
      playPauseBtn.textContent = '⏸';
    });

    playlistList.appendChild(li);
  });
  highlightPlaying(current);
}

function highlightPlaying(index) {
  const items = document.querySelectorAll('.playlist-item');
  items.forEach(i => i.classList.remove('playing'));
  const active = document.querySelector(`.playlist-item[data-index="${index}"]`);
  if (active) active.classList.add('playing');
}

playPauseBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    playPauseBtn.textContent = '⏸';
  } else {
    audio.pause();
    playPauseBtn.textContent = '▶︎';
  }
});

prevBtn.addEventListener('click', () => {
  current = (current - 1 + playlist.length) % playlist.length;
  loadTrack(current);
  audio.play();
  playPauseBtn.textContent = '⏸';
});

nextBtn.addEventListener('click', () => {
  if (isShuffle) {
    current = Math.floor(Math.random() * playlist.length);
  } else {
    current = (current + 1) % playlist.length;
  }
  loadTrack(current);
  audio.play();
  playPauseBtn.textContent = '⏸';
});

shuffleBtn.addEventListener('click', () => {
  isShuffle = !isShuffle;
  shuffleBtn.style.background = isShuffle ? '#4f8cff' : '#2a3140';
});

vol.addEventListener('input', () => {
  audio.volume = vol.value;
});

audio.addEventListener('loadedmetadata', () => {
  durT.textContent = fmt(audio.duration);
  seek.value = 0;
});

audio.addEventListener('timeupdate', () => {
  curT.textContent = fmt(audio.currentTime);
  seek.value = (audio.currentTime / audio.duration) * 100 || 0;
});

audio.addEventListener('ended', () => {
  if (isShuffle) {
    current = Math.floor(Math.random() * playlist.length);
  } else {
    current = (current + 1) % playlist.length;
  }
  loadTrack(current);
  audio.play();
  playPauseBtn.textContent = '⏸';
});

seek.addEventListener('input', () => {
  audio.currentTime = (seek.value / 100) * audio.duration;
});

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    views.forEach(v => v.classList.remove('active'));
    tab.classList.add('active');
    const id = tab.dataset.tab;
    document.getElementById(id).classList.add('active');
  });
});

buildPlaylist();
loadTrack(current);
