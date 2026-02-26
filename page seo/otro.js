// GSAP is already loaded via CDN, no need to import
// Remove the import statements and use the global gsap object

// DOM Elements specific to servicio-grua.html
const heroSlides = document.querySelectorAll(".hero-slide")
const heroPrev = document.getElementById("heroPrev")
const heroNext = document.getElementById("heroNext")
const indicators = document.querySelectorAll(".indicator")

// Declare global variables for GSAP plugins (already registered in script.js)
const gsap = window.gsap
const ScrollTrigger = window.gsap.ScrollTrigger
const TextPlugin = window.gsap.TextPlugin
const ScrollToPlugin = window.gsap.ScrollToPlugin
const MorphSVGPlugin = window.gsap.MorphSVGPlugin

// State
let currentSlide = 0
let slideInterval
let isAnimating = false

// Initialize page-specific animations
function initPageAnimations() {
  const tl = gsap.timeline()

  // Hero content with staggered animations
  tl.from(
    ".hero-badge",
    {
      duration: 0.8,
      scale: 0,
      rotation: 360,
      ease: "back.out(1.7)",
    },
    "-=0.5",
  )
    .from(
      ".hero-title .title-line",
      {
        duration: 1,
        y: 100,
        opacity: 0,
        stagger: 0.3,
        ease: "power3.out",
      },
      "-=0.3",
    )
    .from(
      ".hero-text",
      {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: "power2.out",
      },
      "-=0.2",
    )
    .from(
      ".hero-actions > *",
      {
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: "back.out(1.7)",
      },
      "-=0.2",
    )
    .from(
      ".hero-stats .stat-item-hero",
      {
        duration: 0.8,
        scale: 0,
        rotation: 180,
        stagger: 0.15,
        ease: "back.out(1.7)",
      },
      "-=0.3",
    )
    .from(
      ".hero-controls",
      {
        duration: 0.6,
        y: 30,
        opacity: 0,
        ease: "power2.out",
      },
      "-=0.2",
    )
    .from(
      ".scroll-indicator",
      {
        duration: 0.6,
        y: 30,
        opacity: 0,
        ease: "power2.out",
      },
      "-=0.3",
    )

  // Start hero stats counters after page load
  setTimeout(() => {
    initHeroCounters()
  }, 3000)

  // Initialize other page-specific animations
  initHeroSlider()
  // initServicesHorizontalScroll() // Eliminado: ya no hay scroll horizontal en servicios
  // initFullPageHorizontalScroll() // Eliminado: ya no hay scroll horizontal de página completa
  initGSAPAnimationsPageSpecific()
  initParallaxPageSpecific()
  initEnhancedAnimationsPageSpecific()
  initSubtitleLineAnimation()
}

// Enhanced Hero Slider (adapted for single slide if only one exists)
function initHeroSlider() {
  if (heroSlides.length === 0) return

  heroSlides.forEach((slide, index) => {
    const bgImage = slide.dataset.bg
    if (bgImage) {
      slide.style.setProperty("--bg-image", `url(${bgImage})`)
    }
  })

  // Only start interval and enable controls if there's more than one slide
  if (heroSlides.length > 1) {
    startSlideInterval()

    if (heroPrev) {
      heroPrev.addEventListener("click", () => {
        if (!isAnimating) {
          previousSlide()
          resetSlideInterval()
        }
      })
    }

    if (heroNext) {
      heroNext.addEventListener("click", () => {
        if (!isAnimating) {
          nextSlide()
          resetSlideInterval()
        }
      })
    }

    indicators.forEach((indicator, index) => {
      indicator.addEventListener("click", () => {
        if (!isAnimating && index !== currentSlide) {
          showSlide(index)
          resetSlideInterval()
        }
      })
    })

    const heroSection = document.querySelector(".hero")
    if (heroSection) {
      heroSection.addEventListener("mouseenter", stopSlideInterval)
      heroSection.addEventListener("mouseleave", startSlideInterval)
    }
  } else {
    // If only one slide, hide controls and indicators
    if (heroPrev) heroPrev.style.display = "none"
    if (heroNext) heroNext.style.display = "none"
    if (indicators.length > 0) indicators[0].parentElement.style.display = "none"
  }
}

