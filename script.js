// A: Star Rating Widget (5 stars)
(function () {
  const widget = document.getElementById('starRating');
  const stars = widget.querySelectorAll('span');
  const output = document.getElementById('ratingOutput');
  let currentValue = 0;

  function fillStars(value) {
    stars.forEach(star => {
      star.classList.toggle('filled', parseInt(star.dataset.value) <= value);
    });
    widget.setAttribute('aria-valuenow', value);
    widget.setAttribute('aria-valuetext', value > 0 ? `${value} out of 5 stars` : 'Not rated');
    output.textContent = `Current rating: ${value > 0 ? value : 'Not rated'}`;
  }

  stars.forEach(star => {
    star.addEventListener('mouseenter', () => fillStars(parseInt(star.dataset.value)));
    star.addEventListener('click', () => {
      currentValue = parseInt(star.dataset.value);
      fillStars(currentValue);
    });
  });
  widget.addEventListener('mouseleave', () => fillStars(currentValue));
  widget.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') currentValue = Math.min(5, currentValue + 1);
    if (e.key === 'ArrowLeft') currentValue = Math.max(1, currentValue - 1);
    fillStars(currentValue);
  });
})();

// B: Rating Submission with Confetti
(function () {
  const state = { counts: {5: 84,4:14,3:10,2:7,1:5}, total: 120, average: 4.2 };
  const avgDisplay = document.getElementById('avgDisplay');
  const avgText = document.getElementById('avgText');
  const totalDisplay = document.getElementById('totalDisplay');
  const barEls = {1:bar1,2:bar2,3:bar3,4:bar4,5:bar5};
  const countEls = {1:count1,2:count2,3:count3,4:count4,5:count5};
  const submitBtn = document.getElementById('submitBtn');
  const ratingSelect = document.getElementById('ratingSelect');
  const live = document.getElementById('liveRegion');
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');

  function refreshHistogram() {
    const total = Math.max(1, state.total);
    for (let i=1;i<=5;i++) {
      const pct = (state.counts[i] / total) * 100;
      barEls[i].style.width = pct + '%';
      countEls[i].textContent = state.counts[i];
    }
  }

  function animateSummary() {
    avgDisplay.textContent = state.average.toFixed(1);
    avgText.textContent = `${state.average.toFixed(1)} out of 5`;
    totalDisplay.textContent = `${state.total} reviews`;
  }

  function submitRating(value) {
    value = parseInt(value);
    const newTotal = state.total + 1;
    const newAvg = ((state.average * state.total) + value) / newTotal;
    const bucket = value;
    state.counts[bucket] = (state.counts[bucket] || 0) + 1;
    state.total = newTotal;
    state.average = newAvg;
    refreshHistogram();
    animateSummary();
    live.textContent = `Thanks — your ${value} star rating was submitted. Average is now ${newAvg.toFixed(1)} from ${newTotal} reviews.`;
    confetti();
  }

  submitBtn.addEventListener('click', () => submitRating(ratingSelect.value));

  function confetti() {
    const w = canvas.width = window.innerWidth;
    const h = canvas.height = window.innerHeight;
    const pieces = Array.from({length: 100}, () => ({
      x: Math.random()*w,
      y: Math.random()*h - h,
      size: 5+Math.random()*5,
      color: `hsl(${Math.random()*360},100%,50%)`,
      speed: 2+Math.random()*3
    }));
    function draw() {
      ctx.clearRect(0,0,w,h);
      pieces.forEach(p => {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x,p.y,p.size,p.size);
        p.y += p.speed;
        if (p.y > h) p.y = -p.size;
      });
      requestAnimationFrame(draw);
    }
    draw();
    setTimeout(()=>ctx.clearRect(0,0,w,h),2000);
  }

  refreshHistogram();
  animateSummary();
})();
