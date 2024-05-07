window.addEventListener("load", () => {
    var vidyardAPIScript = document.querySelector("script[src='//play.vidyard.com/v0/api.js'");
    if (!vidyardAPIScript) {
        const head = document.querySelector("head");
        const script = document.createElement("script");
        script.setAttribute("src", "//play.vidyard.com/v0/api.js");
        head.appendChild(script);
    }
});

window.onVidyardAPI = (vidyardEmbed) => {
    vidyardEmbed.api.addReadyListener((_, player) => {
        player.setVolume(0);
        let videoUUID = player.uuid;
        let videoPlayer = document.querySelector("[uuid = " + videoUUID);
        let isPaused = false;
        let observer = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.intersectionRatio != 1 && !isPaused) {
                        player.pause();
                        isPaused = true;
                    } else if (isPaused) {
                        player.play();
                        isPaused = false;
                    }
                });
            },
            { threshold: 0.25 }
        );
        observer.observe(videoPlayer);
    });
};
