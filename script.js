// 简单的滚动导航与激活状态逻辑，兼容微信内置浏览器

(function () {
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-tabs a"));
  var sections = navLinks
    .map(function (link) {
      var target = document.querySelector(link.getAttribute("href"));
      return target || null;
    })
    .filter(Boolean);

  function setActiveLinkByScroll() {
    var scrollY = window.scrollY || window.pageYOffset;
    var activeIndex = 0;

    sections.forEach(function (sec, index) {
      var rect = sec.getBoundingClientRect();
      var offsetTop = rect.top + scrollY;
      if (scrollY + 120 >= offsetTop) {
        activeIndex = index;
      }
    });

    navLinks.forEach(function (link, idx) {
      if (idx === activeIndex) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  // 点击导航平滑滚动到对应区域
  navLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var href = link.getAttribute("href");
      if (!href || href.charAt(0) !== "#") return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();

      var scrollY = window.scrollY || window.pageYOffset;
      var rect = target.getBoundingClientRect();
      var targetTop = rect.top + scrollY - 80; // 预留一点顶部空间

      try {
        window.scrollTo({ top: targetTop, behavior: "smooth" });
      } catch (err) {
        // 某些旧环境不支持 smooth 参数，退化为普通滚动
        window.scrollTo(0, targetTop);
      }
    });
  });

  window.addEventListener("scroll", setActiveLinkByScroll);
  window.addEventListener("load", setActiveLinkByScroll);
})();
