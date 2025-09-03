const storedData = localStorage.getItem('product');
const data = JSON.parse(storedData);
const yachtList = document.getElementById("yacht-list");
const itemsPerPage = 8;
let currentPage = 1;
const totalPages = Math.ceil(data.length / itemsPerPage);
const renderYachts = (page) => {
    yachtList.innerHTML = '';
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedYachts = data.slice(start, end);
    paginatedYachts.forEach(yacht => {
        yachtList.innerHTML += `
                        <div class="col-md-3">
                            <div class="card">
                                <div class="image-container">
                                    <a href="chitiet.html?id=${yacht.id}">
                                    <img src="${yacht.image}" class="card-img-top" alt="${yacht.name}">
                                    <div class="discount-badge">-${yacht.discount} OFF</div> </a> 
                                </div>     
                                <div class="card-body">
                                    <a href="chitiet.html?id=${yacht.id}"><h5 class="card-title1">${yacht.name}</h5></a>
                                    <p class="card-text"><i class="fas fa-map-marker-alt icon"></i>Cho Thuê Du Thuyền | Du Thuyền Sài Gòn</p>
                                    <p class="price-label">Giá</p>
                                    <p class="price">${parseInt(yacht.price).toLocaleString('vi-VN')} vnd
                                    ${yacht.old_price ? ` <span class="old-price">${parseInt(yacht.old_price).toLocaleString('vi-VN')} vnd</span>` : ''}</p>
                                    <p><i class="fas fa-calendar-alt icon"></i><span class="text">Lịch khởi hành:</span> <span class="description">${yacht.schedule}</span></p>
                                    <p><i class="fas fa-route icon"></i><span class="text">Lộ trình:</span> <span class="description">${yacht.route}</span></p>
                                    <p><i class="fas fa-clock icon"></i><span class="text">Thời gian thuê:</span> <span class="description">${yacht.rental_time}</span></p>
                                </div>
                                <div class="card-footer">
                                    <span><i class="fas fa-users icon"></i><span class="text">Sức chứa:</span> <span class="description">${yacht.capacity}</span></span>
                                    <a class="detail" href="chitiet.html?id=${yacht.id}">Chi tiết <i class="fa-sharp fa-regular fa-arrow-right"></i></a>
                                </div>
                            </div>
                        </div>`;
    });
    updatePagination();
};
const updatePagination = () => {
    const pagination = document.getElementById('pagination');
    pagination.innerHTML = '';
    const prevButton = document.createElement('button');
    prevButton.className = 'button';
    prevButton.id = 'prev-btn';
    prevButton.innerHTML = '<i class="fa-solid fa-chevrons-left"></i>';
    prevButton.disabled = currentPage === 1;
    pagination.appendChild(prevButton);

    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            pageNumbers.push(i);
        } else if (pageNumbers[pageNumbers.length - 1] !== '...') {
            pageNumbers.push('...');
        }
    }
    pageNumbers.forEach(pageNumber => {
        const pageButton = document.createElement('button');
        pageButton.className = 'button';
        pageButton.innerText = pageNumber;


        if (pageNumber !== '...') {
            pageButton.addEventListener('click', () => {
                currentPage = pageNumber;
                renderYachts(currentPage);
            });

            if (pageNumber === currentPage) {
                pageButton.classList.add('active-page');
            }
        } else {
            pageButton.disabled = true;
        }
        pagination.appendChild(pageButton);
    });
    const nextButton = document.createElement('button');
    nextButton.className = 'button';
    nextButton.id = 'next-btn';
    nextButton.innerHTML = '<i class="fa-solid fa-chevrons-right"></i>';
    nextButton.disabled = currentPage === totalPages;
    pagination.appendChild(nextButton);
    window.scrollTo(0, 0);
};
document.getElementById('pagination').addEventListener('click', (event) => {
    if (event.target.id === 'prev-btn' && currentPage > 1) {
        currentPage--;
        renderYachts(currentPage);
    }
    if (event.target.id === 'next-btn' && currentPage < totalPages) {
        currentPage++;
        renderYachts(currentPage);
    }
});
renderYachts(currentPage);