document.addEventListener("DOMContentLoaded", function () {
  const topNav = document.querySelector(".scds-header");
  const sidebar = document.querySelector(".side-bar");

  if (!topNav || !sidebar) return;

  function updateSidebarPosition() {
    const navHeight = topNav.getBoundingClientRect().height;
    const navBottom = topNav.getBoundingClientRect().bottom;

    sidebar.style.top = Math.max(0, navBottom) + "px";
    sidebar.style.height =
      "calc(100vh - " + Math.max(0, navBottom) + "px)";
  }

  window.addEventListener("scroll", updateSidebarPosition);
  window.addEventListener("resize", updateSidebarPosition);

  updateSidebarPosition();
});

// ---- temporary debug box: paste below this line ----
window.addEventListener("load", function () {
  setTimeout(function () {
    var n = document.getElementById("site-nav");
    var r = n.getBoundingClientRect();
    var d = document.createElement("div");
    d.style.cssText = "position:fixed;bottom:0;right:0;background:#ff0;color:#000;padding:6px;z-index:9999;font:12px monospace";
    d.textContent = "scrollTop " + Math.round(n.scrollTop) +
      " | max " + (n.scrollHeight - n.clientHeight) +
      " | nav bottom " + Math.round(r.bottom) +
      " | window " + innerHeight;
    document.body.appendChild(d);
  }, 1500);
});
