const customerData = [
    ["HĐ"+1, "KH1", "2024-12-01", "NV1", parseInt(250000).toLocaleString('vi-VN') + " VNĐ"],
    ["HĐ"+2, "KH2", "2024-12-02", "NV2", parseInt(1210000).toLocaleString('vi-VN') + " VNĐ"],
    ["HĐ"+3, "KH3", "2024-12-03", "NV3", parseInt(2020000).toLocaleString('vi-VN') + " VNĐ"],
    ["HĐ"+4, "KH4", "2024-12-04", "NV4", parseInt(2770000).toLocaleString('vi-VN') + " VNĐ"],
    ["HĐ"+5, "KH5", "2024-12-05", "NV5", parseInt(6600000).toLocaleString('vi-VN') + " VNĐ"],
    ["HĐ"+6, "KH6", "2024-12-06", "NV6", parseInt(5400000).toLocaleString('vi-VN') + " VNĐ"],
    ["HĐ"+7, "KH7", "2024-12-07", "NV7", parseInt(440000).toLocaleString('vi-VN') + " VNĐ"],
    ["HĐ"+8, "KH8", "2024-12-08", "NV8", parseInt(890000).toLocaleString('vi-VN') + " VNĐ"],
    ["HĐ"+9, "KH9", "2024-12-09", "NV9", parseInt(540000).toLocaleString('vi-VN') + " VNĐ"],
    ["HĐ"+10, "KH10", "2024-12-10", "NV10", parseInt(430000).toLocaleString('vi-VN') + " VNĐ"]
];

$(document).ready(function () {
    customerData.forEach(customer => {
        customer[5] = `
            <a style="padding-right: 30px;" onclick="editModal('${customer[0]}')"><i class="fa-light fa-pen-to-square" style="color: #02a7ed;"></i></a>
            <a onclick="deleteCustomer('${customer[0]}')"><i class="fa-sharp fa-solid fa-delete-left" style="color: #ec1818;"></i></a>`
    });

    $('#customerTable').DataTable({
        columns: [
            { title: "Mã Hóa Đơn", className: "text-center align-middle" },
            { title: "Mã Khách Hàng", className: "text-center align-middle" },
            { title: "Ngày Lập", className: "text-center align-middle" },
            { title: "Mã Nhân Viên", className: "text-center align-middle" },
            { title: "Tổng Tiền (VNĐ)", className: "text-center align-middle" },
            { title: "Thao Tác", className: "text-center align-middle" }
        ],
        data: customerData
    });
});

function add() {
    const modalHtml = `
        <div id="addProductModal" style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 20px; z-index: 1001; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h3>Thêm Hóa Đơn</h3>
            <label>Mã Khách Hàng: <input type="text" id="addCustomerId"></label><br>
            <label>Ngày Lập: <input type="date" id="addDate"></label><br>
            <label>Mã Nhân Viên: <input type="text" id="addEmployeeId"></label><br>
            <label>Tổng Tiền: <input type="number" id="addTotal"></label><br>
            <button id="saveProductButton">Lưu</button>
            <button id="cancelProductButton">Hủy</button>
        </div>
        <div id="addProductModalOverlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); z-index: 1000;"></div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    const table = $('#customerTable').DataTable();
    const newId = "HĐ" + (table.rows().count() + 1).toString().padStart(2, '0');

    document.getElementById('saveProductButton').addEventListener('click', function () {
        const customerId = document.getElementById('addCustomerId').value.trim();
        const date = document.getElementById('addDate').value.trim();
        const employeeId = document.getElementById('addEmployeeId').value.trim();
        const total = document.getElementById('addTotal').value.trim();

        if (!customerId || !date || !employeeId || !total) {
            alert("Vui lòng nhập đầy đủ thông tin!");
            return;
        }

        const newRow = [
            newId,
            customerId,
            date,
            employeeId,
            parseInt(total).toLocaleString('vi-VN') + " VNĐ",
            `
            <a style="padding-right: 30px;" onclick="editModal(${newId})"><i class="fa-light fa-pen-to-square" style="color: #02a7ed;"></i></a>
            <a onclick="deleteCustomer(${newId})"><i class="fa-sharp fa-solid fa-delete-left" style="color: #ec1818;"></i></a>
            `
        ];
        table.row.add(newRow).draw();
        alert("Hoá đơn mới đã được thêm thành công!");

        closeModal();
    });

    document.getElementById('cancelProductButton').addEventListener('click', closeModal);
    document.getElementById('addProductModalOverlay').addEventListener('click', closeModal);

    function closeModal() {
        document.getElementById('addProductModal').remove();
        document.getElementById('addProductModalOverlay').remove();
    }
}

document.getElementById('addButton').addEventListener('click', add);

// Hàm chỉnh sửa
function editModal(id) {
    const table = $('#customerTable').DataTable();
    let rowData;

    table.rows().every(function () {
        if (this.data()[0] == id) {
            rowData = this.data();
        }
    });

    const modalHtml = `
        <div id="editModal" style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 20px; z-index: 1001; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h3>Chỉnh sửa thông tin hóa đơn</h3>
            <label>Mã Hóa Đơn: <input type="text" value="${rowData[0]}" disabled></label><br>
            <label>Mã Khách Hàng: <input type="text" id="editCustomerId" value="${rowData[1]}"></label><br>
            <label>Ngày Lập: <input type="date" id="editDate" value="${rowData[2]}"></label><br>
            <label>Mã Nhân Viên: <input type="text" id="editEmployeeId" value="${rowData[3]}"></label><br>
            <label>Tổng Tiền: <input type="number" id="editTotal" value="${parseInt(rowData[4].replace(/[^0-9]/g, ''))}"></label><br>
            <button id="saveButton">Lưu Thay Đổi</button>
            <button id="cancelButton">Hủy</button>
        </div>
        <div id="editModalOverlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); z-index: 1000;"></div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    document.getElementById('saveButton').addEventListener('click', function () {
        rowData[1] = document.getElementById('editCustomerId').value.trim();
        rowData[2] = document.getElementById('editDate').value.trim();
        rowData[3] = document.getElementById('editEmployeeId').value.trim();
        rowData[4] = parseInt(document.getElementById('editTotal').value).toLocaleString('vi-VN') + " VNĐ";

        table.row(function (idx, data) {
            return data[0] == id;
        }).data(rowData).draw();

        alert("Đã lưu thông tin hoá đơn!");
        closeModal();
    });

    document.getElementById('cancelButton').addEventListener('click', closeModal);
    document.getElementById('editModalOverlay').addEventListener('click', closeModal);

    function closeModal() {
        document.getElementById('editModal').remove();
        document.getElementById('editModalOverlay').remove();
    }
}
function deleteCustomer(id){
    const table = $('#customerTable').DataTable();
    table.rows(function (idx, data) {
        return data[0] == id;
    }).remove().draw();

    alert("Đã xóa hoá đơn: " + id);
}

