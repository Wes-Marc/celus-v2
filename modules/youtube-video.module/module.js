const playerButtons = document.querySelectorAll(".celus-video_module .video-toggle");
let videoPlayers = {};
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
                    videoPlayers[modalID] = new window.YT.Player(modalID, {
                        videoId: videoID,
                        playerVars: {
                            autoplay: 1,
                            color: "white",
                        },
                    });
                }

                if (openPlayerVideo.tagName == "IFRAME") {
                    videoPlayers[modalID].playVideo();
                } else if (apiReady) {
                    if (!YT.loaded) {
                        window.onYouTubeIframeAPIReady = function () {
                            setVideo(modalID, videoID);
                        };
                    } else {
                        setVideo(modalID, videoID);
                    }
                }

                closeButton.addEventListener("click", (e) => {
                    if (!e.target.classList.contains("open-chapters-btn") && !e.target.classList.contains("chapter")) {
                        videoPlayers[modalID].pauseVideo();
                    }

                    modal.classList.remove("open");
                });
            }, 50);
        });
    });
});
