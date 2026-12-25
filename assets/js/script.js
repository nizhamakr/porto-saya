// ===========================
// AVATAR SLIDESHOW
// ===========================
const slides = document.querySelectorAll('.slide-img');
let currentSlide = 0;

if (slides.length > 0) {
  slides[0].classList.add('active');

  setInterval(() => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }, 3500);
}

// ===========================
// NAVBAR SCROLL & HAMBURGER
// ===========================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

window.addEventListener('scroll', () => {
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }
});

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
    });
  });
}

// ===========================
// 3D DRAG-TO-SPIN & TILT PORTRAIT EFFECT
// ===========================
const heroSpinner = document.getElementById('heroSpinner');
document.querySelectorAll('[data-tilt-3d]').forEach((card) => {
  const maxTilt = 10;
  let isDragging = false;
  let startX = 0;
  let dragStartRotY = 0;
  let currentRotY = 0;
  let didDrag = false;

  card.addEventListener('pointerdown', (e) => {
    if (!heroSpinner) return;
    isDragging = true;
    didDrag = false;
    startX = e.clientX;
    dragStartRotY = currentRotY;
    card.classList.add('is-dragging');
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    if (card.setPointerCapture) {
      try { card.setPointerCapture(e.pointerId); } catch (_) {}
    }
  });

  card.addEventListener('pointermove', (e) => {
    if (isDragging && heroSpinner) {
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) didDrag = true;
      currentRotY = dragStartRotY + dx * 0.9;
      heroSpinner.style.transform = `rotateY(${currentRotY.toFixed(1)}deg)`;
      return;
    }

    if (e.pointerType === 'touch') return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - y) * maxTilt * 2;

    card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  const finishDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    card.classList.remove('is-dragging');
    if (!heroSpinner) return;

    // Quick tap flips 180°; drag snaps smoothly to nearest front/back face (multiple of 180°)
    currentRotY = didDrag ? Math.round(currentRotY / 180) * 180 : currentRotY + 180;
    heroSpinner.style.transform = `rotateY(${currentRotY}deg)`;
  };

  card.addEventListener('pointerup', finishDrag);
  card.addEventListener('pointercancel', finishDrag);

  card.addEventListener('pointerleave', () => {
    if (!isDragging) {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    }
  });
});

// ===========================
// TYPED TEXT EFFECT
// ===========================
const phrases = [
  'Public Relations & Partnerships',
  'Stakeholder & Partner Outreach',
  'Marketing Enthusiast',
  'Aspiring Business Analyst',
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typedText');

function typeEffect() {
  if (!typedEl) return;
  const current = phrases[phraseIndex];

  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  if (!isDeleting && charIndex === current.length) {
    setTimeout(() => { isDeleting = true; }, 1800);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
  }

  setTimeout(typeEffect, isDeleting ? 55 : 95);
}

typeEffect();

// ===========================
// SCROLL REVEAL
// ===========================
const revealElements = document.querySelectorAll(
  '.skill-bento-card, .subcard-cream, .subcard-amber, .project-card, .org-card, .journey-card, .contact-card'
);

revealElements.forEach((el) => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    let delayIdx = 0;
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = Math.min(delayIdx * 60, 300);
        delayIdx++;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

revealElements.forEach((el) => observer.observe(el));

// ===========================
// ACTIVE NAV LINK ON SCROLL
// ===========================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = 'home';
  sections.forEach((section) => {
    const top = section.getBoundingClientRect().top + window.scrollY - 140;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

// ===========================
// TAB SYSTEM
// ===========================
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;
    const targetEl = document.getElementById(target);
    if (!targetEl) return;

    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach((c) => c.classList.remove('active'));

    btn.classList.add('active');
    targetEl.classList.add('active');
  });
});

// ===========================
// PROJECT SCREENSHOT SLIDERS
// ===========================
const sliders = {
  1: { index: 0, total: 4, trackId: 'pssTrack', dotsSelector: '#pssDots .pss-dot' },
  2: { index: 0, total: 6, trackId: 'pssTrack2', dotsSelector: '#pssDots2 .pss-dot' },
};

function updateProjectSlider(id) {
  const s = sliders[id];
  const track = document.getElementById(s.trackId);
  if (!track) return;
  track.style.transform = `translateX(-${s.index * 100}%)`;
  document.querySelectorAll(s.dotsSelector).forEach((dot, i) => {
    dot.classList.toggle('active', i === s.index);
  });
}

function stepProjectSlider(id, dir) {
  const s = sliders[id];
  s.index = (s.index + dir + s.total) % s.total;
  updateProjectSlider(id);
}

function setProjectSlider(id, i) {
  sliders[id].index = i;
  updateProjectSlider(id);
}

