(function () {
  "use strict";

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  async function runIntro() {
    const overlay     = document.getElementById("intro-overlay");
    const textBlock   = document.querySelector(".li-text-block");
    const primaSpans  = document.querySelectorAll(".li-prima span");
    const rengSpans   = document.querySelectorAll(".li-reng span");
    const starsEl     = document.querySelector(".li-stars");
    const starBig     = document.querySelector(".ls-big");
    const starMid     = document.querySelector(".ls-mid");
    const starSml     = document.querySelector(".ls-sml");
    const tagline     = document.getElementById("intro-tagline");
    const burstStars  = document.querySelectorAll(".burst-s");
    const site        = document.getElementById("site");
    const navbar      = document.getElementById("navbar");
    const heroContent = document.querySelector(".hero-content");
    const heroRight   = document.querySelector(".hero-right");

    await wait(400);
    textBlock.style.transition = "opacity 0.7s ease, transform 0.7s ease";
    textBlock.style.opacity = "1";
    textBlock.style.transform = "scale(1)";

    await wait(300);
    primaSpans.forEach((s, i) => {
      setTimeout(() => {
        s.style.transition = `transform 0.7s cubic-bezier(.25,.46,.45,.94), opacity 0.6s ease`;
        s.style.transform = "translateY(0)";
        s.style.opacity = "1";
      }, i * 90);
    });

    await wait(250);
    rengSpans.forEach((s, i) => {
      setTimeout(() => {
        s.style.transition = `transform 0.65s cubic-bezier(.25,.46,.45,.94) ${i*55}ms, opacity 0.55s ease ${i*55}ms`;
        s.style.transform = "translateY(0)";
        s.style.opacity = "1";
      }, i * 55);
    });

    await wait(700);
    starsEl.style.transition = "opacity 0.4s ease";
    starsEl.style.opacity = "1";

    [starBig, starMid, starSml].forEach((star, i) => {
      star.style.transform = "scale(0)";
      star.style.opacity = "0";
      star.style.transition = "none";
      setTimeout(() => {
        star.style.transition = `transform 0.6s cubic-bezier(.34,1.4,.64,1), opacity 0.4s ease`;
        star.style.transform = "scale(1)";
        star.style.opacity = "1";
      }, i * 160);
    });

    await wait(700);
    tagline.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    tagline.style.opacity = "1";
    tagline.style.transform = "translateY(0)";

    await wait(900);
    const dirs = [
      [-130,-130],[0,-170],[130,-130],
      [-180,0],[180,0],
      [-130,130],[0,170],[130,130],
    ];
    burstStars.forEach((s, i) => {
      const [dx, dy] = dirs[i] || [0,0];
      s.style.opacity = "1";
      s.style.transition = "none";
      setTimeout(() => {
        s.style.transition = "transform 1s cubic-bezier(.2,.8,.3,1), opacity 1s ease";
        s.style.transform  = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.5)`;
        s.style.opacity    = "0";
      }, i * 40);
    });

    await wait(800);
    overlay.classList.add("fade-out");

    await wait(500);
    site.classList.remove("site-hidden");
    site.style.opacity = "0";
    site.style.pointerEvents = "all";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        site.style.transition = "opacity 1.2s ease";
        site.style.opacity = "1";
      });
    });

    await wait(300);
    navbar.classList.add("nb-visible");

    if (heroContent) {
      heroContent.style.transition = "opacity 1s ease, transform 1s ease";
      heroContent.style.opacity = "1";
      heroContent.style.transform = "translateY(0)";
    }
    await wait(200);
    if (heroRight) {
      heroRight.style.transition = "opacity 1s ease, transform 1s ease";
      heroRight.style.opacity = "1";
      heroRight.style.transform = "translateX(0)";
    }
  }

  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const siblings = Array.from(entry.target.parentElement?.querySelectorAll(".reveal") || []);
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => entry.target.classList.add("in-view"), idx * 120);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    els.forEach(el => io.observe(el));
  }

  function initNavScroll() {
    const nb = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
      nb.style.boxShadow = window.scrollY > 50
        ? "0 4px 24px rgba(26,111,181,0.12)"
        : "0 2px 20px rgba(26,111,181,0.06)";
    });
  }

  function initActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const links = document.querySelectorAll("nav a");
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        links.forEach(l => {
          l.style.color = "";
          if (l.getAttribute("href") === "#" + e.target.id) l.style.color = "var(--blue)";
        });
      });
    }, { threshold: 0.45 });
    sections.forEach(s => io.observe(s));
  }

  function initTilt() {
    document.querySelectorAll(".service-card, .hero-logo-card, .contact-card").forEach(card => {
      card.addEventListener("mousemove", e => {
        const { left, top, width, height } = card.getBoundingClientRect();
        const x = (e.clientX - left) / width  - 0.5;
        const y = (e.clientY - top)  / height - 0.5;
        card.style.transform  = `translateY(-4px) rotateX(${-y*4}deg) rotateY(${x*4}deg)`;
        card.style.transition = "transform 0.1s ease";
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform  = "";
        card.style.transition = "transform 0.5s ease, border-color 0.3s, box-shadow 0.3s";
      });
    });
  }

  function initStarPulse() {
    const kf = document.createElement("style");
    kf.textContent = `
      @keyframes starPulse {
        0%,100% { transform:scale(1) rotate(0deg); }
        50%      { transform:scale(1.1) rotate(12deg); }
      }
      @keyframes riseSparkle {
        0%   { transform:translateY(0) rotate(0deg);  opacity:0; }
        15%  { opacity:0.7; }
        85%  { opacity:0.25; }
        100% { transform:translateY(-110vh) rotate(360deg); opacity:0; }
      }
      @keyframes floatStar {
        0%,100% { transform:translateY(0) rotate(0deg); }
        50%      { transform:translateY(-14px) rotate(20deg); }
      }
    `;
    document.head.appendChild(kf);

    document.querySelectorAll(".hlc-star").forEach((s, i) => {
      s.style.animation = `starPulse 3s ease-in-out ${i * 0.5}s infinite`;
    });
  }

  const sparkleFills = ["#1a6fb5","#5bbfea","#a8daf5","rgba(91,191,234,0.6)"];
  const starPath = `<path d="M50 0C50 0 54 38 100 50C54 62 50 100 50 100C50 100 46 62 0 50C46 38 50 0 50 0Z"/>`;

  function spawnSparkle() {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const size = Math.random() * 12 + 6;
    const fill = sparkleFills[Math.floor(Math.random() * sparkleFills.length)];
    const dur  = (Math.random() * 6 + 5).toFixed(1);
    const el   = document.createElement("div");
    el.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 100 100" style="display:block">${starPath.replace('"/>', `" fill="${fill}"/>`)}</svg>`;
    el.style.cssText = `
      position:absolute;
      left:${Math.random()*90 + 5}%;
      bottom:-12px;
      pointer-events:none;
      z-index:0;
      opacity:0.7;
      animation:riseSparkle ${dur}s linear forwards;
    `;
    hero.appendChild(el);
    setTimeout(() => el.remove(), parseFloat(dur)*1000 + 200);
  }

  function initParallax() {
    const blobs = document.querySelectorAll(".hero-blob");
    document.addEventListener("mousemove", e => {
      const cx = window.innerWidth  / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;
      blobs.forEach((b, i) => {
        const f = (i + 1) * 7;
        b.style.transform  = `translate(${dx*f}px, ${dy*f}px)`;
        b.style.transition = "transform 0.8s ease";
      });
    });
  }

  window.openModal = function () {
    const o = document.getElementById("modal-overlay");
    o.classList.remove("modal-hidden");
    requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add("modal-visible")));
    document.body.style.overflow = "hidden";
  };
  window.closeModal = function () {
    const o = document.getElementById("modal-overlay");
    o.classList.remove("modal-visible");
    setTimeout(() => o.classList.add("modal-hidden"), 300);
    document.body.style.overflow = "";
  };
  window.closeModalOutside = function (e) {
    if (e.target === document.getElementById("modal-overlay")) closeModal();
  };
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  window.handleModal = function (e) {
    e.preventDefault();
    const btn     = e.target.querySelector("button[type='submit']");
    const success = document.getElementById("modal-success");
    btn.disabled    = true;
    btn.textContent = "Sender...";
    setTimeout(() => {
      e.target.reset();
      btn.textContent = "Send besked";
      btn.disabled    = false;
      success.classList.remove("modal-success-hidden");
      setTimeout(() => { success.classList.add("modal-success-hidden"); closeModal(); }, 2800);
    }, 1000);
  };

  window.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".ls-big").style.opacity = "0";
    document.querySelector(".ls-mid").style.opacity = "0";
    document.querySelector(".ls-sml").style.opacity = "0";

    runIntro();
    initReveal();
    initNavScroll();
    initActiveNav();
    initTilt();
    initStarPulse();
    initParallax();
    setInterval(spawnSparkle, 2800); 
  });
})();