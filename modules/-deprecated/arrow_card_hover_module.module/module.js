$("#arrow-with-hover .fat-arrow").on("mouseenter", function () {
    $("#arrow-with-hover .outer-text").addClass("hide1");
    $(this).addClass("bg-gray");
    $(this).addClass("changed");
    $(this).removeClass("hide1");
});

$("#arrow-with-hover .fat-arrow").on("mouseleave", function () {
    $(".outer-text").removeClass("hide1");
    $(this).removeClass("bg-gray");
    $(this).removeClass("changed");
});
