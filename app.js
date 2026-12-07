
// ============================================================
// TRINITY'S BIRTHDAY ARCHIVE
// Update the audio filenames in AUDIO_TRACKS below.
// Files are expected inside ./audio/
// ============================================================

const BIRTHDAY = new Date("2026-12-08T00:00:00+02:00");
const PREVIEW_CODE = "0812";

// Static websites cannot list directory contents automatically.
// Add the exact filenames of your .m4a files here.
const AUDIO_TRACKS = [
  // { title: "Song title", artist: "Doja Cat", file: "Doja Cat - Song title.m4a" },
  // { title: "Song title", artist: "Daniel Caesar", file: "Daniel Caesar - Song title.m4a" }
];

// Your supplied video filenames.
const CLIPS = [
  "TikSnap-athvsp-7660445376012455181.mp4",
  "TikSnap-bvysht-7434882378796895521.mp4",
  "TikSnap-fallingslowli-7500280155642940679.mp4",
  "TikSnap-foulplayy-7647620156277165314.mp4",
  "TikSnap-heshterhazy-7674710087918751006 (1).mp4",
  "TikSnap-hopelessfilms-7532290775992864031.mp4",
  "TikSnap-j4iaep-7643068602744098080.mp4",
  "TikSnap-jcezxv-7586581640818773270 (1).mp4",
  "TikSnap-jeditzae-7503976712150011166.mp4",
  "TikSnap-lascuidadosas-7519509713227140360.mp4",
  "TikSnap-letterstodani-7661776045770591506.mp4",
  "TikSnap-lovethelegobatmanmovie-7616744668411268365.mp4",
  "TikSnap-lxvrs_0-7640142758879055136.mp4",
  "TikSnap-mangashark5-7707106347032005919.mp4",
  "TikSnap-n1koamv-7463489292673846546.mp4",
  "TikSnap-nevereallythere-7691080411954416902.mp4",
  "TikSnap-qulodess-7675394251542301972.mp4",
  "TikSnap-rueiary-7645400767628643598.mp4",
  "TikSnap-short_moviees1-7648623163961543957.mp4",
  "TikSnap-star_tingwithlov-7695712525718965511.mp4",
  "TikSnap-star_tingwithlov-7702113621190495495.mp4",
  "TikSnap-star_tingwithlov-7708402293955169588.mp4",
  "TikSnap-star_tingwithlov-7715501509076897025.mp4",
  "TikSnap-user01289448-7712704141310659854.mp4",
  "TikSnap-worldofwomenn-7499280337495674118.mp4",
  "TikSnap-xennzv1-7678030511301840159.mp4",
  "TikSnap-yktvrylee-7657433023159291167.mp4"
];

const $ = id => document.getElementById(id);
const audio = $("audio");
let tracks = [...AUDIO_TRACKS];
let currentTrack = 0;
let shuffled = false;
let shuffleOrder = [];
let revealStarted = false;
let currentVideoIndex = 0;
let videoTimer = null;

function shuffleArray(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function updateTrackLabels(track) {
  $("trackTitle").textContent = track.title;
  $("trackArtist").textContent = track.artist;
  $("miniTitle").textContent = track.title;
  $("miniArtist").textContent = track.artist;
  $("toastTitle").textContent = track.title;
  $("toastArtist").textContent = track.artist;
}

function showToast() {
  const toast = $("toast");
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 4200);
}

function updatePlaylist() {
  const playlist = $("playlist");
  playlist.innerHTML = "";

  tracks.forEach((track, index) => {
    const button = document.createElement("button");
    button.textContent = `${track.title} — ${track.artist}`;
    button.addEventListener("click", () => playTrack(index));
    playlist.appendChild(button);
  });
}

function buildShuffleOrder() {
  shuffleOrder = shuffleArray(tracks.map((_, index) => index));
}

function chooseOpeningTrack() {
  const preferred = tracks
    .map((track, index) => ({ track, index }))
    .filter(item => /doja cat|daniel caesar/i.test(item.track.artist));

  if (!preferred.length) return Math.floor(Math.random() * tracks.length);
  return preferred[Math.floor(Math.random() * preferred.length)].index;
}

