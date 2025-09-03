document.addEventListener("DOMContentLoaded", () => {
    loadSelectedItems();
    toggleTab();

    document.getElementById("confirm-payment").addEventListener("click", handlePayment);
});

let selectedProducts = []; 

function loadSelectedItems() {
    const selectedItemsContainer = document.getElementById("selected-items");
    selectedProducts = JSON.parse(localStorage.getItem("selectedProducts")) || [];
    let totalPrice = 0;

    if (selectedProducts.length === 0) {
        selectedItemsContainer.innerHTML = "<p>Không có sản phẩm nào được chọn.</p>";
        return;
    }

    selectedItemsContainer.innerHTML = selectedProducts.map(item => `
        <div class="checkout-item">
            <img src="${item.image}" alt="${item.name}" class="checkout-item-image">
            <div class="checkout-item-details">
                <h4>${item.name}</h4>
                <p>Ngày thuê: ${item.rentalDate}</p>
                <p>Số giờ thuê: ${item.rentalHours}</p>
                <label>Tổng tiền: ${(parseInt(item.totalPrice)).toLocaleString('vi-VN')} VND</label>
            </div>
        </div>
    `).join("");

    selectedProducts.forEach(item => {
        totalPrice += parseFloat(item.totalPrice);
    });

    document.getElementById("final-price").textContent = totalPrice.toLocaleString('vi-VN');
}

function handlePayment() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();

    if (!name || !email || !phone || !address) {
        alert("Vui lòng điền đầy đủ thông tin khách hàng.");
        return;
    }

    const selectedPaymentMethod = document.querySelector('input[name="payment-method"]:checked');
    if (!selectedPaymentMethod) {
        alert("Vui lòng chọn phương thức thanh toán.");
        return;
    }

    if (selectedPaymentMethod.id === "radio1") {
        const bankName = document.getElementById("bk_nm").value.trim();
        const beneficiaryName = document.getElementById("ben-nm").value.trim();
        const swiftCode = document.getElementById("scode").value.trim();

        if (!bankName || !beneficiaryName || !swiftCode) {
            alert("Vui lòng nhập đầy đủ thông tin ngân hàng.");
            return;
        }
    } else if (selectedPaymentMethod.id === "radio2") {
        const cardNumber = document.getElementById("cr_no").value.trim();
        const expiryDate = document.getElementById("exp").value.trim();
        const cvv = document.getElementById("cvv").value.trim();

        if (!cardNumber || !expiryDate || !cvv) {
            alert("Vui lòng nhập đầy đủ thông tin thẻ tín dụng.");
            return;
        }
    } else if (selectedPaymentMethod.id === "radio3") {
        alert("Hãy quét mã QR để hoàn tất thanh toán.");
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const updatedCart = cart.filter(cartItem =>
        !selectedProducts.some(selectedItem => selectedItem.id === cartItem.id)
    );

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    localStorage.removeItem("selectedProducts");

    alert("Thanh toán thành công!");
    window.location.href = "Giohang.html";
}

function toggleTab(tabId) {
    const allTabs = ['menu1', 'menu2', 'menu3'];
    allTabs.forEach(tab => {
        document.getElementById(tab).style.display = tab === tabId ? 'block' : 'none';
    });
}
