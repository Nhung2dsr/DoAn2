$(document).ready(function () {
	let orderDetails = JSON.parse(localStorage.getItem("orderDetails")) || [];
	let count = orderDetails.length;

	// Cập nhật số lượng trong icon giỏ hàng
	$("#cart").text("Giỏ hàng (" + count + ")");

	// Sự kiện thêm vào giỏ hàng
	$(".btnBuy, #add-to-cart").off("click").on("click", function () {
		let order = {};
		let item;

		// Trang chủ và trang sản phẩm
		if ($(this).hasClass("btnBuy")) {
			item = $(this).closest(".product");
			order = {
				'name': item.find(".product-name").text().trim(),
				'price': item.find(".product-sale").text().trim(),
				'photo': item.find("img").attr("src"),
				'quantity': 1
			};
		}

		// Trang chi tiết
		else if($(this).attr("id") === "add-to-cart") {
			item = $(this).closest("#chitiet");
			order = {
				'name': item.find(".product__detail--title").text().trim(),
				'price': item.find(".price.has-discount").text().trim(),
				'photo': item.find("#imgBox").attr("src"),
				'quantity': parseInt(item.find(".quantity").val()) || 1
			};
		}
		
		// Lưu vào localStorage
		orderDetails.push(order);
		localStorage.setItem("orderDetails", JSON.stringify(orderDetails));

		// Cập nhật số lượng trên giỏ hàng
		$("#cart").text("Giỏ hàng (" + orderDetails.length + ")");
		alert("Đã thêm vào giỏ hàng!");
	});

	// ======== TRANG GIỎ HÀNG =========
	var data = JSON.parse(localStorage.getItem("orderDetails")) || [];

	$("#cart").text("Giỏ hàng (" + data.length + ")");

	if (data.length > 0) {
		var table = `
			<table border="0" cellspacing="0" cellpadding="20">
				<thead>
					<tr>
						<th>Sản phẩm</th>
						<th>Thông tin sản phẩm</th>
						<th>Đơn giá</th>
						<th>Số lượng</th>
						<th>Thành tiền</th>
						<th>Chọn</th>
					</tr>
				</thead>
				<tbody>
		`;

		for (var i = 0; i < data.length; i++) {
			var price = parseFloat(data[i].price.replace(/[^\d]/g, '')) || 0;
			var quantity = data[i].quantity || 1;
			var total = price * quantity;
			table += `
				<tr>
					<td><img src="${data[i].photo}" style="width: 100px; height: 100px;" /></td>
					<td>${data[i].name}</td>
					<td>${price.toLocaleString()} VNĐ</td>
					<td><input type="number" style="width: 50px; text-align: center;" class="soluong" data-index="${i}" value="${quantity}" min="1"></td>
					<td class="thanhtien">${total.toLocaleString()} VNĐ</td>
					<td><button class="delete-btn" data-index="${i}">Xóa</button></td>
				</tr>
			`;
		}

		table += `
				</tbody>
				<tfoot>
					<tr>
						<td colspan="4" style="text-align: right;"><strong>Tổng tiền:</strong></td>
						<td colspan="2" id="tongtien" style="color: red; font-weight: bold;"></td>
					</tr>
				</tfoot>
			</table>`;
		

		$(".donhang").html(table);

		// Gọi hàm tính tổng
		capNhatTongTien();
	} else {
		$(".donhang").html("<p>Không có sản phẩm nào trong giỏ hàng.</p>");
	}

	// Hàm cập nhật tổng tiền
	function capNhatTongTien() {
		let tong = 0;
		for (let i = 0; i < data.length; i++) {
			let price = parseFloat(data[i].price.replace(/[^\d]/g, '')) || 0;
			let quantity = parseInt(data[i].quantity) || 1;
			tong += price * quantity;
		}
		$("#tongtien").text(tong.toLocaleString() + " VNĐ");
	}

	// Sự kiện xóa sản phẩm
	$(document).on("click", ".delete-btn", function () {
		var index = $(this).data("index");
		data.splice(index, 1);
		localStorage.setItem("orderDetails", JSON.stringify(data));
		location.reload(); // Hoặc gọi lại render bảng nếu muốn mượt hơn
	});

	// Sự kiện thay đổi số lượng
	$(document).on("input", ".soluong", function () {
		const index = $(this).data("index");
		const newQuantity = parseInt($(this).val()) || 1;
		const price = parseFloat(data[index].price.replace(/[^\d]/g, '')) || 0;
		const newTotal = price * newQuantity;

		// Cập nhật lại tổng tiền của dòng
		const row = $(this).closest("tr");
		row.find(".thanhtien").text(newTotal.toLocaleString() + ' VNĐ');

		// Cập nhật lại trong data + localStorage
		data[index].quantity = newQuantity;
		localStorage.setItem("orderDetails", JSON.stringify(data));

		// Cập nhật tổng tiền toàn bộ
		capNhatTongTien();
	});
});


$(document).ready(function () {
  $("#btnCheckout").on("click", function (e) {
    const currentCart = JSON.parse(localStorage.getItem("orderDetails")) || [];

    if (currentCart.length === 0) {
      e.preventDefault(); // Ngăn hành động mặc định
      alert("Giỏ hàng của bạn đang trống. Vui lòng thêm sản phẩm trước khi đặt hàng.");
      return;
    }

    // Copy dữ liệu sang 'orderDetails' để sử dụng ở trang deliver
    localStorage.setItem("orderDetails", JSON.stringify(currentCart));

    // Chuyển sang trang giao hàng
    window.location.href = "deliver.html";
  });
});



