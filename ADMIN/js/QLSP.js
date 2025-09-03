const pro = localStorage.getItem("product");
const prd = JSON.parse(pro);

const a = prd.map((i) => [
  i.id,
  i.name,
  parseInt(i.price).toLocaleString("vi-VN") + "vnd",
  parseInt(i.old_price).toLocaleString("vi-VN") + "vnd",
  i.discount,
  `<img src="${i.image}" class="img-fluid" alt="" style="max-width: 50px;" />`,
  i.capacity,
  i.schedule || "Theo yêu cầu",
  i.route || "Thiết kế theo yêu cầu",
  i.rental_time || "Theo chính sách của tàu",
  `
    <td>
      <a href="#" style="padding-right: 30px;" onclick="edit('${i.id}')"> <i class="fa-light fa-pen-to-square" style="color: #02a7ed;"></i></a>
      <a href="#" onclick="deleteItem('${i.id}')"><i class="fa-sharp fa-solid fa-delete-left" style="color: #ec1818;"></i></a>
    </td>
  `,
]);

new DataTable("#example", {
  columns: [
    { title: "TT", className: "text-center align-middle" },
    { title: "Tên", className: "text-center align-middle" },
    { title: "Giá ưu đãi", className: "text-center align-middle" },
    { title: "Giá cho thuê", className: "text-center align-middle" },
    { title: "Giảm giá %", className: "text-center align-middle" },
    { title: "Ảnh", className: "text-center align-middle" },
    { title: "Sức chứa", className: "text-center align-middle" },
    { title: "Lịch trình", className: "text-center align-middle" },
    { title: "Lộ trình", className: "text-center align-middle" },
    { title: "Thời gian thuê", className: "text-center align-middle" },
    { title: "Thao tác", className: "text-center align-middle" },
  ],
  data: a,
});

function add() {
  const modalHtml = `
    <div id="addProductModal">
      <h3>Thêm sản phẩm mới</h3>
      <div style="display: flex; gap: 30px; justify-content: space-between; flex-wrap: wrap;">
        <div style="flex: 1; min-width: 250px;">
          <label>Tên sản phẩm:<p style="color: red">*</p> <input type="text" id="nameInputAdd" /></label><br/>
          <label>Giá gốc:<p style="color: red">*</p> <input type="number" id="oldPriceInputAdd" /></label><br/>
          <label>Giảm giá (%): <input type="number" id="discountInputAdd" min="1" max="100" /></label><br/>
          <label>Ảnh (Chọn tệp): <input type="file" id="imageInputAdd" accept="image/*" /></label><br/>
        </div>
        <div style="flex: 1; min-width: 250px;">
          <label>Sức chứa:<p style="color: red">*</p> <input type="number" id="capacityInputAdd" /></label><br/>
          <label>Lịch trình:<p style="color: red">*</p> <input type="text" id="scheduleInputAdd" /></label><br/>
          <label>Lộ trình: <input type="text" id="routeInputAdd" /></label><br/>
          <label>Thời gian thuê: <input type="text" id="rentalTimeInputAdd" /></label><br/>
        </div>
      </div>
      <button id="saveProductButton">Lưu</button>
      <button id="cancelProductButton">Hủy</button>
    </div>
    <div id="addProductModalOverlay"></div>
  `;
  document.body.insertAdjacentHTML("beforeend", modalHtml);

  const table = $("#example").DataTable();
  const lastRowData = table.row(table.rows().count() - 1).data();
  let newId = lastRowData ? lastRowData[0] + 1 : 1;

  document.getElementById("saveProductButton").addEventListener("click", function () {
    const name = document.getElementById("nameInputAdd").value.trim();
    const oldPrice = parseInt(document.getElementById("oldPriceInputAdd").value) || 0;
    const discountInput = document.getElementById("discountInputAdd").value;
    const discount = discountInput ? parseInt(discountInput) : 0;
    const price = Math.round(oldPrice * (1 - discount / 100)) || oldPrice;

    const capacity = parseInt(document.getElementById("capacityInputAdd").value) || 0;
    const schedule = document.getElementById("scheduleInputAdd").value.trim() || "Theo yêu cầu";
    const route = document.getElementById("routeInputAdd").value.trim() || "Thiết kế theo yêu cầu";
    const rentalTime = document.getElementById("rentalTimeInputAdd").value.trim() || "Theo chính sách của tàu";

    const imageFile = document.getElementById("imageInputAdd").files[0];


    if (!name || oldPrice <= 0 || capacity <= 0) {
      alert("Vui lòng điền đầy đủ thông tin bắt buộc (Tên, giá gốc, sức chứa)!");
      return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
      const imageBase64 = e.target.result || "default-image-path.jpg";

      const newProduct = [
        newId,
        name,
        price.toLocaleString("vi-VN") + "vnd",
        oldPrice.toLocaleString("vi-VN") + "vnd",
        discount ? discount + "%" : "0%",
        `<img src="${imageBase64}" class="img-fluid" alt="" style="max-width: 50px;" />`,
        capacity,
        schedule,
        route,
        rentalTime,
        `
        <td>
          <a href="#" style="padding-right: 30px;" onclick="edit('${newId}')"> <i class="fa-light fa-pen-to-square" style="color: #02a7ed;"></i></a>
          <a href="#" onclick="deleteItem('${newId}')"><i class="fa-sharp fa-solid fa-delete-left" style="color: #ec1818;"></i></a>
        </td>
      `,
      ];

      table.row.add(newProduct).draw();
      saveProductToJSON(newProduct);
      alert("Thêm thành công");

      document.getElementById("addProductModal").remove();
      document.getElementById("addProductModalOverlay").remove();
    };

    if (imageFile) {
      reader.readAsDataURL(imageFile);
    } else {
      reader.onload({ target: { result: "default-image-path.jpg" } });
    }
  });

  document.getElementById("cancelProductButton").addEventListener("click", function () {
    document.getElementById("addProductModal").remove();
    document.getElementById("addProductModalOverlay").remove();
  });

  document.getElementById("addProductModalOverlay").addEventListener("click", function () {
    document.getElementById("addProductModal").remove();
    document.getElementById("addProductModalOverlay").remove();
  });
}



