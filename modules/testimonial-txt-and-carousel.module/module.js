const testimonialCarousel = {
    carousel: document.getElementById("cli-testimonial__carousel-panel"),
    slides: document.getElementById("cli-testimonial__carousel-panel").children,
    currentSlide: document.getElementById("cli-testimonial__carousel-panel").firstElementChild,
    announcer: document.getElementById("cli-testimonial__live-region"),
    btn_previous: document.getElementById("cli-testimonial__btn-previous"),
    btn_next: document.getElementById("cli-testimonial__btn-next"),
    carouselIcons: document.getElementsByClassName("icon--lazyload")
};

testimonialCarousel.btn_next.addEventListener("click", () => {
    nextSlide();
});

testimonialCarousel.btn_previous.addEventListener("click", () => {
    previousSlide();
})

function nextSlide() {
    const nextSlide = testimonialCarousel.currentSlide.nextElementSibling;
    if (nextSlide) {
        nextSlide.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    }
}

function previousSlide() {
    const prevSlide = testimonialCarousel.currentSlide.previousElementSibling;
    if (prevSlide) {
        prevSlide.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    }
}

function cliAnnounceSlide(slide) {
    testimonialCarousel.announcer.textContent = slide.getAttribute("aria-label") + " visible now";
}

/**
 *  Cli Testimonial Observer
 *  created so off-screen slides only render
 *  when they scroll into view
 */
const observerSettings = {
    root: testimonialCarousel.carousel,
    threshold: 0.1
};

const callback = (entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            entry.target.classList.replace("cli-testimonial--visible", "cli-testimonial--hidden");
            entry.target.setAttribute('tabindex', '-1');
        } else {
            entry.target.classList.replace("cli-testimonial--hidden", "cli-testimonial--visible");
            testimonialCarousel.currentSlide = entry.target;
            entry.target.setAttribute('tabindex', '0');
            cliAnnounceSlide(entry.target);
        }
    });
}

let observer = new IntersectionObserver(callback, observerSettings);
Array.prototype.forEach.call(testimonialCarousel.slides, (slide) => {
    observer.observe(slide);
});

/**
 * Make svg images load only when it's in the viewport for a lazy loading
 * technique
 */
const iconObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const src = entry.target.getAttribute('data-src');
            entry.target.setAttribute('src', src);
            observer.unobserve(entry.target);
        }
    });
});

Array.prototype.forEach.call(testimonialCarousel.carouselIcons, (icon) => {
    iconObserver.observe(icon);
});