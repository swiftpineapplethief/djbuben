/* ── main.js ── Buben Sound */

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ─────────────────────────────────────────────
// NAV – hamburger
// ─────────────────────────────────────────────
const hamburger = $('#hamburger');
const mobileMenu = $('#mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
$$('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ─────────────────────────────────────────────
// PROMO VIDEO – autoplay with unmute toggle
// ─────────────────────────────────────────────
const promoVid = $('#promoVid');
const unmuteBtn = $('#unmuteBtn');
const promoPlaceholder = $('#promoPlaceholder');

if (promoVid) {
  // Show placeholder if video can't load
  promoVid.addEventListener('error', () => {
    promoVid.style.display = 'none';
    if (promoPlaceholder) promoPlaceholder.style.display = 'flex';
  });

  promoVid.addEventListener('loadeddata', () => {
    if (promoPlaceholder) promoPlaceholder.style.display = 'none';
  });

  unmuteBtn.addEventListener('click', () => {
    promoVid.muted = !promoVid.muted;
    unmuteBtn.textContent = promoVid.muted ? '🔇' : '🔊';
  });
}

// ─────────────────────────────────────────────
// HEADSHOT – show image if it loads
// ─────────────────────────────────────────────
const headshot = $('#headshot');
const headshotPlaceholder = $('#headshotPlaceholder');

if (headshot) {
  headshot.addEventListener('load', () => {
    headshot.style.display = 'block';
    if (headshotPlaceholder) headshotPlaceholder.style.display = 'none';
  });
}

// About photo
const aboutPhoto = $('#aboutPhoto');
const aboutPlaceholder = $('#aboutPlaceholder');
if (aboutPhoto) {
  aboutPhoto.addEventListener('load', () => {
    aboutPhoto.style.display = 'block';
    if (aboutPlaceholder) aboutPlaceholder.style.display = 'none';
  });
}

// ─────────────────────────────────────────────
// STOP PROMO VIDEO when other audio plays
// ─────────────────────────────────────────────
function stopPromoVideo() {
  if (promoVid && !promoVid.paused) {
    promoVid.pause();
  }
}

// ─────────────────────────────────────────────
// TRACKS – HTML5 audio player
// ─────────────────────────────────────────────
const trackSources = [
  { src: 'public/audio/track1.mp3', title: 'Track Title 1' },
  { src: 'public/audio/track2.mp3', title: 'Track Title 2' },
  { src: 'public/audio/track3.mp3', title: 'Track Title 3' },
  { src: 'public/audio/track4.mp3', title: 'Track Title 4' },
];

const audioPlayer = $('#audioPlayer');
const nowPlaying = $('#nowPlaying');
const npTitle = $('#npTitle');
const playBtns = $$('.play-btn');
const trackItems = $$('.track-item');

let currentTrack = -1;

function stopAllTracks() {
  if (audioPlayer) {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
  }
  trackItems.forEach(item => item.classList.remove('playing'));
  playBtns.forEach(btn => { btn.textContent = '▶'; });
  if (nowPlaying) nowPlaying.style.display = 'none';
}

playBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const idx = parseInt(btn.dataset.idx);
    const track = trackSources[idx];

    if (currentTrack === idx && !audioPlayer.paused) {
      // Pause
      audioPlayer.pause();
      trackItems[idx].classList.remove('playing');
      btn.textContent = '▶';
      nowPlaying.style.display = 'none';
      currentTrack = -1;
      return;
    }

    stopAllTracks();
    stopPromoVideo();

    currentTrack = idx;
    audioPlayer.src = track.src;
    audioPlayer.play().catch(() => {
      // File not found yet – show friendly message
      if (nowPlaying) {
        nowPlaying.style.display = 'block';
        npTitle.textContent = `${track.title} (add file to public/audio/)`;
      }
    });

    trackItems[idx].classList.add('playing');
    btn.textContent = '⏸';
    npTitle.textContent = track.title;
    nowPlaying.style.display = 'block';
  });
});

if (audioPlayer) {
  audioPlayer.addEventListener('ended', () => {
    stopAllTracks();
    currentTrack = -1;
  });
}

// ─────────────────────────────────────────────
// MIXES – pause promo when YouTube starts
// (YouTube iframe API)
// ─────────────────────────────────────────────
window.onYouTubeIframeAPIReady = function () {
  // Only initialize if a real VIDEO_ID is set
  const ytFrame = $('#ytPlayer');
  if (!ytFrame) return;
  const src = ytFrame.src;
  if (src.includes('VIDEO_ID')) return;

  new window.YT.Player('ytPlayer', {
    events: {
      onStateChange: (event) => {
        // 1 = playing
        if (event.data === 1) {
          stopPromoVideo();
          stopAllTracks();
        }
      }
    }
  });
};

// Load YouTube API
(function loadYTApi() {
  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);
})();

// ─────────────────────────────────────────────
// BOOKING FORM – Resend integration
// ─────────────────────────────────────────────
const bookingForm = $('#bookingForm');
const formStatus = $('#formStatus');

if (bookingForm) {
  bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = bookingForm.querySelector('.btn-submit');
    btn.disabled = true;
    btn.textContent = 'Sending…';
    formStatus.textContent = '';
    formStatus.className = 'form-status';

    const data = {
      name: bookingForm.name.value.trim(),
      email: bookingForm.email.value.trim(),
      phone: bookingForm.phone.value.trim(),
      eventDate: bookingForm.eventDate.value,
      eventTime: bookingForm.eventTime.value,
      venue: bookingForm.venue.value.trim(),
      eventType: bookingForm.eventType.value,
      budget: bookingForm.budget.value.trim(),
    };

    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        formStatus.textContent = '✓ Request sent! You'll hear back soon.';
        formStatus.classList.add('success');
        bookingForm.reset();
      } else {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Server error');
      }
    } catch (err) {
      formStatus.textContent = `Error: ${err.message}. Try emailing directly.`;
      formStatus.classList.add('error');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Send Request';
    }
  });
}
