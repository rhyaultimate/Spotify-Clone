
  const covers = [
    "linear-gradient(160deg,#241a4a,#6a4bcf 60%,#c98b3f)",
    "linear-gradient(160deg,#3a2a30,#5c3a3a 70%)",
    "linear-gradient(160deg,#7a4a1f,#3a2410 80%)",
    "linear-gradient(160deg,#1f3a5c,#0e1a2e 80%)",
    "linear-gradient(160deg,#2a1f4a,#4a2a5c 70%)",
    "linear-gradient(160deg,#1a3a2a,#0e2e1a 80%)",
  ];
 
  // Har playlist: { id, name, icon, liked(bool for the playlist itself), tracks: [...] }
  let playlists = [
    {
      id: "favourites",
      name: "Favourite Songs",
      icon: "♥",
      liked: true,
      tracks: [
        { title:"Barsaat", album:"Barsaat", artist:"Anuv Jain", url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", liked:true },
        { title:"Kaliyani", album:"Kaliyani", artist:"Arijit Singh", url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", liked:false },
        { title:"Solmate", album:"Solmate", artist:"Shreya Ghoshal", url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", liked:false },
        { title:"Phir Le Aaya Dil", album:"Barfi!", artist:"Arijit Singh", url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", liked:false },
        { title:"Raabta", album:"Agent Vinod", artist:"Arijit Singh", url:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", liked:false },
      ]
    },
    { id:"chill", name:"Chill Vibes", icon:"🎵", liked:false, tracks: [] },
    { id:"workout", name:"Workout Mix", icon:"⚡", liked:false, tracks: [] },
    { id:"roadtrip", name:"Road Trip", icon:"🚗", liked:false, tracks: [] },
    { id:"sad", name:"Sad Songs", icon:"☹", liked:false, tracks: [] },
  ];
 
  let activePlaylistId = "favourites";
  let currentIndex = 0;
  let isPlaying = false;
  let shuffleOn = false;
  let repeatOn = false;
 
  function getActivePlaylist(){
    return playlists.find(p => p.id === activePlaylistId);
  }
  // Backward-compatible getter: current playlist's track array
  function tracksOf(pl){ return pl.tracks; }
 
  const audio = document.getElementById('audio');
  const trackBody = document.getElementById('trackBody');
  const playBtn = document.getElementById('playBtn');
  const playAllIcon = document.getElementById('playAllIcon');
  const playAllText = document.getElementById('playAllText');
  const nowTitle = document.getElementById('nowTitle');
  const nowArtist = document.getElementById('nowArtist');
  const nowThumb = document.getElementById('nowThumb');
  const seekFill = document.getElementById('seekFill');
  const curTime = document.getElementById('curTime');
  const durTime = document.getElementById('durTime');
  const plMeta = document.getElementById('plMeta');
  const shuffleBtn = document.getElementById('shuffleBtn');
  const repeatBtn = document.getElementById('repeatBtn');
 
  function fmt(sec){
    if(!isFinite(sec)) return "0:00";
    const m = Math.floor(sec/60);
    const s = Math.floor(sec%60).toString().padStart(2,'0');
    return `${m}:${s}`;
  }
 
  function renderTracks(){
    const pl = getActivePlaylist();
    const tracks = pl.tracks;
    trackBody.innerHTML = "";
    if(tracks.length === 0){
      trackBody.innerHTML = `<tr><td colspan="6" style="color:var(--muted); padding:24px 10px; text-align:center;">Ye playlist khaali hai — neeche se gaana add karo.</td></tr>`;
    }
    tracks.forEach((t,i) => {
      const tr = document.createElement('tr');
      if(pl.id === activePlaylistId && i === currentIndex && audio.src) tr.classList.add('playing');
      tr.innerHTML = `
        <td class="num">${i+1}</td>
        <td class="title-cell" colspan="1">
          <div class="thumb" style="background:${covers[i % covers.length]}"></div>
          <div>
            <div class="ttitle">${t.title}</div>
            <div class="tsub">${t.album}</div>
          </div>
        </td>
        <td class="heart-cell"><span class="${t.liked ? 'liked-heart' : 'unliked-heart'}" onclick="toggleLike(event,${i})">♥</span></td>
        <td class="artist">${t.artist}</td>
        <td class="time">—:—</td>
        <td class="opt">⋯</td>
      `;
      tr.addEventListener('click', () => loadTrack(i, true));
      trackBody.appendChild(tr);
    });
    plMeta.textContent = `${tracks.length} song${tracks.length!==1?'s':''}`;
  }
 
  function renderSidebar(){
    const nav = document.getElementById('playlistNav');
    nav.innerHTML = "";
    playlists.forEach(pl => {
      const div = document.createElement('div');
      div.className = 'playlist-item' + (pl.id === activePlaylistId ? ' active' : '');
      div.innerHTML = `<span class="ic">${pl.icon}</span> <span class="pl-name">${pl.name}</span>`;
      div.addEventListener('click', () => switchPlaylist(pl.id));
      nav.appendChild(div);
    });
  }
 
  function toggleLike(e,i){
    e.stopPropagation();
    const pl = getActivePlaylist();
    pl.tracks[i].liked = !pl.tracks[i].liked;
    renderTracks();
  }
 
  function loadTrack(i, autoplay){
    const pl = getActivePlaylist();
    if(pl.tracks.length === 0) return;
    currentIndex = (i + pl.tracks.length) % pl.tracks.length;
    const t = pl.tracks[currentIndex];
    audio.src = t.url;
    nowTitle.textContent = t.title;
    nowArtist.textContent = t.artist;
    nowThumb.style.background = covers[currentIndex % covers.length];
    renderTracks();
    if(autoplay){
      audio.play().then(()=>{ isPlaying = true; updatePlayUI(); }).catch(()=>{});
    }
  }
 
  function togglePlay(){
    const pl = getActivePlaylist();
    if(pl.tracks.length === 0) return;
    if(!audio.src) loadTrack(currentIndex, true);
    else if(isPlaying){ audio.pause(); isPlaying = false; updatePlayUI(); }
    else { audio.play().then(()=>{ isPlaying = true; updatePlayUI(); }).catch(()=>{}); }
  }
 
  function updatePlayUI(){
    playBtn.textContent = isPlaying ? "❚❚" : "▶";
    playAllIcon.textContent = isPlaying ? "❚❚" : "▶";
    playAllText.textContent = isPlaying ? "Pause" : "Play All";
  }
 
  function nextTrack(){
    const pl = getActivePlaylist();
    if(pl.tracks.length === 0) return;
    if(shuffleOn){
      let r = Math.floor(Math.random()*pl.tracks.length);
      loadTrack(r, true);
    } else {
      loadTrack(currentIndex+1, true);
    }
  }
  function prevTrack(){ loadTrack(currentIndex-1, true); }
 
  function toggleShuffle(){
    shuffleOn = !shuffleOn;
    shuffleBtn.style.color = shuffleOn ? "#9b7fff" : "";
  }
  function toggleRepeat(){
    repeatOn = !repeatOn;
    repeatBtn.style.color = repeatOn ? "#9b7fff" : "";
  }
 
  function toggleLikePlaylist(){
    const pl = getActivePlaylist();
    pl.liked = !pl.liked;
    document.getElementById('likeBtn').classList.toggle('liked', pl.liked);
  }
 
  function addTrack(){
    const title = document.getElementById('addTitle').value.trim();
    const artist = document.getElementById('addArtist').value.trim();
    const url = document.getElementById('addUrl').value.trim();
    if(!title || !url){ alert("Title aur URL zaroori hai"); return; }
    const pl = getActivePlaylist();
    pl.tracks.push({ title, artist: artist || "Unknown", album: title, url, liked:false });
    document.getElementById('addTitle').value = "";
    document.getElementById('addArtist').value = "";
    document.getElementById('addUrl').value = "";
    // agar ye pehla gaana hai is playlist mein, use load kar do (bina autoplay)
    if(pl.tracks.length === 1){
      currentIndex = 0;
      loadTrack(0, false);
    } else {
      renderTracks();
    }
  }
 
  function seek(e){
    const bar = document.getElementById('seekBar');
    const rect = bar.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    if(audio.duration) audio.currentTime = pct * audio.duration;
  }
 
  function setVolume(e){
    const bar = document.getElementById('volBar');
    const rect = bar.getBoundingClientRect();
    let pct = (e.clientX - rect.left) / rect.width;
    pct = Math.max(0, Math.min(1, pct));
    audio.volume = pct;
    document.getElementById('volFill').style.width = (pct*100)+"%";
  }
 
  audio.addEventListener('timeupdate', () => {
    if(audio.duration){
      seekFill.style.width = (audio.currentTime/audio.duration*100)+"%";
      curTime.textContent = fmt(audio.currentTime);
      durTime.textContent = fmt(audio.duration);
    }
  });
  audio.addEventListener('ended', () => {
    if(repeatOn){ audio.currentTime = 0; audio.play(); }
    else { nextTrack(); }
  });
 
  function switchPlaylist(id){
    // agar kuch chal raha hai to rok do jab playlist badle
    audio.pause();
    isPlaying = false;
    audio.src = "";
 
    activePlaylistId = id;
    currentIndex = 0;
    const pl = getActivePlaylist();
 
    document.getElementById('plTitle').textContent = pl.name;
    document.getElementById('likeBtn').classList.toggle('liked', pl.liked);
 
    renderSidebar();
    renderTracks();
    updatePlayUI();
 
    if(pl.tracks.length > 0){
      loadTrack(0, false);
    } else {
      nowTitle.textContent = "—";
      nowArtist.textContent = "—";
      nowThumb.style.background = "linear-gradient(160deg,#241a4a,#6a4bcf 60%,#c98b3f)";
      curTime.textContent = "0:00";
      durTime.textContent = "0:00";
      seekFill.style.width = "0%";
    }
  }
 
  function addPlaylist(){
    const name = prompt("Naya playlist ka naam:");
    if(!name || !name.trim()) return;
 
    const id = "pl_" + Date.now();
    const icons = ["🎧","🌙","🔥","🎸","🌊","✨","🎶","🚀"];
    const icon = icons[playlists.length % icons.length];
 
    playlists.push({ id, name: name.trim(), icon, liked:false, tracks: [] });
    switchPlaylist(id);
  }
 
  // init
  renderSidebar();
  renderTracks();
  loadTrack(0, false);
  audio.volume = 0.7;
