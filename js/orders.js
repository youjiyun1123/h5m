document.addEventListener("DOMContentLoaded", function () {
  // 检查登录状态
  const isLoggedIn = sessionStorage.getItem("ctripLoggedIn");
  const currentUser = sessionStorage.getItem("ctripCurrentUser");

  if (!isLoggedIn || !currentUser) {
    // 未登录，跳转到登录页面
    window.location.href =
      "login.html?return=" + encodeURIComponent(window.location.pathname);
    return;
  }

  // 获取用户订单数据
  const userOrders = JSON.parse(localStorage.getItem("ctripOrders")) || [];
  const currentUserOrders = userOrders.filter(
    (order) => order.username === currentUser
  );

  // 如果没有订单数据，可以显示空状态
  if (currentUserOrders.length === 0) {
    const orderList = document.querySelector(".order-list");
    orderList.innerHTML = `
     <div class="order-list">
        <!-- 订单分组 - 按月份 -->
        <div class="order-group">
          <div class="group-header">2023年10月</div>
          
          <!-- 单个订单 -->
          <div class="order-item">
            <div class="order-header">
              <span class="order-no">订单号: CT20231015123456</span>
              <span class="order-status completed">已完成</span>
            </div>
            
            <div class="order-content">
              <div class="product-image">
                <img src="upload/order-hotel.jpg" alt="上海外滩悦榕庄酒店">
              </div>
              <div class="product-info">
                <h3 class="product-name">上海外滩悦榕庄酒店</h3>
                <p class="product-desc">豪华江景房 1晚 | 2023-10-15至2023-10-16</p>
                <p class="order-time">下单时间: 2023-10-10 14:30:25</p>
              </div>
            </div>
            
            <div class="order-footer">
              <div class="order-price">
                实付: <span class="price">¥1,288</span>
              </div>
              <div class="order-actions">
                <button class="btn secondary">删除订单</button>
                <button class="btn primary">再次预订</button>
              </div>
            </div>
          </div>
          
          <!-- 另一个订单 -->
          <div class="order-item">
            <div class="order-header">
              <span class="order-no">订单号: CT20231010111213</span>
              <span class="order-status refunded">已退款</span>
            </div>
            
            <div class="order-content">
              <div class="product-image">
                <img src="upload/order-ticket.png" alt="上海迪士尼乐园门票">
              </div>
              <div class="product-info">
                <h3 class="product-name">上海迪士尼乐园一日票</h3>
                <p class="product-desc">成人票 2张 | 使用日期: 2023-10-20</p>
                <p class="order-time">下单时间: 2023-10-05 09:15:42</p>
              </div>
            </div>
            
            <div class="order-footer">
              <div class="order-price">
                退款金额: <span class="price">¥798</span>
              </div>
              <div class="order-actions">
                <button class="btn secondary">查看退款</button>
                <button class="btn primary">重新购买</button>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 另一个订单分组 -->
        <div class="order-group">
          <div class="group-header">2023年9月</div>
          
          <!-- 单个订单 -->
          <div class="order-item">
            <div class="order-header">
              <span class="order-no">订单号: CT20230925123456</span>
              <span class="order-status unpaid">待支付</span>
            </div>
            
            <div class="order-content">
              <div class="product-image">
                <img src="upload/order-flight.jpg" alt="北京-上海机票">
              </div>
              <div class="product-info">
                <h3 class="product-name">北京-上海 往返机票</h3>
                <p class="product-desc">经济舱 | 2023-11-15 去程 2023-11-20 返程</p>
                <p class="order-time">下单时间: 2023-09-25 18:22:10</p>
                <p class="countdown">剩余支付时间: 29分15秒</p>
              </div>
            </div>
            
            <div class="order-footer">
              <div class="order-price">
                应付: <span class="price">¥1,280</span>
              </div>
              <div class="order-actions">
                <button class="btn secondary">取消订单</button>
                <button class="btn primary">立即支付</button>
              </div>
            </div>
          </div>
          
          <!-- 另一个订单 -->
          <div class="order-item">
            <div class="order-header">
              <span class="order-no">订单号: CT20230915111213</span>
              <span class="order-status unused">待使用</span>
            </div>
            
            <div class="order-content">
              <div class="product-image">
                <img src="upload/order-tour.jpg" alt="杭州一日游">
              </div>
              <div class="product-info">
                <h3 class="product-name">杭州西湖+灵隐寺一日游</h3>
                <p class="product-desc">成人票 1张 | 使用日期: 2023-10-05</p>
                <p class="order-time">下单时间: 2023-09-15 11:05:33</p>
              </div>
            </div>
            
            <div class="order-footer">
              <div class="order-price">
                实付: <span class="price">¥298</span>
              </div>
              <div class="order-actions">
                <button class="btn secondary">申请退款</button>
                <button class="btn primary">查看凭证</button>
              </div>
            </div>
          </div>
          
          <!-- 另一个订单 -->
          <div class="order-item">
            <div class="order-header">
              <span class="order-no">订单号: CT20230910111213</span>
              <span class="order-status uncomment">待评价</span>
            </div>
            
            <div class="order-content">
              <div class="product-image">
                <img src="upload/order-hotel2.jpg" alt="北京王府井酒店">
              </div>
              <div class="product-info">
                <h3 class="product-name">北京王府井希尔顿酒店</h3>
                <p class="product-desc">豪华大床房 2晚 | 2023-09-28至2023-09-30</p>
                <p class="order-time">下单时间: 2023-09-10 16:45:21</p>
              </div>
            </div>
            
            <div class="order-footer">
              <div class="order-price">
                实付: <span class="price">¥1,688</span>
              </div>
              <div class="order-actions">
                <button class="btn secondary">删除订单</button>
                <button class="btn primary">去评价</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    return;
  }


  const tabItems = document.querySelectorAll(".tab-item");
  tabItems.forEach((tab) => {
    tab.addEventListener("click", function () {
      tabItems.forEach((item) => item.classList.remove("active"));
      this.classList.add("active");
      
      filterOrders(this.textContent);
    });
  });

 
  const timeItems = document.querySelectorAll(".time-item");
  timeItems.forEach((item) => {
    item.addEventListener("click", function () {
      timeItems.forEach((i) => i.classList.remove("active"));
      this.classList.add("active");
     
      filterOrdersByTime(this.textContent);
    });
  });

  const orderItems = document.querySelectorAll(".order-item");
  orderItems.forEach((item) => {
    item.addEventListener("click", function () {
     
      const orderNo = this.querySelector(".order-no").textContent.replace(
        "订单号: ",
        ""
      );
      window.location.href = `order-detail.html?no=${orderNo}`;
    });
  });

  const buttons = document.querySelectorAll(".btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      const orderItem = this.closest(".order-item");
      const orderNo = orderItem
        .querySelector(".order-no")
        .textContent.replace("订单号: ", "");
      const orderStatus = orderItem.querySelector(".order-status").textContent;

      if (this.classList.contains("primary")) {
        handlePrimaryButtonClick(orderNo, orderStatus);
      } else {
        handleSecondaryButtonClick(orderNo, orderStatus);
      }
    });
  });

  function filterOrders(status) {
    console.log("筛选订单状态:", status);
  }
});
