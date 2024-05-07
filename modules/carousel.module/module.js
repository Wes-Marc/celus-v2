////////////////////////////////////////////
/* Carousel w/ Image & Carousel w/ Video */
///////////////////////////////////////////
class CardsCarousel {
    constructor(panel, cards, announcer, btnNext, btnPrevious) {
        this.panel = panel;
        this.cards = cards;
        this.announcer = announcer;
        this.btnNext = btnNext;
        this.btnPrevious = btnPrevious;
    };

    /*
        Calculates the slide/card size plus the gap
        so it can scroll properly into view
    */
    getScrollableSize() {
        const cardWidth = this.cards[0].getBoundingClientRect().width;
        const carouselGap = getComputedStyle(this.panel).gap;
        const amount = cardWidth + parseFloat(carouselGap);
        return amount;
    };

    /*
        Makes the live region announce
        the card that current has focus
    */
    announceItem(card) {
        this.announcer.textContent = card.getAttribute("aria-label") + " visible now";
    };

    /*
        Hides any cards that are off-screen,
        and only render them when they move
        into view.
    */
    createObserver() {
        const observerSettings = {
            root: this.panel,
            threshold: 0.1,
        };

        const callback = (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    entry.target.classList.replace("visible", "hidden");
                } else {
                    entry.target.classList.replace("hidden", "visible");
                    this.announceItem(entry.target);
                }
            });
        };

        let observer = new IntersectionObserver(callback, observerSettings);
        Array.prototype.forEach.call(this.cards, (card) => {
            observer.observe(card);
        });
    };

    /**
    * Makes the cta to be labeled by the card's title for better accessibility.
    * Obs. Mutation Observer API is used to make sure we're changing the correct
    * ancor tag, given that hubspot cta's script change the ancor tag in parsing.
    */
    setCardCtaAccLabel() {
        const carouselMutationConfig = { childList: true, subtree: true }

        /**
         * The callback that will execute the set of actions once a mutation occur
        * @param {<MutationRecord>} mutationList List of mutation that occurred
        * @param {MutationObserver} observer The Mutation Observer itself, it's
        * standard and required.
        */
        const carouselMutationCallback = (mutationList, observer) => {
            mutationList.forEach((mutation) => {
                mutation.addedNodes[0].setAttribute("aria-labelledby", getAccSlideTitle(mutation.target));
            });

            /** Stops Mutation Observer from observing */
            carouselMutation.disconnect();
        };

        /**
         * Traverse the current slide to link the proper title to the cta.
         * @param {HTMLElement} target - The span tag wrapper of HB cta where ancor changed
         * @returns {string} Id that is required by aria-labelledby
        */
        function getAccSlideTitle(target) {
            let cardCta = target.parentNode.parentNode;
            let accTitle = cardCta.previousElementSibling.previousElementSibling.firstElementChild;
            return accTitle.id;
        };

        /**
         * Creates an instance of Mutation Observer and pass the callback to be
         * executed when a mutation happens.
        */
        const carouselMutation = new MutationObserver(carouselMutationCallback);

        /**
         * Loops through the cards setting the ctas as the target to be observed by
         * the Mutation Observer.
         */
        Array.prototype.forEach.call(this.cards, (card) => {
            const cardCta = card.querySelector('.card__cta');
            carouselMutation.observe(cardCta, carouselMutationConfig);
        });
    };
};

let cardsWithImg = document.querySelectorAll("section[id*='carousel-img']");

if (cardsWithImg) {
    cardsWithImg.forEach((carousel) => {
        const carousel_img = new CardsCarousel(
            carousel.querySelector("ul[id*='ci__panel'"),
            carousel.querySelector("ul[id*='ci__panel'").children,
            carousel.querySelector("div[id*='ci__live-region'"),
            carousel.querySelector("button[id*='ci__btn-next'"),
            carousel.querySelector("button[id*='ci__btn-previous'")
        );
        
        /* 
            Makes the whole card clicable. When card is clicked it executes the card's link click.
            Mouse down and up events were added to allow user to select the card description if
            he chooses to without executing the click event
        */
        Array.prototype.forEach.call(carousel_img.cards, (card) => {
            let down,
                up,
                link = card.querySelector(".card__link");
            card.onmousedown = () => (down = +new Date());
            card.onmouseup = () => {
                up = +new Date();
                if (up - down < 200) {
                    link.click();
                }
            };
        });
        
        /*
            Cards w/ Image Carousel Controls functionality
        */
        const cardSize = carousel_img.getScrollableSize();
        
        carousel_img.btnNext.addEventListener("click", () => {
            carousel_img.panel.scrollBy({ left: cardSize });
        });
        
        carousel_img.btnPrevious.addEventListener("click", () => {
            carousel_img.panel.scrollBy({ left: -cardSize });
        });
        
        /* Intersection Observer */
        carousel_img.createObserver();
        
        /** 
         * @see {@link CardsCarousel#setCardCtaAccLabel} for implementation
        */
        carousel_img.setCardCtaAccLabel();
    });
};

