document.addEventListener("DOMContentLoaded", () => {
    fetch('../JSON/data1.json')
        .then(response => response.json())
        .then(data => {
            const canoList = document.getElementById("cano-list");
            data.forEach(cano => {
                canoList.innerHTML += `
                        <div class="col-md-3">
                            <div class="card">
                                 <div class="image-container">
                                    <a href="chitiet1.html?id=${cano.id}">
                                    <img src="${cano.image}" class="card-img-top" alt="${cano.name}">
                                    <div class="discount-badge">-${cano.discount} OFF</div> </a> 
                                </div>     
                                <div class="card-body">
                                    <a href="chitiet1.html?id=${cano.id}"><h5 class="card-title1">${cano.name}</h5></a>
                                    <p class="card-text"><i class="fas fa-map-marker-alt icon"></i>Cho Thuê Du Thuyền | Du Thuyền Sài Gòn</p>
                                    <p class="price-label">Giá</p>
                                    <p class="price">${parseInt(cano.price).toLocaleString('vi-VN')} vnd
                                    ${cano.old_price ? ` <span class="old-price">${parseInt(cano.old_price).toLocaleString('vi-VN')} vnd</span>` : ''}</p>
                                    <p><i class="fas fa-calendar-alt icon"></i><span class="text">Lịch khởi hành:</span> <span class="description">${cano.schedule}</span></p>
                                    <p><i class="fas fa-route icon"></i><span class="text">Lộ trình:</span> <span class="description">${cano.route}</span></p>
                                    <p><i class="fas fa-clock icon"></i><span class="text">Thời gian thuê:</span> <span class="description">${cano.rental_time}</span></p>
                                </div>
                                <div class="card-footer">
                                    <span><i class="fas fa-users icon"></i><span class="text">Sức chứa:</span> <span class="description">${cano.capacity}</span></span>
                                    <a class="detail" href="chitiet1.html?id=${cano.id}">Chi tiết <i class="fa-sharp fa-regular fa-arrow-right"></i></a>
                                </div>
                            </div>
                        </div>`;
            });
        })

});
