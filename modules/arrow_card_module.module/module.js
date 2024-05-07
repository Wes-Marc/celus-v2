$(".arrow-without-hover  .fat-arrow").on("mouseenter", function () {
    $(".arrow-without-hover  .outer-text").addClass("hide1");
    $(this).removeClass("hide1");
});
$(".arrow-without-hover  .fat-arrow").on("mouseleave", function () {
    $(".arrow-without-hover  .outer-text").removeClass("hide1");
});
