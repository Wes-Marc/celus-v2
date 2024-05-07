document.addEventListener("DOMContentLoaded", function () {
    const innerCircles = document.querySelectorAll(".timeline .item .inner-circle");

    const options = {
        threshold: 0.5,
        rootMargin: "0px 0px -30% 0px",
    };

    function callback(entries) {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            } else {
                entry.target.classList.remove("active");
            }
        });
    }

    const observer = new IntersectionObserver(callback, options);

    for (circle of innerCircles) {
        observer.observe(circle);
    }
});
