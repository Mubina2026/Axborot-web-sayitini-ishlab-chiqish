$(function () {
  let activeCategory = "all";

  function applyFilters() {
    const query = $("#searchInput").val().toLowerCase().trim();
    let visibleCount = 0;

    $("#articlesGrid .card").each(function () {
      const card = $(this);
      const category = card.data("category");
      const text = card.text().toLowerCase();

      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const matchesSearch = text.includes(query);

      if (matchesCategory && matchesSearch) {
        card.show();
        visibleCount++;
      } else {
        card.hide();
      }
    });

    $("#emptyMessage").toggle(visibleCount === 0);
  }

  $(".filter-btn").on("click", function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");
    activeCategory = $(this).data("category");
    applyFilters();
  });

  $("#searchInput").on("input", applyFilters);

  $(document).on("click", ".read-btn", function () {
    const btn = $(this);
    const categoryText = btn.closest(".card").find(".tag").text();

    $("#modalCategory").text(categoryText);
    $("#modalTitle").text(btn.data("title"));
    $("#modalMeta").text(btn.data("meta"));
    $("#modalBody").text(btn.data("body"));
    $("#articleModal").css("display", "flex");
  });

  $("#closeModal").on("click", function () {
    $("#articleModal").hide();
  });

  $("#articleModal").on("click", function (e) {
    if ($(e.target).is("#articleModal")) {
      $(this).hide();
    }
  });
});