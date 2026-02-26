// GSAP is already loaded via CDN, no need to import
// Remove the import statements and use the global gsap object

// DOM Elements
const preloader = document.getElementById("preloader")
const mobileMenuToggle = document.getElementById("mobileMenuToggle")
const mobileMenu = document.getElementById("mobileMenu")
const mobileMenuClose = document.getElementById("mobileMenuClose")
const scrollToTop = document.getElementById("scrollToTop")

// Carousel elements
const carouselSlides = document.querySelectorAll(".carousel-slide")
const carouselPrevBtn = document.getElementById("carouselPrev")
const carouselNextBtn = document.getElementById("carouselNext")
const carouselIndicatorsContainer = document.getElementById("carouselIndicators")
const carouselIndicators = document.querySelectorAll(".carousel-indicators .indicator")

// Declare global variables for GSAP plugins
const gsap = window.gsap
const ScrollTrigger = window.gsap.ScrollTrigger
const TextPlugin = window.gsap.TextPlugin
const ScrollToPlugin = window.gsap.ScrollToPlugin // Ensure ScrollToPlugin is declared
const MorphSVGPlugin = window.gsap.MorphSVGPlugin // Ensure MorphSVGPlugin is declared

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin, ScrollToPlugin, MorphSVGPlugin)

// State
let currentSlide = 0
let slideInterval

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  initPreloader()
  initMobileMenu()
  initScrollToTop()
  initCarousel() // NEW: Initialize the carousel
  initSmoothScrolling()
  initGSAPAnimations()
  initCounters()
  initParallax()
  initEnhancedAnimations()
  optimizePerformance()
  initMorphSVGAnimation()
  initSubtitleLineAnimation() // NEW: Initialize subtitle line animation
  initHeroCounters() // Call hero counters directly on load
})

// Enhanced Preloader with GSAP
function initPreloader() {
  const tl = gsap.timeline()

  // Create a more dynamic preloader animation
  tl.from(".loader", {
    duration: 0.8,
    scale: 0,
    rotation: 180,
    ease: "back.out(1.7)",
  })
    .from(
      ".loader-letter",
      {
        duration: 0.6,
        y: 50,
        opacity: 0,
        stagger: 0.1,
        ease: "back.out(1.7)",
      },
      "-=0.4",
    )
    .from(
      ".preloader-subtitle",
      {
        duration: 0.5,
        y: 30,
        opacity: 0,
        ease: "power2.out",
      },
      "-=0.2",
    )
    .to(
      ".loader-letter",
      {
        duration: 0.3,
        color: "#FFA500", // Updated to new orange
        stagger: 0.05,
        repeat: 2,
        yoyo: true,
      },
      "-=0.1",
    )

  window.addEventListener("load", () => {
    setTimeout(() => {
      gsap.to(".preloader", {
        duration: 1,
        opacity: 0,
        scale: 1.2,
        ease: "power2.inOut",
        onComplete: () => {
          preloader.style.display = "none"
          initPageAnimations()
        },
      })
    }, 2500)
  })
}

// Enhanced Page Load Animations
function initPageAnimations() {
  const tl = gsap.timeline()

  // Header animation with bounce effect
  tl.from(".header", {
    duration: 1,
    y: -100,
    opacity: 0,
    ease: "bounce.out",
  })
  // Hero content with staggered animations (applied to the active slide's content)
  gsap.from(
    ".carousel-slide.active .hero-badge",
    {
      duration: 0.8,
      scale: 0,
      rotation: 360,
      ease: "back.out(1.7)",
    },
    "-=0.5",
  )
  gsap.from(
    ".carousel-slide.active .hero-title .title-line",
    {
      duration: 1,
      y: 100,
      opacity: 0,
      stagger: 0.3,
      ease: "power3.out",
    },
    "-=0.3",
  )
  gsap.from(
    ".carousel-slide.active .hero-text",
    {
      duration: 0.8,
      y: 30,
      opacity: 0,
      ease: "power2.out",
    },
    "-=0.2",
  )
  gsap.from(
    ".carousel-slide.active .hero-actions > *",
    {
      duration: 0.8,
      y: 50,
      opacity: 0,
      stagger: 0.2,
      ease: "back.out(1.7)",
    },
    "-=0.2",
  )
  gsap.from(
    ".carousel-slide.active .hero-stats .stat-item-hero",
    {
      duration: 0.8,
      scale: 0,
      rotation: 180,
      stagger: 0.15,
      ease: "back.out(1.7)",
    },
    "-=0.3",
  )
}

