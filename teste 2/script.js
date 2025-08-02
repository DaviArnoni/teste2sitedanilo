// Mobile Menu Toggle
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger")
  const mobileMenu = document.querySelector(".mobile-menu")

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      mobileMenu.classList.toggle("active")
      hamburger.classList.toggle("active")
    })
  }

  // Close mobile menu when clicking on links
  const mobileLinks = document.querySelectorAll(".mobile-link")
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active")
      hamburger.classList.remove("active")
    })
  })

  // Scroll Animation
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate")
      }
    })
  }, observerOptions)

  // Observe all fade-in elements
  const fadeElements = document.querySelectorAll(".fade-in")
  fadeElements.forEach((element) => {
    observer.observe(element)
  })

  // Smooth scroll for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]')
  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href").substring(1)
      const targetElement = document.getElementById(targetId)

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Contact buttons functionality
  const contactButtons = document.querySelectorAll(".btn-primary, .btn-secondary")
  contactButtons.forEach((button) => {
    if (button.textContent.includes("Falar")) {
      button.addEventListener("click", () => {
        // WhatsApp link
        const whatsappNumber = "5511999999999"
        const message = "Olá! Gostaria de saber mais sobre os serviços da jackADS."
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
        window.open(whatsappUrl, "_blank")
      })
    }
  })

  // Package proposal buttons
  const proposalButtons = document.querySelectorAll(".btn-package")
  proposalButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const packageCard = this.closest(".package-card")
      const packageName = packageCard.querySelector("h3").textContent
      const packagePrice = packageCard.querySelector(".price").textContent

      const whatsappNumber = "5511999999999"
      const message = `Olá! Tenho interesse no pacote ${packageName} (${packagePrice}/mês). Gostaria de receber uma proposta personalizada.`
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, "_blank")
    })
  })

  // Add loading animation to buttons
  const allButtons = document.querySelectorAll("button, .btn-hero, .btn-secondary, .btn-outline")
  allButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Add loading state
      const originalText = this.innerHTML
      this.style.opacity = "0.7"
      this.style.pointerEvents = "none"

      // Reset after 2 seconds
      setTimeout(() => {
        this.innerHTML = originalText
        this.style.opacity = "1"
        this.style.pointerEvents = "auto"
      }, 2000)
    })
  })

  // Navbar scroll effect
  let lastScrollTop = 0
  const navbar = document.querySelector(".navbar")

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop

    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scrolling down
      navbar.style.transform = "translateY(-100%)"
    } else {
      // Scrolling up
      navbar.style.transform = "translateY(0)"
    }

    lastScrollTop = scrollTop
  })

  // Add transition to navbar
  navbar.style.transition = "transform 0.3s ease-in-out"
})

// Form validation (if forms are added later)
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

function validatePhone(phone) {
  const re = /^[+]?[1-9][\d]{0,15}$/
  return re.test(phone.replace(/\s/g, ""))
}

// Utility functions
function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Analytics tracking (placeholder)
function trackEvent(eventName, properties = {}) {
  // Google Analytics or other tracking service
  console.log("Event tracked:", eventName, properties)
}

// Performance optimization
function lazyLoadImages() {
  const images = document.querySelectorAll("img[data-src]")
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.classList.remove("lazy")
        imageObserver.unobserve(img)
      }
    })
  })

  images.forEach((img) => imageObserver.observe(img))
}

// Initialize lazy loading when DOM is ready
document.addEventListener("DOMContentLoaded", lazyLoadImages)