function edit(id) {
  const table = $("#example").DataTable();

  table.rows().every(function () {
    if (this.data()[0] == id) {
      const rowContext = this;
      const rowData = this.data();
      console.log(rowData);
      const formHtml = `
              <div id="editModal">
                <h3>Chỉnh sửa sản phẩm</h3>
                <div style="display: flex; gap: 30px; justify-content: space-between; flex-wrap: wrap;">
                  <div style="flex: 1; min-width: 250px;">
                    <label>Tên sản phẩm: <input type="text" id="nameInput" value="${
                      rowData[1]
                    }"/></label><br/>
                   
                    <label>Giá gốc: <input type="number" id="oldPriceInput" value="${rowData[3].replace(
                      /[^0-9]/g,
                      ""
                    )}"/></label><br/>
                    <label>Giảm giá (%): <input type="number" id="discountInput" min="1" max="100" value="${
                      rowData[4] ? rowData[4].replace("%", "") : ""
                    }"/></label><br/>
                    <label>Ảnh : <input type="file" id="imageInput" accept="image/*"/></label><br/>
                  </div>
                  <div style="flex: 1; min-width: 250px;">
                    <label>Sức chứa: <input type="number" id="capacityInput" value="${
                      rowData[6] || 0
                    }"/></label><br/>
                    <label>Lịch trình: <input type="text" id="scheduleInput" value="${
                      rowData[7] || "Theo yêu cầu"
                    }"/></label><br/>
                    <label>Lộ trình: <input type="text" id="routeInput" value="${
                      rowData[8] || "Thiết kế theo yêu cầu"
                    }"/></label><br/>
                    <label>Thời gian thuê: <input type="text" id="rentalTimeInput" value="${
                      rowData[9] || "Theo chính sách của tàu"
                    }"/></label><br/>
                  </div>
                </div>
                
                <div style="display: flex; gap: 10px; justify-content: center; margin-top: 20px;">
                  <button id="saveButton">Lưu</button>
                  <button id="cancelButton">Hủy</button>
                </div>
              </div>
              <div id="editModalOverlay"></div>
      `;
      $("body").append(formHtml);

      let encodedImage = rowData[5].match(/src="([^"]+)"/)?.[1];
      $("#imageInput").on("change", function () {
        const file = this.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = function (e) {
            encodedImage = e.target.result;
          };
          reader.readAsDataURL(file);
        }
      });

      $("#saveButton").click(function () {
        const name = $("#nameInput").val().trim() || rowData[1];

        const oldPrice = parseInt(
          $("#oldPriceInput").val() .replace(/[^0-9]/g, "") || rowData[3].replace(/[^0-9]/g, "") );
        const discount = parseInt(
          $("#discountInput").val() .replace(/[^0-9]/g, "") );
        const price = Math.round(oldPrice * (1 - discount / 100));
        const capacity = parseInt($("#capacityInput").val()) || rowData[6];
        const schedule =
          $("#scheduleInput").val().trim() || rowData[7] || "Theo yêu cầu";
        const route =
          $("#routeInput").val().trim() ||
          rowData[8] ||
          "Thiết kế theo yêu cầu";
        const rentalTime =
          $("#rentalTimeInput").val().trim() ||
          rowData[9] ||
          "Theo chính sách của tàu";

        if (isNaN(oldPrice) || isNaN(capacity)) {
          alert("Giá sản phẩm và sức chứa phải là số hợp lệ!");
          return;
        }

        rowData[1] = name;
        rowData[2] = price.toLocaleString("vi-VN") + "vnd";
        rowData[3] = oldPrice.toLocaleString("vi-VN") + "vnd";
        rowData[4] = discount + "%";
        rowData[5] = `<img src="${encodedImage}" class="img-fluid" alt="" style="max-width: 50px;" />`; // Update image
        rowData[6] = capacity;
        rowData[7] = schedule;
        rowData[8] = route;
        rowData[9] = rentalTime;

        table.row(rowContext).invalidate().draw();

        const updatedProduct = prd.find((p) => p.id == id);
        if (updatedProduct) {
          updatedProduct.name = name;
          updatedProduct.price = price.toString();
          updatedProduct.old_price = oldPrice.toString();
          updatedProduct.discount = discount.toString();
          updatedProduct.image = encodedImage;
          updatedProduct.capacity = capacity;
          updatedProduct.schedule = schedule;
          updatedProduct.route = route;
          updatedProduct.rental_time = rentalTime;
        }

        localStorage.setItem("product", JSON.stringify(prd));
        alert("Cập nhật thành công");

        // Remove modal after save
        $("#editModal").remove();
        $("#editModalOverlay").remove();
      });

      $("#cancelButton").click(function () {
        $("#editModal").remove();
        $("#editModalOverlay").remove();
      });
    }
  });
}

function deleteItem(id) {
  const table = $("#example").DataTable();

  table.rows().every(function () {
    if (this.data()[0] == id) {
      this.remove();
    }
  });
  table.draw();

  const index = prd.findIndex((p) => p.id == id);
  if (index > -1) {
    prd.splice(index, 1);
    localStorage.setItem("product", JSON.stringify(prd));
  }

  alert("Đã xóa sản phẩm có ID: " + id);
}