// Keep HTML onclick handlers working cleanly
function slideProject(dir) { stepProjectSlider(1, dir); }
function goToSlide(i) { setProjectSlider(1, i); }
function slideProject2(dir) { stepProjectSlider(2, dir); }
function goToSlide2(i) { setProjectSlider(2, i); }

// Generic landscape gallery slider for Organization & Committee cards
document.querySelectorAll('[data-doc-slider]').forEach((gallery) => {
  const track = gallery.querySelector('.pss-track');
  const slidesCount = track ? track.children.length : 0;
  if (!track || slidesCount < 2) return;

  let index = 0;
  const dots = gallery.querySelectorAll('.pss-dot');
  const prevBtn = gallery.querySelector('.pss-prev');
  const nextBtn = gallery.querySelector('.pss-next');

  const update = () => {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
  };

  if (prevBtn) prevBtn.addEventListener('click', () => { index = (index - 1 + slidesCount) % slidesCount; update(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { index = (index + 1) % slidesCount; update(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { index = i; update(); }));
});

// ===========================
// LIGHTBOX
// ===========================
function openLightbox(src, caption) {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxCaption').textContent = caption || '';
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(e) {
  if (e && e.target.classList.contains('lightbox-img')) return;
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// ===========================
// CONTACT FORM SUBMISSION & STATUS FEEDBACK
// ===========================
const params = new URLSearchParams(window.location.search);
const formStatus = document.getElementById('formStatus');
if (formStatus && params.has('sent')) {
  if (params.get('sent') === '1') {
    formStatus.textContent = 'Message sent successfully. Thank you for reaching out!';
    formStatus.className = 'form-status success';
  } else {
    formStatus.textContent = 'Failed to send message. Please email directly instead.';
    formStatus.className = 'form-status error';
  }
}

const contactForm = document.getElementById('contactForm');
const contactSubmitBtn = document.getElementById('contactSubmitBtn');
if (contactForm && formStatus) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const botcheck = contactForm.querySelector('[name="botcheck"]');
    if (botcheck && botcheck.checked) return;

    const name = contactForm.querySelector('[name="name"]').value.trim();
    const email = contactForm.querySelector('[name="email"]').value.trim();
    const subject = contactForm.querySelector('[name="subject"]').value.trim();
    const message = contactForm.querySelector('[name="message"]').value.trim();
    const btnText = contactSubmitBtn ? contactSubmitBtn.querySelector('.btn-text') : null;

    if (!name || !email || !subject || !message) {
      formStatus.textContent = 'Please complete all fields before sending.';
      formStatus.className = 'form-status error';
      return;
    }

    // FormSubmit requires http/https origin; when opened directly via file://, fall back to pre-filled mailto
    if (window.location.protocol === 'file:') {
      const mailtoUrl =
        'mailto:nizhamakramfaqih14@gmail.com' +
        `?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}` +
        `&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
      window.location.href = mailtoUrl;
      formStatus.textContent =
        'Opening your email app (file:// local preview). When hosted via Live Server, GitHub Pages, or Vercel, messages send straight to Gmail automatically.';
      formStatus.className = 'form-status success';
      return;
    }

    const web3Key = (contactForm.dataset.web3formsKey || '').trim();

    // Without a Web3Forms key, submit directly via standard FormSubmit POST with _next redirect back to #contact?sent=1
    // (FormSubmit's /ajax/ endpoint frequently stalls on localhost/relays)
    if (!web3Key) {
      const nextInput = document.getElementById('formNextUrl');
      if (nextInput) {
        nextInput.value = `${window.location.origin}${window.location.pathname}?sent=1#contact`;
      }
      if (btnText) btnText.textContent = 'Redirecting...';
      if (contactSubmitBtn) contactSubmitBtn.disabled = true;
      contactForm.submit();
      return;
    }

    if (contactSubmitBtn) contactSubmitBtn.disabled = true;
    if (btnText) btnText.textContent = 'Sending...';
    formStatus.textContent = '';
    formStatus.className = 'form-status';

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const formData = new FormData();
      formData.append('access_key', web3Key);
      formData.append('from_name', `${name} (Portfolio)`);
      formData.append('name', name);
      formData.append('email', email);
      formData.append('replyto', email);
      formData.append('subject', `Portfolio Contact: ${subject}`);
      formData.append('message', message);

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
        signal: controller.signal,
      });

      const data = await res.json();
      if (res.ok && data.success) {
        formStatus.textContent = 'Message sent directly to my Gmail inbox! Thank you for reaching out.';
        formStatus.className = 'form-status success';
        contactForm.reset();
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (err) {
      formStatus.textContent = 'Could not send right now. Please email nizhamakramfaqih14@gmail.com directly:';
      formStatus.className = 'form-status error';

      const actionsWrap = document.createElement('div');
      actionsWrap.className = 'form-status-actions';

      const mailtoLink = document.createElement('a');
      mailtoLink.className = 'form-status-link';
      mailtoLink.href =
        'mailto:nizhamakramfaqih14@gmail.com' +
        `?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}` +
        `&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
      mailtoLink.textContent = 'Open Email App';

      actionsWrap.appendChild(mailtoLink);
      formStatus.appendChild(actionsWrap);
    } finally {
      clearTimeout(timeoutId);
      if (contactSubmitBtn) contactSubmitBtn.disabled = false;
      if (btnText) btnText.textContent = 'Send Message';
    }
  });
}

// ===========================
// INTRO THUMBNAIL + BACKGROUND AUDIO (MUTE TOGGLE)
// ===========================
const introOverlay = document.getElementById('introOverlay');
const introStage = document.getElementById('introStage');
const enterWithSoundBtn = document.getElementById('enterWithSound');
const enterMutedBtn = document.getElementById('enterMuted');
const bgMusic = document.getElementById('bgMusic');
const soundToggle = document.getElementById('soundToggle');
const soundLabel = document.getElementById('soundLabel');
const soundIcon = document.getElementById('soundIcon');

if (introStage && introOverlay) {
  introOverlay.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const x = (e.clientX / window.innerWidth - 0.5) * 28;
    const y = (e.clientY / window.innerHeight - 0.5) * 18;
    introStage.style.setProperty('--px', `${x.toFixed(1)}px`);
    introStage.style.setProperty('--py', `${y.toFixed(1)}px`);
  });
}

// Continuous clockwise orbital wheel rotation for Intro Showcase Cards
const introFan = document.getElementById('introFan');
const fanCards = introFan ? Array.from(introFan.querySelectorAll('.intro-fan-card')) : [];
let orbitRunning = true;

if (introFan && fanCards.length > 0 && !params.has('sent')) {
  const STEP_DEG = 25;
  const TOTAL_DEG = fanCards.length * STEP_DEG;
  const HALF_DEG = TOTAL_DEG / 2;
  const portraitIndex = Math.max(0, fanCards.findIndex((c) => c.classList.contains('intro-fan-card--portrait')));
  let orbitDeg = -STEP_DEG * portraitIndex; // Start with portrait card front-and-center
  let lastTime = performance.now();

  const tickOrbit = (now) => {
    if (!orbitRunning) return;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    orbitDeg = (orbitDeg + 11 * dt) % TOTAL_DEG;

    const vw = window.innerWidth;
    const radius = vw <= 520 ? Math.max(230, vw * 0.62) : Math.min(540, Math.max(300, vw * 0.42));
    const maxVisible = vw <= 520 ? 58 : 74;
    const fadeStart = vw <= 520 ? 32 : 48;

    fanCards.forEach((card, i) => {
      let deg = ((i * STEP_DEG + orbitDeg) % TOTAL_DEG + TOTAL_DEG) % TOTAL_DEG;
      if (deg >= HALF_DEG) deg -= TOTAL_DEG;

      const absDeg = Math.abs(deg);
      const rad = (deg * Math.PI) / 180;
      const x = radius * Math.sin(rad);
      const y = radius * (1 - Math.cos(rad)) - 8;

      let opacity = 1;
      if (absDeg > fadeStart) {
        opacity = Math.max(0, 1 - (absDeg - fadeStart) / (maxVisible - fadeStart));
      }

      card.style.opacity = opacity.toFixed(3);
      card.style.zIndex = String(Math.round(60 - absDeg));
      card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${deg.toFixed(2)}deg)`;
    });

    requestAnimationFrame(tickOrbit);
  };

  requestAnimationFrame(tickOrbit);
}

