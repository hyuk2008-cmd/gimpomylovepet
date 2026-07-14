/* 김포마이펫 — 공용 스크립트 */
(function () {
  "use strict";

  /* ---------- 모바일 메뉴 ---------- */
  var menu = document.getElementById("mobileMenu");
  var openBtn = document.getElementById("menuOpen");
  var closeBtn = document.getElementById("menuClose");

  if (menu && openBtn && closeBtn) {
    openBtn.addEventListener("click", function () {
      menu.classList.add("open");
      document.body.style.overflow = "hidden";
    });
    closeBtn.addEventListener("click", closeMenu);
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }
  function closeMenu() {
    menu.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ---------- 모바일 하위메뉴 아코디언 (+/-) ---------- */
  document.querySelectorAll(".submenu-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sub = btn.nextElementSibling;
      var sign = btn.querySelector(".sign");
      var isOpen = sub.style.maxHeight && sub.style.maxHeight !== "0px";
      if (isOpen) {
        sub.style.maxHeight = "0px";
        if (sign) sign.textContent = "+";
      } else {
        sub.style.maxHeight = sub.scrollHeight + "px";
        if (sign) sign.textContent = "−";
      }
    });
  });

  /* ---------- 히어로 슬라이더 ---------- */
  var slides = document.querySelectorAll(".hero-slide");
  var dots = document.querySelectorAll(".hero-dots button");
  if (slides.length > 1) {
    var current = 0;
    var timer = setInterval(next, 5000);

    function show(i) {
      slides[current].classList.remove("active");
      if (dots[current]) dots[current].classList.remove("active");
      current = i;
      slides[current].classList.add("active");
      if (dots[current]) dots[current].classList.add("active");
    }
    function next() { show((current + 1) % slides.length); }

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        clearInterval(timer);
        show(i);
        timer = setInterval(next, 5000);
      });
    });
  }

  /* ---------- 아코디언 (공지/FAQ) ---------- */
  document.querySelectorAll(".notice-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.parentElement;
      var body = item.querySelector(".notice-a");
      if (!body) return;
      var isOpen = item.classList.contains("open");
      if (isOpen) {
        item.classList.remove("open");
        body.style.maxHeight = "0px";
      } else {
        item.classList.add("open");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });

  /* ---------- 시설 캐러셀 버튼 ---------- */
  document.querySelectorAll(".carousel-wrap").forEach(function (wrap) {
    var track = wrap.querySelector(".carousel");
    var prev = wrap.querySelector(".carousel-btn.prev");
    var next = wrap.querySelector(".carousel-btn.next");
    if (!track) return;
    var step = 280;
    if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step, behavior: "smooth" }); });
    if (next) next.addEventListener("click", function () { track.scrollBy({ left: step, behavior: "smooth" }); });
  });

  /* ---------- 스크롤 리빌 + 스텝 활성화 ---------- */
  function inView(el) {
    var r = el.getBoundingClientRect();
    return r.top < window.innerHeight * 0.9 && r.bottom > 0;
  }
  function checkReveal() {
    document.querySelectorAll(".reveal:not(.visible)").forEach(function (el) {
      if (inView(el)) el.classList.add("visible");
    });
    document.querySelectorAll(".step:not(.on)").forEach(function (el) {
      if (inView(el)) el.classList.add("on");
    });
  }
  window.addEventListener("scroll", checkReveal, { passive: true });
  window.addEventListener("resize", checkReveal);
  window.addEventListener("load", checkReveal);
  checkReveal();

  /* ---------- 문의 폼 (mailto) ---------- */
  var form = document.getElementById("askForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var consent = document.getElementById("consent");
      if (consent && !consent.checked) {
        alert("개인정보 수집·이용에 동의해 주세요.");
        return;
      }
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var email = form.email.value.trim();
      var subject = form.subject.value.trim();
      var message = form.message.value.trim();
      if (message.length < 20) {
        alert("문의내용을 20자 이상 입력해 주세요.");
        form.message.focus();
        return;
      }
      var body = "성명: " + name + "\n휴대전화: " + phone + "\n이메일: " + email + "\n\n" + message;
      location.href = "mailto:hello@gimpomypet.kr?subject=" +
        encodeURIComponent("[문의] " + subject) +
        "&body=" + encodeURIComponent(body);
    });
  }
})();