let cardsWithVideo = document.querySelectorAll("section[id*='carousel-video']");

if (cardsWithVideo) {
    cardsWithVideo.forEach((carousel) => {
        const carousel_video = new CardsCarousel(
            carousel.querySelector("ul[id*='cv__panel'"),
            carousel.querySelector("ul[id*='cv__panel'").children,
            carousel.querySelector("div[id*='cv__live-region'"),
            carousel.querySelector("button[id*='cv__btn-next'"),
            carousel.querySelector("button[id*='cv__btn-previous'")
        );
        
        /* 
            Makes the whole card clicable. When card is clicked it executes the card's link click.
            Mouse down and up events were added to allow user to select the card description if
            he chooses to without executing the click event
        */
        Array.prototype.forEach.call(carousel_video.cards, (card) => {
            let down,
                up,
                link = card.querySelector(".card__link");
            card.onmousedown = () => (down = +new Date());
            card.onmouseup = () => {
                up = +new Date();
                if (up - down < 200) {
                    link.click();
                }
            };
        });
        
        /*
            Cards w/ Video Carousel Controls functionality
        */
        const cardSize = carousel_video.getScrollableSize();
        
        carousel_video.btnNext.addEventListener("click", () => {
            carousel_video.panel.scrollBy({ left: cardSize });
        });
        
        carousel_video.btnPrevious.addEventListener("click", () => {
            carousel_video.panel.scrollBy({ left: -cardSize });
        });
        
        /* Intersection Observer */
        carousel_video.createObserver();
    });
};

//////////////////////////
/* FULL WIDTH CAROUSEL */
//////////////////////////
const fw_carousel = document.querySelector(".fw-carousel");