// Enhanced Mobile Menu
function initMobileMenu() {
  const tl = gsap.timeline({ paused: true })

  tl.to(".mobile-menu", {
    duration: 0.5,
    x: 0,
    ease: "power3.out",
  }).from(
    ".mobile-nav li",
    {
      duration: 0.4,
      x: 50,
      opacity: 0,
      stagger: 0.08,
      ease: "back.out(1.7)",
    },
    "-=0.2",
  )

  mobileMenuToggle.addEventListener("click", () => {
    mobileMenu.classList.add("active")
    document.body.style.overflow = "hidden"
    tl.play()
  })

  mobileMenuClose.addEventListener("click", closeMobileMenu)

  // Handle submenu toggles with animations
  const submenuToggles = document.querySelectorAll(".mobile-nav .has-submenu > a")
  submenuToggles.forEach((toggle) => {
    toggle.addEventListener("click", function (e) {
      e.preventDefault()
      const parent = this.parentElement
      const submenu = parent.querySelector(".submenu")

      if (parent.classList.contains("active")) {
        gsap.to(submenu, {
          duration: 0.4,
          height: 0,
          opacity: 0,
          ease: "power2.out",
          onComplete: () => {
            parent.classList.remove("active")
          },
        })
      } else {
        parent.classList.add("active")
        gsap.fromTo(
          submenu,
          { height: 0, opacity: 0 },
          { duration: 0.4, height: "auto", opacity: 1, ease: "back.out(1.7)" },
        )
      }
    })
  })

  const mobileLinks = document.querySelectorAll(".mobile-nav a:not(.has-submenu > a)")
  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu)
  })
}

function closeMobileMenu() {
  gsap.to(".mobile-menu", {
    duration: 0.4,
    x: "100%",
    ease: "power3.in",
    onComplete: () => {
      mobileMenu.classList.remove("active")
      document.body.style.overflow = ""
    },
  })
}

// Enhanced Scroll to Top - VERSIÓN CORREGIDA
function initScrollToTop() {
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      gsap.to(".scroll-to-top", {
        duration: 0.4,
        opacity: 1,
        visibility: "visible",
        scale: 1,
        rotation: 360,
        ease: "back.out(1.7)",
      })
    } else {
      gsap.to(".scroll-to-top", {
        duration: 0.3,
        opacity: 0,
        visibility: "hidden",
        scale: 0.8,
        rotation: 0,
        ease: "power2.out",
      })
    }
  })

  scrollToTop.addEventListener("click", () => {
    // OPCIÓN 1: Usando GSAP ScrollToPlugin (requiere el plugin cargado)
    if (gsap.plugins.ScrollToPlugin) {
      gsap.to(window, {
        duration: 2,
        scrollTo: { y: 0 },
        ease: "power3.inOut",
      })
    } else {
      // OPCIÓN 2: Fallback usando JavaScript nativo con animación suave
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    }
  })
}

// Enhanced Smooth Scrolling - VERSIÓN CORREGIDA
function initSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]')

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      const targetId = this.getAttribute("href")
      const targetElement = document.querySelector(targetId)

      if (targetElement) {
        const header = document.querySelector(".header")
        const headerHeight = header ? header.offsetHeight : 160
        const targetPosition = targetElement.offsetTop - headerHeight

        // OPCIÓN 1: Con ScrollToPlugin
        if (gsap.plugins.ScrollToPlugin) {
          gsap.to(window, {
            duration: 1.5,
            scrollTo: { y: targetPosition },
            ease: "power3.inOut",
          })
        } else {
          // OPCIÓN 2: Fallback con JavaScript nativo
          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          })
        }
      }
    })
  })
}

