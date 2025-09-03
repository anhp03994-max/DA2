
document.addEventListener("DOMContentLoaded", () => {
    loadCartItems();
    updateTotalPrice();
    document.getElementById("select-all").addEventListener("change", (event) => {
        const isChecked = event.target.checked;
        document.querySelectorAll(".select-item").forEach(item => {
            item.checked = isChecked;
        });
        updateTotalPrice();
    });
    document.getElementById("remove-selected").addEventListener("click", removeSelectedItems);
});

function removeSelectedItems() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const selectedItems = document.querySelectorAll(".select-item:checked");


    const remainingItems = cart.filter((_, index) => {
        return !Array.from(selectedItems).some(item => parseInt(item.getAttribute("data-id")) === index);
    });

    localStorage.setItem("cart", JSON.stringify(remainingItems));
    loadCartItems();
    updateTotalPrice();
}
function loadCartItems() {
    const cartItemsContainer = document.getElementById("cart-items");
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartSummary = document.querySelector(".cart-summary");
    const cartCountElement = document.getElementById("cart-count");

    cartCountElement.textContent = ` Tổng số sản phẩm: ${cart.length} `;
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <h4 style = "text-align:center">Giỏ hàng của bạn trống.</h4>
            <img src="../IMG/shopbuy.png" alt="#" style="width: 450px; display: block; margin: 10px auto;">
            <button onclick="continueShopping()" style="margin: 10px auto; display: block;">Xem tiếp</button>
        `;
        cartSummary.style.display = "none";
        return;
    }

    cartSummary.style.display = "block";
    cartItemsContainer.innerHTML = cart.map((item, id) => `
    <div class="cart-item">
        <input type="checkbox" class="select-item" data-id="${id}" data-price="${item.totalPrice}" ${item.isSelected ? "checked" : ""}>
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
            <h4>${item.name}</h4>
            <p>Ngày thuê: ${item.rentalDate}</p>
            <p>Số giờ thuê: 
                <input type="number" style = "width:50px" value="${item.rentalHours}" min="1" class="rental-hours" 
                       data-id="${id}" onchange="updateRentalHoursFromInput(event)">
            </p>
            <p>Hành trình: ${item.route}</p>
            <p>Bến đón trả khách: ${item.pickUpLocation}</p>
            <p>Yêu cầu đặc biệt: ${item.specialRequests || "Không có"}</p>
            <p>Đơn giá: ${(parseInt(item.pricePerHour)).toLocaleString('vi-VN')} VND/giờ</p>
            <p class="total-price-display" data-id="${id}">
                Tổng tiền: ${(parseInt(item.totalPrice)).toLocaleString('vi-VN')} VND
            </p>
            <button onclick="removeItem(${id})">Xóa</button>
        </div>
    </div>
`).join("");


    document.querySelectorAll(".select-item").forEach(item => {
        item.addEventListener("change", updateTotalPrice);
    });
}

function updateRentalHoursFromInput(event) {
    const input = event.target;
    const id = input.getAttribute("data-id");
    const newHours = parseInt(input.value);
    if (!isNaN(newHours) && newHours > 0) {
        updateRentalHours(id, newHours);
    } else {
        input.value = 1;
        updateRentalHours(id, 1);
    }
}

function updateRentalHours(id, newHours) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (!cart[id]) return;

    const pricePerHour = parseFloat(cart[id].pricePerHour);
    const totalPrice = newHours * pricePerHour;

    cart[id].rentalHours = newHours;
    cart[id].totalPrice = totalPrice;

    localStorage.setItem("cart", JSON.stringify(cart));

    syncUIWithCart(cart, id);
    updateTotalPrice();
}

function syncUIWithCart(cart, id) {
    const inputFields = document.querySelectorAll(`.rental-hours[data-id="${id}"]`);
    const totalPriceDisplays = document.querySelectorAll(`.total-price-display[data-id="${id}"]`);

    inputFields.forEach(input => {
        input.value = cart[id].rentalHours;
    });

    totalPriceDisplays.forEach(display => {
        display.textContent = `Tổng tiền: ${cart[id].totalPrice.toLocaleString('vi-VN')} VND`;
    });
}

function updateTotalPrice() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const selectedItems = document.querySelectorAll(".select-item:checked");
    let totalPrice = 0; 
    let allPrice = 0;   

    selectedItems.forEach(item => {
        const id = parseInt(item.getAttribute("data-id"));
        totalPrice += cart[id].totalPrice; 
        allPrice+=cart[id].totalPrice;
    });

    document.getElementById("total-price").textContent = totalPrice.toLocaleString('vi-VN');
    document.getElementById("all-price").textContent = allPrice.toLocaleString('vi-VN');
}

function removeItem(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(id, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCartItems();
    updateTotalPrice();
}

function Pay() {
    const selectedItems = document.querySelectorAll(".select-item:checked");
    if (selectedItems.length === 0) {
        alert("Vui lòng chọn ít nhất một sản phẩm để thanh toán.");
        return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const selectedProducts = Array.from(selectedItems).map(item => {
        const id = item.getAttribute("data-id");
        return cart[id];
    });

    localStorage.setItem("selectedProducts", JSON.stringify(selectedProducts));
    window.location.href = "ThanhToan.html";
}
function addToCart(item) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.unshift(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCartItems();
    updateTotalPrice();
}


function continueShopping() {
    window.location.href = "Trangchu.html";
}
