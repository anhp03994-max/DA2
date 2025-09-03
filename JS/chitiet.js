document.addEventListener("DOMContentLoaded", () => {
  const yachtId = new URLSearchParams(window.location.search).get("id");
  if (!yachtId) {
    displayError("Không tìm thấy thông tin du thuyền.");
    return;
  }
  loadYachtDetails(yachtId);
});

function loadYachtDetails(yachtId) {
  fetch("../JSON/data.json")
    .then((response) => response.json())
    .then((data) => {
      const yacht = data.find((y) => y.id == yachtId);
      yacht
        ? displayYachtDetails(yacht)
        : displayError("Không tìm thấy thông tin du thuyền.");
    })
    .catch((error) => console.error("Error loading yacht data:", error));
}

function displayYachtDetails(yacht) {
  const yachtDetails = document.getElementById("yacht-details");
  yachtDetails.innerHTML = `
        <div class="container mt-4 product-page">
            <nav aria-label="breadcrumb">
                <ol class="breadcrumb">
                    <li class="breadcrumb-item"><a href="Trangchu.html">Trang Chủ</a></li>
                    <li class="breadcrumb-item"><a href="Duthuyen.html">Cho Thuê Du Thuyền</a></li>
                    <li class="breadcrumb-item active" aria-current="page">${
                      yacht.name
                    }</li>
                </ol>
            </nav>
            <div class="d-flex align-items-center">
                <div class="rating">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                </div>
                <span class="ms-2">0 đánh giá</span>
            </div>
            <div class="d-flex justify-content-end mt-2">
                <button class="btn-share me-2"><i class="fas fa-share"></i> CHIA SẺ</button>
                <button class="btn-rate me-2"><i class="fas fa-star"></i> ĐÁNH GIÁ</button>
                <button class="btn-favorite"><i class="fas fa-heart"></i> YÊU THÍCH</button>
            </div>
            <div class="yacht-content">
                <div class="yacht-image-section">
                <div class="discount-badge11">-${yacht.discount} OFF</div>
                <img src="${yacht.image}" class="yacht-image" alt="${
    yacht.name
  }">
                <div class="countdown">
                    <h3>Ưu đãi kết thúc sau:</h3>
                    <span id="countdown-timer">01:00:00</span>
                </div>
                </div>
                <div class="yacht-details-section">
                    <h1 class="yacht-title">${yacht.name}</h1>
                    <p class="price">${parseInt(yacht.price).toLocaleString(
                      "vi-VN"
                    )} vnd
                    ${
                      yacht.old_price
                        ? ` <span class="old-price">${parseInt(
                            yacht.old_price
                          ).toLocaleString("vi-VN")} vnd</span>`
                        : ""
                    }</p>
                    <p>${yacht.description}</p>
                    <p><strong>Hành Trình:</strong> ${yacht.route}</p>
                    <p><strong>Bến Đón Trả Khách:</strong> ${
                      yacht.pickUpLocation || "Thiết kế theo yêu cầu"
                    }</p>
                    <p><strong>Thời gian thuê:</strong> ${yacht.rental_time}</p>
                    <p><strong>Sức chứa:</strong> ${yacht.capacity} người</p>
                    <h5>Thông tin đặt dịch vụ</h5>
                    ${createOrderForm(yacht.price)}
                </div>
            </div>
            <div class="map-container">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.484472379073!2d106.703177315334!3d10.776889992322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175292920b0b0b0%3A0x0!2zMTDCsDQ2JzM2LjgiTiAxMDbCsDQyJzEwLjAiRQ!5e0!3m2!1sen!2s!4v1633072800000!5m2!1sen!2s" allowfullscreen="" loading="lazy"></iframe>
            </div>
        </div>`;
  document
    .getElementById("rental-hours")
    .addEventListener("input", (e) =>
      updateTotalPrice(e.target.value, yacht.price)
    );
  document
    .getElementById("add-to-cart")
    .addEventListener("click", () => addToCart(yacht));
  document
    .querySelector(".btn-book-now")
    .addEventListener("click", () => bookNow(yacht));
}
let time = 3600;