// NEW: Carousel Functionality
function initCarousel() {
  function showSlide(index) {
    // Hide all slides and remove active class
    carouselSlides.forEach((slide) => {
      slide.classList.remove("active")
      gsap.to(slide, { opacity: 0, duration: 0.8, ease: "power2.out" })
    })
    carouselIndicators.forEach((indicator) => indicator.classList.remove("active"))

    // Show the current slide and add active class
    const activeSlide = carouselSlides[index]
    const activeIndicator = carouselIndicators[index]

    activeSlide.classList.add("active")
    gsap.to(activeSlide, { opacity: 1, duration: 0.8, ease: "power2.in" })
    activeIndicator.classList.add("active")

    // Animate content of the active slide
    gsap.fromTo(
      activeSlide.querySelector(".hero-badge"),
      { scale: 0, rotation: 360, opacity: 0 },
      { scale: 1, rotation: 0, opacity: 1, duration: 0.8, ease: "back.out(1.7)", delay: 0.2 },
    )
    gsap.fromTo(
      activeSlide.querySelectorAll(".hero-title .title-line"),
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.4 },
    )
    gsap.fromTo(
      activeSlide.querySelector(".hero-text"),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", delay: 0.8 },
    )
    gsap.fromTo(
      activeSlide.querySelectorAll(".hero-actions > *"),
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "back.out(1.7)", delay: 1 },
    )
    gsap.fromTo(
      activeSlide.querySelectorAll(".hero-stats .stat-item-hero"),
      { scale: 0, rotation: 180, opacity: 0 },
      { scale: 1, rotation: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "back.out(1.7)", delay: 1.2 },
    )
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % carouselSlides.length
    showSlide(currentSlide)
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + carouselSlides.length) % carouselSlides.length
    showSlide(currentSlide)
  }

  function startAutoplay() {
    slideInterval = setInterval(nextSlide, 5000) // Change slide every 5 seconds
  }

  function stopAutoplay() {
    clearInterval(slideInterval)
  }

  // Event Listeners
  carouselNextBtn.addEventListener("click", () => {
    stopAutoplay()
    nextSlide()
    startAutoplay()
  })

  carouselPrevBtn.addEventListener("click", () => {
    stopAutoplay()
    prevSlide()
    startAutoplay()
  })

  carouselIndicators.forEach((indicator) => {
    indicator.addEventListener("click", (e) => {
      const slideIndex = Number.parseInt(e.target.dataset.slide)
      stopAutoplay()
      showSlide(slideIndex)
      currentSlide = slideIndex
      startAutoplay()
    })
  })

  // Pause autoplay on hover
  const heroCarousel = document.querySelector(".hero-carousel")
  heroCarousel.addEventListener("mouseenter", stopAutoplay)
  heroCarousel.addEventListener("mouseleave", startAutoplay)

  // Initial display
  showSlide(currentSlide)
  startAutoplay()
}

// Enhanced GSAP Animations
function initGSAPAnimations() {
  // Fade in elements with enhanced effects
  gsap.utils.toArray(".fade-in").forEach((element) => {
    gsap.fromTo(
      element,
      { y: 80, opacity: 0, scale: 0.9 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse",
        },
      },
    )
  })

  // Enhanced image reveals
  gsap.utils.toArray(".reveal-img").forEach((img) => {
    gsap.fromTo(
      img,
      { scale: 0.7, opacity: 0, rotation: 5 },
      {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 1.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: img,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse",
        },
      },
    )
  })

  // Enhanced service cards animation
  gsap.utils.toArray(".service-card").forEach((card, index) => {
    gsap.fromTo(
      card,
      { y: 100, opacity: 0, rotationY: 25, scale: 0.8 },
      {
        y: 0,
        opacity: 1,
        rotationY: 0,
        scale: 1,
        duration: 1,
        delay: index * 0.15,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse",
        },
      },
    )
  })

  // Enhanced testimonial cards
  gsap.utils.toArray(".testimonial-card").forEach((card, index) => {
    gsap.fromTo(
      card,
      { y: 80, opacity: 0, scale: 0.8, rotation: 3 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.8,
        delay: index * 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse",
        },
      },
    )
  })

  // Enhanced stats animation
  gsap.utils.toArray(".modern-stat").forEach((stat, index) => {
    gsap.fromTo(
      stat,
      { y: 60, opacity: 0, scale: 0.7, rotationY: 15 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        rotationY: 0,
        duration: 0.8,
        delay: index * 0.15,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: stat,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse",
        },
      },
    )
  })

  // Enhanced floating elements
  gsap.utils.toArray(".floating").forEach((element) => {
    gsap.to(element, {
      y: -25,
      rotation: 5,
      duration: 4,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
    })
  })

  // Enhanced marquee animation
  gsap.to(".marquee-content", {
    x: "-100%",
    duration: 30,
    ease: "none",
    repeat: -1,
  })

  // Enhanced parallax particles (removed as hero-particles are gone)
  // gsap.utils.toArray(".hero-particles, .cta-particles").forEach((particles) => {
  //   gsap.to(particles, {
  //     y: -120,
  //     rotation: 360,
  //     duration: 25,
  //     ease: "none",
  //     repeat: -1,
  //     yoyo: true,
  //   })
  // })
}

