class SearchInputListener {
    constructor(searchForm, categories, categorySelectors) {
        this.searchForm = searchForm;
        this.categories = categories;
        this.categorySelectors = categorySelectors;
        this.searchQueryTag = categories.querySelector("#search-query");
        this.cards = Array.from(categories.querySelectorAll(".question-card"));
        this.input = searchForm.querySelector("input");
        this.searchButton = searchForm.querySelector("button");
        this.isSearching = false;
    }

    listen() {
        this.searchForm.addEventListener("submit", (ev) => {
            ev.preventDefault();
        });

        this.searchButton.addEventListener("click", (ev) => {
            ev.preventDefault();
            if (this.isSearching) {
                this.clear();
            }
        });

        this.input.addEventListener("keyup", (ev) => {
            if (!this.input.value) {
                this.clear();
            } else {
                this.search(ev.target.value);
            }
        });

        this.categorySelectors.forEach((el) =>
            el.addEventListener("click", (ev) => {
                this.clear();
            })
        );
    }

    search(query) {
        this.isSearching = true;
        this.searchQueryTag.innerHTML = query;
        query = query.toLowerCase();
        this.searchForm.classList.add("active");
        this.categories.classList.add("searching");

        let foundResults = false;
        for (let card of this.cards) {
            const question = card.querySelector(".question-text").innerHTML.toLowerCase();
            if (question.includes(query)) {
                card.classList.add("visible");
                foundResults = true;
            } else {
                card.classList.remove("visible");
            }
        }

        if (foundResults) {
            this.categories.classList.remove("no-results");
        } else {
            this.categories.classList.add("no-results");
        }
    }

    clear() {
        for (let card of this.cards) {
            card.classList.add("visible");
        }

        this.isSearching = false;
        this.searchForm.classList.remove("active");
        this.categories.classList.remove("searching");
        this.categories.classList.remove("no-results");
        this.input.value = "";
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".question-card");
    cards.forEach((card) => {
        card.querySelector(".question").addEventListener("click", function () {
            card.classList.toggle("active");
        });
    });

    const searchForm = document.querySelector("#search");
    const categories = document.querySelector(".categories");
    const categorySelectors = document.querySelectorAll(".type-selector .selector");
    const inputListener = new SearchInputListener(searchForm, categories, categorySelectors);
    inputListener.listen();
});
