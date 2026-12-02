const menuButton = document.querySelector('.menu-toggle')
const menuLabel = menuButton?.querySelector('.sr-only')
const navigation = document.querySelector('.nav-links')
const currentYear = document.querySelector('#current-year')

if (currentYear) currentYear.textContent = new Date().getFullYear()

const sectionLinks = document.querySelectorAll('.nav-links a[href^="#"]')
const sections = document.querySelectorAll('main section[id]')

const setActiveSection = (sectionId) => {
  sectionLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${sectionId}`)
  })
}

menuButton?.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open')
  menuButton.setAttribute('aria-expanded', String(isOpen))
  if (menuLabel) menuLabel.textContent = isOpen ? 'Cerrar menú' : 'Abrir menú'
})

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    const targetId = link.getAttribute('href')?.slice(1)
    if (targetId) setActiveSection(targetId)
    navigation.classList.remove('is-open')
    menuButton?.setAttribute('aria-expanded', 'false')
    if (menuLabel) menuLabel.textContent = 'Abrir menú'
  })
})

const updateActiveSection = () => {
  const activeLine = window.scrollY + window.innerHeight * 0.35
  const isAtPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  const passedSections = [...sections].filter((section) => {
    const sectionTop = section.getBoundingClientRect().top + window.scrollY
    return sectionTop <= activeLine
  })
  const currentSection = isAtPageBottom
    ? sections[sections.length - 1]
    : passedSections[passedSections.length - 1]

  if (currentSection) setActiveSection(currentSection.id)
}

let scrollUpdateScheduled = false
window.addEventListener('scroll', () => {
  if (scrollUpdateScheduled) return

  scrollUpdateScheduled = true
  window.requestAnimationFrame(() => {
    updateActiveSection()
    scrollUpdateScheduled = false
  })
}, { passive: true })

updateActiveSection()

