document.addEventListener('DOMContentLoaded', () => {

  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav && nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  const burger   = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');

  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });
    navLinks.querySelectorAll('.nl').forEach(l => {
      l.addEventListener('click', () => {
        burger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  const revealEls = document.querySelectorAll(
    '.svc-card, .svc-detail-card, .why-point, .value-card, ' +
    '.review-card, .astat-card, .aside-card, .info-block, ' +
    '.loc-hours-card, .pricing-callout'
  );

  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 6) * 0.075}s`;
  });

  document.querySelectorAll(
    '.section-head, .why-left, .why-right, .about-text, ' +
    '.loc-text, .contact-form-col, .contact-info-col'
  ).forEach(el => el.classList.add('reveal'));

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

  document.querySelectorAll('[data-target]').forEach(el => {
    const co = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const target = parseInt(el.dataset.target);
      let val = 0;
      const step = target / (1600 / 16);
      const t = setInterval(() => {
        val += step;
        if (val >= target) { val = target; clearInterval(t); }
        el.textContent = Math.round(val);
      }, 16);
      co.disconnect();
    }, { threshold: 0.5 });
    co.observe(el);
  });

  const statusEl = document.getElementById('openStatus');
  if (statusEl) {
    const now  = new Date();
    const day  = now.getDay();   
    const hour = now.getHours();
    const min  = now.getMinutes();
    const time = hour + min / 60;

    const isOpen = day !== 2 && day !== 4 && time >= 10 && time < 18;

    if (isOpen) {
      statusEl.textContent = 'Open Now';
      statusEl.style.color = '#27AE60';
    } else if (day === 2 || day === 4) {
      statusEl.textContent = 'Closed Today';
      statusEl.style.color = '#C0392B';
    } else if (time < 10) {
      statusEl.textContent = 'Opens at 10am';
      statusEl.style.color = '#E8A020';
    } else {
      statusEl.textContent = 'Closed — Opens Tomorrow';
      statusEl.style.color = '#C0392B';
    }
  }

  const form = document.getElementById('contactForm');
  if (form) {
    const nameEl   = document.getElementById('f-name');
    const emailEl  = document.getElementById('f-email');
    const msgEl    = document.getElementById('f-msg');
    const nameErr  = document.getElementById('nameErr');
    const emailErr = document.getElementById('emailErr');
    const msgErr   = document.getElementById('msgErr');
    const btnTxt   = document.getElementById('btnTxt');
    const btnLoad  = document.getElementById('btnLoad');
    const submitBtn = document.getElementById('submitBtn');
    const successEl = document.getElementById('formSuccess');

    const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    const setErr  = (el, msg) => { if (el) el.textContent = msg; };
    const clrErr  = (el)      => { if (el) el.textContent = ''; };

    nameEl  && nameEl.addEventListener('blur',  () => nameEl.value.trim().length < 2   ? setErr(nameErr,  'Please enter your name') : clrErr(nameErr));
    emailEl && emailEl.addEventListener('blur', () => !isEmail(emailEl.value.trim())    ? setErr(emailErr, 'Please enter a valid email') : clrErr(emailErr));
    msgEl   && msgEl.addEventListener('blur',   () => msgEl.value.trim().length < 5    ? setErr(msgErr,   'Please enter a message') : clrErr(msgErr));

    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;

      if (!nameEl  || nameEl.value.trim().length < 2)    { setErr(nameErr,  'Please enter your name');        ok = false; } else clrErr(nameErr);
      if (!emailEl || !isEmail(emailEl.value.trim()))     { setErr(emailErr, 'Please enter a valid email');    ok = false; } else clrErr(emailErr);
      if (!msgEl   || msgEl.value.trim().length < 5)      { setErr(msgErr,   'Please enter a message');        ok = false; } else clrErr(msgErr);

      if (!ok) return;

      if (btnTxt)    btnTxt.style.display   = 'none';
      if (btnLoad)   btnLoad.style.display  = 'inline';
      if (submitBtn) submitBtn.disabled     = true;

      setTimeout(() => {
        form.style.display = 'none';
        if (successEl) successEl.style.display = 'block';
      }, 1400);
    });
  }

  document.body.style.opacity    = '0';
  document.body.style.transition = 'opacity 0.3s ease';
  requestAnimationFrame(() => { document.body.style.opacity = '1'; });

  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('tel:') ||
        href.startsWith('mailto:') || href.startsWith('http')) return;
    link.addEventListener('click', e => {
      e.preventDefault();
      document.body.style.opacity = '0';
      setTimeout(() => { window.location.href = href; }, 280);
    });
  });

});
