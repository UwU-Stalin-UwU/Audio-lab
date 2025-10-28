// Готовый скрипт: работает исходный плеер (класс Player) и модальное окно для создания нового плеера.
// ВАЖНО: я заменил в примере плейлисты на нейтральные названия и исполнителей.

class Player {
    constructor(root, playlist) {
      this.root = root;
      this.audio = root.querySelector('.audio');
      this.playPauseBtn = root.querySelector('.play-pause');
      this.prevBtn = root.querySelector('.prev');
      this.nextBtn = root.querySelector('.next');
      this.shuffleBtn = root.querySelector('.shuffle');
      this.vol = root.querySelector('.volume');
      this.titleEl = root.querySelector('.track-title');
      this.artistEl = root.querySelector('.track-artist');
      this.seek = root.querySelector('.seek');
      this.curT = root.querySelector('.current');
      this.durT = root.querySelector('.duration');
      this.playlistList = root.querySelector('.playlist-list');
      this.coverImg = root.querySelector('.cover img');
      this.tabs = root.querySelectorAll('.tab');
      this.views = root.querySelectorAll('.view');
  
      this.playlist = playlist;
      this.current = 0;
      this.isShuffle = false;
  
      this.buildPlaylist();
      this.loadTrack(this.current);
      this.bindEvents();
    }
  
    fmt(t) {
      if (!isFinite(t)) return '0:00';
      const m = Math.floor(t / 60);
      const s = Math.floor(t % 60);
      return m + ':' + (s < 10 ? '0' + s : s);
    }
  
    loadTrack(index) {
      const track = this.playlist[index];
      this.audio.src = track.src;
      this.titleEl.textContent = track.title;
      this.artistEl.textContent = track.artist;
      this.coverImg.src = track.cover;
      this.audio.load();
      this.highlightPlaying(index);
    }
  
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
        playBtn.addEventListener('click', (e) => {
          e.stopPropagation();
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
    }
  
    highlightPlaying(index) {
      const items = this.root.querySelectorAll('.playlist-item');
      items.forEach(i => i.classList.remove('playing'));
      const active = this.root.querySelector(`.playlist-item[data-index="${index}"]`);
      if (active) active.classList.add('playing');
    }
  
    bindEvents() {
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
        this.shuffleBtn.classList.toggle('active', this.isShuffle);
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
          if (tab.dataset.tab === 'now') {
            this.root.querySelector('.view-now').classList.add('active');
          } else {
            this.root.querySelector('.view-list').classList.add('active');
          }
        });
      });
    }
  }
  
  // Инициализация существующих двух плееров (заменены нейтральные данные)
  const playlistA = [
    {src: 'audiofiles/Nigga Rap - (BassBoosted).mp3', title: 'Nigga Rap', artist: 'F*cking niggers', cover: 'covers/GOOOOOOOOAL_001.webp'},
    {src: 'audiofiles/its-rucka-im-osama-part-4.mp3', title: 'Osama', artist: 'Ruka ruka', cover: 'covers/osama.jpg'},
    {src: 'audiofiles/DAVEX_-_Fartcore_79301527.mp3', title: 'Fartcore', artist: 'Orbit', cover: 'covers/fartcore.jpg'}
  ];
  
  const playlistB = [
    {src: 'audiofiles/Nigga Rap - (BassBoosted).mp3', title: 'Nigga Rap', artist: 'F*cking niggers', cover: 'covers/GOOOOOOOOAL_001.webp'},
    {src: 'audiofiles/its-rucka-im-osama-part-4.mp3', title: 'Osama', artist: 'Ruka ruka', cover: 'covers/osama.jpg'},
    {src: 'audiofiles/DAVEX_-_Fartcore_79301527.mp3', title: 'Fartcore', artist: 'Orbit', cover: 'covers/fartcore.jpg'}
  ];
  
  const player1 = new Player(document.getElementById('player1'), playlistA);
  const player2 = new Player(document.getElementById('player2'), playlistB);
  
  // Логика модального окна и создания нового плеера
  document.addEventListener('DOMContentLoaded', () => {
    const createBtn = document.getElementById('create-player-btn');
    const modal = document.getElementById('create-player-modal');
    const closeBtn = modal.querySelector('.modal-close');
    const form = document.getElementById('new-player-form');
    const playersContainer = document.getElementById('players-container');
  
    let playerCount = 2; // уже есть player1 и player2
  
    // Открыть модалку
    createBtn.addEventListener('click', () => {
      modal.setAttribute('aria-hidden', 'false');
      modal.style.display = 'block';
    });
  
    // Закрыть модалку
    const hideModal = () => {
      modal.setAttribute('aria-hidden', 'true');
      modal.style.display = 'none';
      form.reset();
    };
    closeBtn.addEventListener('click', hideModal);
    window.addEventListener('click', (e) => {
      if (e.target === modal) hideModal();
    });
  
    // Создание нового плеера из формы
    form.addEventListener('submit', (e) => {
      e.preventDefault();
  
      const src = form.querySelector('#track-src').value.trim();
      const title = form.querySelector('#track-title').value.trim();
      const artist = form.querySelector('#track-artist').value.trim();
      const cover = form.querySelector('#track-cover').value.trim();
  
      if (!src || !title || !artist || !cover) {
        alert('Заполните все поля');
        return;
      }
  
      playerCount++;
      const newPlayerId = 'player' + playerCount;
  
      // Разметка нового плеера
      const playerHTML = `
        <div class="player-app" id="${newPlayerId}">
          <div class="tabs">
            <button class="tab active" data-tab="now">Сейчас играет</button>
            <button class="tab" data-tab="list">Плейлист</button>
          </div>
          <div class="views">
            <div class="view active view-now">
              <div class="player">
                <div class="cover">
                  <img src="${cover}" alt="Обложка трека">
                </div>
                <div class="info">
                  <div class="title track-title">${title}</div>
                  <div class="artist track-artist">${artist}</div>
                </div>
                <audio class="audio" preload="metadata"></audio>
                <div class="progress">
                  <span class="current">0:00</span>
                  <input class="seek" type="range" min="0" max="100" value="0" step="0.1"/>
                  <span class="duration">0:00</span>
                </div>
                <div class="controls">
                  <button class="prev">⏮</button>
                  <button class="play-pause">▶︎</button>
                  <button class="next">⏭</button>
                  <input class="volume" type="range" min="0" max="1" step="0.01" value="0.8"/>
                  <button class="shuffle">🔀</button>
                </div>
              </div>
            </div>
            <div class="view view-list">
              <div class="playlist">
                <ul class="playlist-list"></ul>
              </div>
            </div>
          </div>
        </div>
      `;
  
      playersContainer.insertAdjacentHTML('beforeend', playerHTML);
  
      // Инициализация нового независимого плеера с введённым треком
      const newPlayerRoot = document.getElementById(newPlayerId);
      const newPlaylist = [{ src, title, artist, cover }];
      new Player(newPlayerRoot, newPlaylist);
  
      hideModal();
    });
  });
  