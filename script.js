function initializeSignupPopup() {
  console.log("[v0] Initializing signup popup")
  setTimeout(() => {
    const popup = document.getElementById("signupPopup")
    if (popup) {
      console.log("[v0] Showing popup after 5 seconds")
      popup.classList.add("active")
      popup.style.animation = "fadeInScale 0.4s ease-out"
    }
  }, 5000)
}

function closePopup() {
  const popup = document.getElementById("signupPopup")
  if (popup) {
    popup.style.animation = "fadeOutScale 0.3s ease-in"
    setTimeout(() => {
      popup.classList.remove("active")
      window.location.href = "signin.html"
    }, 300)
  }
}

function openSubtopicModal(subtopicId) {
  const modal = document.getElementById(subtopicId + "-modal")
  if (modal) {
    modal.classList.add("active")
    modal.style.animation = "fadeIn 0.3s ease-out"
    document.body.style.overflow = "hidden"
  }
}

function closeSubtopicModal(subtopicId) {
  const modal = document.getElementById(subtopicId + "-modal")
  if (modal) {
    modal.style.animation = "fadeOut 0.3s ease-in"
    setTimeout(() => {
      modal.classList.remove("active")
      document.body.style.overflow = "auto"
    }, 300)
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initializeSignupPopup()

  // Signup popup functionality
  const popup = document.getElementById("signupPopup")
  if (popup) {
    // Close button redirects to signin
    const closeBtn = popup.querySelector(".close-btn")
    if (closeBtn) {
      closeBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        closePopup()
      })
    }

    // Overlay click redirects to signin
    const overlay = popup.querySelector(".popup-overlay")
    if (overlay) {
      overlay.addEventListener("click", (e) => {
        e.stopPropagation()
        closePopup()
      })
    }

    // Popup content click redirects to signin (except form interactions)
    const popupContent = popup.querySelector(".popup-content")
    if (popupContent) {
      popupContent.addEventListener("click", (e) => {
        if (!e.target.closest("form") && !e.target.closest("input") && !e.target.closest("button[type='submit']")) {
          closePopup()
        }
      })
    }

    // Form submission redirects to signin
    const signupForm = popup.querySelector(".signup-form")
    if (signupForm) {
      signupForm.addEventListener("submit", (e) => {
        e.preventDefault()
        closePopup()
      })
    }
  }

  // Subtopic modals handlers
  const subtopicModals = document.querySelectorAll(".subtopic-modal")

  subtopicModals.forEach((modal) => {
    // Click overlay to close
    const overlay = modal.querySelector(".modal-overlay")
    if (overlay) {
      overlay.addEventListener("click", () => {
        const modalId = modal.id.replace("-modal", "")
        closeSubtopicModal(modalId)
      })
    }

    // Close button handler
    const closeBtn = modal.querySelector(".close-btn")
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        const modalId = modal.id.replace("-modal", "")
        closeSubtopicModal(modalId)
      })
    }
  })

  // Escape key handler for modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      subtopicModals.forEach((modal) => {
        if (modal.classList.contains("active")) {
          const modalId = modal.id.replace("-modal", "")
          closeSubtopicModal(modalId)
        }
      })
    }
  })

  // Hamburger menu handler
  const hamburger = document.querySelector(".hamburger")
  const navMenu = document.querySelector(".nav-menu")
  let menuOpen = false

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      menuOpen = !menuOpen
      if (menuOpen) {
        navMenu.style.display = "flex"
        navMenu.style.flexDirection = "column"
        navMenu.style.position = "absolute"
        navMenu.style.top = "60px"
        navMenu.style.left = "0"
        navMenu.style.right = "0"
        navMenu.style.backgroundColor = "var(--primary-color)"
        navMenu.style.gap = "0"
        navMenu.style.padding = "1rem"
        navMenu.style.animation = "slideDown 0.3s ease-out"
      } else {
        navMenu.style.animation = "slideUp 0.3s ease-in"
        setTimeout(() => {
          navMenu.style.display = "none"
        }, 300)
      }
    })
  }

  // Close mobile menu when clicking on a link
  const navLinks = document.querySelectorAll(".nav-menu a")
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (menuOpen) {
        menuOpen = false
        navMenu.style.animation = "slideUp 0.3s ease-in"
        setTimeout(() => {
          navMenu.style.display = "none"
        }, 300)
      }
    })
  })

  // Scroll animations for topic cards
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeInUp 0.6s ease-out forwards"
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  // Observe subtopic cards
  document.querySelectorAll(".subtopic-card").forEach((card) => {
    card.style.opacity = "0"
    observer.observe(card)
  })
})
