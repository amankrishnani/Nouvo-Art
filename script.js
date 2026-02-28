/*
  Custom JS for smooth scrolling, scroll reveal animations, and form validation
*/

// Smooth scrolling for internal anchor links
const navLinks = document.querySelectorAll('a[href^="#"]');
navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (targetId && targetId.length > 1) {
      const target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        const topOffset = 80; // offset for fixed navbar
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - topOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  });
});

// Scroll reveal animation
const revealElements = document.querySelectorAll(
  "section, .product-card, .gallery-item, .space-card, .space-painting-card, .testimonial-card, .contact-form"
);
revealElements.forEach((el) => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// Home KPI counter animation
const kpiContainer = document.querySelector(".home-page .hero-kpis");
if (kpiContainer) {
  const kpiValues = kpiContainer.querySelectorAll(".kpi-chip strong");

  const parseCounter = (text) => {
    const value = text.trim();

    if (/\/\s*5$/.test(value)) {
      const num = parseFloat(value);
      const decimals = (value.split(".")[1] || "").split("/")[0].length;
      return { end: num, decimals, format: "rating" };
    }

    if (/hrs?/i.test(value)) {
      const num = parseFloat(value);
      return { end: num, decimals: 0, format: "hours" };
    }

    if (/\+$/.test(value)) {
      const num = parseFloat(value);
      return { end: num, decimals: 0, format: "plus" };
    }

    return { end: parseFloat(value) || 0, decimals: 0, format: "plain" };
  };

  const formatCounter = (num, meta) => {
    if (meta.format === "rating") return `${num.toFixed(meta.decimals)}/5`;
    if (meta.format === "hours") return `${Math.round(num)} hrs`;
    if (meta.format === "plus") return `${Math.round(num)}+`;
    return `${Math.round(num)}`;
  };

  const animateCounter = (el, meta, duration = 1400) => {
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = meta.end * eased;
      el.textContent = formatCounter(current, meta);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = formatCounter(meta.end, meta);
      }
    };

    requestAnimationFrame(tick);
  };

  const kpiObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        kpiValues.forEach((el) => {
          const meta = parseCounter(el.textContent);
          animateCounter(el, meta);
        });

        observer.disconnect();
      });
    },
    { threshold: 0.35 }
  );

  kpiObserver.observe(kpiContainer);
}

// Fallback for broken gallery/category images
const galleryImages = document.querySelectorAll(".gallery-item img");
galleryImages.forEach((img) => {
  img.addEventListener("error", () => {
    img.src = "228672.jpg";
    img.alt = "Artwork image";
  });
});

const categoryFallbacks = {
  "space-bedroom.html": [
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
  ],
  "space-cafe.html": [
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200&auto=format&fit=crop",
  ],
  "space-dinning-area.html": [
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop",
  ],
  "space-hotel.html": [
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1200&auto=format&fit=crop",
  ],
  "space-living-room.html": [
    "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200&auto=format&fit=crop",
  ],
  "space-office.html": [
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
  ],
  "space-prayer-room.html": [
    "https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?q=80&w=1200&auto=format&fit=crop",
  ],
  "space-restaurant.html": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=1200&auto=format&fit=crop",
  ],
  "space-studio.html": [
    "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1452802447250-470a88ac82bc?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200&auto=format&fit=crop",
  ],
};

const pageName = window.location.pathname.split("/").pop();
const spaceImages = document.querySelectorAll(".space-painting-card img");
if (spaceImages.length) {
  const fallbacks = categoryFallbacks[pageName] || ["228672.jpg"];
  let fallbackCursor = 0;
  spaceImages.forEach((img, index) => {
    img.addEventListener("error", () => {
      img.src = fallbacks[fallbackCursor % fallbacks.length];
      fallbackCursor += 1;
      img.alt = "Artwork image";
    });
  });
}

// Simple contact form validation
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !phone || !subject || !message) {
      formMessage.textContent = "Please fill in all fields before submitting.";
      formMessage.className = "form-message text-danger";
      return;
    }

    if (!emailPattern.test(email)) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.className = "form-message text-danger";
      return;
    }

    formMessage.textContent =
      "Thank you! Your customisation request has been received. We will contact you soon.";
    formMessage.className = "form-message text-success";
    contactForm.reset();
  });
}

// Global back-to-top button
const backToTopBtn = document.createElement("button");
backToTopBtn.className = "back-to-top-btn";
backToTopBtn.setAttribute("type", "button");
backToTopBtn.setAttribute("aria-label", "Back to top");
backToTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
document.body.appendChild(backToTopBtn);

const toggleBackToTop = () => {
  if (window.scrollY > 10) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
};

window.addEventListener("scroll", toggleBackToTop, { passive: true });
window.addEventListener("resize", toggleBackToTop);
toggleBackToTop();

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
