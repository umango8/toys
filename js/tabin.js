$(document).ready(function () {
  let $indicator = $(".tab-indicator");

  function moveIndicator($btn) {
    if (!$btn.length || !$indicator.length) return;
    $indicator.css({
      left: $btn.position().left + "px",
      width: $btn.outerWidth() + "px",
    });
  }

  // Open a tab from URL hash if present (e.g. topics.html#science-tab)
  var hashTarget = window.location.hash ? window.location.hash.replace("#", "") : "";
  if (hashTarget) {
    var $hashBtn = $('.all-toys-btn[data-target="' + hashTarget + '"]');
    if ($hashBtn.length) {
      $(".all-toys-btn").removeClass("active").attr("aria-selected", "false");
      $hashBtn.addClass("active").attr("aria-selected", "true");
      $(".tab-content").removeClass("active").hide();
      $("#" + hashTarget).show().addClass("active");
    }
  }

  // Initial indicator position (re-run after fonts/images settle)
  moveIndicator($(".all-toys-btn.active"));
  setTimeout(function () {
    moveIndicator($(".all-toys-btn.active"));
  }, 150);

  $(window).on("resize load", function () {
    moveIndicator($(".all-toys-btn.active"));
  });

  $(".all-toys-btn").click(function () {
    var target = $(this).data("target");

    // Switch active button
    $(".all-toys-btn").removeClass("active").attr("aria-selected", "false");
    $(this).addClass("active").attr("aria-selected", "true");

    // Move indicator
    moveIndicator($(this));

    // Show related tab content
    $(".tab-content").removeClass("active").hide();
    $("#" + target)
      .stop(true, true)
      .fadeIn(220)
      .addClass("active");
  });
});
