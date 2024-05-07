$("#table-arrow-hover .fat-arrow").on("mouseenter", function () {
    $("#table-arrow-hover .outer-text").addClass("hide1");
    $(this).addClass("bg-gray");
    $(this).addClass("changed");
    $(this).removeClass("hide1");
});

$("#table-arrow-hover .fat-arrow").on("mouseleave", function () {
    $(".outer-text").removeClass("hide1");
    $(this).removeClass("bg-gray");
    $(this).removeClass("changed");
});

$(document).ready(function () {
    $(".image-popup-vertical-fit").magnificPopup({
        type: "image",
        closeOnContentClick: true,
        mainClass: "mfp-img-mobile",
        image: {
            verticalFit: true,
        },
    });

    $(".image-popup-fit-width").magnificPopup({
        type: "image",
        closeOnContentClick: true,
        image: {
            verticalFit: false,
        },
    });

    $(".image-popup-no-margins").magnificPopup({
        type: "image",
        closeOnContentClick: true,
        closeBtnInside: false,
        fixedContentPos: true,
        mainClass: "mfp-no-margins mfp-with-zoom", // class to remove default margin from left and right side
        image: {
            verticalFit: true,
        },
        zoom: {
            enabled: true,
            duration: 300, // don't foget to change the duration also in CSS
        },
    });
});
