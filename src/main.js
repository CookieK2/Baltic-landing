import './style.css'

const menuButton = document.querySelector('#menuButton')
const mobileMenu = document.querySelector('#mobileMenu')

if (menuButton && mobileMenu) {
  menuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden')
  })
}

const heroSlider = document.querySelector('#heroSlider')
const heroDots = document.querySelectorAll('.hero-dot')

const heroSlides = [
  "bg-[url('/images/gym-1.webp')]",
  "bg-[url('/images/gym-2.webp')]",
  "bg-[url('/images/gym-3.webp')]",
]

let activeSlide = 0
let sliderInterval = null

function showSlide(index) {
  if (!heroSlider || heroDots.length === 0) {
    return
  }

  heroSlider.classList.remove(...heroSlides)
  heroSlider.classList.add(heroSlides[index])

  heroDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === index

    dot.classList.toggle('bg-blue-600', isActive)
    dot.classList.toggle('bg-white/60', !isActive)
    dot.classList.toggle('w-6', isActive)
    dot.classList.toggle('w-2', !isActive)

    dot.setAttribute('aria-current', isActive ? 'true' : 'false')
  })

  activeSlide = index
}

function nextSlide() {
  const nextIndex = (activeSlide + 1) % heroSlides.length
  showSlide(nextIndex)
}

function startSlider() {
  sliderInterval = window.setInterval(nextSlide, 10000)
}

function resetSliderTimer() {
  window.clearInterval(sliderInterval)
  startSlider()
}

heroDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const slideIndex = Number(dot.dataset.slide)

    showSlide(slideIndex)
    resetSliderTimer()
  })
})

showSlide(activeSlide)
startSlider()


const reviewText = document.querySelector('#reviewText')
const reviewAuthor = document.querySelector('#reviewAuthor')
const reviewRole = document.querySelector('#reviewRole')
const reviewDots = document.querySelectorAll('.review-dot')

const reviews = [
  {
    text: '"Dzięki treningom w Baltic w końcu ćwiczę regularnie. Harmonogram jest przejrzysty, a trenerzy pomagają dobrać poziom zajęć do moich możliwości."',
    author: 'Amelia Kowalska',
    role: 'uczestniczka zajęć grupowych',
  },
  {
    text: '"Najbardziej cenię małe grupy i indywidualne podejście. Już po kilku tygodniach zauważyłem poprawę kondycji i większą motywację do treningu."',
    author: 'Mateusz Zieliński',
    role: 'trening personalny',
  },
  {
    text: '"Zapisałam się przez formularz, szybko dostałam odpowiedź i propozycję zajęć. Cały proces był prosty, a pierwszy trening bardzo dobrze poprowadzony."',
    author: 'Karolina Wiśniewska',
    role: 'konsultacja startowa',
  },
]

let activeReview = 0
let reviewInterval = null

function showReview(index) {
  if (!reviewText || !reviewAuthor || !reviewRole || reviewDots.length === 0) {
    return
  }

  reviewText.textContent = reviews[index].text
  reviewAuthor.textContent = reviews[index].author
  reviewRole.textContent = reviews[index].role

  reviewDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === index

    dot.classList.toggle('bg-blue-600', isActive)
    dot.classList.toggle('bg-neutral-300', !isActive)
    dot.classList.toggle('w-6', isActive)
    dot.classList.toggle('w-2', !isActive)
    dot.setAttribute('aria-current', isActive ? 'true' : 'false')
  })

  activeReview = index
}

function nextReview() {
  const nextIndex = (activeReview + 1) % reviews.length
  showReview(nextIndex)
}

function startReviewSlider() {
  reviewInterval = window.setInterval(nextReview, 10000)
}

function resetReviewSlider() {
  window.clearInterval(reviewInterval)
  startReviewSlider()
}

reviewDots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const reviewIndex = Number(dot.dataset.review)

    showReview(reviewIndex)
    resetReviewSlider()
  })
})

showReview(activeReview)
startReviewSlider()



const contactForm = document.querySelector('#contactForm')
const formMessage = document.querySelector('#formMessage')

const nameInput = document.querySelector('#name')
const emailInput = document.querySelector('#email')
const phoneInput = document.querySelector('#phone')
const messageInput = document.querySelector('#message')

function showFormMessage(message, type) {
  if (!formMessage) {
    return
  }

  formMessage.textContent = message

  formMessage.className =
    type === 'success'
      ? 'mt-6 rounded border border-green-200 bg-green-50 px-4 py-3 text-center text-sm font-semibold text-green-700'
      : 'mt-6 rounded border border-red-200 bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-700'
}

function setInputError(input) {
  input.classList.remove('border-neutral-300', 'focus:border-blue-600', 'focus:ring-blue-100')
  input.classList.add('border-red-500', 'focus:border-red-500', 'focus:ring-red-100')
}

function clearInputError(input) {
  input.classList.remove('border-red-500', 'focus:border-red-500', 'focus:ring-red-100')
  input.classList.add('border-neutral-300', 'focus:border-blue-600', 'focus:ring-blue-100')
}

function clearAllErrors() {
  const fields = [nameInput, emailInput, phoneInput, messageInput]

  fields.forEach((field) => {
    if (field) {
      clearInputError(field)
    }
  })
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function isValidPhone(phone) {
  return /^[0-9\s+()-]{7,}$/.test(phone)
}

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault()

    clearAllErrors()

    const name = nameInput.value.trim()
    const email = emailInput.value.trim()
    const phone = phoneInput.value.trim()
    const message = messageInput.value.trim()

    if (!name) {
      setInputError(nameInput)
      showFormMessage('Uzupełnij pole: Imię i nazwisko.', 'error')
      nameInput.focus()
      return
    }

    if (!email) {
      setInputError(emailInput)
      showFormMessage('Uzupełnij pole: Adres email.', 'error')
      emailInput.focus()
      return
    }

    if (!isValidEmail(email)) {
      setInputError(emailInput)
      showFormMessage('Podaj poprawny adres email, np. imie@email.pl', 'error')
      emailInput.focus()
      return
    }

    if (!phone) {
      setInputError(phoneInput)
      showFormMessage('Uzupełnij pole: Numer telefonu.', 'error')
      phoneInput.focus()
      return
    }

    if (!isValidPhone(phone)) {
      setInputError(phoneInput)
      showFormMessage('Podaj poprawny numer telefonu.', 'error')
      phoneInput.focus()
      return
    }

    if (!message) {
      setInputError(messageInput)
      showFormMessage('Uzupełnij pole: Twoja wiadomość.', 'error')
      messageInput.focus()
      return
    }

    showFormMessage(
      'Dziękujemy! Twoje zgłoszenie zostało wysłane poprawnie. Skontaktujemy się z Tobą w najbliższym czasie.',
      'success'
    )

    contactForm.reset()
  })

  const formFields = [nameInput, emailInput, phoneInput, messageInput]

  formFields.forEach((field) => {
    if (field) {
      field.addEventListener('input', () => {
        clearInputError(field)
      })
    }
  })
}