async function playTrack(index, fade = true) {
  if (!tracks.length) {
    $("trackTitle").textContent = "Your soundtrack awaits";
    $("trackArtist").textContent = "Add your .m4a filenames in app.js";
    return;
  }

  currentTrack = (index + tracks.length) % tracks.length;
  const track = tracks[currentTrack];
  updateTrackLabels(track);

  audio.pause();
  audio.src = `audio/${encodeURIComponent(track.file)}`;
  audio.load();

  const targetVolume = 0.65;
  audio.volume = fade ? 0 : targetVolume;

  try {
    await audio.play();
    $("record").classList.add("playing");
    $("miniPlay").textContent = "Ⅱ";
    $("play").textContent = "Ⅱ";
    showToast();

    if (fade) {
      const fadeIn = setInterval(() => {
        audio.volume = Math.min(targetVolume, audio.volume + 0.04);
        if (audio.volume >= targetVolume) clearInterval(fadeIn);
      }, 100);
    }
  } catch (error) {
    console.warn("Audio playback was not available:", error);
    $("trackArtist").textContent = "Tap play to try again.";
  }
}

function nextTrack() {
  if (!tracks.length) return;
  if (shuffled) {
    if (!shuffleOrder.length) buildShuffleOrder();
    const position = shuffleOrder.indexOf(currentTrack);
    const next = shuffleOrder[(position + 1) % shuffleOrder.length];
    playTrack(next);
  } else {
    playTrack(currentTrack + 1);
  }
}

function previousTrack() {
  if (!tracks.length) return;
  playTrack(currentTrack - 1);
}

function togglePlayback() {
  if (!audio.src && tracks.length) {
    playTrack(chooseOpeningTrack());
    return;
  }

  if (audio.paused) {
    audio.play().then(() => {
      $("record").classList.add("playing");
      $("play").textContent = "Ⅱ";
      $("miniPlay").textContent = "Ⅱ";
    }).catch(() => {});
  } else {
    audio.pause();
    $("record").classList.remove("playing");
    $("play").textContent = "▶";
    $("miniPlay").textContent = "▶";
  }
}

// Countdown uses an explicit UTC+2 birthday timestamp.
function updateCountdown() {
  const remaining = BIRTHDAY.getTime() - Date.now();

  if (remaining <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => $(id).textContent = "00");
    startBirthdayReveal();
    return;
  }

  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  $("days").textContent = String(days).padStart(2, "0");
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");
}

function createVideoWall() {
  const wall = $("videoWall");
  wall.innerHTML = "";

  // Use up to eight simultaneous tiles for performance.
  const selected = shuffleArray(CLIPS).slice(0, 8);

  selected.forEach((filename, index) => {
    const video = document.createElement("video");
    video.src = `clips/${encodeURIComponent(filename)}`;
    video.muted = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.loop = true;
    video.setAttribute("aria-label", `Birthday video ${index + 1}`);

    video.addEventListener("canplay", () => {
      setTimeout(() => video.play().catch(() => {}), index * 350);
    }, { once: true });

    wall.appendChild(video);
  });
}

function startBirthdayReveal() {
  if (revealStarted) return;
  revealStarted = true;

  $("gate").hidden = true;
  $("cinematic").hidden = false;
  createVideoWall();

  // If the page was already open, the original user gesture may
  // have unlocked audio. Otherwise playback remains user-controlled.
  if (tracks.length && audio.paused && audio.src) {
    audio.play().catch(() => {});
  }
}

function unlockSite() {
  document.body.classList.add("unlocked");
  $("gate").hidden = true;
  $("cinematic").hidden = false;
  createVideoWall();
  revealStarted = true;
}

