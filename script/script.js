let currentSlideIndex = 0
const slides = document.querySelectorAll(".slide")
const indicators = document.querySelectorAll(".indicator")

function showSlide(index) {
  slides.forEach((slide) => slide.classList.remove("active"))
  indicators.forEach((indicator) => indicator.classList.remove("active"))

  slides[index].classList.add("active")
  indicators[index].classList.add("active")
}

function changeSlide(direction) {
  currentSlideIndex += direction

  if (currentSlideIndex >= slides.length) {
    currentSlideIndex = 0
  } else if (currentSlideIndex < 0) {
    currentSlideIndex = slides.length - 1
  }

  showSlide(currentSlideIndex)
}

function currentSlide(index) {
  currentSlideIndex = index - 1
  showSlide(currentSlideIndex)
}

setInterval(() => {
  changeSlide(1)
}, 5000)

const audioPlayer = document.getElementById("audioPlayer")
let currentlyPlaying = null

function toggleSong(element, songName) {
  const playIcon = element.querySelector(".photo-overlay i")

  if (currentlyPlaying === songName) {
    audioPlayer.pause()
    currentlyPlaying = null
    playIcon.className = "bi bi-play-circle-fill fs-1 text-primary"
  } else {
    if (currentlyPlaying) {
      const prevElement = document.querySelector(`[onclick*="${currentlyPlaying}"]`)
      if (prevElement) {
        const prevIcon = prevElement.querySelector(".photo-overlay i")
        prevIcon.className = "bi bi-play-circle-fill fs-1 text-primary"
      }
    }

    currentlyPlaying = songName
    playIcon.className = "bi bi-pause-circle-fill fs-1 text-primary"

    element.style.transform = "scale(0.95)"
    element.style.boxShadow = "0 0 30px rgba(245, 158, 11, 0.6)"

    setTimeout(() => {
      element.style.transform = ""
      element.style.boxShadow = ""
    }, 200)
  }
}

function openModal(imageSrc) {
  const modal = document.getElementById("photoModal")
  const modalImage = document.getElementById("modalImage")

  modalImage.src = imageSrc
  modal.style.display = "block"
  document.body.style.overflow = "hidden"
}

function closeModal() {
  const modal = document.getElementById("photoModal")
  modal.style.display = "none"
  document.body.style.overflow = "auto"
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (window.scrollY > 100) {
    navbar.style.background = "linear-gradient(135deg, rgba(15, 15, 35, 0.95), rgba(26, 26, 46, 0.95))"
    navbar.style.backdropFilter = "blur(20px)"
  } else {
    navbar.style.background = "linear-gradient(135deg, var(--bg-dark), var(--bg-card))"
  }
})

let currentAudio = null;
let currentItem = null;

function toggleSong(element) {
  const audioSrc = element.getAttribute("data-audio");

  if (currentAudio && !currentAudio.paused) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    if (currentItem) {
      currentItem.querySelector("i").classList.remove("bi-pause-circle-fill");
      currentItem.querySelector("i").classList.add("bi-play-circle-fill");
    }
  }

  if (!currentAudio || currentAudio.src.indexOf(audioSrc) === -1) {
    currentAudio = new Audio(audioSrc);
    currentAudio.play();

    const icon = element.querySelector("i");
    icon.classList.remove("bi-play-circle-fill");
    icon.classList.add("bi-pause-circle-fill");

    currentItem = element;

    currentAudio.onended = () => {
      icon.classList.remove("bi-pause-circle-fill");
      icon.classList.add("bi-play-circle-fill");
    };
  }
}

