document.addEventListener("DOMContentLoaded", function () {
  const registerForm = document.getElementById("registerForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirmPassword");
  const agreeCheckbox = document.getElementById("agreeCheckbox");

  const usernameError = document.getElementById("usernameError");
  const passwordError = document.getElementById("passwordError");
  const confirmPasswordError = document.getElementById("confirmPasswordError");

  // 表单提交事件
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // 重置错误信息
    usernameError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";

    // 获取输入值
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    const confirmPassword = confirmPasswordInput.value.trim();

    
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

    // 验证确认密码
    if (!confirmPassword) {
      confirmPasswordError.textContent = "请再次输入密码";
      isValid = false;
    } else if (password !== confirmPassword) {
      confirmPasswordError.textContent = "两次输入的密码不一致";
      isValid = false;
    }

    // 验证协议
    if (!agreeCheckbox.checked) {
      alert("请阅读并同意用户协议和隐私政策");
      isValid = false;
    }

    // 如果验证通过，保存用户信息
    if (isValid) {
      saveUser(username, password);
      alert("注册成功！");
      window.location.href = "login.html";
    }
  });

  // 保存用户信息到localStorage
  function saveUser(username, password) {
   
    const users = JSON.parse(localStorage.getItem("ctripUsers")) || [];

    
    const userExists = users.some((user) => user.username === username);
    if (userExists) {
      usernameError.textContent = "该用户名已被注册";
      return false;
    }

   
    users.push({
      username: username,
      password: password, 
      registerTime: new Date().toISOString(),
    });

    
    localStorage.setItem("ctripUsers", JSON.stringify(users));
    return true;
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

  
  confirmPasswordInput.addEventListener("blur", function () {
    const confirmPassword = confirmPasswordInput.value.trim();
    const password = passwordInput.value.trim();

    if (!confirmPassword) {
      confirmPasswordError.textContent = "请再次输入密码";
    } else if (password !== confirmPassword) {
      confirmPasswordError.textContent = "两次输入的密码不一致";
    } else {
      confirmPasswordError.textContent = "";
    }
  });
});
