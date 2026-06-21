// ---------- Music player ----------
const bgAudio = document.getElementById('bgAudio');
const musicToggle = document.getElementById('musicToggle');
const musicState = document.getElementById('musicState');

function setPlayingUI(isPlaying) {
  musicToggle.classList.toggle('is-playing', isPlaying);
  musicToggle.setAttribute('aria-pressed', String(isPlaying));
  musicState.textContent = isPlaying ? 'now playing' : 'tap to play';
}

function playMusic() {
  bgAudio.play().then(() => setPlayingUI(true)).catch(() => setPlayingUI(false));
}

function pauseMusic() {
  bgAudio.pause();
  setPlayingUI(false);
}

musicToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  if (bgAudio.paused) playMusic();
  else pauseMusic();
});

// Browsers block audio-with-sound autoplay until the user interacts with the
// page. To make the song feel like it "plays on launch", we start it on the
// very first tap/click/keypress anywhere on the page, then remove the listeners.
function tryAutoStartOnce() {
  if (bgAudio.paused) playMusic();
  window.removeEventListener('pointerdown', tryAutoStartOnce);
  window.removeEventListener('keydown', tryAutoStartOnce);
}
window.addEventListener('pointerdown', tryAutoStartOnce, { once: true });
window.addEventListener('keydown', tryAutoStartOnce, { once: true });

// Also attempt true autoplay in case the browser allows it (e.g. muted-policy
// exceptions); harmless no-op if blocked.
bgAudio.play().then(() => setPlayingUI(true)).catch(() => setPlayingUI(false));

// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ---------- Nav dot active state ----------
const sections = ['hero', 'album', 'letter', 'note'].map(id => document.getElementById(id));
const dots = document.querySelectorAll('.dot');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      dots.forEach(dot => {
        dot.classList.toggle('is-active', dot.dataset.target === id);
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(sec => sec && sectionObserver.observe(sec));

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    const target = document.getElementById(dot.dataset.target);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ---------- Scroll cue button ----------
const scrollCue = document.getElementById('scrollCue');
if (scrollCue) {
  scrollCue.addEventListener('click', () => {
    const album = document.getElementById('album');
    if (album) album.scrollIntoView({ behavior: 'smooth' });
  });
}
