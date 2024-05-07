const btnNext = document.querySelector(".btn-next");
const btnPrevious = document.querySelector(".btn-prev");
const btnGetStarted = document.querySelector(".btn-get-started");
const btnSkip = document.querySelector(".btn-skip");
const carousel = document.querySelector(".guide__carousel");
const slides = carousel.children;
let currentActive = carousel.firstElementChild;
const navIcons = document.querySelector(".nav-icons");
let activeNav = navIcons.firstElementChild;

btnNext.addEventListener("click", () => {
    nextSlide(currentActive);
});

btnPrevious.addEventListener("click", () => {
    prevSlide(currentActive);
});

btnSkip.addEventListener("click", () => {
    closeGuide("close");
})

btnGetStarted.addEventListener("click", () => {
    closeGuide("close");
})

function nextSlide(currentItem) {
    const nextItem = currentItem.nextElementSibling;
    if (nextItem) {
        currentActive = nextItem;
        nextItem.scrollIntoView();
        if (currentActive !== carousel.firstElementChild) {
            btnPrevious.classList.remove("btn--hide");
        }
        if (currentActive === carousel.lastElementChild) {
            btnGetStarted.classList.remove("btn--hide");
            btnNext.classList.add("btn--hide");
        }
    } else {
        return;
    }
};

function prevSlide(currentItem) {
    const prevItem = currentItem.previousElementSibling;
    if (prevItem) {
        currentActive = prevItem;
        prevItem.scrollIntoView();
        if (currentActive === carousel.firstElementChild) {
            btnPrevious.classList.add("btn--hide");
        }
        if (currentActive !== carousel.lastElementChild) {
            btnNext.classList.remove("btn--hide");
            btnGetStarted.classList.add("btn--hide");
        }
    } else {
        return;
    }
};

function closeGuide(event) {
    window.parent.postMessage(event, "https://openspace.celus.io");
    window.parent.postMessage(event, "https://openspace-nightly.celus.co");
    window.parent.postMessage(event, "https://openspace-staging.celus.co");
}

/* 
    Change navigation style when swipe on mobile/tablet
    or click previous/next slide buttons, to represent
    the current active slide
*/
const observerSettings = {
    root: carousel,
    threshold: 0.9
};

let callback = (entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            currentActive = entry.target;
            let prevActiveNav = activeNav;
            activeNav = document.getElementById(`${currentActive.dataset.navref}`);
            activeNav.style.backgroundColor = "#004C97";
            if (prevActiveNav !== activeNav) {
                prevActiveNav.removeAttribute('style');
            }

            /* Buttons behavior (same as in the functions nextSlide/prevSlide) */
            if (currentActive !== carousel.firstElementChild) {
                btnPrevious.classList.remove("btn--hide");
            }
            if (currentActive === carousel.lastElementChild) {
                btnGetStarted.classList.remove("btn--hide");
                btnNext.classList.add("btn--hide");
            }
            if (currentActive === carousel.firstElementChild) {
                btnPrevious.classList.add("btn--hide");
            }
            if (currentActive !== carousel.lastElementChild) {
                btnNext.classList.remove("btn--hide");
                btnGetStarted.classList.add("btn--hide");
            }
        }
    })
};

const observer = new IntersectionObserver(callback, observerSettings);
Array.prototype.forEach.call(slides, (slide) => {
    observer.observe(slide);
});