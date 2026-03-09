document.addEventListener("DOMContentLoaded", function () {
  // 检查登录状态
  const isLoggedIn = sessionStorage.getItem("ctripLoggedIn");
  const currentUser = sessionStorage.getItem("ctripCurrentUser");
  const logoutSound = document.getElementById("logoutSound");
  const logoutConfirmSound = document.getElementById("logoutConfirmSound");

  if (!isLoggedIn || !currentUser) {
    // 未登录，跳转到登录页面
    window.location.href =
      "login.html?return=" + encodeURIComponent(window.location.pathname);
    return;
  }

  // 获取用户数据
  const users = JSON.parse(localStorage.getItem("ctripUsers")) || [];
  const user = users.find((u) => u.username === currentUser);

  if (user) {
    
    document.querySelector(".username").textContent = user.username;

  }

  // 退出登录功能
  const logoutBtn = document.querySelector(".logout-btn");
  const logoutModal = document.getElementById("logoutModal");
  const cancelBtn = document.querySelector(".cancel-btn");
  const confirmBtn = document.querySelector(".confirm-btn");

  
  logoutBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    logoutModal.classList.add("show");
    logoutSound.play().catch((e) => console.log("音效播放失败:", e));
  });


  cancelBtn.addEventListener("click", function () {
    logoutModal.classList.remove("show");
  });

  
  confirmBtn.addEventListener("click", function () {
    logoutConfirmSound.play().catch((e) => console.log("确认音效播放失败:", e));
    document.body.classList.add("logout-animation");

    setTimeout(function () {
     
      sessionStorage.removeItem("ctripLoggedIn");
      sessionStorage.removeItem("ctripCurrentUser");

      window.location.href = "login.html?logout=success";
    }, 500); 
  });

 
  logoutModal.addEventListener("click", function (e) {
    if (e.target === logoutModal) {
      logoutModal.classList.remove("show");
    }
  });
});
