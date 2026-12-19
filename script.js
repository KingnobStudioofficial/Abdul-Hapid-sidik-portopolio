/* ============================
   Portofolio — Interaktivitas
   ============================ */

document.addEventListener("DOMContentLoaded", () => {
  // Tahun otomatis di footer
  const tahunEl = document.getElementById("tahun");
  if (tahunEl) {
    tahunEl.textContent = new Date().getFullYear();
  }

  // Menu navigasi mobile
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", !expanded);
      nav.hidden = expanded;

      // Tutup menu saat klik di luar
      if (!expanded) {
        const tutupMenu = (evt) => {
          if (!toggle.contains(evt.target) && !nav.contains(evt.target)) {
            nav.hidden = true;
            toggle.setAttribute("aria-expanded", "false");
            document.removeEventListener("click", tutupMenu);
          }
        };
        document.addEventListener("click", tutupMenu, { once: true });
      }
    });

    // Tutup saat klik tautan navigasi
    nav.querySelectorAll("a").forEach((tautan) => {
      tautan.addEventListener("click", () => {
        nav.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Form kontak — tampilkan pesan konfirmasi (demo, tidak terkirim ke server)
  const form = document.querySelector(".contact-form form");
  if (form) {
    form.addEventListener("submit", (evt) => {
      evt.preventDefault();

      const btn = form.querySelector('button[type="submit"]');
      const teksAsli = btn.textContent;

      btn.textContent = "Mengirim...";
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = "Pesan Terkirim!";
        btn.style.backgroundColor = "#10b981";
        btn.style.borderColor = "#10b981";

        setTimeout(() => {
          btn.textContent = teksAsli;
          btn.disabled = false;
          btn.style.backgroundColor = "";
          btn.style.borderColor = "";
          form.reset();
        }, 2000);
      }, 1000);
    });
  }

  // Haluskan navigasi saat klik tautan internal
  document.querySelectorAll('a[href^="#"]').forEach((tautan) => {
    tautan.addEventListener("click", (evt) => {
      const targetId = tautan.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        evt.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Sorot tautan navigasi yang aktif saat scroll
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav a");

  const sorotAktif = () => {
    const pos = window.scrollY + 120;
    let aktif = null;

    sections.forEach((section) => {
      const atas = section.offsetTop;
      const bawah = atas + section.offsetHeight;
      if (pos >= atas && pos < bawah) {
        aktif = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === `#${aktif}`) {
        link.classList.add("aktif");
        link.style.color = "var(--warna-aksen)";
      } else {
        link.classList.remove("aktif");
        link.style.color = "";
      }
    });
  };

  window.addEventListener("scroll", sorotAktif, { passive: true });
  sorotAktif();
});
