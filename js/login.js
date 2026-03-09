

document.addEventListener("DOMContentLoaded", function () {
  
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("logout") === "success") {
    const notification = document.getElementById("logoutNotification");
    const logoutSuccessSound = document.getElementById("logoutSuccessSound");

    logoutSuccessSound.currentTime = 0;
    notification.style.display = "block";

    const playPromise = logoutSuccessSound.play();
    if (playPromise !== undefined) {
      playPromise.catch((e) => {
        console.log("音效播放被阻止:", e);
       
      });
    }

    // 3秒后自动隐藏
    setTimeout(() => {
      notification.style.display = "none";
    }, 2500);
  }

  const loginForm = document.getElementById("loginForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const rememberMe = document.getElementById("rememberMe");

 
  const usernameError = document.getElementById("usernameError");
  const passwordError = document.getElementById("passwordError");

 
  const rememberedUsername = localStorage.getItem("ctripRememberedUsername");
  if (rememberedUsername) {
    usernameInput.value = rememberedUsername;
    rememberMe.checked = true;
  }

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // 重置错误信息
    usernameError.textContent = "";
    passwordError.textContent = "";

    // 获取输入值
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // 验证表单
    let isValid = true;

    // 验证用户名
    if (!username) {
      usernameError.textContent = "用户名不能为空";
      isValid = false;
    } else if (username.length < 4 || username.length > 16) {
      usernameError.textContent = "用户名长度应在4-16个字符之间";
      isValid = false;
    }

    // 验证密码
    if (!password) {
      passwordError.textContent = "密码不能为空";
      isValid = false;
    } else if (password.length < 6 || password.length > 20) {
      passwordError.textContent = "密码长度应在6-20个字符之间";
      isValid = false;
    }

    // 如果验证通过，检查用户信息
    if (isValid) {
      authenticateUser(username, password);
    }
  });

 
  function authenticateUser(username, password) {

    const users = JSON.parse(localStorage.getItem("ctripUsers")) || [];

    const user = users.find((u) => u.username === username);

    if (!user) {
      usernameError.textContent = "用户名不存在";
      return;
    }

    if (user.password !== password) {
      passwordError.textContent = "密码不正确";
      return;
    }

    
    handleSuccessfulLogin(username);
  }


  function handleSuccessfulLogin(username) {
    // 如果勾选了"记住我"，保存用户名
    if (rememberMe.checked) {
      localStorage.setItem("ctripRememberedUsername", username);
    } else {
      localStorage.removeItem("ctripRememberedUsername");
    }

    // 保存登录状态
    sessionStorage.setItem("ctripLoggedIn", "true");
    sessionStorage.setItem("ctripCurrentUser", username);

    // 跳转到首页或返回之前的页面
    alert("登录成功！");
    const returnUrl =
      new URLSearchParams(window.location.search).get("return") || "index.html";
    window.location.href = returnUrl;
  }

 
  usernameInput.addEventListener("blur", function () {
    const username = usernameInput.value.trim();
    if (!username) {
      usernameError.textContent = "用户名不能为空";
    } else if (username.length < 4 || username.length > 16) {
      usernameError.textContent = "用户名长度应在4-16个字符之间";
    } else {
      usernameError.textContent = "";
    }
  });

  
  passwordInput.addEventListener("blur", function () {
    const password = passwordInput.value.trim();
    if (!password) {
      passwordError.textContent = "密码不能为空";
    } else if (password.length < 6 || password.length > 20) {
      passwordError.textContent = "密码长度应在6-20个字符之间";
    } else {
      passwordError.textContent = "";
    }
  });
});
