// Decorative layer only. Does not read or change expense data or app state.
document.addEventListener('DOMContentLoaded', () => {
  const lights = document.createElement('div');
  lights.className = 'ct-garland';
  lights.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 31; i++) {
    const bulb = document.createElement('i');
    bulb.className = 'ct-bulb';
    bulb.style.left = `${(i / 30) * 99}%`;
    bulb.style.animationDelay = `${(i % 8) * 0.16}s`;
    lights.appendChild(bulb);
  }
  document.body.appendChild(lights);

  const snow = document.createElement('div');
  snow.className = 'ct-snow';
  snow.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 28; i++) {
    const flake = document.createElement('i');
    flake.className = 'ct-flake';
    flake.textContent = i % 4 === 0 ? '✦' : '•';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.animationDelay = `${-Math.random() * 12}s`;
    flake.style.animationDuration = `${9 + Math.random() * 10}s`;
    snow.appendChild(flake);
  }
  document.body.appendChild(snow);

  const strip = document.createElement('div');
  strip.className = 'ct-decor-strip';
  strip.innerHTML = '<span class="ct-spark" aria-hidden="true">✦</span><span class="ct-spark" aria-hidden="true">✧</span><span class="ct-spark" aria-hidden="true">✦</span><span class="ct-gift ct-gift--small" aria-hidden="true"><i class="ct-bow"></i></span><span class="ct-gift ct-gift--main" aria-hidden="true"><i class="ct-bow"></i></span><span class="ct-gift ct-gift--tall" aria-hidden="true"><i class="ct-bow"></i></span>';
  const countdown = document.createElement('div');
  countdown.className = 'ct-countdown';
  countdown.setAttribute('role', 'timer');
  countdown.setAttribute('aria-label', 'Countdown to Christmas');
  countdown.innerHTML = '<span class="ct-countdown-title">Christmas countdown</span><div class="ct-countdown-units"><span><b data-countdown="days">00</b><small>Days</small></span><span><b data-countdown="hours">00</b><small>Hours</small></span><span><b data-countdown="minutes">00</b><small>Mins</small></span><span><b data-countdown="seconds">00</b><small>Secs</small></span></div>';
  strip.appendChild(countdown);
  const main = document.querySelector('main.container');
  if (main) main.parentNode.insertBefore(strip, main);

  const updateCountdown = () => {
    const now = new Date();
    const christmasThisYear = new Date(now.getFullYear(), 11, 25, 0, 0, 0, 0);
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const christmasDay = new Date(now.getFullYear(), 11, 25);
    const isChristmasDay = today.getTime() === christmasDay.getTime();
    const target = now < christmasThisYear || isChristmasDay
      ? christmasThisYear
      : new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0, 0);
    const remaining = isChristmasDay ? 0 : Math.max(0, target.getTime() - now.getTime());
    const values = {
      days: Math.floor(remaining / 86400000),
      hours: Math.floor((remaining % 86400000) / 3600000),
      minutes: Math.floor((remaining % 3600000) / 60000),
      seconds: Math.floor((remaining % 60000) / 1000)
    };
    Object.entries(values).forEach(([unit, value]) => {
      const output = countdown.querySelector(`[data-countdown="${unit}"]`);
      if (output) output.textContent = String(value).padStart(2, '0');
    });
    if (isChristmasDay) countdown.setAttribute('aria-label', 'Merry Christmas');
  };
  updateCountdown();
  window.setInterval(updateCountdown, 1000);
});
