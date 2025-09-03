const customerData = [
        ["NV"+1, "Nguyễn Văn Hải", "Hà Nội", "nguyenhai@gmail.com", "123456", "0123456789", "Quản lý"],
        ["NV"+2, "Trần Thu Hương", "TP.HCM", "tranthu@gmail.com", "abcdef", "0987654321", "Nhân viên kinh doanh"],
        ["NV"+3, "Lê Minh Phúc", "Đà Nẵng", "lephuc@gmail.com", "phuc789", "0912345678", "Kỹ thuật viên"],
        ["NV"+4, "Phạm Mai Anh", "Nha Trang", "maianh@gmail.com", "maianh123", "0945678901", "Nhân viên dịch vụ"],
        ["NV"+5, "Đỗ Thanh Tùng", "Hải Phòng", "thanh@gmail.com", "tung2023", "0934567890", "Lái tàu"],
        ["NV"+6, "Vũ Hoàng Long", "Hà Nội", "vulong@gmail.com", "long123", "0967890123", "Nhân viên kinh doanh"],
        ["NV"+7, "Phạm Thị Bích Ngọc", "TP.HCM", "bichngoc@gmail.com", "ngoc2023", "0976543210", "Nhân viên dịch vụ"],
        ["NV"+8, "Trần Quốc Huy", "Đà Nẵng", "quochuy@gmail.com", "huy456", "0923456789", "Kỹ thuật viên"],
        ["NV"+9, "Nguyễn Thị Thu Hà", "Hải Phòng", "thuha@gmail.com", "ha123", "0956781234", "Nhân viên kinh doanh"],
        ["NV"+10, "Hoàng Anh Tuấn", "Nha Trang", "anhtuan@gmail.com", "tuan678", "0983456789", "Lái tàu"],
        ["NV"+11, "Lê Thị Mai", "Hà Nội", "lemai@gmail.com", "mai789", "0902345678", "Nhân viên dịch vụ"],
        ["NV"+12, "Ngô Thanh Bình", "TP.HCM", "binhngo@gmail.com", "binh456", "0912345670", "Nhân viên kinh doanh"],
        ["NV"+13, "Đặng Thị Thu Hằng", "Đà Nẵng", "thuhang@gmail.com", "hang2023", "0935678901", "Kỹ thuật viên"],
        ["NV"+14, "Trần Hoàng Sơn", "Nha Trang", "hoangson@gmail.com", "son456", "0921234567", "Lái tàu"],
        ["NV"+15, "Phạm Thị Minh Anh", "Hải Phòng", "minhanh@gmail.com", "anh123", "0945671234", "Nhân viên dịch vụ"]
    ]
    


$(document).ready(function () {
    customerData.forEach(customer => {
        customer[7] = `
    <a style="padding-right: 30px;" onclick="editModal('${customer[0]}')"><i class="fa-light fa-pen-to-square" style="color: #02a7ed;"></i></a>
    <a onclick="deleteCustomer('${customer[0]}')"><i class="fa-sharp fa-solid fa-delete-left" style="color: #ec1818;"></i></a>`;
    });

    $('#customerTable').DataTable({
        columns: [
            { title: "Mã nhân viên", className: "text-center align-middle" },
            { title: "Tên nhân viên", className: "text-center align-middle" },
            { title: "Địa chỉ", className: "text-center align-middle" },
            { title: "Email", className: "text-center align-middle" },
            { title: "Mật khẩu", className: "text-center align-middle" },
            { title: "Số điện thoại", className: "text-center align-middle" },
            { title: "Chức vụ", className: "text-center align-middle" },
            { title: "Thao tác", className: "text-center align-middle" }
        ],
        data: customerData
    });
});

function add() {
    const modalHtml = `
                <div id="addProductModal" style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 20px; z-index: 1001; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h3>Thêm nhân viên mới</h3>
            <label>Tên: <input type="text" id="addName"></label><br>
            <label>Địa chỉ: <input type="text" id="addAddress"></label><br>
            <label>Email: <input type="email" id="addEmail"></label><br>
            <label>Mật khẩu: <input type="text" id="addPassword"></label><br>
            <label>Số điện thoại: <input type="text" id="addPhone"></label><br>
            <label>Chức vụ: <input type="text" id="addPosition"></label><br>
            <button id="saveProductButton">Lưu</button>
            <button id="cancelProductButton">Hủy</button>
        </div>
        <div id="addProductModalOverlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); z-index: 1000;"></div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);

    const table = $('#customerTable').DataTable();
    const newId = "NV" + (table.rows().count() + 1).toString().padStart(2, '0');

    document.getElementById('saveProductButton').addEventListener('click', function () {
        const name = document.getElementById('addName').value.trim();
        const address = document.getElementById('addAddress').value.trim();
        const email = document.getElementById('addEmail').value.trim();
        const password = document.getElementById('addPassword').value.trim();
        const phone = document.getElementById('addPhone').value.trim();
        const position = document.getElementById('addPosition').value.trim();

        if (!name || !address || !email || !password || !phone || !position) {
            alert("Vui lòng điền đầy đủ thông tin!");
            return;
        }

        const newRow = [
            newId,
            name,
            address,
            email,
            password,
            phone,
            position,
            `
            <a style="padding-right: 30px;" onclick="editModal(${newId})"><i class="fa-light fa-pen-to-square" style="color: #02a7ed;"></i></a>
            <a onclick="deleteEmployee(${newId})"><i class="fa-sharp fa-solid fa-delete-left" style="color: #ec1818;"></i></a>
            `
        ];
        table.row.add(newRow).draw();
        alert("Nhân viên mới đã được thêm thành công!");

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
            <h3>Chỉnh sửa thông tin nhân viên</h3>
            <label>Tên: <input type="text" id="editName" value="${rowData[1]}"></label><br>
            <label>Địa chỉ: <input type="text" id="editAddress" value="${rowData[2]}"></label><br>
            <label>Email: <input type="email" id="editEmail" value="${rowData[3]}"></label><br>
            <label>Mật khẩu: <input type="text" id="editPassword" value="${rowData[4]}"></label><br>
            <label>Số điện thoại: <input type="text" id="editPhone" value="${rowData[5]}"></label><br>
            <label>Chức vụ: <input type="text" id="editPosition" value="${rowData[6]}"></label><br>
            <button id="saveButton">Lưu</button>
            <button id="cancelButton">Hủy</button>
        </div>
        <div id="editModalOverlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); z-index: 1000;"></div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);

    document.getElementById('saveButton').addEventListener('click', function () {
        rowData[1] = document.getElementById('editName').value.trim();
        rowData[2] = document.getElementById('editAddress').value.trim();
        rowData[3] = document.getElementById('editEmail').value.trim();
        rowData[4] = document.getElementById('editPassword').value.trim();
        rowData[5] = document.getElementById('editPhone').value.trim();
        rowData[6] = document.getElementById('editPosition').value.trim();

        table.row(function (idx, data) {
            return data[0] == id;
        }).data(rowData).draw();

        alert("Đã lưu thông tin nhân viên!");
        closeModal();
    });

    // Đóng modal khi nhấn nút Hủy
    document.getElementById('cancelButton').addEventListener('click', closeModal);
    document.getElementById('editModalOverlay').addEventListener('click', closeModal);

    function closeModal() {
        document.getElementById('editModal').remove();
        document.getElementById('editModalOverlay').remove();
    }
}


function deleteCustomer(id) {
    const table = $('#customerTable').DataTable();
    table.rows().every(function () {
        if (this.data()[0] == id) {
            this.remove();
        }
    });
    table.draw();
    alert("Đã xóa nhân viên có ID: " + id);
}
