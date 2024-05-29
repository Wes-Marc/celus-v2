document.addEventListener("DOMContentLoaded", function () {
    const languageSwitcher = document.querySelector(".language-switcher");
    const languageButton = document.querySelector(".language-switcher__button");
    const languageOptions = document.getElementById("language-options");

    languageButton.addEventListener("click", function (event) {
        const expanded = this.getAttribute("aria-expanded") === "true";
        this.setAttribute("aria-expanded", !expanded);
        languageOptions.hidden = !languageOptions.hidden;
    });

    languageSwitcher.addEventListener("focusout", function (event) {
        if (!this.contains(event.relatedTarget)) {
            languageButton.setAttribute("aria-expanded", false);
            languageOptions.hidden = true;
        }
    });
});
