(function () {
  var b = document.getElementById("burger");
  var m = document.getElementById("mnav");
  if (!b || !m) return;
  b.addEventListener("click", function () {
    var open = m.classList.toggle("open");
    b.setAttribute("aria-expanded", open ? "true" : "false");
    b.textContent = open ? "✕" : "☰";
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && m.classList.contains("open")) {
      m.classList.remove("open");
      b.setAttribute("aria-expanded", "false");
      b.textContent = "☰";
    }
  });
})();
