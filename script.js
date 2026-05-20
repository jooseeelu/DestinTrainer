document.addEventListener("DOMContentLoaded", () => {

  // --- MENÚ HAMBURGUESA ---
  const hamburger = document.querySelector(".hamburger");
  const nav = document.querySelector(".main-nav");

  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      nav.classList.toggle("open");
    });

    document.querySelectorAll(".main-nav a").forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        nav.classList.remove("open");
      });
    });
  }

  // --- HEADER SCROLL ---
  const header = document.getElementById("main-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 40);
    });
  }

  // --- ANIMACIONES REVEAL ---
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length > 0) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    reveals.forEach(reveal => observer.observe(reveal));
  }

  // ---- BANNER COOKIES ----
  if (!localStorage.getItem('cookiesAceptadas')) {
    const banner = document.createElement('div');
    banner.id = 'cookieBanner';
    banner.innerHTML = `
      <div class="cookie-texto">
        🍪 Usamos cookies técnicas para el funcionamiento de la web.
        <a href="privacidad.html">Política de privacidad</a>
      </div>
      <div class="cookie-botones">
        <button id="cookieAceptar">Aceptar</button>
        <button id="cookieRechazar">Rechazar</button>
      </div>
    `;
    document.body.appendChild(banner);

    document.getElementById('cookieAceptar').addEventListener('click', () => {
      localStorage.setItem('cookiesAceptadas', 'true');
      banner.remove();
    });

    document.getElementById('cookieRechazar').addEventListener('click', () => {
      localStorage.setItem('cookiesAceptadas', 'false');
      banner.remove();
    });
  }

});