function enterBirthdayWorld() {
  $("cinematic").hidden = true;
  $("siteShell").hidden = false;
  $("miniPlayer").hidden = false;
  document.body.classList.add("unlocked");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startAudioFromGesture() {
  if (!tracks.length) {
    $("trackTitle").textContent = "Your soundtrack awaits";
    $("trackArtist").textContent = "Add .m4a filenames in app.js";
    return;
  }

  shuffled = true;
  buildShuffleOrder();
  playTrack(chooseOpeningTrack());
}

// Gate interactions
$("yesEnter").addEventListener("click", () => {
  startAudioFromGesture();
  updateCountdown();
  if (Date.now() >= BIRTHDAY.getTime()) {
    startBirthdayReveal();
  } else {
    $("yesEnter").textContent = "You're right on time ♡";
    $("gateCopy").textContent = "Your little surprise is waiting for midnight.";
  }
});

$("quietEnter").addEventListener("click", () => {
  $("gateCopy").textContent = "A little patience, lovely. Your birthday world opens at midnight. ♡";
});

$("previewTrigger").addEventListener("click", () => {
  $("previewPanel").hidden = !$("previewPanel").hidden;
});

$("previewUnlock").addEventListener("click", () => {
  if ($("previewCode").value.trim() === PREVIEW_CODE) {
    unlockSite();
  } else {
    $("previewError").textContent = "Not quite. Try again.";
  }
});

$("previewCode").addEventListener("keydown", event => {
  if (event.key === "Enter") $("previewUnlock").click();
});

$("enterWorld").addEventListener("click", enterBirthdayWorld);

// Postcard interactions
document.querySelectorAll(".postcard").forEach(card => {
  card.addEventListener("click", () => card.classList.toggle("flipped"));
});

// Envelope interaction
function openLetter() {
  $("envelope").classList.add("open");
  $("letterPaper").hidden = false;
  $("letterPaper").scrollIntoView({ behavior: "smooth", block: "center" });
}
$("envelope").addEventListener("click", openLetter);
$("openLetter").addEventListener("click", openLetter);

// Birthday wishes
const wishes = [
  "May every room you enter feel a little warmer because you're in it. ♡",
  "May you never run out of reasons to laugh.",
  "May your dreams find their way to you, one beautiful step at a time.",
  "May this year be gentle with you, and generous with its surprises.",
  "May Goliath find his way into your life very, very soon. 😭"
];

$("flowerWish").addEventListener("click", () => {
  $("wishResponse").textContent = wishes[Math.floor(Math.random() * wishes.length)];
});

// Cake and candles
for (let i = 0; i < 5; i++) {
  const candle = document.createElement("span");
  candle.className = "candle";
  candle.innerHTML = '<i class="flame"></i>';
  $("candles").appendChild(candle);
}

$("blowCandles").addEventListener("click", () => {
  document.querySelectorAll(".candle").forEach((candle, index) => {
    setTimeout(() => candle.classList.add("out"), index * 180);
  });
  $("cakeResponse").textContent = "May that wish come true, Trinity. Happy birthday! ♡";
  $("blowCandles").textContent = "Your wish is on its way ♡";
});

// Music controls
$("play").addEventListener("click", togglePlayback);
$("miniPlay").addEventListener("click", togglePlayback);
$("navMusic").addEventListener("click", togglePlayback);
$("next").addEventListener("click", nextTrack);
$("previous").addEventListener("click", previousTrack);

$("shuffle").addEventListener("click", () => {
  shuffled = !shuffled;
  $("shuffle").style.color = shuffled ? "#c97b8b" : "";
  if (shuffled) buildShuffleOrder();
});

$("seek").addEventListener("input", () => {
  if (Number.isFinite(audio.duration)) {
    audio.currentTime = (Number($("seek").value) / 100) * audio.duration;
  }
});

audio.addEventListener("timeupdate", () => {
  if (!Number.isFinite(audio.duration)) return;
  $("seek").value = (audio.currentTime / audio.duration) * 100;
  $("currentTime").textContent = formatTime(audio.currentTime);
  $("duration").textContent = formatTime(audio.duration);
});

audio.addEventListener("ended", nextTrack);
audio.addEventListener("play", () => $("record").classList.add("playing"));
audio.addEventListener("pause", () => $("record").classList.remove("playing"));

// Memory wall: videos are loaded lazily and play muted inline.
function buildMemoryGallery() {
  const grid = $("memoryGrid");

  CLIPS.forEach((filename, index) => {
    const video = document.createElement("video");
    video.src = `clips/${encodeURIComponent(filename)}`;
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    video.preload = "none";
    video.loading = "lazy";
    video.controls = true;
    video.setAttribute("aria-label", `Memory clip ${index + 1}`);
    grid.appendChild(video);
  });
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const video = entry.target;
      if (video.tagName === "VIDEO") {
        video.play().catch(() => {});
      }
    } else if (entry.target.tagName === "VIDEO") {
      entry.target.pause();
    }
  });
}, { threshold: 0.25 });

function observeVideos() {
  document.querySelectorAll("video").forEach(video => observer.observe(video));
}

// Playlist and initial setup
updatePlaylist();
buildMemoryGallery();
observeVideos();
updateCountdown();
setInterval(updateCountdown, 1000);

if (tracks.length) {
  updateTrackLabels(tracks[0]);
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    document.querySelectorAll(".video-wall video").forEach(video => video.pause());
  }
});