if (bgMusic && soundToggle && soundLabel) {
  let userMuted = false;
  let audioAvailable = true;
  bgMusic.volume = 0.45;

  let mediaSessionReady = false;

  const setupMediaSession = () => {
    if (!('mediaSession' in navigator) || mediaSessionReady) return;
    mediaSessionReady = true;
    const artworkUrl = new URL('assets/images/logo-naf.png', window.location.href).href;

    navigator.mediaSession.metadata = new MediaMetadata({
      title: 'Portfolio Soundtrack',
      artist: 'Nizham Akram Faqih',
      album: 'Public Relations & Partnerships',
      artwork: [
        { src: artworkUrl, sizes: '512x512', type: 'image/png' },
      ],
    });

    try {
      navigator.mediaSession.setActionHandler('play', () => {
        if (!audioAvailable) return;
        userMuted = false;
        bgMusic.muted = false;
        bgMusic.play().then(() => updateSoundUI(true)).catch(() => updateSoundUI(false));
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        userMuted = true;
        bgMusic.muted = true;
        bgMusic.pause();
        updateSoundUI(false);
      });
      navigator.mediaSession.setActionHandler('stop', () => {
        userMuted = true;
        bgMusic.pause();
        bgMusic.currentTime = 0;
        updateSoundUI(false);
      });
    } catch (_) {
      // Some browsers omit optional action handlers
    }
  };

  const updateSoundUI = (playing) => {
    soundToggle.classList.toggle('is-playing', playing && !userMuted);
    soundToggle.classList.toggle('is-muted', userMuted || !playing);

    if (soundIcon) {
      soundIcon.className =
        userMuted || !audioAvailable
          ? 'bx bx-volume-mute sound-icon'
          : 'bx bx-volume-full sound-icon';
    }

    if (!audioAvailable) {
      soundLabel.textContent = 'ADD BGM.MP3';
    } else if (userMuted) {
      soundLabel.textContent = 'MUTED';
    } else {
      soundLabel.textContent = playing ? 'SOUND ON · MUTE' : 'PLAY SOUND';
    }

    if ('mediaSession' in navigator) {
      setupMediaSession();
      navigator.mediaSession.playbackState = playing && !userMuted ? 'playing' : 'paused';
    }
  };

  const gestureEvents = ['pointerdown', 'click', 'touchend', 'keydown'];

  const cleanupGestureListeners = () => {
    gestureEvents.forEach((evt) => document.removeEventListener(evt, unlockOnGesture));
  };

  const tryStartAudio = () => {
    if (userMuted || !audioAvailable) return;
    bgMusic.muted = false;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          updateSoundUI(true);
          cleanupGestureListeners();
        })
        .catch(() => {
          updateSoundUI(false);
        });
    }
  };

  const unlockOnGesture = (e) => {
    if (soundToggle.contains(e.target)) return;
    if (introOverlay && !introOverlay.classList.contains('is-hidden')) return;
    if (!userMuted && bgMusic.paused && audioAvailable) {
      tryStartAudio();
    }
  };

  const scrollToHeroTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  const dismissIntro = () => {
    orbitRunning = false;
    document.documentElement.classList.remove('intro-locked');
    document.body.classList.remove('intro-locked');
    scrollToHeroTop();
    requestAnimationFrame(scrollToHeroTop);
    if (!introOverlay) return;
    introOverlay.classList.add('is-hidden');
    setTimeout(() => {
      introOverlay.style.display = 'none';
    }, 460);
  };

  bgMusic.addEventListener('error', () => {
    audioAvailable = false;
    updateSoundUI(false);
    cleanupGestureListeners();
  });

  // Skip intro automatically if returning from contact form redirect (?sent=1)
  if (params.has('sent') && introOverlay) {
    document.documentElement.classList.remove('intro-locked');
    document.body.classList.remove('intro-locked');
    introOverlay.style.display = 'none';
    introOverlay.classList.add('is-hidden');
    updateSoundUI(false);
    gestureEvents.forEach((evt) => document.addEventListener(evt, unlockOnGesture));
  } else if (introOverlay && enterWithSoundBtn && enterMutedBtn) {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    document.documentElement.classList.add('intro-locked');
    scrollToHeroTop();

    enterWithSoundBtn.addEventListener('click', () => {
      userMuted = false;
      tryStartAudio();
      dismissIntro();
    });

    enterMutedBtn.addEventListener('click', () => {
      userMuted = true;
      bgMusic.muted = true;
      bgMusic.pause();
      updateSoundUI(false);
      cleanupGestureListeners();
      dismissIntro();
    });
  } else {
    document.documentElement.classList.remove('intro-locked');
    document.body.classList.remove('intro-locked');
    tryStartAudio();
    gestureEvents.forEach((evt) => document.addEventListener(evt, unlockOnGesture));
  }

  soundToggle.addEventListener('click', () => {
    if (!audioAvailable) return;
    if (bgMusic.paused || bgMusic.muted || userMuted) {
      userMuted = false;
      bgMusic.muted = false;
      bgMusic.play().then(() => updateSoundUI(true)).catch(() => updateSoundUI(false));
    } else {
      userMuted = true;
      bgMusic.muted = true;
      bgMusic.pause();
      updateSoundUI(false);
    }
  });

  // Cleanly stop playback and clear Dynamic Island state when closing/leaving the page
  window.addEventListener('pagehide', () => {
    if (!bgMusic.paused) {
      bgMusic.pause();
    }
    if ('mediaSession' in navigator) {
      navigator.mediaSession.playbackState = 'none';
    }
  });
}
