// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
});

// Close mobile menu when clicking on a link
const mobileMenuLinks = mobileMenu.querySelectorAll("a");
mobileMenuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });
});

// Sticky Header on Scroll
const header = document.getElementById("header");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    header.classList.add("header-scrolled");
  } else {
    header.classList.remove("header-scrolled");
  }

  lastScroll = currentScroll;
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Gallery Lightbox
const galleryItems = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeLightbox = document.getElementById("close-lightbox");
const prevImage = document.getElementById("prev-image");
const nextImage = document.getElementById("next-image");

let currentImageIndex = 0;
const images = Array.from(galleryItems);

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    currentImageIndex = index;
    showLightbox(item.src, item.alt);
  });
});

function showLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

closeLightbox.addEventListener("click", () => {
  lightbox.classList.remove("active");
  document.body.style.overflow = "auto";
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("active");
    document.body.style.overflow = "auto";
  }
});

prevImage.addEventListener("click", () => {
  currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
  showLightbox(images[currentImageIndex].src, images[currentImageIndex].alt);
});

nextImage.addEventListener("click", () => {
  currentImageIndex = (currentImageIndex + 1) % images.length;
  showLightbox(images[currentImageIndex].src, images[currentImageIndex].alt);
});

// Keyboard navigation for lightbox
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return;

  if (e.key === "Escape") {
    lightbox.classList.remove("active");
    document.body.style.overflow = "auto";
  } else if (e.key === "ArrowLeft") {
    nextImage.click(); // In RTL, left arrow goes to next
  } else if (e.key === "ArrowRight") {
    prevImage.click(); // In RTL, right arrow goes to previous
  }
});

// Scroll Animations using Intersection Observer
// DISABLED - was causing white screen issue
/*
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll("section, .bg-light").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});
*/

// Lazy Loading for Videos
const videos = document.querySelectorAll("video");

const videoObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const video = entry.target;
      if (video.hasAttribute("data-src")) {
        video.src = video.getAttribute("data-src");
        video.load();
        video.removeAttribute("data-src");
      }
      videoObserver.unobserve(video);
    }
  });
});

// Hero Video Interaction: Click to toggle, no autoplay, always muted, hide until loaded
const heroVideoContainers = document.querySelectorAll(".hero-video-container");
heroVideoContainers.forEach((container) => {
  const video = container.querySelector(".hero-video");

  // Ensure video is always muted and cannot be unmuted
  video.muted = true;
  video.setAttribute("muted", "");
  
  // Prevent unmuting by removing volume controls
  video.addEventListener("volumechange", () => {
    if (!video.muted) {
      video.muted = true;
    }
  });

  // Hide container until video is loaded
  container.style.display = "none";
  container.style.opacity = "0";
  container.style.transition = "opacity 0.3s ease";

  // Show container when video is loaded and ready
  const showVideo = () => {
    container.style.display = "block";
    setTimeout(() => {
      container.style.opacity = "1";
    }, 10);
  };

  // Check if video can play
  video.addEventListener("loadeddata", () => {
    // Video metadata is loaded
    if (video.readyState >= 2) {
      showVideo();
    }
  });

  video.addEventListener("canplay", () => {
    // Video can start playing
    showVideo();
  });

  video.addEventListener("error", () => {
    // If video fails to load, keep it hidden
    console.log("Video failed to load:", video.src);
  });

  // Click effect: Toggle Play/Pause (no overlay, just show paused frame)
  container.addEventListener("click", (e) => {
    // Don't toggle if clicking on controls
    if (e.target === video && video.controls) {
      return;
    }
    
    if (video.paused) {
      video.play().catch((error) => {
        console.log("Play failed:", error);
      });
    } else {
      video.pause();
    }
  });

  // Optional: Show controls on hover (but keep muted)
  container.addEventListener("mouseenter", () => {
    video.controls = true;
  });

  container.addEventListener("mouseleave", () => {
    video.controls = false;
  });

  // Keep observer for lazy loading
  videoObserver.observe(video);
});

// Performance: Preload critical images
window.addEventListener("load", () => {
  const criticalImages = document.querySelectorAll('img[loading="lazy"]');
  criticalImages.forEach((img) => {
    if (img.getBoundingClientRect().top < window.innerHeight * 2) {
      img.loading = "eager";
    }
  });
});

// Add animation classes on scroll
const animateOnScroll = () => {
  const elements = document.querySelectorAll(
    ".animate-fadeIn, .animate-slideInRight, .animate-scaleIn",
  );

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementBottom = element.getBoundingClientRect().bottom;

    if (elementTop < window.innerHeight && elementBottom > 0) {
      element.style.opacity = "1";
      element.style.transform = "translateY(0) translateX(0) scale(1)";
    }
  });
};

window.addEventListener("scroll", animateOnScroll);
window.addEventListener("load", animateOnScroll);

// Reveal animations for cards on scroll
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementBottom = element.getBoundingClientRect().bottom;
    const windowHeight = window.innerHeight;

    // Trigger when element is 100px into viewport
    if (elementTop < windowHeight - 100 && elementBottom > 0) {
      element.classList.add("active");
    }
  });
}

// Run on scroll and load
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Contact Form WhatsApp Handler
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value;

    const phoneNumber = "966510510614";

    const text = `مرحباً، لدي استفسار من موقع دار الراحة:
 الاسم: ${name}
 نوع الخدمة: ${service}
 الرسالة: ${message}`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

    window.open(whatsappURL, "_blank");
  });
}