function showSlide(index) {
  if (isAnimating) return

  isAnimating = true
  const currentSlideEl = heroSlides[currentSlide]
  const nextSlideEl = heroSlides[index]

  const tl = gsap.timeline({
    onComplete: () => {
      isAnimating = false
    },
  })

  // Enhanced slide transition
  tl.to(currentSlideEl.querySelector(".hero-content"), {
    duration: 0.6,
    y: -50,
    opacity: 0,
    scale: 0.9,
    ease: "power2.in",
  })
    .to(
      currentSlideEl,
      {
        duration: 1,
        opacity: 0,
        scale: 1.1,
        ease: "power2.inOut",
      },
      "-=0.3",
    )
    .set(nextSlideEl, { opacity: 1, scale: 0.9 })
    .to(nextSlideEl, {
      duration: 1,
      scale: 1,
      ease: "power2.out",
    })
    .fromTo(
      nextSlideEl.querySelector(".hero-content"),
      { y: 50, opacity: 0, scale: 0.9 },
      { duration: 0.8, y: 0, opacity: 1, scale: 1, ease: "back.out(1.7)" },
      "-=0.5",
    )
    .from(
      nextSlideEl.querySelectorAll(".hero-badge, .hero-title .title-line, .hero-text"),
      {
        duration: 0.6,
        y: 30,
        opacity: 0,
        stagger: 0.15,
        ease: "back.out(1.7)",
      },
      "-=0.4",
    )

  // Update indicators with animation
  gsap.to(indicators[currentSlide], {
    duration: 0.3,
    scale: 1,
    ease: "power2.out",
  })
  gsap.to(indicators[index], {
    duration: 0.3,
    scale: 1.2,
    ease: "back.out(1.7)",
  })

  indicators[currentSlide].classList.remove("active")
  indicators[index].classList.add("active")

  currentSlide = index
}

function nextSlide() {
  const nextIndex = (currentSlide + 1) % heroSlides.length
  showSlide(nextIndex)
}

function previousSlide() {
  const prevIndex = (currentSlide - 1 + heroSlides.length) % heroSlides.length
  showSlide(prevIndex)
}

function startSlideInterval() {
  slideInterval = setInterval(nextSlide, 7000)
}

function stopSlideInterval() {
  clearInterval(slideInterval)
}

function resetSlideInterval() {
  stopSlideInterval()
  startSlideInterval()
}

// Hero Stats Counters - SEPARATE FUNCTION FOR IMMEDIATE VISIBILITY
function initHeroCounters() {
  gsap.utils.toArray(".counter-hero").forEach((counter) => {
    const target = Number.parseInt(counter.dataset.target)

    gsap.fromTo(
      counter,
      { textContent: 0 },
      {
        textContent: target,
        duration: 3,
        ease: "power2.out",
        snap: { textContent: 1 },
        onUpdate: function () {
          const currentValue = Math.ceil(this.targets()[0].textContent)
          counter.textContent = currentValue

          // Add glowing effect during counting
          gsap.to(counter, {
            textShadow: "0 0 20px rgba(255, 165, 0, 0.8)", // Updated to new orange
            duration: 0.1,
            yoyo: true,
            repeat: 1,
          })
        },
        onComplete: () => {
          // Final glow effect
          gsap.to(counter, {
            textShadow: "0 0 30px rgba(255, 165, 0, 1)", // Updated to new orange
            duration: 0.5,
            yoyo: true,
            repeat: 3,
          })
        },
      },
    )
  })
}

