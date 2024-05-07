const advisorCarousel = {
    panel: document.querySelector('.advisors-carousel__panel'),
    cards: document.querySelector('.advisors-carousel__panel').children,
    firstCard: document.querySelector('.advisors-carousel__panel').firstElementChild,
    lastCard: document.querySelector('.advisors-carousel__panel').lastElementChild,
    announcer: document.getElementById('advisors-carousel__live-region'),
    adv_btnPrevSlide: document.getElementById('advisors-carousel__btn-previous'),
    adv_btnNextSlide: document.getElementById('advisors-carousel__btn-next'),
    isScrollEnd: false,

    /*
        Calculates the slide/card size plus the gap
        so it can scroll properly into view
    */
    getScrollableSize: function () {
        const cardWidth = this.cards[0].getBoundingClientRect().width;
        const carouselGap = getComputedStyle(this.panel).gap;
        const amount = cardWidth + parseFloat(carouselGap);
        return amount;
    },

    /*
        Makes the live region announce
        the card that current has focus
    */
    announceItem(card) {
        this.announcer.textContent = card.dataset.card + " visible now";
    },

    /*
        Hides any cards that are off-screen,
        and only render them when they move
        into view.
    */
    createObserver: function () {
        const observerSettings = {
            root: this.panel,
            threshold: 0.1
        }

        const callback = (entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    entry.target.classList.replace('visible', 'hidden');
                    entry.target.setAttribute("tabindex", "-1");
                } else {
                    entry.target.classList.replace('hidden', 'visible');
                    entry.target.setAttribute("tabindex", "0");
                    advisorCarousel.announceItem(entry.target);
                    if (entry.target === advisorCarousel.lastCard) {
                        advisorCarousel.isScrollEnd = true;
                    } else {
                        advisorCarousel.isScrollEnd = false;
                    }
                }
            });
        }

        let observer = new IntersectionObserver(callback, observerSettings);
        Array.prototype.forEach.call(this.cards, (card) => {
            observer.observe(card);
        });
    }
}

const cardSize = advisorCarousel.getScrollableSize();
/**
 *  Previous slide functionality
 */
advisorCarousel.adv_btnPrevSlide.addEventListener('click', () => {
    advisorCarousel.panel.scrollBy({ left: -cardSize, behavior: "smooth" });
    if (advisorCarousel.panel.scrollLeft === 0) {
        advisorCarousel.panel.scrollTo(advisorCarousel.panel.scrollWidth, 0);
    } else {
        return;
    }
});

/**
 *  Next slide functionality
 */
advisorCarousel.adv_btnNextSlide.addEventListener('click', () => {
    advisorCarousel.panel.scrollBy({ left: cardSize, behavior: "smooth" });
    if (advisorCarousel.isScrollEnd) {
        advisorCarousel.panel.scrollTo(0, 0);
    } else {
        return;
    }
});

advisorCarousel.createObserver();