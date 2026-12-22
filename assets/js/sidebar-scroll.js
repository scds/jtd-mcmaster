/*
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

*/

document.addEventListener("DOMContentLoaded", function () {
  const topNav = document.querySelector(".scds-header");
  const sidebar = document.querySelector(".side-bar");

  if (!topNav || !sidebar) return;

  let pinToEnd = false;   // true when the active link is one of the last links

  function updateSidebarPosition() {
    const nav = document.getElementById("site-nav");

    // was the nav sitting at its bottom before we resize the sidebar?
    const wasAtBottom = nav &&
      nav.scrollTop + nav.clientHeight >= nav.scrollHeight - 2;

    const navBottom = topNav.getBoundingClientRect().bottom;
    sidebar.style.top = Math.max(0, navBottom) + "px";
    sidebar.style.height = "calc(100vh - " + Math.max(0, navBottom) + "px)";

    // keep it at the bottom through the resize
    if (nav && (wasAtBottom || pinToEnd)) {
      nav.scrollTop = nav.scrollHeight;
    }
  }

  window.addEventListener("scroll", updateSidebarPosition);
  window.addEventListener("resize", updateSidebarPosition);

  // ---- place the active link in the sidebar nav ----
  function placeActiveLink() {
    const nav = document.getElementById("site-nav");
    if (!nav) return;
    const href = document.location.pathname;
    const link = nav.querySelector('a[href="' + href + '"], a[href="' + href + '/"]');
    if (!link) return;

    const last = Array.from(nav.querySelectorAll("a")).slice(-3);
    const nearEnd = last.indexOf(link) !== -1;
    pinToEnd = nearEnd;

    if (nearEnd) {
      nav.scrollTop = nav.scrollHeight;
    } else {
      const rect = link.getBoundingClientRect();
      const navTop = nav.getBoundingClientRect().top;
      const wanted = nav.scrollTop + (rect.top - navTop - 3 * rect.height);
      const max = nav.scrollHeight - nav.clientHeight;
      nav.scrollTop = Math.max(0, Math.min(wanted, max));
    }
  }

  updateSidebarPosition();

  const navEl = document.getElementById("site-nav");
  if (navEl) {
    let stopped = false;
    function stop() { stopped = true; pinToEnd = false; }
    navEl.addEventListener("wheel", stop, { once: true });
    navEl.addEventListener("touchstart", stop, { once: true });
    navEl.addEventListener("mousedown", stop, { once: true });

    placeActiveLink();
    const timer = setInterval(function () {
      if (stopped) return clearInterval(timer);
      placeActiveLink();
    }, 100);
    setTimeout(function () { clearInterval(timer); }, 2500);
  }
});
