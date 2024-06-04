const navigation = document.getElementById("main-navigation");
const navigationItems = document.getElementsByClassName("has-subnavigation");
const hamburgerBtn = document.querySelector(".hamburger-btn");

/**
 * Iterates over each navigation item to set up event listeners for interaction.
 * @param {HTMLCollection} navigationItems - The list of navigation item elements.
 */
Array.prototype.forEach.call(navigationItems, (item) => {
    /**
     * Adds click event listener to open or close menu fly-out by
     * toggling aria-expanded attribute.
     */
    item.addEventListener("click", function (event) {
        if (event.target.className === "navigation__link") {
            event.preventDefault();
            const expanded = event.target.getAttribute("aria-expanded") === "true";
            event.target.setAttribute("aria-expanded", !expanded);
        }
    });

    /**
     * Adds focusout event listener to close the fly-out menu
     * when focus is lost, for when user is navigation with keyboard.
     */
    item.addEventListener("focusout", function (event) {
        if (!this.contains(event.relatedTarget)) {
            this.firstElementChild.setAttribute("aria-expanded", "false");
        }
    });
});

/**
 * Toggles the menu visibility when hamburger button is clicked on mobile.
 */
hamburgerBtn.onclick = toggleHambugerMenu;

/**
 * Listener to manage focus between hamburger and opened
 * navigation in mobile.
 * (Accessbility - In case user is using keyboard)
 */
hamburgerBtn.addEventListener("focusout", function (event) {
    navigation.querySelector(".navigation__link").focus();
});

/**
 * Keydown event listener for navigation to handle Escape key
 * for closing the menu on mobile.
 * (Accessbility - In case user is using keyboard)
 */
navigation.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("navigation--show")) {
        toggleHambugerMenu();
        hamburgerBtn.focus();
    }
});

/**
 * Listener to manage focus between hamburger and opened
 * navigation in mobile.
 * (Accessbility - In case user is using keyboard)
 */
navigation.addEventListener("focusout", function (event) {
    if (!this.contains(event.relatedTarget)) {
        hamburgerBtn.focus();
    }
});

/**
 * Toggles the menu visibility and accessibility attributes
 * to show or hide the navigation menu on mobile.
 */
function toggleHambugerMenu() {
    const isActive = hamburgerBtn.classList.toggle("hamburger-btn--active");
    navigation.classList.toggle("navigation--show");
    hamburgerBtn.setAttribute("aria-expanded", isActive ? "true" : "false");
}
