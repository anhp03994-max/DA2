    const customerData = [
        ["KH" + 1, "Nguyễn Văn Nam", "nguyenvana@gmail.com", "0123456789", "Hà Nội", ""],
        ["KH" + 2, "Trần Bình An", "tranthib@gmail.com", "0987654321", "TP.HCM", ""],
        ["KH" + 3, "Lê Minh Hoàng", "leminhhoang@gmail.com", "0912345678", "Đà Nẵng", ""],
        ["KH" + 4, "Phạm Thị Mai", "phamthimai@gmail.com", "0908765432", "Hải Phòng", ""],
        ["KH" + 5, "Đặng Quốc Dũng", "dangquocdung@gmail.com", "0934567890", "Cần Thơ", ""],
        ["KH" + 6, "Ngô Thị Hạnh", "ngothihanh@gmail.com", "0945678901", "Nha Trang", ""],
        ["KH" + 7, "Vũ Văn Thanh", "vuvanthan@gmail.com", "0923456781", "Quảng Ninh", ""],
        ["KH" + 8, "Hoàng Thị Lan", "hoangthilan@gmail.com", "0919876543", "Huế", ""],
        ["KH" + 9, "Nguyễn Đức Anh", "nguyenducanh@gmail.com", "0931234567", "Đồng Nai", ""],
        ["KH" + 10, "Phạm Thị Hoa", "phamthihoa@gmail.com", "0903456789", "Bình Dương", ""],
        ["KH" + 11, "Trần Quang Huy", "tranquanghuy@gmail.com", "0965432109", "Vũng Tàu", ""],
        ["KH" + 12, "Lê Thanh Bình", "lethanhbinh@gmail.com", "0956781234", "Phú Quốc", ""],
        ["KH" + 13, "Nguyễn Thị Nga", "nguyenthnga@gmail.com", "0943210987", "Hòa Bình", ""],
        ["KH" + 14, "Đỗ Anh Tuấn", "doanhtuan@gmail.com", "0932109876", "Quy Nhơn", ""],
        ["KH" + 15, "Trần Ngọc Ánh", "tranngocanh@gmail.com", "0916547890", "Thanh Hóa", ""]
        
    ];


    $(document).ready(function () {
        customerData.forEach(customer => {
            customer[5] = `
                <a style = "padding-right: 30px;" onclick="editModal('${customer[0]}')"><i class="fa-light fa-pen-to-square" style="color: #02a7ed;"></i></a>
                <a onclick="deleteCustomer('${customer[0]}')"><i class="fa-sharp fa-solid fa-delete-left" style="color: #ec1818;"></i></a>`;
        });

        $('#customerTable').DataTable({
            columns: [
                { title: "ID", className: "text-center align-middle" },
                { title: "Tên", className: "text-center align-middle" },
                { title: "Email", className: "text-center align-middle" },
                { title: "Số điện thoại", className: "text-center align-middle" },
                { title: "Địa chỉ", className: "text-center align-middle" },
                { title: "Thao tác", className: "text-center align-middle" }
            ],
            data: customerData
        });
    });

    function add() {
        const modalHtml = `
            <div id="addProductModal" style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 20px; z-index: 1001; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <h3>Thêm khách hàng mới</h3>
                <label>Tên: <input type="text" id="addName"></label><br>
                <label>Email: <input type="email" id="addEmail"></label><br>
                <label>Số điện thoại: <input type="text" id="addPhone"></label><br>
                <label>Địa chỉ: <input type="text" id="addAddress"></label><br>
                <button id="saveProductButton">Lưu</button>
                <button id="cancelProductButton">Hủy</button>
            </div>
            <div id="addProductModalOverlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); z-index: 1000;"></div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHtml);

        const table = $('#customerTable').DataTable();
        const newId = "KH" + (table.rows().count() + 1).toString().padStart(2, '0');

        // Lưu khách hàng mới
        document.getElementById('saveProductButton').addEventListener('click', function () {
            const name = document.getElementById('addName').value.trim();
            const email = document.getElementById('addEmail').value.trim();
            const phone = document.getElementById('addPhone').value.trim();
            const address = document.getElementById('addAddress').value.trim();

            if (!name || !email || !phone || !address) {
                alert("Vui lòng điền đầy đủ thông tin!");
                return;
            }

            // Thêm khách hàng mới vào bảng
            const newRow = [
                 newId,
                name,
                email,
                phone,
                address,
                `
                <td>
                <a style="padding-right: 30px;" onclick="editModal(${newId})"><i class="fa-light fa-pen-to-square" style="color: #02a7ed;"></i></a>
                <a onclick="deleteCustomer(${newId})"><i class="fa-sharp fa-solid fa-delete-left" style="color: #ec1818;"></i></a>
                </td>
                `
            ];

            table.row.add(newRow).draw(); // Thêm dữ liệu mới vào bảng
            alert("Khách hàng mới đã được thêm thành công!");

            // Đóng modal
            document.getElementById('addProductModal').remove();
            document.getElementById('addProductModalOverlay').remove();
        });

        // Đóng modal khi nhấn nút Hủy hoặc overlay
        document.getElementById('cancelProductButton').addEventListener('click', closeModal);
        document.getElementById('addProductModalOverlay').addEventListener('click', closeModal);

        function closeModal() {
            document.getElementById('addProductModal').remove();
            document.getElementById('addProductModalOverlay').remove();
        }
    }


    // Gán sự kiện click cho nút Thêm khách hàng
    document.getElementById('addButton').addEventListener('click', add);

    function editModal(id) {
        const table = $('#customerTable').DataTable();
        let rowData;
    
        // Tìm dòng có ID khớp
        table.rows().every(function () {
            if (this.data()[0] == id) {
                rowData = this.data();
            }
        });
    
        // Tạo modal chỉnh sửa
        const modalHtml = `
            <div id="editModal" style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 20px; z-index: 1001; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <h3>Chỉnh sửa khách hàng</h3>

                <label>Tên: <input type="text" id="editModalName" value="${rowData[1]}"></label><br>
                <label>Email: <input type="email" id="editModalEmail" value="${rowData[2]}"></label><br>
                <label>Số điện thoại: <input type="text" id="editModalPhone" value="${rowData[3]}"></label><br>
                <label>Địa chỉ: <input type="text" id="editModalAddress" value="${rowData[4]}"></label><br>
                <button id="saveButton">Lưu</button>
                <button id="cancelButton">Hủy</button>
            </div>
            <div id="editModalOverlay" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); z-index: 1000;"></div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
    
        // Sự kiện lưu chỉnh sửa
        document.getElementById('saveButton').addEventListener('click', function () {
            const name = document.getElementById('editModalName').value.trim();
            const email = document.getElementById('editModalEmail').value.trim();
            const phone = document.getElementById('editModalPhone').value.trim();
            const address = document.getElementById('editModalAddress').value.trim();
    
            if (!name || !email || !phone || !address) {
                alert("Vui lòng điền đầy đủ thông tin!");
                return;
            }
    
            rowData[1] = name;
            rowData[2] = email;
            rowData[3] = phone;
            rowData[4] = address;
    
            // Cập nhật dữ liệu dòng
            table.row(function (idx, data) {
                return data[0] == id;
            }).data(rowData).draw();
    
            alert("Đã lưu thông tin khách hàng!");
    
            // Đóng modal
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
        alert("Đã xóa khách hàng có ID: " + id);
    }
