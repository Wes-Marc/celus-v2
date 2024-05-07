document.addEventListener("DOMContentLoaded", () => {
    //Menu Toggling
    const toggle = document.querySelector("#menu-toggle");
    const menu = document.querySelector("#mobile-menu");
    const header = document.querySelector(".header");
    const menuWrapper = document.querySelector(".header .content-wrapper.header-content");
    toggle.addEventListener("click", () => {
        toggle.classList.toggle("active");
        menu.classList.toggle("active");
        header.classList.toggle("menu-active");
    });

    //Collapse Toggling
    const collapsibles = document.querySelectorAll(".header .collapsible");
    collapsibles.forEach((collapsible) => {
        const toggleButton = collapsible.querySelector(".toggle");

        const toggleOnMobile = (ev) => {
            ev.preventDefault();
            ev.stopPropagation();

            if (screen.width >= 1200) {
                const activeCollapsibles = document.querySelectorAll(".header .collapsible.active");
                activeCollapsibles.forEach((activeCollapsible) => {
                    if (activeCollapsible !== collapsible) activeCollapsible.classList.remove("active");
                });
            }

            collapsible.classList.toggle("active");
        };

        const activateOnDesktop = (ev) => {
            if (screen.width < 1200) return;

            collapsible.classList.add("active");
            menu.classList.add("open");
            menuWrapper.classList.add("open");

            const activeCollapsibles = document.querySelectorAll(".header .collapsible.active");
            activeCollapsibles.forEach((activeCollapsible) => {
                if (activeCollapsible !== collapsible) activeCollapsible.classList.remove("active");
            });
        };

        /*Runs when the mouse leaves the collapsible. 
        Tries to auto-close after a delay.
        Desktop-only.*/
        const disable = () => {
            if (screen.width < 1200) return;

            collapsible.shouldClose = true;
            setTimeout(() => {
                if (collapsible.shouldClose) {
                    collapsible.classList.remove("active");

                    if (!checkOpen()) {
                        menu.classList.remove("open");
                        menuWrapper.classList.remove("open");
                    }
                }
            }, 500);
        };

        /*Runs when the mouse enters the collapsible. 
        Prevents auto-closing. Desktop only. */
        const preventClose = () => {
            if (screen.width < 1200) return;

            collapsible.shouldClose = false;
        };

        const checkOpen = () => {
            return document.querySelectorAll(".header .collapsible.active").length;
        };

        collapsible.addEventListener("mouseover", activateOnDesktop);

        toggleButton.addEventListener("click", toggleOnMobile);

        collapsible.parentNode.addEventListener("mouseleave", disable);
        collapsible.parentNode.addEventListener("mouseover", preventClose);

        window.addEventListener("resize", () => {
            const activeCollapsibles = document.querySelectorAll(".header .collapsible.active");
            activeCollapsibles.forEach((activeCollapsible) => {
                activeCollapsible.classList.remove("active");
            });
        });
    });
});
