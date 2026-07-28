const enterBtn = document.getElementById('enterBtn');
const envelopeOverlay = document.getElementById('envelopeOverlay');
const mainPage = document.getElementById('mainPage');

enterBtn.addEventListener('click', () => {
 
  envelopeOverlay.classList.add('opening');

  setTimeout(() => {
    envelopeOverlay.classList.add('falling');
    envelopeOverlay.style.background = "#F7F1E6"; 
  }, 300);
  setTimeout(() => {
    envelopeOverlay.classList.add('hidden');
    document.body.style.overflow = 'auto';
    mainPage.classList.add('visible');
  }, 1500); 
});


const eventDate = new Date("2026-07-29T20:00:00").getTime();

const countdownInterval = setInterval(() => {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance < 0) {
    clearInterval(countdownInterval);
    document.querySelector('.countdown-timer').innerHTML =
      "<p style='font-family: Tajawal; font-size: 20px;'></p>";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, '0');
  document.getElementById("hours").textContent = String(hours).padStart(2, '0');
  document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
  document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');
}, 1000);

const directionsBtn = document.getElementById('directionsBtn');
const mapWrapper = document.getElementById('mapWrapper');
const mapFrame = document.getElementById('mapFrame');

directionsBtn.addEventListener('click', () => {
  
  if (!mapFrame.src) {
    mapFrame.src = mapFrame.dataset.src;
  }
  mapWrapper.classList.add('visible');

  window.open(
    "https://www.google.com/maps/dir/?api=1&destination=29.3090604,30.8687235",
    "_blank"
  );
});