// Enhanced Parallax Effects (Page Specific)
function initParallaxPageSpecific() {
  // Hero parallax with rotation
  gsap.to(".hero-background", {
    yPercent: -60,
    rotation: 2,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      // containerAnimation: gsap.getTweenOf("#horizontal-scroll-wrapper"), // Eliminado
    },
  })

  // Section backgrounds with enhanced effects (CTA background)
  gsap.utils.toArray(".cta-background").forEach((bg) => {
    gsap.to(bg, {
      yPercent: -40,
      scale: 1.1,
      ease: "none",
      scrollTrigger: {
        trigger: bg.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        // containerAnimation: gsap.getTweenOf("#horizontal-scroll-wrapper"), // Eliminado
      },
    })
  })

  // Animated shapes parallax
  gsap.utils.toArray(".shape").forEach((shape, index) => {
    gsap.to(shape, {
      yPercent: -30 * (index + 1),
      rotation: 360,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        // containerAnimation: gsap.getTweenOf("#horizontal-scroll-wrapper"), // Eliminado
      },
    })
  })
}

// Enhanced Animations System (Page Specific)
function initEnhancedAnimationsPageSpecific() {
  // Magnetic effect for buttons
  gsap.utils.toArray(".btn, .floating-btn").forEach((btn) => {
    btn.addEventListener("mouseenter", (e) => {
      gsap.to(btn, {
        duration: 0.4,
        scale: 1.05,
        rotation: 2,
        ease: "back.out(1.7)",
      })
    })

    btn.addEventListener("mouseleave", (e) => {
      gsap.to(btn, {
        duration: 0.4,
        scale: 1,
        rotation: 0,
        ease: "power2.out",
      })
    })

    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2

      gsap.to(btn, {
        duration: 0.3,
        x: x * 0.1,
        y: y * 0.1,
        ease: "power2.out",
      })
    })
  })

  // Text reveal animations for section titles
  gsap.utils.toArray(".section-title").forEach((title) => {
    const words = title.textContent.split(" ")
    title.innerHTML = words.map((word) => `<span class="word">${word}</span>`).join(" ")

    gsap.fromTo(
      title.querySelectorAll(".word"),
      { y: 100, opacity: 0, rotationX: 90 },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: title,
          start: "top 85%",
          toggleActions: "play none none reverse",
          // containerAnimation: gsap.getTweenOf("#horizontal-scroll-wrapper"), // Eliminado
        },
      },
    )
  })

  // Icon animations (for service icons, gallery icons)
  gsap.utils.toArray(".service-icon, .gallery-icon").forEach((icon) => {
    ScrollTrigger.create({
      trigger: icon,
      start: "top 85%",
      onEnter: () => {
        gsap.fromTo(
          icon,
          { scale: 0, rotation: -180 },
          {
            scale: 1,
            rotation: 0,
            duration: 0.8,
            ease: "back.out(1.7)",
          },
        )
      },
      // containerAnimation: gsap.getTweenOf("#horizontal-scroll-wrapper"), // Eliminado
    })
  })

  // Continuous floating animations for decorative elements (if present on this page)
  gsap.utils.toArray(".geometric-shape, .dot-pattern").forEach((element, index) => {
    gsap.to(element, {
      y: 20,
      rotation: 360,
      duration: 8 + index * 2,
      ease: "none",
      repeat: -1,
      yoyo: true,
    })
  })
}

// Subtitle Line Drawing Animation
function initSubtitleLineAnimation() {
  gsap.utils.toArray(".section-subtitle").forEach((subtitle) => {
    ScrollTrigger.create({
      trigger: subtitle,
      start: "top 90%", // Adjust as needed
      onEnter: () => {
        gsap.to(subtitle, {
          "--before-width": "1.5rem", // Animate a custom CSS property
          duration: 0.8,
          ease: "power2.out",
        })
      },
      onLeaveBack: () => {
        gsap.to(subtitle, {
          "--before-width": "0rem", // Reset on scroll back up
          duration: 0.5,
          ease: "power2.in",
        })
      },
      // containerAnimation: gsap.getTweenOf("#horizontal-scroll-wrapper"), // Eliminado
    })

    // Set initial state for the custom property
    gsap.set(subtitle, { "--before-width": "0rem" })
  })
}

// Function declaration for initGSAPAnimationsPageSpecific
function initGSAPAnimationsPageSpecific() {
  // Placeholder for future animations
  console.log("GSAP Animations Page Specific initialized")
}
