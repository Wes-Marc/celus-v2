window.addEventListener("load", () => {
    const videoPlayButtons = document.querySelectorAll(".full-width-video .video-toggle");

    videoPlayButtons.forEach((button) => {
        button.addEventListener("click", () => {
            let videoId = button.getAttribute("video-id");
            let modal = document.querySelector(`#${videoId}`);
            let closeButton = modal.querySelector(".close-modal");
            let videoPlayer = modal.querySelector(" iframe");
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
        });
    });
});
