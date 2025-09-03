const loginText = document.querySelector(".title-text .login");
const loginForm = document.querySelector("form.login");
const loginBtn = document.querySelector("label.login");
const signupBtn = document.querySelector("label.signup");
const signupLink = document.querySelector("form .signup-link a");


signupBtn.onclick = () => {
  loginForm.style.marginLeft = "-50%";
  loginText.style.marginLeft = "-50%";
};


loginBtn.onclick = () => {
  loginForm.style.marginLeft = "0%";
  loginText.style.marginLeft = "0%";
};


signupLink.onclick = () => {
  signupBtn.click();
  return false;
};

let loggedInUser = null;

function DangNhap() {
  const username = document.getElementById("usernameInput").value;
  const password = document.getElementById("passwordInput").value;


  if (
    (username === "anhp03994@gmail.com" && password === "123") ||
    (username === "vietanh24004@gmail.com" && password === "123")
  ) {
    alert("Đăng nhập thành công!");

    if (username === "anhp03994@gmail.com") {
      window.location.href = "Trangchu.html";
    } else if (username === "vietanh24004@gmail.com") {
      window.location.href = "../ADMIN/HTML/Admin.html";
    }
  } else {
    alert("Tên tài khoản hoặc mật khẩu không đúng!");
  }
}



