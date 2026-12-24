const coverScreen = document.getElementById('coverScreen');
// =====================================
// SECRET FOUR-DIGIT CHRISTMAS PIN
// =====================================

const pinScreen = document.getElementById('pinScreen');
const pinForm = document.getElementById('pinForm');
const pinInput = document.getElementById('pinInput');
const pinError = document.getElementById('pinError');
const pinCard = document.querySelector('.pin-card');

// CHANGE THIS TO YOUR OWN SECRET PIN
const CORRECT_PIN = "0926";

pinForm.addEventListener('submit', function(event) {

    event.preventDefault();

    const enteredPin = pinInput.value.trim();

    if (enteredPin === CORRECT_PIN) {

        pinError.textContent = '';

        // Remove the PIN screen.
        pinScreen.classList.add('hidden');

        // Reveal the original Christmas entrance.
        coverScreen.classList.remove('hidden');

        // Unlock scrolling.
        document.documentElement.classList.remove('pin-locked');
        document.body.classList.remove('pin-locked');

        pinInput.value = '';

        window.scrollTo(0, 0);

    } else {

        pinError.textContent =
            "Oops! That's not our secret PIN. Try again, My Sunflower! ❤️";

        pinInput.value = '';
        pinInput.focus();

        pinCard.classList.remove('pin-shake');

        void pinCard.offsetWidth;

        pinCard.classList.add('pin-shake');
    }

});

const letterScreen = document.getElementById('letterScreen');
const openLetterButton = document.getElementById('openLetterButton');
const backButton = document.getElementById('backButton');
const snowfall = document.getElementById('snowfall');

