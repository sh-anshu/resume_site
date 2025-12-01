// script.js

// Smooth scroll to top using plain JavaScript
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// jQuery section highlighter
// Requires jQuery in each HTML file
$(document).ready(function () {
    $(".btn-highlight").on("click", function () {
        // Remove old highlights
        $(".card").removeClass("highlight");

        // Add highlight to the current card
        $(this).closest(".card").addClass("highlight");
    });
});