if (fw_carousel) {
    const fw_carouselPanel = document.querySelector(".fw-carousel__panel");
    const slides = document.querySelectorAll(".slide");
    let currentActiveSlide = fw_carouselPanel.firstElementChild;
    const fw_btnPrevSlide = document.querySelector("#fw__btn-previous");
    const fw_btnNextSlide = document.querySelector("#fw__btn-next");
    const fw_btnNavigation = document.querySelectorAll(".btn-nav");
    const fw_btnPausePlayAnimation = document.getElementById('btn-pausePlayAnimation');
    let currentActiveNav = document.querySelector(".fw-carousel__navigation").firstElementChild;
    const fw_Announcer = document.querySelector(".fw-carousel__live-region");

    function fwAnnounceItem(item) {
        fw_Announcer.textContent = item.getAttribute("aria-label") + " visible now";
    }

    /**
    * Makes the cta to be labeled by the slide's title for better accessibility.
    * Obs. Mutation Observer API is used to make sure we're changing the correct
    * ancor tag, given that hubspot cta's script change the ancor tag in parsing.
    */
    const fwMutationConfig = { childList: true, subtree: true };

    /**
     * The callback that will execute the set of actions once a mutation occur
     * @param {<MutationRecord>} mutationList List of mutation that occurred
     * @param {MutationObserver} observer The Mutation Observer itself, it's
     * standard and required.
     */
    const fwMutationCallback = (mutationList, observer) => {
        mutationList.forEach((mutation) => {
            mutation.addedNodes[0].setAttribute("aria-labelledby", getAccSlideTitle(mutation.target));
        });

        /** Stops Mutation Observer from observing */
        fwMutation.disconnect();
    };
    
    /**
     * Traverse the current slide to link the proper title to the cta.
     * @param {HTMLElement} target - The span tag wrapper of HB cta where ancor changed
     * @returns {string} Id that is required by aria-labelledby
     */
    function getAccSlideTitle(target) {
        let slideCta = target.parentNode.parentNode;
        let accTitle = slideCta.previousElementSibling.previousElementSibling;
        return accTitle.id;
    };

    /**
     * Creates an instance of Mutation Observer and pass the callback to be
     * executed when a mutation happens.
     */
    const fwMutation = new MutationObserver(fwMutationCallback);

    /**
     * Loops through the slides setting the ctas as the target to be observed by
     * the Mutation Observer.
     */
    Array.prototype.forEach.call(slides, (slide) => {
        const cta = slide.querySelector('.slide__cta');
        fwMutation.observe(cta, fwMutationConfig);
    });

    /*
        Full Width Carousel Controls functionality
    */

    /* Button "FW Next Slide" */
    fw_btnNextSlide.addEventListener("click", (e) => {
        nextSlide();
    });

    /* 
        Scroll the active slide by it's siblings
        moving forward
    */
    function nextSlide() {
        const nextSlide = currentActiveSlide.nextElementSibling;
        if (nextSlide) {
            nextSlide.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
            currentActiveSlide = nextSlide;
            nextActiveNav();
        } else {
            currentActiveSlide = fw_carouselPanel.firstElementChild;
            currentActiveSlide.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
            nextActiveNav();
        }
    };

    /* 
        Change the active navigation style
        moving forward
    */
    function nextActiveNav() {
        const nextActiveNav = currentActiveNav.nextElementSibling;
        if (nextActiveNav) {
            nextActiveNav.firstElementChild.ariaCurrent = true;
            currentActiveNav.firstElementChild.ariaCurrent = false;
            currentActiveNav = nextActiveNav;
        } else {
            currentActiveNav.firstElementChild.ariaCurrent = false;
            currentActiveNav = document.querySelector(".fw-carousel__navigation").firstElementChild;
            currentActiveNav.firstElementChild.ariaCurrent = true;
        }
    };

    /* Button "FW Previous Slide" */
    fw_btnPrevSlide.addEventListener("click", (e) => {
        previousSlide();
    });

    /* 
        Scroll the active slide by it's siblings
        moving backward
    */
    function previousSlide() {
        const previousSlide = currentActiveSlide.previousElementSibling;
        if (previousSlide) {
            previousSlide.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
            currentActiveSlide = previousSlide;
            previousActiveNav();
        } else {
            currentActiveSlide = fw_carouselPanel.lastElementChild;
            currentActiveSlide.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
            previousActiveNav();
        }
    };

    /* 
        Change the active navigation style
        moving backward
    */
    function previousActiveNav() {
        const previousActiveNav = currentActiveNav.previousElementSibling;
        if (previousActiveNav) {
            previousActiveNav.firstElementChild.ariaCurrent = true;
            currentActiveNav.firstElementChild.ariaCurrent = false;
            currentActiveNav = previousActiveNav;
        } else {
            currentActiveNav.firstElementChild.ariaCurrent = false;
            currentActiveNav = document.querySelector(".fw-carousel__navigation").lastElementChild;
            currentActiveNav.firstElementChild.ariaCurrent = true;
        }
    };

    /*
        Full Width Carousel Observer
        created so that off-screen slides won't render
        untill they're in view
    */
    const fwObserverSettings = {
        root: fw_carouselPanel,
        threshold: 0.1,
    };

    const fwCallback = (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                entry.target.classList.replace("visible", "hidden");
                let hbCta = entry.target.querySelector(".hs-cta-node");
                hbCta ? hbCta.style.display = "none" : undefined; // Hides hubspot cta
            } else {
                entry.target.classList.replace("hidden", "visible");
                let hbCta = entry.target.querySelector(".hs-cta-node");
                hbCta ? hbCta.style.display = "initial" : undefined;
                fwAnnounceItem(entry.target);
            }
        });
    };

    let fwObserver = new IntersectionObserver(fwCallback, fwObserverSettings);

    slides.forEach((slide) => {
        fwObserver.observe(slide);
    });

    /* 
        Full Width Carousel Navigation
        Change the btn-nav style by setting the clicked
        button's aria-current to true, making it the current
    */
    Array.prototype.forEach.call(fw_btnNavigation, (nav) => {
        nav.addEventListener("click", (e) => {
            changeCurrentNavStyle(nav);
            scrollSlideByNav(nav);
        });
    });

    function changeCurrentNavStyle(nav_btn) {
        const currentNav = document.querySelector('.btn-nav[aria-current="true"]');
        if (nav_btn !== currentNav) {
            nav_btn.setAttribute("aria-current", "true");
            currentNav.setAttribute("aria-current", "false");
        } else {
            return;
        }
    }

    /* 
        When a nav button is clicked, scroll into view
        the slide referenced by the nav's slideRef
        attribute
    */
    function scrollSlideByNav(nav_btn) {
        const currentSlide = document.querySelector('.slide[data-current="true"]');
        const slide = document.getElementById(`${CSS.escape(nav_btn.dataset.slideref)}`);
        slide.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
        if (slide !== currentSlide) {
            slide.dataset.current = true;
            currentSlide.dataset.current = false;
        } else {
            return;
        }
    }

    /* 
        Carousel infinite animation
        animation was created with requestAnimationFrame
        for better performance
    */

    const fwCarouselState = {
        carouselAnimateId: 0,
        lastTimestamp: 0,
        runningAnimation: true
    };

    function carouselAnimate(now) {
        if (now - fwCarouselState.lastTimestamp >= 7000) {
            fwCarouselState.lastTimestamp = now;
            if (fwCarouselState.runningAnimation) {
                nextSlide();
            }
        }
        
        fwCarouselState.carouselAnimateId = requestAnimationFrame(carouselAnimate);
    };

    /* 
        Pause or play the carousel animation on click,
        change the icon between pause and play
    */
    fw_btnPausePlayAnimation.addEventListener("click", function(e) {
        pauseOrPlayAnimation(fwCarouselState);
        this.setAttribute('aria-pressed', !fwCarouselState.runningAnimation);
    });

    function pauseOrPlayAnimation(carouselState) {
        if (carouselState.runningAnimation) {
            carouselState.runningAnimation = false;
            cancelAnimationFrame(carouselState.carouselAnimateId);
            fw_btnPausePlayAnimation.innerHTML = '<svg height="30px" style="enable-background:new 0 0 32 32;" version="1.1" viewBox="0 0 32 32" width="32px" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g id="Layer_1"/><g id="play_x5F_alt"><path d="M16,0C7.164,0,0,7.164,0,16s7.164,16,16,16s16-7.164,16-16S24.836,0,16,0z M10,24V8l16.008,8L10,24z" style="fill:#08a39f;"/></g></svg>'
        } else {
            carouselState.runningAnimation = true;
            carouselState.carouselAnimateId = requestAnimationFrame(carouselAnimate);
            fw_btnPausePlayAnimation.innerHTML = '<svg fill="#08a39f" height="30px" width="30px" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve" stroke="#ffffff"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M256,0C114.617,0,0,114.615,0,256s114.617,256,256,256s256-114.615,256-256S397.383,0,256,0z M224,320 c0,8.836-7.164,16-16,16h-32c-8.836,0-16-7.164-16-16V192c0-8.836,7.164-16,16-16h32c8.836,0,16,7.164,16,16V320z M352,320 c0,8.836-7.164,16-16,16h-32c-8.836,0-16-7.164-16-16V192c0-8.836,7.164-16,16-16h32c8.836,0,16,7.164,16,16V320z"></path></g></svg>';
        }
    };

    /* 
        Pause the animation when anything inside
        the fw_carousel receive focus, and play
        the animation when lose focus if the animation
        wasn't paused by the pause button, for accessibility
    */
    fw_carousel.addEventListener("focusin", function(e) {
        if (e.target !== fw_btnPausePlayAnimation && fw_btnPausePlayAnimation.ariaPressed === 'false') {
            pauseOrPlayAnimation(fwCarouselState);
        }
    });

    fw_carousel.addEventListener("focusout", function(e) {
        if (e.target !== fw_btnPausePlayAnimation && fw_btnPausePlayAnimation.ariaPressed === 'false') {
            pauseOrPlayAnimation(fwCarouselState);
        }
    });

    /* 
        Pause the animation when hovering
        the fw_carousel panel, and play again
        when not hovering if the animation
        wasn't paused by the pause button
    */
    fw_carouselPanel.addEventListener("mouseenter", () => {
        if (fwCarouselState.runningAnimation) {
            pauseOrPlayAnimation(fwCarouselState);
        }
    });

    fw_carouselPanel.addEventListener("mouseleave", () => {
        if (fw_btnPausePlayAnimation.ariaPressed === 'false') {
            pauseOrPlayAnimation(fwCarouselState);
        }
    });

    /* 
        Observer created so that the animation
        stop when the carousel is not visible
        in the viewport, and play when it is visible
    */
    const fwAnimationObserverSettings = {
        root: null,
        threshold: 0.9,
    };

    const forAnimationCallback = (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                if (fw_btnPausePlayAnimation.ariaPressed === 'false') {
                    pauseOrPlayAnimation(fwCarouselState);
                } else {
                    return;
                }
            } else {
                if (fw_btnPausePlayAnimation.ariaPressed === 'false') {
                    fwCarouselState.runningAnimation = false;
                    pauseOrPlayAnimation(fwCarouselState);
                }
            }
        });
    };

    let fwAnimationObserver = new IntersectionObserver(forAnimationCallback, fwAnimationObserverSettings);
    fwAnimationObserver.observe(fw_carousel);
};