function showLetter() {
  coverScreen.classList.add('hidden');
  letterScreen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showCover() {
  letterScreen.classList.add('hidden');
  coverScreen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

openLetterButton.addEventListener('click', showLetter);
backButton.addEventListener('click', showCover);

// Create a gentle, lightweight snowfall without using an external library.
function addSnowflake() {
  const flake = document.createElement('span');
  flake.className = 'snowflake';
  flake.textContent = Math.random() > 0.75 ? '✧' : '•';
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${Math.random() * 7 + 5}px`;
  flake.style.opacity = `${Math.random() * 0.55 + 0.25}`;
  flake.style.setProperty('--drift', `${Math.random() * 100 - 50}px`);
  const duration = Math.random() * 7 + 8;
  flake.style.animationDuration = `${duration}s`;
  snowfall.appendChild(flake);
  window.setTimeout(() => flake.remove(), duration * 1000);
}

for (let i = 0; i < 35; i += 1) {
  window.setTimeout(addSnowflake, i * 170);
}
window.setInterval(addSnowflake, 420);


// Move from the heartfelt letter to the little Christmas gifts.
const giftsScreen = document.getElementById('giftsScreen');
const openGiftsButton = document.getElementById('openGiftsButton');
const backToLetterButton = document.getElementById('backToLetterButton');

function showGifts() {
  letterScreen.classList.add('hidden');
  giftsScreen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function returnToLetter() {
  giftsScreen.classList.add('hidden');
  letterScreen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

openGiftsButton.addEventListener('click', showGifts);
backToLetterButton.addEventListener('click', returnToLetter);

// Unwrap each gift with a small sequence: bow loosens, ribbons fall,
// the lid lifts, and the personal note rises out of the box.
document.querySelectorAll('[data-gift-card]').forEach((card) => {
  const button = card.querySelector('.gift-open-button');
  const message = card.querySelector('.gift-reveal');
  let openingTimer = null;

  button.addEventListener('click', () => {
    if (card.classList.contains('is-opening')) return;

    const isOpen = card.classList.contains('is-open');

    if (isOpen) {
      card.classList.remove('is-open');
      message.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      button.innerHTML = 'Unwrap this gift <span>↗</span>';
      return;
    }

    card.classList.add('is-opening');
    button.disabled = true;
    button.textContent = 'Unwrapping your surprise…';
    button.setAttribute('aria-expanded', 'true');

    openingTimer = window.setTimeout(() => {
      message.hidden = false;
      card.classList.remove('is-opening');
      card.classList.add('is-open');
      button.disabled = false;
      button.innerHTML = 'Close this little note <span>×</span>';
    }, 820);
  });

  // Keep a page teardown from leaving a delayed animation callback behind.
  window.addEventListener('pagehide', () => {
    if (openingTimer !== null) window.clearTimeout(openingTimer);
  }, { once: true });
});


// Move from the gift room into the Christmas memories gallery.
const memoriesScreen = document.getElementById('memoriesScreen');
const openMemoriesButton = document.getElementById('openMemoriesButton');
const backToGiftsButton = document.getElementById('backToGiftsButton');

function showMemories() {
  giftsScreen.classList.add('hidden');
  memoriesScreen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function returnToGifts() {
  memoriesScreen.classList.add('hidden');
  giftsScreen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

openMemoriesButton.addEventListener('click', showMemories);
backToGiftsButton.addEventListener('click', returnToGifts);

// A dedicated little video theatre between the memories and the final Christmas reveal.
const videoScreen = document.getElementById('videoScreen');
const openVideoButton = document.getElementById('openVideoButton');
const backToMemoriesFromVideoButton = document.getElementById('backToMemoriesFromVideoButton');
const videoPlayer = document.getElementById('aduuVideo');
const videoPlaceholder = document.getElementById('videoPlaceholder');
const videoUpload = document.getElementById('videoUpload');
const videoStatus = document.getElementById('videoStatus');
let localVideoUrl = null;

function showVideo() {
  memoriesScreen.classList.add('hidden');
  videoScreen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function returnToMemoriesFromVideo() {
  videoPlayer.pause();
  videoScreen.classList.add('hidden');
  memoriesScreen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

openVideoButton.addEventListener('click', showVideo);
backToMemoriesFromVideoButton.addEventListener('click', returnToMemoriesFromVideo);

// The project includes a fixed path for the final video. The file picker is a
// convenient local preview; selected files must still be copied into /videos
// before publishing so Aduu can watch the same video on her device.
function showVideoPlayer() {
  videoPlaceholder.hidden = true;
  videoPlayer.hidden = false;
}

videoPlayer.addEventListener('loadedmetadata', () => {
  showVideoPlayer();
  videoStatus.textContent = 'Your video is ready. Put the same file in the project videos folder before publishing so Aduu can watch it too.';
});

videoPlayer.addEventListener('error', () => {
  videoPlayer.hidden = true;
  videoPlaceholder.hidden = false;
  if (!videoUpload.files || videoUpload.files.length === 0) {
    videoStatus.innerHTML = 'Add your MP4 to the <strong>videos</strong> folder and name it <strong>aduu-special-video.mp4</strong>, or choose a video below to preview it.';
  } else {
    videoStatus.textContent = 'This video format could not be played in this browser. Try an MP4 video.';
  }
});

videoUpload.addEventListener('change', () => {
  const selectedVideo = videoUpload.files && videoUpload.files[0];
  if (!selectedVideo) return;
  if (!selectedVideo.type.startsWith('video/')) {
    videoStatus.textContent = 'Please choose a video file.';
    return;
  }

  if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
  localVideoUrl = URL.createObjectURL(selectedVideo);
  videoPlayer.pause();
  videoPlayer.removeAttribute('src');
  videoPlayer.src = localVideoUrl;
  videoPlayer.load();
  videoStatus.textContent = `${selectedVideo.name} selected for preview. Remember to copy it into the project's videos folder before publishing.`;
});

window.addEventListener('pagehide', () => {
  if (localVideoUrl) URL.revokeObjectURL(localVideoUrl);
});

// The final Christmas reveal: a glowing tree, Santa, presents and one last wish.
const finaleScreen = document.getElementById('finaleScreen');
const openFinaleButton = document.getElementById('openFinaleButton');
const backToVideoButton = document.getElementById('backToVideoButton');
const makeWishButton = document.getElementById('makeWishButton');
const wishReveal = document.getElementById('wishReveal');
const replayStoryButton = document.getElementById('replayStoryButton');
const wishMusic = document.getElementById('wishMusic');
let wishMusicFadeTimer = null;

// Gently fade the song in.
function playWishMusic() {
    if (!wishMusic) return;

    if (wishMusicFadeTimer) {
        clearInterval(wishMusicFadeTimer);
        wishMusicFadeTimer = null;
    }

    wishMusic.pause();
    wishMusic.currentTime = 0;
    wishMusic.volume = 0;

    const playback = wishMusic.play();

    if (playback && typeof playback.catch === 'function') {
        playback.catch(error => {
            console.warn('Wish music could not play:', error);
        });
    }

    let volume = 0;

    wishMusicFadeTimer = setInterval(() => {
        if (wishMusic.paused) {
            clearInterval(wishMusicFadeTimer);
            wishMusicFadeTimer = null;
            return;
        }

        volume = Math.min(0.50, volume + 0.025);
        wishMusic.volume = volume;

        if (volume >= 0.50) {
            clearInterval(wishMusicFadeTimer);
            wishMusicFadeTimer = null;
        }
    }, 80);
}


// Gently fade the song out.
function stopWishMusic() {
    if (!wishMusic) return;

    if (wishMusicFadeTimer) {
        clearInterval(wishMusicFadeTimer);
        wishMusicFadeTimer = null;
    }

    if (wishMusic.paused) {
        wishMusic.currentTime = 0;
        return;
    }

    const startingVolume = wishMusic.volume;
    let step = 0;
    const totalSteps = 12;

    wishMusicFadeTimer = setInterval(() => {
        step++;

        wishMusic.volume = Math.max(
            0,
            startingVolume * (1 - step / totalSteps)
        );

        if (step >= totalSteps) {
            clearInterval(wishMusicFadeTimer);
            wishMusicFadeTimer = null;

            wishMusic.pause();
            wishMusic.currentTime = 0;
            wishMusic.volume = 0.50;
        }
    }, 50);
}

function showFinale() {
  videoPlayer.pause();
  videoScreen.classList.add('hidden');
  finaleScreen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function returnToVideo() {
  finaleScreen.classList.add('hidden');
  videoScreen.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  stopWishMusic();
}

openFinaleButton.addEventListener('click', showFinale);
backToVideoButton.addEventListener('click', returnToVideo);

function replayStory() {
  videoPlayer.pause();
  stopWishMusic();
  clearWishEffects();
  finaleScreen.classList.add('hidden');
  videoScreen.classList.add('hidden');
  coverScreen.classList.remove('hidden');
  wishReveal.hidden = true;
  makeWishButton.setAttribute('aria-expanded', 'false');
  makeWishButton.innerHTML = 'Make a little Christmas wish <span>✧</span>';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

replayStoryButton.addEventListener('click', replayStory);


// One coordinated wish animation. Only one copy of each function is kept.
let wishTimers = [];

function clearWishEffects() {
  wishTimers.forEach((timer) => window.clearTimeout(timer));
  wishTimers = [];

  finaleScreen.classList.remove('wish-made');

  const scene = document.querySelector('.tree-scene');
  if (scene) {
    scene.querySelectorAll('.wish-particle, .wish-gift').forEach((item) => item.remove());
  }
}

function createWishSparkles() {
  const scene = document.querySelector('.tree-scene');
  if (!scene) return;

  const symbols = ['✦', '✧', '✧', '•'];
  const particleCount = 32;

  for (let index = 0; index < particleCount; index += 1) {
    // Distribute the sparkles evenly around the tree, with a little natural variation.
    const angle = (Math.PI * 2 * index) / particleCount + (Math.random() - 0.5) * 0.18;
    const distance = 85 + Math.random() * 105;
    const particle = document.createElement('span');

    particle.className = 'wish-particle';
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.setAttribute('aria-hidden', 'true');
    particle.style.setProperty('--spark-x', `${Math.cos(angle) * distance}px`);
    particle.style.setProperty('--spark-y', `${Math.sin(angle) * distance * 0.78}px`);
    particle.style.setProperty('--spark-size', `${0.65 + Math.random() * 0.65}rem`);
    particle.style.setProperty('--spark-delay', `${Math.random() * 0.16}s`);

    particle.addEventListener('animationend', () => particle.remove(), { once: true });
    scene.appendChild(particle);
  }
}

function createGiftShower() {
  const scene = document.querySelector('.tree-scene');
  if (!scene || !finaleScreen.classList.contains('wish-made')) return;

  const landingPoints = [22, 35, 48, 62, 76];
  const giftStyles = ['wish-gift', 'wish-gift gold', 'wish-gift rose', 'wish-gift plum', 'wish-gift gold'];
  const fallDistance = Math.round(scene.clientHeight * 0.61);
  const driftValues = [-18, 14, -10, 17, -13];
  const rotations = [-13, 9, 14, -8, 11];

  landingPoints.forEach((left, index) => {
    const gift = document.createElement('span');
    gift.className = giftStyles[index];
    gift.setAttribute('aria-hidden', 'true');
    gift.innerHTML = '<i></i>';
    gift.style.setProperty('--gift-left', `${left}%`);
    gift.style.setProperty('--gift-fall', `${fallDistance}px`);
    gift.style.setProperty('--gift-drift', `${driftValues[index]}px`);
    gift.style.setProperty('--gift-turn', `${rotations[index]}deg`);
    gift.style.setProperty('--gift-delay', `${index * 0.17}s`);
    scene.appendChild(gift);
  });
}

makeWishButton.addEventListener('click', () => {
  const openingWish = wishReveal.hidden;
  wishReveal.hidden = !openingWish;

  makeWishButton.setAttribute('aria-expanded', String(openingWish));
  makeWishButton.innerHTML = openingWish
    ? 'Your wish is sent with love <span>♥</span>'
    : 'Make a little Christmas wish <span>✧</span>';

  clearWishEffects();

  if (!openingWish) {
      stopWishMusic();
      return;
  }

// Start music together with the Christmas wish animation.
playWishMusic();

  // The tree glow, radial sparkles, sleigh and gift delivery now run as one timeline.
  void finaleScreen.offsetWidth;
  finaleScreen.classList.add('wish-made');
  createWishSparkles();
  wishTimers.push(window.setTimeout(createGiftShower, 2550));
});
