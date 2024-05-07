window.addEventListener("load", () => {
    const imagesWithZoom = document.querySelectorAll(".image-with-zoom");

    imagesWithZoom.forEach((imageWithZoom) => {
        let image = imageWithZoom.querySelector(".image");
        let zoom = imageWithZoom.querySelector(".image-zoom");
        let closeButton = zoom.querySelector(".button-close");

        image.addEventListener("click", () => {
            zoom.classList.add("open");
        });

        closeButton.addEventListener("click", () => {
            zoom.classList.remove("open");
        });
    });
});
