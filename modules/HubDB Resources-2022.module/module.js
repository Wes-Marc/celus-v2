window.addEventListener("load", (ev) => {
    const urlParams = new URLSearchParams(window.location.search);
    const type = urlParams.get("type");
    if (type) {
        const bodyOffset = document.body.getBoundingClientRect().top;
        const sectionOffset = document.querySelector(".tags").getBoundingClientRect().top;
        const scrollOfset = sectionOffset - bodyOffset - 100;
        window.scrollTo({ top: scrollOfset, behavior: "smooth" });
    }

    const searchForm = document.querySelector("#search-form");
    searchForm.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const data = new FormData(searchForm);
        const query = data.get("q");
        const location = window.location.href.split("?")[0];
        window.location.href = `${location}?q=${query}`;
    });

    function openModal(id) {
        let modal = document.querySelector(`#${id}`);
        let closeModalButton = modal.querySelector(".close-modal");
        modal.classList.add("open");

        closeModalButton.focus();

        closeModalButton.addEventListener("click", () => {
            modal.classList.remove("open");
        });

        let form = modal.querySelector("form");
        let beforeSubmit = modal.querySelector(".before-submit");
        let afterSubmit = modal.querySelector(".after-submit");
        let resourceUrl = modal.getAttribute("data-resource-url");

        if (form) {
            form.addEventListener("submit", () => {
                beforeSubmit.classList.add("hidden");
                afterSubmit.classList.remove("hidden");
                if (form.checkValidity()) {
                    window.open(resourceUrl, "_blank");
                }
            });
        }
    }

    const openModalButtons = document.querySelectorAll(".resources .open-modal");
    openModalButtons.forEach((button) => {
        let modalID = button.getAttribute("modal-id");
        button.addEventListener("click", () => {
            openModal(modalID);
        });

        button.addEventListener("keyup", (e) => {
            if (e.key == "Enter") {
                openModal(modalID);
            }
        });
    });
});
