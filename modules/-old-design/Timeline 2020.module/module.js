gsap.registerPlugin(ScrollTrigger);

// -------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–-------–
// animate-heading
var animationItem = ".animate-item";
gsap.utils.toArray(animationItem).forEach(function (item, index) {
    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: item,
            toggleActions: "restart reverse restart reverse",
            start: "top center",
        },
    });

    tl.fromTo(
        item,
        {
            css: { color: "#000000" },
        },
        {
            css: { color: "#004c97", duration: 0.6 },
        }
    );
});
var animationPointFill = ".animate-point";
gsap.utils.toArray(animationPointFill).forEach(function (item, index) {
    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: item,
            toggleActions: "restart reverse restart reverse",
            start: "top center",
            toggleClass: "active",
        },
    });
    tl.fromTo(
        item,
        {
            opacity: 1,
        },
        { opacity: 1, duration: 0.3 }
    );
});
