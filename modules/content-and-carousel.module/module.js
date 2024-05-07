class Carousel {
    panel;
    slides;
    captionContainer;
    btnNextSlide;
    btnPreviousSlide;
    navigation;
    currentSlide;
    currentTab;
    isMobileOrTablet = false;

    constructor(carouselId) {
        this.carouselId = carouselId;
        this.init();
    };

    init() {
        this.panel = document.querySelector(`#${this.carouselId} .content-carousel__panel`);
        this.slides = this.panel.children;
        this.captionContainer = document.querySelector(`#${this.carouselId} .content-carousel__slide-caption`);
        this.btnNextSlide = document.querySelector(`#${this.carouselId} button[aria-label="Next slide"]`);
        this.btnPreviousSlide = document.querySelector(`#${this.carouselId} button[aria-label="Previous slide"]`);
        this.navigation = document.querySelector(`#${this.carouselId} .content-carousel__carousel-navigation`);
        this.currentSlide = this.slides[0];
        this.currentTab = this.navigation.firstElementChild;
        this.setObserver(this.panel);
        this.detectTouch();
        this.setNextSlideClick();
        this.setPreviousSlideClick();
        this.setNavigationByKeyboard();
        this.setNavigationClick();
    };

    /**
     * Retrieves the rich text data saved in the slide's dataset
     * and render it in the caption container.
     */
    showSlideCaption() {
        this.captionContainer.innerHTML = this.currentSlide.dataset.caption;
    };

    nextSlide() {
        const nextSlide = this.currentSlide.nextElementSibling || this.panel.firstElementChild;
        nextSlide.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    
        this.currentSlide = nextSlide;
    };

    previousSlide() {
        const previousSlide = this.currentSlide.previousElementSibling || this.panel.lastElementChild;
        previousSlide.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
        
        this.currentSlide = previousSlide;
    };

    /**
     * Sets the attributes for a tab element to control its state.
     * @param {HTMLElement} tab - The tab element to set attributes on.
     * @param {boolean} selected - Whether the tab is selected or not.
     */
    setTabAttributes(tab, selected) {
        tab.setAttribute('aria-selected', `${selected}`);
        tab.tabIndex = selected ? 0 : -1;
    };

    nextTab() {
        const getNextTab = (tab) => tab.nextElementSibling || this.navigation.firstElementChild;
    
        const nextTab = getNextTab(this.currentTab);
    
        this.setTabAttributes(this.currentTab, false);
        this.setTabAttributes(nextTab, true);
    
        this.currentTab = nextTab;
    };

    previousTab() {
        const getPreviousTab = (tab) => tab.previousElementSibling || this.navigation.lastElementChild;
    
        const previousTab = getPreviousTab(this.currentTab);
    
        this.setTabAttributes(this.currentTab, false);
        this.setTabAttributes(previousTab, true);
    
        this.currentTab = previousTab;
    };

    /**
     * Detects if the user is using the website via touchscreen
     */
    detectTouch() {
        window.addEventListener('touchstart', () => {
            this.isMobileOrTablet = true;
        }, { once: true });
    };

    /**
     * On mobile/tablet, when the user swipe the slide instead of clicking
     * the controls or navigation, changes the current tab and the current
     * slide.
     * @param {HTMLElement} slideToView - The slide that is being swiped.
     */
    onSlideSwipe(slideToView) {
        if (this.isMobileOrTablet) {
            this.currentSlide = slideToView;
            this.setTabAttributes(this.currentTab, false);
            const newTab = document.querySelector(`#${this.carouselId} button[aria-controls=${slideToView.id}]`);
            this.setTabAttributes(newTab, true);
            this.currentTab = newTab;
        } else {
            return;
        }
    };

    /**
     * Click event to move to next slide also changing the navigation
     */
    setNextSlideClick() {
        this.btnNextSlide.addEventListener('click', () => {
            this.nextSlide();
            this.nextTab();
        });
    };

    /**
     * Click event to move to previous slide also changing the navigation
     */
    setPreviousSlideClick() {
        this.btnPreviousSlide.addEventListener('click', () => {
            this.previousSlide();
            this.previousTab();
        });
    };

    /**
     * Events to control the carousel navigation through the keyboard for better
     * accessibility.
     */
    setNavigationByKeyboard() {
        this.navigation.addEventListener('keydown', (event) => {
            let flag = false;
    
            if (event.key === 'ArrowRight') {
                this.nextTab();
                this.currentTab.focus();
                this.nextSlide();
                flag = true;
            } else if (event.key === 'ArrowLeft') {
                this.previousTab();
                this.currentTab.focus();
                this.previousSlide();
                flag = true;
            } else {
                return;
            }
    
            if (flag) {
                event.stopPropagation();
                event.preventDefault();
            }
        });
    }
    
    /**
     * Event listener for click events on the carousel navigation.
     */
    setNavigationClick() {
        this.navigation.addEventListener('click', (event) => {
            this.setTabAttributes(this.currentTab, false);
            /**
             * Update the current active tab based on the clicked button.
             * (closest method is used in case the click comes from the span icon inside)
             */
            this.currentTab = event.target.closest('button');
            this.setTabAttributes(this.currentTab, true);
    
            const slideToView = document.getElementById(this.currentTab.getAttribute('aria-controls'));
            slideToView.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    
            this.currentSlide = slideToView;
        });
    }

    /**
    * Create a IntersectionObserver to monitor the panel that contains the slides
    * in order to render only the visible slide, not rendering non-visible ones.
    * @param {HTMLElement} container - The container element for the slides.
    */
    setObserver(container) {
        let options = {
            root: container,
            threshold: 0.1
        }
    
        const callback = (entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    entry.target.classList.add('content-carousel__slide--hidden');
                } else {
                    entry.target.classList.remove('content-carousel__slide--hidden');
                    this.onSlideSwipe(entry.target);
                    this.showSlideCaption(entry.target);
                }
            });
        }
    
        let observer = new IntersectionObserver(callback, options);
        Array.prototype.forEach.call(container.children, child => {
            observer.observe(child);
        });
    };

};

const carouselsOnPage = document.querySelectorAll('section[id^="content-carousel"]');

/**
 * Creates a new carousel for every instance of the
 * Content & Carousel module on the page
 */
carouselsOnPage.forEach(carousel => {
    new Carousel(carousel.id);
});