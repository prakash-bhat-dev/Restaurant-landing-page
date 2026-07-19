// header scroll state
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });

  // reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  // table setting draw-in
  const settingSvg = document.getElementById('settingSvg');
  const settingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        settingSvg.classList.add('in-view');
        settingObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });
  settingObserver.observe(settingSvg);

  // reservation form (demo only, no backend)
  const form = document.getElementById('reserveForm');
  const note = document.getElementById('formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    note.textContent = "Request received — we'll confirm by phone within one business day.";
    form.reset();
  });
