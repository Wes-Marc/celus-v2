const playerButtons = document.querySelectorAll(".video-grid-section .video-toggle");
let videoGridPlayers = {};
let apiReady = false;

window.addEventListener("load", () => {
    let youtubeScriptId = "youtube-api";
    let youtubeScript = document.getElementById(youtubeScriptId);

    if (youtubeScript === null) {
        let tag = document.createElement("script");
        let firstScript = document.getElementsByTagName("script")[0];

        tag.src = "https://www.youtube.com/iframe_api";
        tag.id = youtubeScriptId;
        firstScript.parentNode.insertBefore(tag, firstScript);
        apiReady = true;
    } else {
        apiReady = true;
    }

    playerButtons.forEach((button) => {
        button.addEventListener("click", () => {
            setTimeout(() => {
                let videoModalId = button.getAttribute("video-id");
                let modal = document.querySelector(`#${videoModalId}`);
                let closeButton = modal.querySelector(".close-modal");
                let openPlayerVideo = modal.querySelector(".player");

                let modalID = openPlayerVideo.getAttribute("id");
                let videoID = openPlayerVideo.getAttribute("youtube-id").trim();

                modal.classList.add("open");
                closeButton.focus();

                function setVideo(modalID, videoID) {
                    videoGridPlayers[modalID] = new window.YT.Player(modalID, {
                        videoId: videoID,
                        playerVars: {
                            autoplay: 1,
                            color: "white",
                        },
                    });
                }

                if (openPlayerVideo.tagName == "IFRAME") {
                    videoGridPlayers[modalID].playVideo();
                } else if (apiReady) {
                    if (!apiReady && !YT.loaded) {
                        window.onYouTubeIframeAPIReady = function () {
                            setVideo(modalID, videoID);
                        };
                    } else {
                        setVideo(modalID, videoID);
                    }
                }

                let chaptersWrapper = modal.querySelector(".chapters-wrapper");
                let openChaptersButton = modal.querySelector(" .open-chapters-btn");
                let timestampButtons = modal.querySelectorAll(" .chapter");

                if (openChaptersButton) {
                    if (!openChaptersButton.getAttribute("listener")) {
                        openChaptersButton.addEventListener("click", () => {
                            chaptersWrapper.classList.toggle("open");
                            openChaptersButton.setAttribute("listener", "true");
                        });
                    }

                    timestampButtons.forEach((time) => {
                        time.addEventListener("click", () => {
                            let times = parseFloat(time.getAttribute("data-seek-time"));
                            videoGridPlayers[modalID].seekTo(times, true);
                            chaptersWrapper.classList.toggle("open");
                            videoGridPlayers[modalID].playVideo();
                        });
                    });
                }

                closeButton.addEventListener("click", (e) => {
                    if (!e.target.classList.contains("open-chapters-btn") && !e.target.classList.contains("chapter")) {
                        videoGridPlayers[modalID].pauseVideo();
                    }
                    modal.classList.remove("open");
                    videoGridPlayers[modalID].pauseVideo();
                });
            }, 50);
        });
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
        const query = data.get("query");
        const location = window.location.href.split("?")[0];
        window.location.href = `${location}?q=${query}`;
    });
});
