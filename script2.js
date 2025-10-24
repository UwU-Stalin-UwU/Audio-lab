const player = {
    audio: document.getElementById('audio'),
    playPauseBtn: document.getElementById('play-pause'),
    prevBtn: document.getElementById('prev'),
    nextBtn: document.getElementById('next'),
    shuffleBtn: document.getElementById('shuffle'),
    vol: document.getElementById('volume'),
    titleEl: document.getElementById('track-title'),
    artistEl: document.getElementById('track-artist'),
    seek: document.getElementById('seek'),
    curT: document.getElementById('current'),
    durT: document.getElementById('duration'),
    tabs: document.querySelectorAll('.tab'),
    views: document.querySelectorAll('.view'),
    playlistList: document.getElementById('playlist-list'),
  
    playlist: [
        {src: 'audiofiles/Nigga Rap - (BassBoosted).mp3', title: 'Nigga Rap', artist: 'F*cking niggers', cover: 'covers/GOOOOOOOOAL_001.webp'},
        {src: 'audiofiles/its-rucka-im-osama-part-4.mp3', title: 'Osama', artist: 'Ruka ruka', cover: 'covers/osama.jpg'},
        {src: 'audiofiles/DAVEX_-_Fartcore_79301527.mp3', title: 'Fartcore', artist: 'Orbit', cover: 'covers/fartcore.jpg'}
    ],
  
    current: 0,
    isShuffle: false,
  
    fmt(t) {
      if (!isFinite(t)) return '0:00';
      const m = Math.floor(t / 60);
      const s = Math.floor(t % 60);
      return m + ':' + (s < 10 ? '0' + s : s);
    },
  
    loadTrack(index) {
      const track = this.playlist[index];
      this.audio.src = track.src;
      this.titleEl.textContent = track.title;
      this.artistEl.textContent = track.artist;
      document.querySelector('.cover img').src = track.cover;
      this.audio.load();
      this.highlightPlaying(index);
    },
  
    buildPlaylist() {
      this.playlistList.innerHTML = '';
      this.playlist.forEach((track, index) => {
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
          this.current = index;
          this.loadTrack(this.current);
          this.audio.play();
          this.playPauseBtn.textContent = '⏸';
        });
  
        actions.appendChild(playBtn);
  
        li.appendChild(img);
        li.appendChild(meta);
        li.appendChild(actions);
  
        li.addEventListener('click', (e) => {
          if (e.target.tagName.toLowerCase() === 'button') return;
          this.current = index;
          this.loadTrack(this.current);
          this.audio.play();
          this.playPauseBtn.textContent = '⏸';
        });
  
        this.playlistList.appendChild(li);
      });
      this.highlightPlaying(this.current);
    },
  
    highlightPlaying(index) {
      const items = document.querySelectorAll('.playlist-item');
      items.forEach(i => i.classList.remove('playing'));
      const active = document.querySelector(`.playlist-item[data-index="${index}"]`);
      if (active) active.classList.add('playing');
    },
  
    initEvents() {
      this.playPauseBtn.addEventListener('click', () => {
        if (this.audio.paused) {
          this.audio.play();
          this.playPauseBtn.textContent = '⏸';
        } else {
          this.audio.pause();
          this.playPauseBtn.textContent = '▶︎';
        }
      });
  
      this.prevBtn.addEventListener('click', () => {
        this.current = (this.current - 1 + this.playlist.length) % this.playlist.length;
        this.loadTrack(this.current);
        this.audio.play();
        this.playPauseBtn.textContent = '⏸';
      });
  
      this.nextBtn.addEventListener('click', () => {
        if (this.isShuffle) {
          this.current = Math.floor(Math.random() * this.playlist.length);
        } else {
          this.current = (this.current + 1) % this.playlist.length;
        }
        this.loadTrack(this.current);
        this.audio.play();
        this.playPauseBtn.textContent = '⏸';
      });
  
      this.shuffleBtn.addEventListener('click', () => {
        this.isShuffle = !this.isShuffle;
        this.shuffleBtn.style.background = this.isShuffle ? '#4f8cff' : '#2a3140';
      });
  
      this.vol.addEventListener('input', () => {
        this.audio.volume = this.vol.value;
      });
  
      this.audio.addEventListener('loadedmetadata', () => {
        this.durT.textContent = this.fmt(this.audio.duration);
        this.seek.value = 0;
      });
  
      this.audio.addEventListener('timeupdate', () => {
        this.curT.textContent = this.fmt(this.audio.currentTime);
        this.seek.value = (this.audio.currentTime / this.audio.duration) * 100 || 0;
      });
  
      this.audio.addEventListener('ended', () => {
        if (this.isShuffle) {
          this.current = Math.floor(Math.random() * this.playlist.length);
        } else {
          this.current = (this.current + 1) % this.playlist.length;
        }
        this.loadTrack(this.current);
        this.audio.play();
        this.playPauseBtn.textContent = '⏸';
      });
  
      this.seek.addEventListener('input', () => {
        this.audio.currentTime = (this.seek.value / 100) * this.audio.duration;
      });
  
      this.tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          this.tabs.forEach(t => t.classList.remove('active'));
          this.views.forEach(v => v.classList.remove('active'));
          tab.classList.add('active');
          const id = tab.dataset.tab;
          document.getElementById(id).classList.add('active');
        });
      });
    },
  
    init() {
      this.buildPlaylist();
      this.loadTrack(this.current);
      this.initEvents();
    }
  };
  
  player.init();
  