const a = localStorage.getItem('product');
if (a) {
}
else {
  const a = [
    {
      "id": 1,
      "name": "Thuyền Sài Gòn",
      "price": "3000000",
      "old_price": "4000000",
      "discount": "25%",
      "image": "https://www.duthuyensaigon.vn/wp-content/uploads/z4529874072040_f26a003a30c21570b4855bc249cd2171-500x500.jpg",
      "capacity": 10,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Thuyền Sài Gòn là lựa chọn hoàn hảo cho những chuyến du ngoạn nhẹ nhàng với tiện nghi hiện đại."
    },
    {
      "id": 2,
      "name": "Du Thuyền Galeon 420 Fly",
      "price": "4500000",
      "old_price": "5600000",
      "discount": "20%",
      "image": "https://cdn.pixabay.com/photo/2013/10/01/01/09/yacht-188901_1280.jpg",
      "capacity": 12,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Galeon 420 Fly mang đến trải nghiệm sang trọng với không gian rộng rãi và thiết kế tinh tế."
    },
    {
      "id": 3,
      "name": "Du Thuyền Galeon 640 Fly",
      "price": "6000000",
      "old_price": "7200000",
      "discount": "17%",
      "image": "https://cdn.pixabay.com/photo/2018/05/25/23/48/luxury-yacht-3430348_1280.jpg",
      "capacity": 14,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Galeon 640 Fly phù hợp cho những bữa tiệc trên biển, đáp ứng mọi nhu cầu của bạn."
    },
    {
      "id": 4,
      "name": "Du Thuyền King Yacht",
      "price": "7500000",
      "old_price": "8800000",
      "discount": "15%",
      "image": "https://www.duthuyensaigon.vn/wp-content/uploads/BEN-DU-THUYEN-DON-KHACH-500x500.jpg",
      "capacity": 16,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền King Yacht có thiết kế đặc biệt, lý tưởng cho các sự kiện riêng tư và thư giãn."
    },
    {
      "id": 5,
      "name": "Du Thuyền Princess 50",
      "price": "9000000",
      "old_price": "10400000",
      "discount": "13%",
      "image": "https://i.pinimg.com/236x/4d/e7/95/4de7958e2dcaa167b5b895ce10b2a207.jpg",
      "capacity": 18,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Princess 50 là du thuyền nhỏ gọn, thích hợp cho các cặp đôi hoặc nhóm bạn nhỏ."
    },
    {
      "id": 6,
      "name": "Yacht Horizon",
      "price": "10500000",
      "old_price": "12000000",
      "discount": "12%",
      "image": "https://storage.googleapis.com/a1aa/image/egznAvanizR0TaO0GL6nsrdeTiFM8EfxpSqHIwaAe3aqTGpOB.jpg",
      "capacity": 20,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Horizon tạo ra không gian thoải mái và thoáng đãng cho những chuyến đi ngắn hoặc dài."
    },
    {
      "id": 7,
      "name": "Du Thuyền Sea Breeze",
      "price": "12000000",
      "old_price": "13600000",
      "discount": "12%",
      "image": "https://i.pinimg.com/736x/88/2e/1b/882e1b95dc6dc79ec4d980e6acee594a.jpg",
      "capacity": 22,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Sea Breeze đem lại cảm giác sang trọng, phù hợp cho những người yêu thích sự tinh tế."
    },
    {
      "id": 8,
      "name": "Yacht Serenity",
      "price": "13500000",
      "old_price": "15200000",
      "discount": "11%",
      "image": "https://cdn.pixabay.com/photo/2023/05/01/14/11/yacht-7963150_1280.jpg",
      "capacity": 24,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Serenity là sự lựa chọn lý tưởng cho các buổi họp mặt gia đình, sự kiện doanh nghiệp."
    },
    {
      "id": 9,
      "name": "Du Thuyền Silver Wave",
      "price": "15000000",
      "old_price": "16800000",
      "discount": "11%",
      "image": "https://www.duthuyensaigon.vn/wp-content/uploads/Y11jpg-500x500.jpg",
      "capacity": 26,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Silver Wave là lựa chọn hoàn hảo cho những chuyến du ngoạn nhẹ nhàng với tiện nghi hiện đại."
    },
    {
      "id": 10,
      "name": "Yacht Pacific",
      "price": "16500000",
      "old_price": "18400000",
      "discount": "10%",
      "image": "https://storage.googleapis.com/a1aa/image/Tb1bIJRuWB4HBBqn5YftMJbqMo1k1eKJjmC8knsXOAv2kRqTA.jpg",
      "capacity": 28,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Pacific mang đến trải nghiệm sang trọng với không gian rộng rãi và thiết kế tinh tế."
    },
    {
      "id": 11,
      "name": "Du Thuyền Luxury Queen",
      "price": "18000000",
      "old_price": "20000000",
      "discount": "10%",
      "image": "https://i.pinimg.com/736x/bc/c3/a3/bcc3a3be1c81ee05cbdc64b8ada16387.jpg",
      "capacity": 30,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Luxury Queen phù hợp cho những bữa tiệc trên biển, đáp ứng mọi nhu cầu của bạn."
    },
    {
      "id": 12,
      "name": "Yacht Explorer 1",
      "price": "19500000",
      "old_price": "21600000",
      "discount": "10%",
      "image": "https://storage.googleapis.com/a1aa/image/egznAvanizR0TaO0GL6nsrdeTiFM8EfxpSqHIwaAe3aqTGpOB.jpg",
      "capacity": 32,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Explorer 1 có thiết kế đặc biệt, lý tưởng cho các sự kiện riêng tư và thư giãn."
    },
    {
      "id": 13,
      "name": "Du Thuyền Sunset Dream",
      "price": "21000000",
      "old_price": "23200000",
      "discount": "9%",
      "image": "https://storage.googleapis.com/a1aa/image/24sSNnS1sGpIGNCfU1ankqdd60lsONTe45FfV8uqUe4kTGpOB.jpg",
      "capacity": 34,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Sunset Dream là du thuyền nhỏ gọn, thích hợp cho các cặp đôi hoặc nhóm bạn nhỏ."
    },
    {
      "id": 14,
      "name": "Yacht Aqua Spirit",
      "price": "22500000",
      "old_price": "24800000",
      "discount": "9%",
      "image": "https://storage.googleapis.com/a1aa/image/oSnfJ0Mlth1SU6hodmusC5hMwI4FWGRahxU2Og5NPbbekRqTA.jpg",
      "capacity": 36,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Aqua Spirit tạo ra không gian thoải mái và thoáng đãng cho những chuyến đi ngắn hoặc dài."
    },
    {
      "id": 15,
      "name": "Du Thuyền Royal Star",
      "price": "24000000",
      "old_price": "26400000",
      "discount": "9%",
      "image": "https://storage.googleapis.com/a1aa/image/NhZPPFOpVfQcU6g0DNMbusnoioRRrRuNLHGwefKgqCVqJjUnA.jpg",
      "capacity": 38,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Royal Star đem lại cảm giác sang trọng, phù hợp cho những người yêu thích sự tinh tế."
    },
    {
      "id": 16,
      "name": "Yacht Infinity",
      "price": "8000000",
      "old_price": "10000000",
      "discount": "20%",
      "image": "https://i.pinimg.com/736x/b2/b2/23/b2b223465d99aa299ba00b36fdbbe673.jpg",
      "capacity": 40,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Infinity là sự lựa chọn lý tưởng cho các buổi họp mặt gia đình, sự kiện doanh nghiệp."
    },
    {
      "id": 17,
      "name": "Du Thuyền Prestige 680",
      "price": "2000000",
      "old_price": "2600000",
      "discount": "23%",
      "image": "https://i.pinimg.com/736x/fe/b8/83/feb883704ec1da6ac06fa0e695ca580c.jpg",
      "capacity": 42,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Prestige 680 là lựa chọn hoàn hảo cho những chuyến du ngoạn nhẹ nhàng với tiện nghi hiện đại."
    },
    {
      "id": 18,
      "name": "Yacht Majestic 7",
      "price": "3500000",
      "old_price": "4200000",
      "discount": "17%",
      "image": "https://i.pinimg.com/736x/76/e0/c7/76e0c701341a2be93f46ab8960925e65.jpg",
      "capacity": 44,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Majestic 7 mang đến trải nghiệm sang trọng với không gian rộng rãi và thiết kế tinh tế."
    },
    {
      "id": 19,
      "name": "Du Thuyền Elite Voyager",
      "price": "5000000",
      "old_price": "5800000",
      "discount": "14%",
      "image": "https://storage.googleapis.com/a1aa/image/24sSNnS1sGpIGNCfU1ankqdd60lsONTe45FfV8uqUe4kTGpOB.jpg",
      "capacity": 46,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Elite Voyager phù hợp cho những bữa tiệc trên biển, đáp ứng mọi nhu cầu của bạn."
    },
    {
      "id": 20,
      "name": "Yacht Horizon Blue",
      "price": "6500000",
      "old_price": "7400000",
      "discount": "12%",
      "image": "https://storage.googleapis.com/a1aa/image/NhZPPFOpVfQcU6g0DNMbusnoioRRrRuNLHGwefKgqCVqJjUnA.jpg",
      "capacity": 48,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Horizon Blue có thiết kế đặc biệt, lý tưởng cho các sự kiện riêng tư và thư giãn."
    },
    {
      "id": 21,
      "name": "Du Thuyền Ocean Pearl",
      "price": "8000000",
      "old_price": "9000000",
      "discount": "11%",
      "image": "https://storage.googleapis.com/a1aa/image/Tb1bIJRuWB4HBBqn5YftMJbqMo1k1eKJjmC8knsXOAv2kRqTA.jpg",
      "capacity": 50,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Ocean Pearl là du thuyền nhỏ gọn, thích hợp cho các cặp đôi hoặc nhóm bạn nhỏ."
    },
    {
      "id": 22,
      "name": "Yacht White Sail",
      "price": "9500000",
      "old_price": "10600000",
      "discount": "10%",
      "image": "https://i.pinimg.com/736x/3e/79/d7/3e79d71bba0e0fe99cb2bc6d2a5b7748.jpg",
      "capacity": 52,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht White Sail tạo ra không gian thoải mái và thoáng đãng cho những chuyến đi ngắn hoặc dài."
    },
    {
      "id": 23,
      "name": "Du Thuyền Grand Cruiser",
      "price": "11000000",
      "old_price": "12200000",
      "discount": "10%",
      "image": "https://i.pinimg.com/736x/43/45/de/4345dee27b3d1450384886ac0e7d1f3c.jpg",
      "capacity": 54,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Grand Cruiser đem lại cảm giác sang trọng, phù hợp cho những người yêu thích sự tinh tế."
    },
    {
      "id": 24,
      "name": "Yacht Ultimate",
      "price": "12500000",
      "old_price": "13800000",
      "discount": "9%",
      "image": "https://storage.googleapis.com/a1aa/image/oSnfJ0Mlth1SU6hodmusC5hMwI4FWGRahxU2Og5NPbbekRqTA.jpg",
      "capacity": 56,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Ultimate là sự lựa chọn lý tưởng cho các buổi họp mặt gia đình, sự kiện doanh nghiệp."
    },
    {
      "id": 25,
      "name": "Du Thuyền Opulence",
      "price": "14000000",
      "old_price": "15400000",
      "discount": "9%",
      "image": "https://storage.googleapis.com/a1aa/image/24sSNnS1sGpIGNCfU1ankqdd60lsONTe45FfV8uqUe4kTGpOB.jpg",
      "capacity": 58,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Opulence là lựa chọn hoàn hảo cho những chuyến du ngoạn nhẹ nhàng với tiện nghi hiện đại."
    },
    {
      "id": 26,
      "name": "Yacht Harmony",
      "price": "15500000",
      "old_price": "17000000",
      "discount": "9%",
      "image": "https://storage.googleapis.com/a1aa/image/egznAvanizR0TaO0GL6nsrdeTiFM8EfxpSqHIwaAe3aqTGpOB.jpg",
      "capacity": 10,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Harmony mang đến trải nghiệm sang trọng với không gian rộng rãi và thiết kế tinh tế."
    },
    {
      "id": 27,
      "name": "Du Thuyền Adventurer",
      "price": "17000000",
      "old_price": "18600000",
      "discount": "9%",
      "image": "https://i.pinimg.com/736x/d3/b7/c5/d3b7c59cbc29a3d018485dd4a08146e4.jpg",
      "capacity": 12,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Adventurer phù hợp cho những bữa tiệc trên biển, đáp ứng mọi nhu cầu của bạn."
    },
    {
      "id": 28,
      "name": "Yacht Paradise",
      "price": "18500000",
      "old_price": "20200000",
      "discount": "8%",
      "image": "https://i.pinimg.com/736x/41/97/c8/4197c896d637b8f8e4e51381474b29e4.jpg",
      "capacity": 14,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Paradise có thiết kế đặc biệt, lý tưởng cho các sự kiện riêng tư và thư giãn."
    },
    {
      "id": 29,
      "name": "Du Thuyền Mariner",
      "price": "20000000",
      "old_price": "21800000",
      "discount": "8%",
      "image": "https://storage.googleapis.com/a1aa/image/egznAvanizR0TaO0GL6nsrdeTiFM8EfxpSqHIwaAe3aqTGpOB.jpg",
      "capacity": 16,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Mariner là du thuyền nhỏ gọn, thích hợp cho các cặp đôi hoặc nhóm bạn nhỏ."
    },
    {
      "id": 30,
      "name": "Yacht Navigator",
      "price": "21500000",
      "old_price": "23400000",
      "discount": "8%",
      "image": "https://storage.googleapis.com/a1aa/image/NhZPPFOpVfQcU6g0DNMbusnoioRRrRuNLHGwefKgqCVqJjUnA.jpg",
      "capacity": 18,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Navigator tạo ra không gian thoải mái và thoáng đãng cho những chuyến đi ngắn hoặc dài."
    },
    {
      "id": 31,
      "name": "Du Thuyền Wave Rider",
      "price": "23000000",
      "old_price": "25000000",
      "discount": "8%",
      "image": "https://i.pinimg.com/736x/ac/7e/8d/ac7e8de44e728473a10f7b099c0b083e.jpg",
      "capacity": 20,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Wave Rider đem lại cảm giác sang trọng, phù hợp cho những người yêu thích sự tinh tế."
    },
    {
      "id": 32,
      "name": "Yacht Sea Whisperer",
      "price": "24500000",
      "old_price": "26600000",
      "discount": "8%",
      "image": "https://storage.googleapis.com/a1aa/image/Tb1bIJRuWB4HBBqn5YftMJbqMo1k1eKJjmC8knsXOAv2kRqTA.jpg",
      "capacity": 22,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Sea Whisperer là sự lựa chọn lý tưởng cho các buổi họp mặt gia đình, sự kiện doanh nghiệp."
    },
    {
      "id": 33,
      "name": "Du Thuyền Golden Horizon",
      "price": "1000000",
      "old_price": "1200000",
      "discount": "17%",
      "image": "https://storage.googleapis.com/a1aa/image/24sSNnS1sGpIGNCfU1ankqdd60lsONTe45FfV8uqUe4kTGpOB.jpg",
      "capacity": 24,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Golden Horizon là lựa chọn hoàn hảo cho những chuyến du ngoạn nhẹ nhàng với tiện nghi hiện đại."
    },
    {
      "id": 34,
      "name": "Yacht Neptune's Pride",
      "price": "2500000",
      "old_price": "2800000",
      "discount": "11%",
      "image": "https://i.pinimg.com/736x/d5/a1/38/d5a1382df878434237cb30d1df0ccf6a.jpg",
      "capacity": 26,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Neptune's Pride mang đến trải nghiệm sang trọng với không gian rộng rãi và thiết kế tinh tế."
    },
    {
      "id": 35,
      "name": "Du Thuyền Mystic",
      "price": "4000000",
      "old_price": "4400000",
      "discount": "9%",
      "image": "https://storage.googleapis.com/a1aa/image/egznAvanizR0TaO0GL6nsrdeTiFM8EfxpSqHIwaAe3aqTGpOB.jpg",
      "capacity": 28,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Mystic phù hợp cho những bữa tiệc trên biển, đáp ứng mọi nhu cầu của bạn."
    },
    {
      "id": 36,
      "name": "Yacht Dolphin",
      "price": "5500000",
      "old_price": "6000000",
      "discount": "8%",
      "image": "https://i.pinimg.com/736x/0e/29/f7/0e29f7d31833224099a3801dc68fe81d.jpg",
      "capacity": 30,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Dolphin có thiết kế đặc biệt, lý tưởng cho các sự kiện riêng tư và thư giãn."
    },
    {
      "id": 37,
      "name": "Du Thuyền Regatta",
      "price": "7000000",
      "old_price": "7600000",
      "discount": "8%",
      "image": "https://storage.googleapis.com/a1aa/image/24sSNnS1sGpIGNCfU1ankqdd60lsONTe45FfV8uqUe4kTGpOB.jpg",
      "capacity": 32,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Regatta là du thuyền nhỏ gọn, thích hợp cho các cặp đôi hoặc nhóm bạn nhỏ."
    },
    {
      "id": 38,
      "name": "Yacht Starlight",
      "price": "8500000",
      "old_price": "9200000",
      "discount": "8%",
      "image": "https://i.pinimg.com/736x/33/4d/6b/334d6bcc32bfe27b48ff66bfcf3f65aa.jpg",
      "capacity": 34,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Starlight tạo ra không gian thoải mái và thoáng đãng cho những chuyến đi ngắn hoặc dài."
    },
    {
      "id": 39,
      "name": "Du Thuyền Orion",
      "price": "10000000",
      "old_price": "10800000",
      "discount": "7%",
      "image": "https://storage.googleapis.com/a1aa/image/24sSNnS1sGpIGNCfU1ankqdd60lsONTe45FfV8uqUe4kTGpOB.jpg",
      "capacity": 36,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Orion đem lại cảm giác sang trọng, phù hợp cho những người yêu thích sự tinh tế."
    },
    {
      "id": 40,
      "name": "Yacht Blue Lagoon",
      "price": "11500000",
      "old_price": "12400000",
      "discount": "7%",
      "image": "https://storage.googleapis.com/a1aa/image/24sSNnS1sGpIGNCfU1ankqdd60lsONTe45FfV8uqUe4kTGpOB.jpg",
      "capacity": 38,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Blue Lagoon là sự lựa chọn lý tưởng cho các buổi họp mặt gia đình, sự kiện doanh nghiệp."
    },
    {
      "id": 41,
      "name": "Du Thuyền Galaxy",
      "price": "13000000",
      "old_price": "14000000",
      "discount": "7%",
      "image": "https://i.pinimg.com/736x/ab/70/57/ab7057aa363774aff993e02a5a9f4203.jpg",
      "capacity": 40,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Galaxy là lựa chọn hoàn hảo cho những chuyến du ngoạn nhẹ nhàng với tiện nghi hiện đại."
    },
    {
      "id": 42,
      "name": "Yacht Polaris",
      "price": "14500000",
      "old_price": "15600000",
      "discount": "7%",
      "image": "https://storage.googleapis.com/a1aa/image/oSnfJ0Mlth1SU6hodmusC5hMwI4FWGRahxU2Og5NPbbekRqTA.jpg",
      "capacity": 42,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Polaris mang đến trải nghiệm sang trọng với không gian rộng rãi và thiết kế tinh tế."
    },
    {
      "id": 43,
      "name": "Du Thuyền Oceanus",
      "price": "16000000",
      "old_price": "17200000",
      "discount": "7%",
      "image": "https://storage.googleapis.com/a1aa/image/NhZPPFOpVfQcU6g0DNMbusnoioRRrRuNLHGwefKgqCVqJjUnA.jpg",
      "capacity": 44,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Oceanus phù hợp cho những bữa tiệc trên biển, đáp ứng mọi nhu cầu của bạn."
    },
    {
      "id": 44,
      "name": "Yacht Serenity II",
      "price": "17500000",
      "old_price": "18800000",
      "discount": "7%",
      "image": "https://i.pinimg.com/736x/df/a9/05/dfa905012d112584302fd9b6b3f2b227.jpg",
      "capacity": 46,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Serenity II có thiết kế đặc biệt, lý tưởng cho các sự kiện riêng tư và thư giãn."
    },
    {
      "id": 45,
      "name": "Du Thuyền Voyager's Dream",
      "price": "19000000",
      "old_price": "20400000",
      "discount": "7%",
      "image": "https://storage.googleapis.com/a1aa/image/Tb1bIJRuWB4HBBqn5YftMJbqMo1k1eKJjmC8knsXOAv2kRqTA.jpg",
      "capacity": 48,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Voyager's Dream là du thuyền nhỏ gọn, thích hợp cho các cặp đôi hoặc nhóm bạn nhỏ."
    },
    {
      "id": 46,
      "name": "Yacht Marine Pearl",
      "price": "20500000",
      "old_price": "22000000",
      "discount": "7%",
      "image": "https://storage.googleapis.com/a1aa/image/egznAvanizR0TaO0GL6nsrdeTiFM8EfxpSqHIwaAe3aqTGpOB.jpg",
      "capacity": 50,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Marine Pearl tạo ra không gian thoải mái và thoáng đãng cho những chuyến đi ngắn hoặc dài."
    },
    {
      "id": 47,
      "name": "Du Thuyền Prestige Class",
      "price": "22000000",
      "old_price": "23600000",
      "discount": "7%",
      "image": "https://i.pinimg.com/736x/87/ad/2e/87ad2ebcc31936931c8b57a765b5fca7.jpg",
      "capacity": 52,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Prestige Class đem lại cảm giác sang trọng, phù hợp cho những người yêu thích sự tinh tế."
    },
    {
      "id": 48,
      "name": "Yacht Wave Chaser",
      "price": "23500000",
      "old_price": "25200000",
      "discount": "7%",
      "image": "https://i.pinimg.com/736x/cd/98/0a/cd980ad6e49c8f5ea1443252a220b400.jpg",
      "capacity": 54,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Wave Chaser là sự lựa chọn lý tưởng cho các buổi họp mặt gia đình, sự kiện doanh nghiệp."
    },
    {
      "id": 49,
      "name": "Du Thuyền Coral Reef",
      "price": "26800000",
      "old_price": "28000000",
      "discount": "10%",
      "image": "https://storage.googleapis.com/a1aa/image/Tb1bIJRuWB4HBBqn5YftMJbqMo1k1eKJjmC8knsXOAv2kRqTA.jpg",
      "capacity": 56,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Du Thuyền Coral Reef là lựa chọn hoàn hảo cho những chuyến du ngoạn nhẹ nhàng với tiện nghi hiện đại."
    },
    {
      "id": 50,
      "name": "Yacht Whisper Wind",
      "price": "1500000",
      "old_price": "1400000",
      "discount": "7%",
      "image": "https://storage.googleapis.com/a1aa/image/24sSNnS1sGpIGNCfU1ankqdd60lsONTe45FfV8uqUe4kTGpOB.jpg",
      "capacity": 58,
      "schedule": "Theo yêu cầu",
      "route": "Thiết kế theo yêu cầu",
      "rental_time": "Theo chính sách của tàu",
      "description": "Yacht Whisper Wind mang đến trải nghiệm sang trọng với không gian rộng rãi và thiết kế tinh tế."
    }
  ]
  localStorage.setItem("product", JSON.stringify(a))
}