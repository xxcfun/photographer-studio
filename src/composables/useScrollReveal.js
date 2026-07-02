let observer = null
let scrollBound = false

function isInViewport(el) {
  const rect = el.getBoundingClientRect()
  const vh = window.innerHeight || document.documentElement.clientHeight
  return rect.top < vh * 0.95 && rect.bottom > 0
}

function showElement(el) {
  el.classList.add('reveal-visible')
  el.classList.remove('reveal-hidden')
  observer?.unobserve(el)
}

function checkHiddenElements() {
  document.querySelectorAll('[data-reveal].reveal-hidden').forEach((el) => {
    if (isInViewport(el)) showElement(el)
  })
}

function bindScrollCheck() {
  if (scrollBound) return
  scrollBound = true
  window.addEventListener('scroll', checkHiddenElements, { passive: true })
}

export function initScrollReveal() {
  observer?.disconnect()

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) showElement(entry.target)
      })
    },
    { threshold: 0.05, rootMargin: '0px 0px 8% 0px' }
  )

  document.querySelectorAll('[data-reveal]').forEach((el) => {
    el.classList.remove('reveal-visible', 'reveal-hidden')

    if (isInViewport(el)) {
      showElement(el)
      return
    }

    el.classList.add('reveal-hidden')
    observer.observe(el)
  })

  bindScrollCheck()
  checkHiddenElements()
}