function updateCountdown() {
  if (time <= 0) return clearInterval(countdownInterval);

  time--;
  const hours = String(Math.floor(time / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
  const seconds = String(time % 60).padStart(2, "0");

  document.getElementById(
    "countdown-timer"
  ).innerHTML = `${hours}:${minutes}:${seconds}`;
}

const countdownInterval = setInterval(updateCountdown, 1000);
function createOrderForm(pricePerHour) {
  return `
        <form id="order-form">
            <div class="form-group">
                <label for="rental-date">Ngày thuê:</label>
                <input type="datetime-local" id="rental-date" name="rental-date" required>
            </div>
            <div class="form-group">
                <label for="rental-hours">Số giờ thuê:</label>
                <input type="number" id="rental-hours" name="rental-hours" min="1" value="1" required>
            </div>
            <div class="form-group">
                <label for="route">Hành Trình:</label>
                <select id="route" name="route" required>
            <option value="">Chọn hành trình</option>
            <option value="Bến Bạch Đằng – Địa Đạo Củ Chi – Bến Bạch Đằng">Bến Bạch Đằng – Địa Đạo Củ Chi – Bến Bạch Đằng</option>
            <option value="Bến Bạch Đằng – KDL Vàm Sát Cần Giờ – Bến Bạch Đằng">Bến Bạch Đằng – KDL Vàm Sát Cần Giờ – Bến Bạch Đằng</option>
            <option value="KDL Tân Cảng – KDL Vàm Sát Cần Giờ – KDL Tân Cảng">KDL Tân Cảng – KDL Vàm Sát Cần Giờ – KDL Tân Cảng</option>
            <option value="KDL Tân Cảng – Địa Đạo Củ Chi – KDL Tân Cảng">KDL Tân Cảng – Địa Đạo Củ Chi – KDL Tân Cảng</option>
            <option value="Bến Bạch Đằng – Đảo Kim Cương – Golf Đại Phước – Bến Bạch Đằng">Bến Bạch Đằng – Đảo Kim Cương – Golf Đại Phước – Bến Bạch Đằng</option>
            <option value="Bến Bạch Đằng – Bến Tàu 30/4 Thành Phố Mỹ Tho – Bến Bạch Đằng">Bến Bạch Đằng – Bến Tàu 30/4 Thành Phố Mỹ Tho – Bến Bạch Đằng</option>
            <option value="Bến Bạch Đằng – Bãi Trước Vũng Tàu – Bến Bạch Đằng">Bến Bạch Đằng – Bãi Trước Vũng Tàu – Bến Bạch Đằng</option>
            <option value="Bến Bạch Đằng – Bán Đảo Thanh Đa – Đảo Kim Cương – Cát Lái – Bến Bạch Đằng">Bến Bạch Đằng – Bán Đảo Thanh Đa – Đảo Kim Cương – Cát Lái – Bến Bạch Đằng</option>
            <option value="KDL Tân Cảng – Bán Đảo Thanh Đa – KDL Tân Cảng">KDL Tân Cảng – Bán Đảo Thanh Đa – KDL Tân Cảng</option>
            <option value="KDL Tân Cảng – Landmark 81 Tầng – Bến Bạch Đằng – Đảo Kim Cương – Swanbay – KDL Tân Cảng">KDL Tân Cảng – Landmark 81 Tầng – Bến Bạch Đằng – Đảo Kim Cương – Swanbay – KDL Tân Cảng</option>
            <option value="Bến Bạch Đằng – Aquacity (Đồng Nai) – Bến Bạch Đằng">Bến Bạch Đằng – Aquacity (Đồng Nai) – Bến Bạch Đằng</option>
            <option value="Bến Novaland Bình Khánh (Q.2) – Nội đô Sông Sài Gòn – Bến Novaland Bình Khánh (Q.2)">Bến Novaland Bình Khánh (Q.2) – Nội đô Sông Sài Gòn – Bến Novaland Bình Khánh (Q.2)</option>
            <option value="Thiết kế lộ trình theo yêu cầu">Thiết kế lộ trình theo yêu cầu</option>
                </select>
            </div>
            <div class="form-group">
                <label for="pick-up-location">Bến Đón Trả Khách:</label>
                <select id="pick-up-location" name="pick-up-location" required>
            <option value="">Chọn bến</option>
            <option value="Bến Bạch Đằng, Số 10B Tôn Đức Thắng, Q.1, HCM">Bến Bạch Đằng, Số 10B Tôn Đức Thắng, Q.1, HCM</option>
            <option value="Cảng Sài Gòn, Số 5 Nguyễn Tất Thành, Q.4, HCM">Cảng Sài Gòn, Số 5 Nguyễn Tất Thành, Q.4, HCM</option>
            <option value="KDL Tân Cảng, A100 Ung Văn Khiêm, P.25, Q.Bình Thạnh, HCM">KDL Tân Cảng, A100 Ung Văn Khiêm, P.25, Q.Bình Thạnh, HCM</option>
            <option value="Bến Du Thuyền Novaland Bình Khánh, Q.2, HCM">Bến Du Thuyền Novaland Bình Khánh, Q.2, HCM</option>
            <option value="Bến Du Thuyền Vinhomes Central Park, Nguyễn Hữu Cảnh, Q.Bình Thạnh, HCM">Bến Du Thuyền Vinhomes Central Park, Nguyễn Hữu Cảnh, Q.Bình Thạnh, HCM</option>
            <option value="Bến đón và trả khách theo yêu cầu">Bến đón và trả khách theo yêu cầu</option>
                </select>
            </div>
            <div class="form-group">
                <label for="special-requests">Yêu cầu đặc biệt:</label>
                <textarea id="special-requests" name="special-requests" placeholder="Ví dụ: Thời gian, trang trí..."></textarea>
            </div>
            <div class="button-group">
                <button type="button" onclick="bookNow(yacht)" class="btn-book-now">Đặt Ngay</button>
                <button type="button" id="add-to-cart" class="btn-add-to-cart">Thêm vào giỏ hàng</button>
            </div>
        </form>`;
}

function bookNow(yacht) {
  addToCart(yacht, false);

  window.location.href = "Giohang.html";
}

function validateForm() {
  const rentalDate = document.getElementById("rental-date").value;
  const rentalHours = document.getElementById("rental-hours").value;
  const route = document.getElementById("route").value;
  const pickUpLocation = document.getElementById("pick-up-location").value;

  if (!rentalDate || !rentalHours || !route || !pickUpLocation) {
    alert(
      "Vui lòng điền đầy đủ thông tin trước khi thanh toán hoặc thêm vào giỏ hàng."
    );
    return false;
  }

  const currentDate = new Date();
  const selectedDate = new Date(rentalDate);
  currentDate.setHours(0, 0, 0, 0);
  if (selectedDate < currentDate) {
    alert("Ngày thuê phải lớn hơn hoặc bằng ngày hiện tại!");
    return false;
  }
  
  if (rentalHours < 1) {
    alert("Số giờ thuê phải là một số lớn hơn hoặc bằng 1.");
    return false;
  }
  return true;
}

function addToCart(yacht, isSelected = false, showAlert = true) {
  if (!validateForm()) return;

  const rentalDate = document.getElementById("rental-date").value;
  const rentalHours = document.getElementById("rental-hours").value;
  const route = document.getElementById("route").value;
  const pickUpLocation = document.getElementById("pick-up-location").value;
  const specialRequests = document.getElementById("special-requests").value;

  const cartItem = {
    id: yacht.id,
    name: yacht.name,
    image: yacht.image,
    rentalDate,
    rentalHours,
    route,
    pickUpLocation,
    specialRequests,
    pricePerHour: yacht.price,
    totalPrice: calculateTotalPrice(rentalHours, yacht.price),
    isSelected,
  };

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(cartItem);
  localStorage.setItem("cart", JSON.stringify(cart));

  if (showAlert) alert("Đã thêm vào giỏ hàng!");
}

function bookNow(yacht) {
  if (!validateForm()) return;
  addToCart(yacht, true, false);
  window.location.href = "Giohang.html";
}

function calculateTotalPrice(rentalHours, pricePerHour) {
  return rentalHours * pricePerHour;
}

function formatPrice(price, oldPrice) {
  return `${price} ${
    oldPrice ? `<span class="old-price">${oldPrice}</span>` : ""
  }`;
}

let currentIndex = 0;

function loadSuggestedYachts() {
  fetch("../JSON/data.json")
    .then((response) => response.json())
    .then((data) => {
      const carouselContent = document.getElementById("carousel-content");

      const yachtCards = data
        .map(
          (yacht) => `
                <div class="card">
                    <div class="image-container">
                        <a href="chitiet.html?id=${yacht.id}">
                            <img src="${
                              yacht.image
                            }" class="card-img-top" alt="${yacht.name}">
                            <div class="discount-badge1">-${
                              yacht.discount
                            } OFF</div>
                        </a>
                    </div>
                    <div class="card-body">
                        <a href="chitiet.html?id=${yacht.id}">
                            <h5 class="card-title1">${yacht.name}</h5>
                        </a>
                        <p class="card-text"><i class="fas fa-map-marker-alt icon"></i>Cho Thuê Du Thuyền | Du Thuyền Sài Gòn</p>
                        <p class="price-label">Giá</p>
                        <p class="price">${parseInt(yacht.price).toLocaleString(
                          "vi-VN"
                        )} vnd
                        ${
                          yacht.old_price
                            ? ` <span class="old-price">${parseInt(
                                yacht.old_price
                              ).toLocaleString("vi-VN")} vnd</span>`
                            : ""
                        }</p>
                        <p><i class="fas fa-calendar-alt icon"></i><span class="text">Lịch khởi hành:</span> <span class="description">${
                          yacht.schedule
                        }</span></p>
                        <p><i class="fas fa-route icon"></i><span class="text">Lộ trình:</span> <span class="description">${
                          yacht.route
                        }</span></p>
                        <p><i class="fas fa-clock icon"></i><span class="text">Thời gian thuê:</span> <span class="description">${
                          yacht.rental_time
                        }</span></p>
                    </div>
                    <div class="card-footer">
                        <span><i class="fas fa-users icon"></i><span class="text">Sức chứa:</span> <span class="description">${
                          yacht.capacity
                        }</span></span>
                        <a class="detail" href="chitiet.html?id=${
                          yacht.id
                        }">Chi tiết <i class="fa-sharp fa-regular fa-arrow-right"></i></a>
                    </div>
                </div>
            `
        )
        .join("");

      carouselContent.innerHTML = `<div class="row">${yachtCards}</div>`;
    })
    .catch((error) => console.error("Error loading yachts:", error));
}

function moveCarousel(direction) {
  const row = document.querySelector("#carousel-content .row");
  const cards = document.querySelectorAll("#carousel-content .card");
  const cardWidth = cards[0].offsetWidth + 16;
  const totalCards = cards.length;

  if (direction === "next") {
    currentIndex = (currentIndex + 1) % totalCards;
  } else {
    currentIndex = (currentIndex - 1 + totalCards) % totalCards;
  }

  row.style.transition = "transform 0.5s ease-in-out";
  row.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

document.addEventListener("DOMContentLoaded", () => {
  loadSuggestedYachts();

  document
    .querySelector(".carousel-control-next")
    .addEventListener("click", () => moveCarousel("next"));
  document
    .querySelector(".carousel-control-prev")
    .addEventListener("click", () => moveCarousel("prev"));
});



