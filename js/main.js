document.addEventListener("DOMContentLoaded", function() {
  // AOS animation init
  AOS.init({ duration: 1000, once: true });

  // Splash screen
  const splash = document.getElementById('splash-screen');
  setTimeout(() => {
    splash.classList.add('hidden');
    setTimeout(() => splash.style.display = 'none', 800);
  }, 2000);

  // Navbar smooth scroll
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        const offsetTop = target.offsetTop - 70;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });

  // Navbar change color saat scroll
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Tombol Lihat / Tutup Galeri
  const toggleBtn = document.getElementById("toggleGalleryBtn");
  const hiddenImgs = document.querySelectorAll(".hidden-gallery");
  let expanded = false;

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      if (!expanded) {
        hiddenImgs.forEach(img => img.classList.add("show"));
        toggleBtn.textContent = "Tutup Galeri";
        expanded = true;
      } else {
        hiddenImgs.forEach(img => img.classList.remove("show"));
        toggleBtn.textContent = "Lihat Lebih Banyak";
        expanded = false;
      }
    });
  }

  // Navbar link aktif sesuai posisi scroll
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });
    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });
});
