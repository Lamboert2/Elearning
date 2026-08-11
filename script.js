// ========================================
// IMAGE SLIDER
// ========================================

const slider = document.querySelector(".slider");

const slides = document.querySelectorAll(".slider img");

const nextBtn = document.getElementById("nextBtn");

const prevBtn = document.getElementById("prevBtn");


// Current image

let currentSlide = 0;


// Number of images

const totalSlides = slides.length;


// Timer

let autoSlide;


// ========================================
// SHOW CURRENT IMAGE
// ========================================

function showSlide() {

    slider.style.transform =
        `translateX(-${currentSlide * 100}%)`;

}


// ========================================
// NEXT IMAGE
// ========================================

function nextSlide() {

    currentSlide++;

    // If we reach image 8,
    // go back to image 1

    if (currentSlide >= totalSlides) {

        currentSlide = 0;

    }

    showSlide();

}


// ========================================
// PREVIOUS IMAGE
// ========================================

function previousSlide() {

    currentSlide--;

    // If we are at image 1
    // go to image 8

    if (currentSlide < 0) {

        currentSlide = totalSlides - 1;

    }

    showSlide();

}


// ========================================
// START AUTOMATIC SLIDER
// ========================================

function startSlider() {
    // Prevent multiple timers
    clearInterval(autoSlide);

    autoSlide = setInterval(nextSlide, 5000);
}
// ========================================
// STOP AUTOMATIC SLIDER
// ========================================

function pauseSlider() {

    clearInterval(autoSlide);

}


// ========================================
// NEXT BUTTON
// ========================================

nextBtn.addEventListener("click", function () {

    nextSlide();

    // Restart the 3 second timer

    startSlider();

});


// ========================================
// PREVIOUS BUTTON
// ========================================

prevBtn.addEventListener("click", function () {

    previousSlide();

    // Restart the 3 second timer

    startSlider();

});


// ========================================
// PLAY BUTTON
// ========================================

document
    .getElementById("playBtn")
    .addEventListener("click", function () {

        startSlider();

    });


// ========================================
// PAUSE BUTTON
// ========================================

document
    .getElementById("pauseBtn")
    .addEventListener("click", function () {

        pauseSlider();

    });


// ========================================
// STOP BUTTON
// ========================================

document
    .getElementById("stopBtn")
    .addEventListener("click", function () {

        pauseSlider();

        currentSlide = 0;

        showSlide();

    });
// ================= BACK TO TOP =================

const backToTop = document.getElementById("backToTop");

// Show button when user scrolls down
window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

// Scroll to top when clicked
backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ================= HELP BUTTON =================

const helpBtn = document.getElementById("helpBtn");

helpBtn.addEventListener("click", function () {

    alert("How can we help you?\n\nPlease contact Rwanda Polytechnic support.");

});

// ========================================
// START SLIDER AUTOMATICALLY
// ========================================

startSlider();