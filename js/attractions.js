document.addEventListener("DOMContentLoaded", function () {
  
  const categoryItems = document.querySelectorAll(".category-item");
  categoryItems.forEach((item) => {
    item.addEventListener("click", function () {
      categoryItems.forEach((i) => i.classList.remove("active"));
      this.classList.add("active");
      
    });
  });

  const filterItems = document.querySelectorAll(".filter-item");
  filterItems.forEach((item) => {
    item.addEventListener("click", function () {
      if (this.querySelector(".filter-icon")) {
        console.log("打开筛选面板");
      } else {
        console.log("打开排序或分类选择");
      }
    });
  });

  // 热门推荐滑动效果
  const recommendSlider = document.querySelector(".recommend-slider");
  let isDown = false;
  let startX;
  let scrollLeft;

  recommendSlider.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX - recommendSlider.offsetLeft;
    scrollLeft = recommendSlider.scrollLeft;
  });

  recommendSlider.addEventListener("mouseleave", () => {
    isDown = false;
  });

  recommendSlider.addEventListener("mouseup", () => {
    isDown = false;
  });

  recommendSlider.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - recommendSlider.offsetLeft;
    const walk = (x - startX) * 2;
    recommendSlider.scrollLeft = scrollLeft - walk;
  });

  // 触摸事件支持
  recommendSlider.addEventListener("touchstart", (e) => {
    isDown = true;
    startX = e.touches[0].pageX - recommendSlider.offsetLeft;
    scrollLeft = recommendSlider.scrollLeft;
  });

  recommendSlider.addEventListener("touchend", () => {
    isDown = false;
  });

  recommendSlider.addEventListener("touchmove", (e) => {
    if (!isDown) return;
    const x = e.touches[0].pageX - recommendSlider.offsetLeft;
    const walk = (x - startX) * 2;
    recommendSlider.scrollLeft = scrollLeft - walk;
  });

  
  const attractionItems = document.querySelectorAll(".attraction-item");
  attractionItems.forEach((item) => {
    item.addEventListener("click", function () {
      window.location.href = "attraction-detail.html?id=" + this.dataset.id;
    });
  });

 
  const experienceItems = document.querySelectorAll(".experience-item");
  experienceItems.forEach((item) => {
    item.addEventListener("click", function () {
  
      window.location.href = "experience-detail.html?id=" + this.dataset.id;
    });
  });

  
  const contactBtns = document.querySelectorAll(".contact-btn");
  contactBtns.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
    
      console.log(
        "联系向导:",
        this.closest(".guide-item").querySelector("h4").textContent
      );
    });
  });
});
