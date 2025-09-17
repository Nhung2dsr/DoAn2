let productInCart = localStorage.getItem('orderDetails') ? JSON.parse(localStorage.getItem('orderDetails')) : [];
// Hiển thị sản phẩm ra bảng trong trang giao hàng
function renderProductsToTable() {
  let html = '';

  productInCart.forEach((item) => {
    let quantity = item.quantity || 1;
    let price = parseFloat(item.price.replace(/[^\d]/g, '')) || 0;
    let total = price * quantity;

    html += `
      <tr class="product">
        <td class="product-image">
          <div class="product-thumbnail">
            <div class="product-thumbnail-wrapper">
              <img class="product-thumbnail-image" alt="" src="${item.photo || item.image}" style="width: 60px; height: 60px;">
            </div>
            <span class="product-thumbnail-quantity" aria-hidden="true">${quantity}</span>
          </div>
        </td>
        <td class="product-description">
          <span class="product-description-name order-summary-emphasis">${item.name}</span>
        </td>
        <td class="product-quantity">${quantity}</td>
        <td class="product-price">
          <span class="order-summary-emphasis">${total.toLocaleString()} VNĐ</span>
        </td>
      </tr>
    `;
  });

  document.getElementById("productCart").innerHTML = html;
}

// Tính tổng tiền
function totalMoney() {
  let total = 0;
  productInCart.forEach((item) => {
    let quantity = item.quantity || 1;
    let price = parseFloat(item.price.replace(/[^\d]/g, '')) || 0;
    total += quantity * price;
  });

  document.getElementById("sum").innerText = total.toLocaleString('vi-VN') + " VNĐ";
  document.getElementById("sumTT").innerText = total.toLocaleString('vi-VN') + " VNĐ";
}

// Load trang
function cartLoadPage() {
  renderProductsToTable();
  totalMoney();
}

// Gọi khi load trang
window.onload = cartLoadPage;




// Xóa giỏ hàng khi đặt hàng thành công
$(document).ready(function () {
  $("form").on("submit", function (e) {
    e.preventDefault(); // Ngăn reload trang

    // Kiểm tra người dùng đã đồng ý điều khoản chưa
    if (!$("#chkAgree").is(":checked")) {
      alert("Bạn cần đồng ý với chính sách vận chuyển trước khi đặt hàng.");
      return;
    }

    // Có thể thêm các kiểm tra khác như: tên, SĐT, địa chỉ...
    // Xử lý đặt hàng thành công
    alert("Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại 2! Cool Beauty 💖");

    // Xóa giỏ hàng
    localStorage.removeItem("orderDetails");
    localStorage.removeItem("products");

    // Chuyển hướng về trang chủ sau 1.5 giây
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  });
});
