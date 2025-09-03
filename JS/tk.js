const searchIcon = document.getElementById('search-icon');
const searchBar = document.getElementById('search-bar');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

fetch('../JSON/data.json')
  .then(response => response.json())
  .then(jsonData => {
    data = jsonData;
  })
// Hiển thị thanh tìm kiếm khi click vào biểu tượng
searchIcon.addEventListener('click', () => {
  searchBar.style.display = 'block';
  document.body.classList.add('dimmed');
  searchInput.focus(); 
});

document.addEventListener('click', (e) => {
  if (!searchBar.contains(e.target) && !searchIcon.contains(e.target)) {
    searchBar.style.display = 'none';
    document.body.classList.remove('dimmed');
  }
});

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  if (!query) { 
    searchResults.innerHTML = ''; 
    return; 
  }
  const filteredData = data.filter(item => item.name.toLowerCase().includes(query));
    searchResults.innerHTML = filteredData.map(item => {
      return `
        <div class="search-item">
    
           <a href="chitiet.html?id=${item.id}" style= " text-decoration: none;">
          <h3>${item.name}</h3>
          <p>Giá: ${parseInt(item.price).toLocaleString('vi-VN')}vnd <del>${parseInt(item.old_price).toLocaleString('vi-VN')}vnd</del>  Giảm ${item.discount}</p>
          <p>Mô tả: ${item.description}</p>
        </div>
      `;
    }).join('');
});
