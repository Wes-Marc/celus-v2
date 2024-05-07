var hsResultsPage = function (_resultsClass) {
    function buildResultsPage(_instance) {
        var resultTemplate = _instance.querySelector(".search-results-template"),
            resultsSection = _instance.querySelector(".search-results-listing"),
            searchPath = _instance.querySelector(".search-results-pagination").getAttribute("data-search-path"),
            prevLink = _instance.querySelector(".search-results-prev"),
            nextLink = _instance.querySelector(".search-results-next"),
            notFound = _instance.querySelector(".not-found");

        var searchParams = new URLSearchParams(window.location.search.slice(1));

        function getTerm() {
            return searchParams.get("term") || "";
        }

        function getOffset() {
            return parseInt(searchParams.get("offset")) || 0;
        }

        function addResult(title, url, description, featuredImage, tags, language) {
            var newResult = document.importNode(resultTemplate.content, true);

            function isFeaturedImageEnabled() {
                if (newResult.querySelector(".image-wrapper .post-image")) {
                    return true;
                }
            }

            function buildTagUrl(tag) {
                tag = tag.toLowerCase().replace(/ /g, "-");
                return language + "/blog/tag/" + tag;
            }

            newResult.querySelector(".post-content-wrapper .post-title h2").innerHTML = title;
            newResult.querySelector(".post-content-wrapper .post-title").href = url;
            newResult.querySelector(".post-content-wrapper .post-description").innerHTML = description;

            if (typeof featuredImage !== "undefined" && isFeaturedImageEnabled()) {
                let image = newResult.querySelector(".image-wrapper .post-image");
                image.src = featuredImage;
                image.alt = title;
            }

            var tagsList = newResult.querySelector(".post-tags");

            for (let i = 0; i < tags.length; i++) {
                const tag = tags[i];
                let link = document.createElement("a");
                link.setAttribute("class", "post-tag-link");
                link.setAttribute("href", buildTagUrl(tag));
                let text = document.createTextNode(tag);
                link.appendChild(text);
                tagsList.appendChild(link);

                if (i < tags.length - 1) {
                    tagsList.appendChild(document.createTextNode(" / "));
                }
            }

            resultsSection.appendChild(newResult);
        }

        function fillResults(results) {
            results.results.forEach(function (result, i) {
                addResult(
                    result.title,
                    result.url,
                    result.description,
                    result.featuredImageUrl,
                    result.tags,
                    result.language
                );
            });
        }

        function emptyPagination() {
            prevLink.innerHTML = "";
            nextLink.innerHTML = "";
        }

        function emptyResults(searchedTerm) {
            notFound.hidden = false;
            document.querySelector(".search-title").hidden = true;
        }

        function httpRequest(term, offset) {
            var SEARCH_URL = "/_hcms/search?",
                requestUrl = SEARCH_URL + searchParams + "&analytics=true&limit=15",
                request = new XMLHttpRequest();

            request.open("GET", requestUrl, true);
            request.onload = function () {
                if (request.status >= 200 && request.status < 400) {
                    var data = JSON.parse(request.responseText);
                    if (data.total > 0) {
                        fillResults(data);
                        paginate(data);
                    } else {
                        emptyResults(data.searchTerm);
                        emptyPagination();
                    }
                } else {
                    console.error("Server reached, error retrieving results.");
                }
            };
            request.onerror = function () {
                console.error("Could not reach the server.");
            };
            request.send();
        }

        function paginate(results) {
            var limit = 15;
            var numberOfPages = Math.ceil(results.total / limit);
            var currentPage = Math.floor(results.offset / limit) + 1;

            function hasPreviousPage() {
                return currentPage > 1;
            }

            function hasNextPage() {
                return currentPage < numberOfPages;
            }

            function addNumberPageLinks() {
                if (numberOfPages < 2) return;
                var numberLink = document.createElement("a");
                numberLink.classList.add("number-link");
                numberLink.classList.add("link");
                var links = Array(Math.min(3, numberOfPages))
                    .fill()
                    .map((u) => numberLink.cloneNode());

                var firstNumber = Math.max(numberOfPages - 1 - Math.max(numberOfPages - currentPage, 1), 1);

                var linkParams = new URLSearchParams(searchParams.toString());
                links.map((link, index) => {
                    var pageNumber = index + firstNumber;
                    if (pageNumber == currentPage) link.classList.add("active");
                    link.innerHTML = pageNumber;

                    linkParams.set("offset", (pageNumber - 1) * parseInt(limit));
                    link.href = "/" + searchPath + "?" + linkParams;

                    nextLink.parentNode.insertBefore(link, nextLink);
                });
            }

            if (hasPreviousPage()) {
                var prevParams = new URLSearchParams(searchParams.toString());
                prevParams.set("offset", results.offset - parseInt(limit));
                prevLink.href = "/" + searchPath + "?" + prevParams;
            } else {
                prevLink.classList.add("disabled");
            }

            addNumberPageLinks();

            if (hasNextPage()) {
                var nextParams = new URLSearchParams(searchParams.toString());
                nextParams.set("offset", results.offset + parseInt(limit));
                nextLink.href = "/" + searchPath + "?" + nextParams;
            } else {
                nextLink.classList.add("disabled");
            }
        }

        var getResults = (function () {
            if (getTerm()) {
                httpRequest(getTerm(), getOffset());
            } else {
                emptyPagination();
            }
        })();
    }

    (function () {
        var searchResults = document.querySelectorAll(_resultsClass);
        Array.prototype.forEach.call(searchResults, function (el) {
            buildResultsPage(el);
        });
    })();
};

if (document.attachEvent ? document.readyState === "complete" : document.readyState !== "loading") {
    var resultsPages = hsResultsPage("div.search-results");
} else {
    document.addEventListener("DOMContentLoaded", function () {
        var resultsPages = hsResultsPage("div.search-results");
    });
}
