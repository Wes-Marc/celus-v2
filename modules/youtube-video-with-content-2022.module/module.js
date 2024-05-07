const videoWithContentPlayers = {};

window.addEventListener("load", () => {
    let players = document.querySelectorAll(".celus-video-text .player");

    let youtubeScriptId = "youtube-api";
    let youtubeScript = document.getElementById(youtubeScriptId);

    if (youtubeScript === null) {
        let tag = document.createElement("script");
        let firstScript = document.getElementsByTagName("script")[0];

        tag.src = "https://www.youtube.com/iframe_api";
        tag.id = youtubeScriptId;
        firstScript.parentNode.insertBefore(tag, firstScript);
    }

    window.onYouTubeIframeAPIReady = function () {
        players.forEach((player) => {
            let youtubeId = player.getAttribute("youtube-id").trim();
            let autoplay = player.getAttribute("autoplay-setting").trim();
            let showControls = player.getAttribute("controls-setting").trim() == "true" ? 1 : 0;

            player.src = `https://www.youtube.com/embed/${youtubeId}?enablejsapi=1&controls=${showControls}&modestbranding=1&rel=0&fs=0`;

            let id = player.getAttribute("id");

            function setVideo(id) {
                videoWithContentPlayers[id] = new window.YT.Player(id, {});
                let youtubePlayer = videoWithContentPlayers[id];

                youtubePlayer.addEventListener("onReady", () => {
                    youtubePlayer.pauseVideo();
                    youtubePlayer.mute();

                    if (autoplay == "true") {
                        setObserver(player, id, youtubePlayer);
                    }
                });
            }

            setVideo(id);
        });

        function setObserver(player, id, youtubePlayer) {
            if (videoWithContentPlayers[id]) {
                let isPlaying = false;
                let observer = new IntersectionObserver(
                    (entries, observer) => {
                        entries.forEach((entry) => {
                            if (isPlaying) {
                                youtubePlayer.pauseVideo();
                                isPlaying = false;
                            } else if (!isPlaying && entry.isIntersecting) {
                                youtubePlayer.playVideo();
                                isPlaying = true;
                            }
                        });
                    },
                    { threshold: 0.25 }
                );

                observer.observe(player);
            }
        }
    };
});