// Enhanced Counter Animation - FIXED FOR BETTER VISIBILITY
function initCounters() {
  gsap.utils.toArray(".counter").forEach((counter) => {
    const target = Number.parseInt(counter.dataset.target)

    ScrollTrigger.create({
      trigger: counter,
      start: "top 80%",
      onEnter: () => {
        gsap.fromTo(
          counter,
          { textContent: 0 },
          {
            textContent: target,
            duration: 2.5,
            ease: "power2.out",
            snap: { textContent: 1 },
            onUpdate: function () {
              const currentValue = Math.ceil(this.targets()[0].textContent)
              counter.textContent = currentValue

              // Add pulsing effect during counting
              gsap.to(counter, {
                scale: 1.1,
                duration: 0.1,
                yoyo: true,
                repeat: 1,
                ease: "power2.out",
              })
            },
            onComplete: () => {
              // Final emphasis animation
              gsap.to(counter, {
                scale: 1.2,
                duration: 0.3,
                yoyo: true,
                repeat: 1,
                ease: "back.out(1.7)",
              })
            },
          },
        )
      },
    })
  })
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

// Enhanced Parallax Effects
function initParallax() {
  // Hero parallax with rotation (applied to carousel-slides)
  gsap.to(".carousel-slides", {
    yPercent: -60,
    rotation: 2,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero-carousel",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  })

  // Section backgrounds with enhanced effects
  gsap.utils.toArray(".stats-background, .cta-background").forEach((bg) => {
    gsap.to(bg, {
      yPercent: -40,
      scale: 1.1,
      ease: "none",
      scrollTrigger: {
        trigger: bg.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    })
  })

  // Animated shapes parallax (removed as hero-particles are gone)
  // gsap.utils.toArray(".shape").forEach((shape, index) => {
  //   gsap.to(shape, {
  //     yPercent: -30 * (index + 1),
  //     rotation: 360,
  //     ease: "none",
  //     scrollTrigger: {
  //       trigger: ".hero",
  //       start: "top bottom",
  //       end: "bottom top",
  //       scrub: true,
  //     },
  //   })
  // })
}

// Enhanced Animations System
function initEnhancedAnimations() {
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

  // Text reveal animations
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
        },
      },
    )
  })

  // Icon animations
  gsap.utils.toArray(".stat-icon, .service-icon").forEach((icon) => {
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
    })
  })

  // Continuous floating animations for decorative elements (removed as hero-particles are gone)
  // gsap.utils.toArray(".geometric-shape, .dot-pattern").forEach((element, index) => {
  //   gsap.to(element, {
  //     y: 20,
  //     rotation: 360,
  //     duration: 8 + index * 2,
  //     ease: "none",
  //     repeat: -1,
  //     yoyo: true,
  //   })
  // })
}

// NEW: MorphSVG Animation
function initMorphSVGAnimation() {
  const morphSVG = document.querySelector(".morph-svg")
  const morphShape1 = document.getElementById("morphShape1")
  const morphShape2 = document.getElementById("morphShape2")

  if (!morphSVG || !morphShape1 || !morphShape2) return

  // Ensure MorphSVGPlugin is registered
  gsap.registerPlugin(MorphSVGPlugin)

  // Create a timeline for the morph animation
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".about-images", // Trigger when the about-images section enters view
      start: "top center", // Start when top of trigger hits center of viewport
      end: "bottom center", // End when bottom of trigger hits center of viewport
      scrub: 1, // Smoothly scrub the animation based on scroll position
      toggleActions: "play none none reverse", // Play on enter, reverse on leave
    },
  })

  // Animate the morph from shape1 to shape2
  tl.to(morphShape1, {
    duration: 1,
    morphSVG: morphShape2,
    ease: "power1.inOut",
  })
}

// NEW: Subtitle Line Drawing Animation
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
    })

    // Set initial state for the custom property
    gsap.set(subtitle, { "--before-width": "0rem" })
  })
}

// Header scroll effect with enhanced animation
ScrollTrigger.create({
  start: "top -80",
  end: 99999,
  onEnter: () => {
    gsap.to(".header", {
      duration: 0.3,
      y: -10,
      ease: "power2.out",
    })
    gsap.to(".header", {
      duration: 0.3,
      y: 0,
      delay: 0.1,
      ease: "bounce.out",
    })
  },
  toggleClass: { className: "scrolled", targets: ".header" },
})

// Performance optimization
function optimizePerformance() {
  const criticalImages = ["/hero1.jpg", "/hero2.jpg", "/hero3.jpg", "/logo.png"]

  criticalImages.forEach((src) => {
    const link = document.createElement("link")
    link.rel = "preload"
    link.as = "image"
    link.href = src
    document.head.appendChild(link)
  })
}

// Error handling
window.addEventListener("error", (e) => {
  console.error("JavaScript error:", e.error)
})

// Refresh ScrollTrigger on resize
window.addEventListener("resize", () => {
  ScrollTrigger.refresh()
})

// Add loading states for better UX
window.addEventListener("beforeunload", () => {
  document.body.style.opacity = "0.7"
})
