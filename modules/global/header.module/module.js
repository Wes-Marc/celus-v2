const navigation = document.getElementById('main-navigation');
const navigationItems = document.getElementsByClassName('has-subnavigation');
const languageSwitcher = document.querySelector('.language-switcher');
const hamburgerBtn = document.querySelector('.hamburger-btn');

/**
 * Iterates over each navigation item to set up event listeners for interaction.
 * @param {HTMLCollection} navigationItems - The list of navigation item elements.
 */
Array.prototype.forEach.call(navigationItems, item => {

    /** @type {number} timer - Holds the timeout ID for the delayedaction of closing fly-outs. */
    let timer;

    /**
     * Adds click event listener to open or close menu fly-out by
     * toggling aria-expanded attribute.
     */
    item.querySelector('a').addEventListener('click', function(event) {
        const expanded = this.ariaExpanded === 'true';
        this.setAttribute('aria-expanded', !expanded);
        event.preventDefault();
    });

    /**
     * Adds mouseover event listener to open the fly-out menu
     * when mouse hover over top links.
     */
    item.addEventListener('mouseenter', function(event) {
        clearTimeout(timer);
        this.firstElementChild.setAttribute('aria-expanded', 'true');
    });

    /**
     * Adds mouseout event listener to close the fly-out menu after a delay
     * when mouse hover outside or to a different item.
     */
    item.addEventListener('mouseleave', function(event) {
        timer = setTimeout(() => {
            this.firstElementChild.setAttribute('aria-expanded', 'false');
        }, 1000);
    });

    /**
     * Adds focusout event listener to close the fly-out menu
     * when focus is lost, for when user is navigation with keyboard.
     */
    item.addEventListener('focusout', function(event) {
        if (!this.contains(event.relatedTarget)) {
            this.firstElementChild.setAttribute('aria-expanded', 'false');
        }
    });
});

/**
 * Toggles the menu visibility when hamburger button is clicked on mobile.
 */
hamburgerBtn.onclick = toggleHambugerMenu;

/**
 * Focusout event listener for the language switcher to manage focus.
 * Because the menu is full width on mobile, the focus goes back to
 * the button to close the menu.
 */
languageSwitcher.addEventListener('focusout', function(event) {
    if (!this.contains(event.relatedTarget)) {
        hamburgerBtn.focus();
    };
});

/**
 * Keydown event listener for navigation to handle Escape key
 * for closing the menu on mobile.
 * (Accessbility - In case user is using keyboard)
 */
navigation.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigation.classList.contains('navigation--show')) {
        toggleHambugerMenu();
        hamburgerBtn.focus();
    };
});

/**
 * Toggles the menu visibility and accessibility attributes
 * to show or hide the navigation menu on mobile.
 */
function toggleHambugerMenu() {
    const isActive = hamburgerBtn.classList.toggle('hamburger-btn--active');
    navigation.classList.toggle('navigation--show');
    languageSwitcher.classList.toggle('language-switcher--show');
    hamburgerBtn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
};