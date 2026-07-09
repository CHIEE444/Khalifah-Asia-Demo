const heroVideo = document.getElementById("heroVideo");

// Setiap video dipasangkan dengan teks hero yang relevan agar copy selalu
// menyesuaikan lokasi/momen yang sedang tampil di layar.
const heroSlides = [
  {
    src: "videocarousel/hero2masjidnabawi.mp4",
    location: "Masjid Nabawi, Madinah",
    eyebrow: "Umroh & Haji Khusus Berizin Resmi Kemenag RI",
    title:
      "Langkah kecil menuju Baitullah, <em>niat besar menuju ridha Allah.</em>",
    desc: "Khalifah Asia Bekasi menemani perjalanan ibadah Anda dengan bimbingan yang amanah, hotel dekat Masjidil Haram & Nabawi, dan proses yang transparan dari awal hingga pulang.",
  },
  {
    src: "videocarousel/hero3masjidilharam.mp4",
    location: "Masjidil Haram, Makkah",
    eyebrow: "Hotel Strategis, Jalan Kaki ke Masjidil Haram",
    title:
      "Setiap sujud di depan Ka'bah, <em>menjadi kenangan seumur hidup.</em>",
    desc: "Rasakan kedekatan beribadah di halaman Ka'bah dengan akomodasi pilihan yang nyaman, dekat, dan didampingi pembimbing berpengalaman sepanjang perjalanan.",
  },
  {
    src: "videocarousel/hero4jamaahberdoa.mp4",
    location: "Jamaah Khalifah Asia Berdoa",
    eyebrow: "Dibimbing Ustadz & Ustadzah Berpengalaman",
    title: "Doa yang khusyuk, <em>bimbingan yang menenangkan hati.</em>",
    desc: "Ribuan jamaah telah kami dampingi dengan bimbingan manasik yang jelas, suasana kekeluargaan, dan perhatian penuh pada kenyamanan ibadah Anda.",
  },
  {
    src: "videocarousel/hero5kaabah.mp4",
    location: "Ka'bah, Baitullah",
    eyebrow: "18+ Tahun Melayani Jamaah Baitullah",
    title: "Panggilan menuju Baitullah, <em>kami wujudkan dengan amanah.</em>",
    desc: "Dari pendaftaran hingga kepulangan, tim Khalifah Asia Bekasi hadir memastikan setiap tahap perjalanan Anda berjalan tenang, aman, dan penuh berkah.",
  },
];
let index = 0;

function updateHeroCopy(slide) {
  const eyebrowEl = document.querySelector(".hero-eyebrow span");
  const titleEl = document.querySelector(".hero h1");
  const descEl = document.querySelector(".hero-desc");
  const locationEl = document.getElementById("heroLocationText");

  [eyebrowEl, titleEl, descEl, locationEl].forEach((el) => {
    if (el) el.style.opacity = 0;
  });

  setTimeout(() => {
    if (eyebrowEl) eyebrowEl.textContent = slide.eyebrow;
    if (titleEl) titleEl.innerHTML = slide.title;
    if (descEl) descEl.textContent = slide.desc;
    if (locationEl) locationEl.textContent = slide.location;

    [eyebrowEl, titleEl, descEl, locationEl].forEach((el) => {
      if (el) el.style.opacity = 1;
    });
  }, 400);
}

if (heroVideo) {
  heroVideo.addEventListener("ended", () => {
    heroVideo.style.opacity = 0;
    heroVideo.style.transition = "opacity 0.5s ease"; // Efek smooth fade out

    setTimeout(() => {
      index++;
      if (index >= heroSlides.length) {
        index = 0;
      }
      const slide = heroSlides[index];
      heroVideo.src = slide.src;

      // Me-load video baru dan memutarnya kembali
      heroVideo.load();
      heroVideo.play().catch((error) => {
        console.log("Autoplay dicegah oleh browser:", error);
      });

      heroVideo.style.opacity = 1; // Efek smooth fade in
      updateHeroCopy(slide);
    }, 500);
  });
}

// ... Sisa kode DOMContentLoaded Anda di bawah tetap biarkan seperti semula

document.addEventListener("DOMContentLoaded", function () {
  // --- 1. HEADER SCROLL INTERACTIVE DETECTION ---
  const headerElement = document.getElementById("header");
  if (headerElement) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 40) {
        headerElement.classList.add("scrolled");
      } else {
        headerElement.classList.remove("scrolled");
      }
    });
  }

  // --- 2. MOBILE DRAWER SYSTEM MENU ---
  const mobileMenuBtn = document.getElementById("hamburger");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerClose = document.getElementById("drawerClose");
  const drawerCloseBtn = document.getElementById("drawerCloseBtn");

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () =>
      mobileDrawer.classList.add("open"),
    );
    if (drawerClose)
      drawerClose.addEventListener("click", () =>
        mobileDrawer.classList.remove("open"),
      );
    if (drawerCloseBtn)
      drawerCloseBtn.addEventListener("click", () =>
        mobileDrawer.classList.remove("open"),
      );
  }

  // --- 3. REVEAL ON SCROLL ENGINE ANIMATION ---
  const revealElements = document.querySelectorAll(".reveal");
  const revealOnScroll = function () {
    revealElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if (elementTop < windowHeight - 60) {
        element.classList.add("visible");
      }
    });
  };
  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // Trigger pertama kali loading halaman

  // --- 4. ENGINE SEARCH FILTER (Rabbani Tour Simulation Grid) ---
  const searchTriggerBtn = document.getElementById("searchTriggerBtn");
  const selectMonth = document.getElementById("selectMonth");
  const selectHotel = document.getElementById("selectHotel");

  if (searchTriggerBtn && selectMonth && selectHotel) {
    searchTriggerBtn.addEventListener("click", function () {
      const chosenMonth = selectMonth.value;
      const chosenHotel = selectHotel.value;

      // Memfilter Kartu Paket Utama
      const ticketCards = document.querySelectorAll(".luxury-ticket");
      ticketCards.forEach((ticket) => {
        const ticketMonth = ticket.getAttribute("data-month");
        const ticketStars = ticket.getAttribute("data-stars");

        const matchMonth = chosenMonth === "all" || ticketMonth === chosenMonth;
        const matchHotel = chosenHotel === "all" || ticketStars === chosenHotel;

        if (matchMonth && matchHotel) {
          ticket.classList.remove("hidden");
        } else {
          ticket.classList.add("hidden");
        }
      });

      // Memfilter Baris Manifest Kalender
      const manifestStrips = document.querySelectorAll(".manifest-strip-card");
      manifestStrips.forEach((strip) => {
        const stripMonth = strip.getAttribute("data-month");
        if (chosenMonth === "all" || stripMonth === chosenMonth) {
          strip.classList.remove("hidden");
        } else {
          strip.classList.add("hidden");
        }
      });

      // Gulir otomatis ke bagian paket pasca klik cari
      const targetSection = document.getElementById("paket");
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
});

// --- 5. AUTOMATED WHATSAPP ROUTER ACTION ---
function orderWhatsApp(packageName) {
  const defaultText = `Assalamualaikum admin Khalifah Asia Bekasi, saya tertarik dan ingin berkonsultasi mengenai pemesanan program: [ ${packageName} ] ke Baitullah Musim 2026. Mohon info ketersediaan slot kursi reguler keluarga.`;
  const encodedText = encodeURIComponent(defaultText);
  const whatsappUrl = `https://wa.me/62817843531?text=${encodedText}`;
  window.open(whatsappUrl, "_blank");
}
