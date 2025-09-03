const customerData = [
  [
    "TĐ" + 1,
    "1",
    "NV1",
    "KH1",
    "2024-12-01",
    parseInt(250000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 2,
    "2",
    "NV2",
    "KH2",
    "2024-12-02",
    parseInt(1210000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 3,
    "3",
    "NV3",
    "KH3",
    "2024-12-03",
    parseInt(2020000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 4,
    "4",
    "NV4",
    "KH4",
    "2024-12-04",
    parseInt(2770000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 5,
    "5",
    "NV5",
    "KH5",
    "2024-12-05",
    parseInt(6600000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 6,
    "6",
    "NV6",
    "KH6",
    "2024-12-06",
    parseInt(5400000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 7,
    "7",
    "NV7",
    "KH7",
    "2024-12-07",
    parseInt(440000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 8,
    "8",
    "NV8",
    "KH8",
    "2024-12-08",
    parseInt(890000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 9,
    "9",
    "NV9",
    "KH9",
    "2024-12-09",
    parseInt(540000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 10,
    "10",
    "NV10",
    "KH10",
    "2024-12-10",
    parseInt(430000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 11,
    "11",
    "NV11",
    "KH11",
    "2024-12-11",
    parseInt(220000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 12,
    "12",
    "NV12",
    "KH12",
    "2024-12-12",
    parseInt(110000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 13,
    "13",
    "NV13",
    "KH13",
    "2024-12-13",
    parseInt(1340000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 14,
    "14",
    "NV14",
    "KH14",
    "2024-12-14",
    parseInt(560000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 15,
    "15",
    "NV15",
    "KH15",
    "2024-12-15",
    parseInt(780000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 16,
    "16",
    "NV16",
    "KH16",
    "2024-12-16",
    parseInt(870000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 17,
    "17",
    "NV17",
    "KH17",
    "2024-12-17",
    parseInt(780000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 18,
    "18",
    "NV18",
    "KH18",
    "2024-12-18",
    parseInt(880000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 19,
    "19",
    "NV19",
    "KH19",
    "2024-12-19",
    parseInt(990000).toLocaleString("vi-VN") + "vnd",
  ],
  [
    "TĐ" + 20,
    "20",
    "NV20",
    "KH20",
    "2024-12-20",
    parseInt(740000).toLocaleString("vi-VN") + "vnd",
  ],
];
$(document).ready(function () {
  // Gắn các thao tác chỉnh sửa và xóa vào cột cuối
  customerData.forEach((customer) => {
    customer[6] = `
        <a style="padding-right: 30px;" onclick="editModal('${customer[0]}')"><i class="fa-light fa-pen-to-square" style="color: #02a7ed;"></i></a>
        <a onclick="deleteCustomer('${customer[0]}')"><i class="fa-sharp fa-solid fa-delete-left" style="color: #ec1818;"></i></a>`;
  });

  // Tạo DataTable
  $("#customerTable").DataTable({
    columns: [
      { title: "Mã Thực Đơn", className: "text-center align-middle" },
      { title: "Mã Thuyền", className: "text-center align-middle" },
      { title: "Mã Nhân Viên", className: "text-center align-middle" },
      { title: "Mã Khách Hàng", className: "text-center align-middle" },
      { title: "Ngày Lập", className: "text-center align-middle" },
      { title: "Tổng Tiền (VNĐ)", className: "text-center align-middle" },
      { title: "Thao Tác", className: "text-center align-middle" },
    ],
    data: customerData,
  });
});

// Hàm thêm mới
function add() {
  const modalHtml = `
        <div id="addProductModal" style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 20px; z-index: 1001; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h3>Thêm Thực Đơn</h3>
            <label>Mã Thuyền: <input type="text" id="addBoatId"></label><br>
            <label>Mã Nhân Viên: <input type="text" id="addEmployeeId"></label><br>
            <label>Mã Khách Hàng: <input type="text" id="addCustomerId"></label><br>
            <label>Ngày Lập: <input type="date" id="addDate"></label><br>
            <label>Tổng Tiền: <input type="number" id="addTotal"></label><br>
            <button id="saveProductButton">Lưu</button>
            <button id="cancelProductButton">Hủy</button>
        </div>
        <div id="addProductModalOverlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); z-index: 1000;"></div>
    `;
  document.body.insertAdjacentHTML("beforeend", modalHtml);

  const table = $("#customerTable").DataTable();
  const newId = "TĐ" + (table.rows().count() + 1).toString().padStart(2, "0");

  document
    .getElementById("saveProductButton")
    .addEventListener("click", function () {
      const boatId = document.getElementById("addBoatId").value.trim();
      const employeeId = document.getElementById("addEmployeeId").value.trim();
      const customerId = document.getElementById("addCustomerId").value.trim();
      const date = document.getElementById("addDate").value.trim();
      const total = document.getElementById("addTotal").value.trim();

      if (!boatId || !employeeId || !customerId || !date || !total) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
      }

      const newRow = [
        newId,
        boatId,
        employeeId,
        customerId,
        date,
        parseInt(total).toLocaleString("vi-VN") + " VNĐ",
        `
            <a style="padding-right: 30px;" onclick="editModal(${newId})"><i class="fa-light fa-pen-to-square" style="color: #02a7ed;"></i></a>
            <a onclick="deleteCustomer(${newId})"><i class="fa-sharp fa-solid fa-delete-left" style="color: #ec1818;"></i></a>
            `,
      ];
      table.row.add(newRow).draw();
      alert("Thực đơn mới đã được thêm thành công!");

      closeModal();
    });

  document
    .getElementById("cancelProductButton")
    .addEventListener("click", closeModal);
  document
    .getElementById("addProductModalOverlay")
    .addEventListener("click", closeModal);

  function closeModal() {
    document.getElementById("addProductModal").remove();
    document.getElementById("addProductModalOverlay").remove();
  }
}

document.getElementById("addButton").addEventListener("click", add);

// Hàm chỉnh sửa
function editModal(id) {
  const table = $("#customerTable").DataTable();
  let rowData;

  table.rows().every(function () {
    if (this.data()[0] == id) {
      rowData = this.data();
    }
  });

  const modalHtml = `
        <div id="editModal" style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 20px; z-index: 1001; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h3>Chỉnh sửa thông tin thực đơn</h3>
            <label>Mã Thực Đơn: <input type="text" value="${
              rowData[0]
            }" disabled></label><br>
            <label>Mã Thuyền: <input type="text" id="editBoatId" value="${
              rowData[1]
            }"></label><br>
            <label>Mã Nhân Viên: <input type="text" id="editEmployeeId" value="${
              rowData[2]
            }"></label><br>
            <label>Mã Khách Hàng: <input type="text" id="editCustomerId" value="${
              rowData[3]
            }"></label><br>
            <label>Ngày Lập: <input type="date" id="editDate" value="${
              rowData[4]
            }"></label><br>
            <label>Tổng Tiền: <input type="number" id="editTotal" value="${parseInt(
              rowData[5].replace(/[^0-9]/g, "")
            )}"></label><br>
            <button id="saveButton">Lưu Thay Đổi</button>
            <button id="cancelButton">Hủy</button>
        </div>
        <div id="editModalOverlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); z-index: 1000;"></div>
    `;
  document.body.insertAdjacentHTML("beforeend", modalHtml);

  document.getElementById("saveButton").addEventListener("click", function () {
    rowData[1] = document.getElementById("editBoatId").value.trim();
    rowData[2] = document.getElementById("editEmployeeId").value.trim();
    rowData[3] = document.getElementById("editCustomerId").value.trim();
    rowData[4] = document.getElementById("editDate").value.trim();
    rowData[5] =
      parseInt(document.getElementById("editTotal").value).toLocaleString(
        "vi-VN"
      ) + " VNĐ";

    table
      .row(function (idx, data) {
        return data[0] == id;
      })
      .data(rowData)
      .draw();

    alert("Đã lưu thông tin thực đơn!");
    closeModal();
  });

  document.getElementById("cancelButton").addEventListener("click", closeModal);
  document
    .getElementById("editModalOverlay")
    .addEventListener("click", closeModal);

  function closeModal() {
    document.getElementById("editModal").remove();
    document.getElementById("editModalOverlay").remove();
  }
}

// Hàm xóa
function deleteCustomer(id) {
  const table = $("#customerTable").DataTable();
  table
    .rows(function (idx, data) {
      return data[0] == id;
    })
    .remove()
    .draw();

  alert("Đã xóa thực đơn: " + id);
}
