const playerButtons = document.querySelectorAll(".video-grid-section .video-toggle");
playerButtons.forEach((button) => {
    button.addEventListener("click", () => {
        let videoId = button.getAttribute("video-id");
        let modal = document.querySelector(`#${videoId}`);

        let closeButton = modal.querySelector(".close-modal");
        let videoPlayer = modal.querySelector(" iframe");

        let openChaptersButton = modal.querySelector(".open-chapters-btn");
        videoPlayer.setAttribute("video-url", videoPlayer.src);

        modal.classList.add("open");
        closeButton.focus();

        closeButton.addEventListener("click", () => {
            modal.classList.remove("open");
            videoPlayer.src = "";

            setTimeout(() => {
                videoPlayer.src = videoPlayer.getAttribute("video-url");
            }, 500);
        });

        if (openChaptersButton) {
            openChaptersButton.addEventListener("click", () => {
                chaptersWrapper.classList.toggle("open");
            });

            timestampButtons.forEach((time) => {
                time.addEventListener("click", () => {
                    let times = parseFloat(time.getAttribute("data-seek-time"));
                    //player.seek(times);
                    chaptersWrapper.classList.toggle("open");
                });
            });
        }
    });
});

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
});
