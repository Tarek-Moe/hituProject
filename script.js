// نحدد زر القائمة وروابط التنقل من صفحة HTML.
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// عند الضغط على زر القائمة نُظهر الروابط أو نخفيها.
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  // تحديث حالة الزر يساعد أدوات قراءة الشاشة.
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// عند اختيار رابط على الموبايل نغلق القائمة.
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// نحدد أقسام الصفحة وروابطها لتمييز القسم الظاهر أثناء التمرير.
const pageSections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

// IntersectionObserver يتابع دخول كل قسم إلى مساحة العرض.
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => link.classList.remove("active"));
      const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
}, { rootMargin: "-25% 0px -60% 0px" });

// بدء مراقبة جميع الأقسام.
pageSections.forEach((section) => sectionObserver.observe(section));

// وضع السنة الحالية تلقائيًا في Footer.
document.getElementById("currentYear").textContent = new Date().getFullYear();
