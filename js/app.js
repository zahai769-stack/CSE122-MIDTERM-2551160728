const MENU_ITEMS = [
  { id: 1, name: "Cà phê sữa đá", price: 35000, image: "assets/images/item-01.jpg" },
  { id: 2, name: "Matcha Latte", price: 55000, image: "assets/images/item-02.jpg" },
  { id: 3, name: "Bánh Tiramisu", price: 65000, image: "assets/images/item-03.jpg" }
];

let gioHang = [];

function dinhDangTien(giaTri) {
  return Number(giaTri || 0).toLocaleString("vi-VN") + " đ";
}

function timElement(dsId) {
  for (let i = 0; i < dsId.length; i++) {
    const el = document.getElementById(dsId[i]);
    if (el) return el;
  }
  return null;
}

function timMonTheoId(id) {
  for (let i = 0; i < MENU_ITEMS.length; i++) {
    if (MENU_ITEMS[i].id === id) return MENU_ITEMS[i];
  }
  return null;
}

function addToCart(thamSo) {
  let monChon = null;

  if (typeof thamSo === "number") {
    monChon = timMonTheoId(thamSo);
  } else if (thamSo && thamSo.closest) {
    const card = thamSo.closest(".product-item");
    if (card) {
      const id = Number(card.dataset.id);
      monChon = timMonTheoId(id) || {
        id: id || Date.now(),
        name: card.dataset.name,
        price: Number(card.dataset.price),
        image: card.dataset.image
      };
    }
  }

  if (!monChon) return;

  for (let i = 0; i < gioHang.length; i++) {
    if (gioHang[i].id === monChon.id) {
      gioHang[i].quantity += 1;
      veLaiGioHang();
      return;
    }
  }

  gioHang.push({
    id: monChon.id,
    name: monChon.name,
    price: monChon.price,
    image: monChon.image,
    quantity: 1
  });
  veLaiGioHang();
}

function doiSoLuong(id, delta) {
  for (let i = 0; i < gioHang.length; i++) {
    if (gioHang[i].id === id) {
      const soMoi = gioHang[i].quantity + delta;
      if (soMoi >= 1) {
        gioHang[i].quantity = soMoi;
      }
      break;
    }
  }
  veLaiGioHang();
}

function capNhatSoLuongInput(id, giaTri) {
  const so = Number(giaTri);
  if (!Number.isInteger(so) || so < 1) {
    veLaiGioHang();
    return;
  }
  for (let i = 0; i < gioHang.length; i++) {
    if (gioHang[i].id === id) {
      gioHang[i].quantity = so;
      break;
    }
  }
  veLaiGioHang();
}

function xoaMon(id) {
  const danhSachMoi = [];
  for (let i = 0; i < gioHang.length; i++) {
    if (gioHang[i].id !== id) {
      danhSachMoi.push(gioHang[i]);
    }
  }
  gioHang = danhSachMoi;
  veLaiGioHang();
}

function xoaTatCaGioHang() {
  gioHang = [];
  veLaiGioHang();
}

function veLaiGioHang() {
  const tbody = timElement(["cartItems", "cart-items", "cart-body"]);
  const totalEl = timElement(["total", "cart-total"]);
  const countEl = timElement(["cart-count", "header-cart-count"]);
  const clearBtn = timElement(["clearCart", "clear-cart-btn"]);

  if (!tbody) return;

  if (gioHang.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="5" class="text-center text-secondary py-4">Giỏ hàng đang trống</td></tr>';
    if (totalEl) totalEl.textContent = "0 đ";
    if (countEl) countEl.textContent = "0";
    if (clearBtn) clearBtn.disabled = true;
    return;
  }

  let tongTien = 0;
  let tongSoLuong = 0;
  let html = "";

  for (let i = 0; i < gioHang.length; i++) {
    const item = gioHang[i];
    const goc = timMonTheoId(item.id) || item;
    const thanhTien = goc.price * item.quantity;
    tongTien += thanhTien;
    tongSoLuong += item.quantity;

    html += "<tr>";
    html +=
      '<td><div class="cart-item d-flex align-items-center gap-2">' +
      '<img src="' + goc.image + '" alt="' + goc.name + '" class="cart-img">' +
      '<span class="fw-medium">' + goc.name + "</span></div></td>";
    html += '<td class="text-nowrap">' + dinhDangTien(goc.price) + "</td>";
    html +=
      '<td><div class="qty-box d-flex align-items-center">' +
      '<button type="button" class="btn quantity-btn" onclick="doiSoLuong(' + goc.id + ', -1)">-</button>' +
      '<input type="number" class="form-control text-center cart-quantity" min="1" value="' + item.quantity + '" onchange="capNhatSoLuongInput(' + goc.id + ', this.value)">' +
      '<button type="button" class="btn quantity-btn" onclick="doiSoLuong(' + goc.id + ', 1)">+</button>' +
      "</div></td>";
    html += '<td class="price fw-bold text-nowrap">' + dinhDangTien(thanhTien) + "</td>";
    html +=
      '<td><button type="button" class="remove-btn" onclick="xoaMon(' + goc.id + ')">Xóa</button></td>';
    html += "</tr>";
  }

  tbody.innerHTML = html;
  if (totalEl) totalEl.textContent = dinhDangTien(tongTien);
  if (countEl) countEl.textContent = tongSoLuong;
  if (clearBtn) clearBtn.disabled = false;
}

function ganSuKienTrang() {
  const clearBtn = timElement(["clearCart", "clear-cart-btn"]);
  if (clearBtn) {
    clearBtn.addEventListener("click", xoaTatCaGioHang);
  }

  const form = timElement(["register", "order-form", "checkout-form"]);
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = timElement(["name", "fullname"]);
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");

    const nameErr = timElement(["nameError", "err-name"]);
    const emailErr = timElement(["emailError", "err-email"]);
    const phoneErr = timElement(["phoneError", "err-phone"]);
    const resultEl = timElement(["result", "message"]);

    const ten = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const sdt = phoneInput ? phoneInput.value.trim() : "";

    const tenHopLe = ten !== "";
    const emailHopLe = /^\S+@\S+\.\S+$/.test(email);
    const sdtHopLe = /^[0-9]{10}$/.test(sdt);

    if (nameErr) nameErr.textContent = tenHopLe ? "" : "Vui lòng nhập họ và tên.";
    if (emailErr) emailErr.textContent = emailHopLe ? "" : "Email chưa hợp lệ.";
    if (phoneErr) phoneErr.textContent = sdtHopLe ? "" : "Số điện thoại phải có 10 chữ số.";

    if (!tenHopLe || !emailHopLe || !sdtHopLe) {
      if (resultEl) {
        resultEl.className = "mt-3 alert alert-danger";
        resultEl.textContent = "Vui lòng kiểm tra lại thông tin.";
      }
      return;
    }

    if (gioHang.length === 0) {
      if (resultEl) {
        resultEl.className = "mt-3 alert alert-danger";
        resultEl.textContent = "Giỏ hàng đang trống.";
      } else {
        alert("Giỏ hàng đang trống!");
      }
      return;
    }

    if (resultEl) {
      resultEl.className = "mt-3 alert alert-success";
      resultEl.textContent = "Đặt hàng thành công! Cảm ơn " + ten;
    } else {
      alert("Đặt hàng thành công!");
    }

    xoaTatCaGioHang();
    form.reset();
  });
}

ganSuKienTrang();
veLaiGioHang();