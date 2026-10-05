/* =========================================================
   BẢO THẮNG AUTO - main.js
   Dùng chung cho index.html và detail.html
   Nội dung:
     1. Cấu hình liên hệ
     2. Mảng dữ liệu xe (CARS) - ĐÃ CẬP NHẬT 14 XE
     3. Hàm tiện ích
     4. Danh sách xe yêu thích
     5. Trang chủ: render lưới xe + lọc + sắp xếp
     6. Trang chi tiết: đọc ?id= và đổ dữ liệu
   ========================================================= */

/* ---------- 1. CẤU HÌNH LIÊN HỆ ---------- */
const CONTACT = {
  hotline: '0977634440',
  hotlineText: '0977 634 440',
  zalo: 'https://zalo.me/0977634440'
};

/* ---------- 2. DỮ LIỆU XE ---------- */
const CARS = [
  {
    "id": "lexus-gx470-2007",
    "name": "Lexus GX470",
    "brand": "Lexus",
    "type": "oto",
    "price": 558000000,
    "oldPrice": null,
    "badge": null,
    "year": 2007,
    "km": 0,
    "fuel": "Xăng",
    "gearbox": "Tự động",
    "origin": "Nhập khẩu",
    "body": "SUV",
    "engine": "",
    "color": "",
    "plate": "",
    "location": "Showroom Bảo Thắng, Dĩ An, TP. Hồ Chí Minh",
    "description": "Lexus GX470 đời 2007, xe nhập khẩu nguyên bản, không lỗi.",
    "features": [
      "Xe nhập nguyên bản",
      "Không lỗi"
    ],
    "images": [
      "assets/images/lexus-gx470-2007-1.jpg",
      "assets/images/lexus-gx470-2007-2.jpg",
      "assets/images/lexus-gx470-2007-3.jpg",
      "assets/images/lexus-gx470-2007-4.jpg",
      "assets/images/lexus-gx470-2007-5.jpg",
      "assets/images/lexus-gx470-2007-6.jpg"
    ]
  },
  {
    "id": "ford-ranger-2006",
    "name": "Ford Ranger",
    "brand": "Ford",
    "type": "oto",
    "price": 137000000,
    "oldPrice": null,
    "badge": "Số sàn 2 cầu",
    "year": 2006,
    "km": 0,
    "fuel": "Dầu",
    "gearbox": "Số sàn",
    "origin": "",
    "body": "Bán tải",
    "engine": "",
    "color": "",
    "plate": "",
    "location": "Showroom Bảo Thắng, Dĩ An, TP. Hồ Chí Minh",
    "description": "Ford Ranger đời 2006, số sàn, máy dầu, 2 cầu. Không đâm đụng, không ngập nước.",
    "features": [
      "Số sàn",
      "Máy dầu",
      "2 cầu",
      "Không đâm đụng, không ngập nước"
    ],
    "images": [
      "assets/images/ford-ranger-2006-1.jpg",
      "assets/images/ford-ranger-2006-2.jpg",
      "assets/images/ford-ranger-2006-3.jpg",
      "assets/images/ford-ranger-2006-4.jpg",
      "assets/images/ford-ranger-2006-5.jpg",
      "assets/images/ford-ranger-2006-6.jpg"
    ]
  },
  {
    "id": "mitsubishi-jolie-2004",
    "name": "Mitsubishi Jolie",
    "brand": "Mitsubishi",
    "type": "oto",
    "price": 85000000,
    "oldPrice": null,
    "badge": null,
    "year": 2004,
    "km": 0,
    "fuel": "",
    "gearbox": "Số sàn",
    "origin": "",
    "body": "MPV",
    "engine": "",
    "color": "",
    "plate": "",
    "location": "Showroom Bảo Thắng, Dĩ An, TP. Hồ Chí Minh",
    "description": "Mitsubishi Jolie đời 2004, số sàn, máy lạnh đầy đủ. Không đâm đụng, không ngập nước.",
    "features": [
      "Số sàn",
      "Máy lạnh đầy đủ",
      "Không đâm đụng, không ngập nước"
    ],
    "images": [
      "assets/images/mitsubishi-jolie-2004-1.jpg",
      "assets/images/mitsubishi-jolie-2004-2.jpg",
      "assets/images/mitsubishi-jolie-2004-3.jpg",
      "assets/images/mitsubishi-jolie-2004-4.jpg",
      "assets/images/mitsubishi-jolie-2004-5.jpg",
      "assets/images/mitsubishi-jolie-2004-6.jpg"
    ]
  },
  {
    "id": "hyundai-hd65-2014",
    "name": "Hyundai HD65",
    "brand": "Hyundai",
    "type": "tai",
    "price": 239000000,
    "oldPrice": null,
    "badge": null,
    "year": 2014,
    "km": 0,
    "fuel": "",
    "gearbox": "",
    "origin": "",
    "body": "Thùng kín dài 4m5",
    "engine": "",
    "color": "",
    "plate": "",
    "location": "Showroom Bảo Thắng, Dĩ An, TP. Hồ Chí Minh",
    "description": "Hyundai HD65 đời 2014, tải trọng 1 tấn 6, thùng kín dài 4m5. Nguyên rin, không lỗi.",
    "features": [
      "Tải trọng 1 tấn 6",
      "Thùng kín dài 4m5",
      "Nguyên rin",
      "Không lỗi"
    ],
    "images": [
      "assets/images/hyundai-hd65-2014-1.jpg",
      "assets/images/hyundai-hd65-2014-2.jpg",
      "assets/images/hyundai-hd65-2014-3.jpg",
      "assets/images/hyundai-hd65-2014-4.jpg",
      "assets/images/hyundai-hd65-2014-5.jpg",
      "assets/images/hyundai-hd65-2014-6.jpg"
    ],
    "tonnage": "1,6 tấn"
  },
  {
    "id": "kia-k165-2016",
    "name": "KIA K165",
    "brand": "KIA",
    "type": "tai",
    "price": 187000000,
    "oldPrice": null,
    "badge": null,
    "year": 2016,
    "km": 0,
    "fuel": "",
    "gearbox": "",
    "origin": "",
    "body": "Thùng kín dài 3m5",
    "engine": "",
    "color": "",
    "plate": "",
    "location": "Showroom Bảo Thắng, Dĩ An, TP. Hồ Chí Minh",
    "description": "KIA K165 đời 2016, tải trọng 2 tấn 3, thùng kín dài 3m5. Nguyên rin, không lỗi.",
    "features": [
      "Tải trọng 2 tấn 3",
      "Thùng kín dài 3m5",
      "Nguyên rin",
      "Không lỗi"
    ],
    "images": [
      "assets/images/kia-k165-2016-1.jpg",
      "assets/images/kia-k165-2016-2.jpg",
      "assets/images/kia-k165-2016-3.jpg",
      "assets/images/kia-k165-2016-4.jpg",
      "assets/images/kia-k165-2016-5.jpg",
      "assets/images/kia-k165-2016-6.jpg"
    ],
    "tonnage": "2,3 tấn"
  },
  {
    "id": "isuzu-91ps-2017",
    "name": "Isuzu 91PS",
    "brand": "Isuzu",
    "type": "tai",
    "price": 0,
    "oldPrice": null,
    "badge": null,
    "year": 2017,
    "km": 0,
    "fuel": "",
    "gearbox": "",
    "origin": "",
    "body": "Thùng kèo bạt dài 4m4, 5 bửng mở",
    "engine": "",
    "color": "",
    "plate": "",
    "location": "Showroom Bảo Thắng, Dĩ An, TP. Hồ Chí Minh",
    "description": "Isuzu 91PS đời 2017, tải trọng 1 tấn 990, thùng kèo bạt dài 4m4, 5 bửng mở. Máy số nguyên rin, không đâm đụng, không ngập nước.",
    "features": [
      "Tải trọng 1 tấn 990",
      "Thùng dài 4m4, 5 bửng mở",
      "Máy số nguyên rin",
      "Không đâm đụng, không ngập nước"
    ],
    "images": [
      "assets/images/isuzu-91ps-2017-1.jpg",
      "assets/images/isuzu-91ps-2017-2.jpg",
      "assets/images/isuzu-91ps-2017-3.jpg",
      "assets/images/isuzu-91ps-2017-4.jpg",
      "assets/images/isuzu-91ps-2017-5.jpg",
      "assets/images/isuzu-91ps-2017-6.jpg"
    ],
    "tonnage": "1,99 tấn"
  },
  {
    "id": "isuzu-vinh-phat-2020",
    "name": "Isuzu Vĩnh Phát",
    "brand": "Isuzu",
    "type": "tai",
    "price": 279000000,
    "oldPrice": null,
    "badge": null,
    "year": 2020,
    "km": 0,
    "fuel": "",
    "gearbox": "",
    "origin": "",
    "body": "Thùng kèo bạt dài 6m1, 5 bửng mở",
    "engine": "",
    "color": "",
    "plate": "",
    "location": "Showroom Bảo Thắng, Dĩ An, TP. Hồ Chí Minh",
    "description": "Isuzu Vĩnh Phát đời 2020, tải trọng 1 tấn 7, thùng kèo bạt 5 bửng mở dài 6m1.",
    "features": [
      "Tải trọng 1 tấn 7",
      "Thùng dài 6m1, 5 bửng mở"
    ],
    "images": [
      "assets/images/isuzu-vinh-phat-2020-1.jpg",
      "assets/images/isuzu-vinh-phat-2020-2.jpg",
      "assets/images/isuzu-vinh-phat-2020-3.jpg",
      "assets/images/isuzu-vinh-phat-2020-4.jpg",
      "assets/images/isuzu-vinh-phat-2020-5.jpg",
      "assets/images/isuzu-vinh-phat-2020-6.jpg"
    ],
    "tonnage": "1,7 tấn"
  },
  {
    "id": "isuzu-3t4-2007",
    "name": "Isuzu 3,4 tấn",
    "brand": "Isuzu",
    "type": "tai",
    "price": 177000000,
    "oldPrice": null,
    "badge": null,
    "year": 2007,
    "km": 0,
    "fuel": "",
    "gearbox": "",
    "origin": "",
    "body": "Thùng kín dài 3m5",
    "engine": "",
    "color": "",
    "plate": "",
    "location": "Showroom Bảo Thắng, Dĩ An, TP. Hồ Chí Minh",
    "description": "Isuzu đời 2007, tải trọng 3 tấn 4, thùng kín dài 3m5. Không lỗi.",
    "features": [
      "Tải trọng 3 tấn 4",
      "Thùng kín dài 3m5",
      "Không lỗi"
    ],
    "images": [
      "assets/images/isuzu-3t4-2007-1.jpg",
      "assets/images/isuzu-3t4-2007-2.jpg",
      "assets/images/isuzu-3t4-2007-3.jpg",
      "assets/images/isuzu-3t4-2007-4.jpg",
      "assets/images/isuzu-3t4-2007-5.jpg",
      "assets/images/isuzu-3t4-2007-6.jpg"
    ],
    "tonnage": "3,4 tấn"
  },
  {
    "id": "mitsubishi-canter-2007",
    "name": "Mitsubishi Canter",
    "brand": "Mitsubishi",
    "type": "tai",
    "price": 178000000,
    "oldPrice": null,
    "badge": null,
    "year": 2007,
    "km": 0,
    "fuel": "",
    "gearbox": "",
    "origin": "",
    "body": "Thùng bạt dài 6m1, 5 bửng mở",
    "engine": "",
    "color": "",
    "plate": "",
    "location": "Showroom Bảo Thắng, Dĩ An, TP. Hồ Chí Minh",
    "description": "Mitsubishi Canter đời 2007, tải trọng 1 tấn 3, thùng bạt 5 bửng mở dài 6m1.",
    "features": [
      "Tải trọng 1 tấn 3",
      "Thùng dài 6m1, 5 bửng mở"
    ],
    "images": [
      "assets/images/mitsubishi-canter-2007-1.jpg",
      "assets/images/mitsubishi-canter-2007-2.jpg",
      "assets/images/mitsubishi-canter-2007-3.jpg",
      "assets/images/mitsubishi-canter-2007-4.jpg",
      "assets/images/mitsubishi-canter-2007-5.jpg",
      "assets/images/mitsubishi-canter-2007-6.jpg"
    ],
    "tonnage": "1,3 tấn"
  },
  {
    "id": "suzuki-550kg-2009",
    "name": "Suzuki 550 kg",
    "brand": "Suzuki",
    "type": "tai",
    "price": 87000000,
    "oldPrice": null,
    "badge": "Giá tốt",
    "year": 2009,
    "km": 0,
    "fuel": "",
    "gearbox": "",
    "origin": "",
    "body": "Thùng kín full inox",
    "engine": "",
    "color": "",
    "plate": "",
    "location": "Showroom Bảo Thắng, Dĩ An, TP. Hồ Chí Minh",
    "description": "Xe tải Suzuki 550 kg đời 2009, thùng kín full inox.",
    "features": [
      "Thùng kín full inox"
    ],
    "images": [
      "assets/images/suzuki-550kg-2009-1.jpg",
      "assets/images/suzuki-550kg-2009-2.jpg",
      "assets/images/suzuki-550kg-2009-3.jpg",
      "assets/images/suzuki-550kg-2009-4.jpg",
      "assets/images/suzuki-550kg-2009-5.jpg",
      "assets/images/suzuki-550kg-2009-6.jpg"
    ],
    "tonnage": "550 kg"
  },
  {
    "id": "tata-2022",
    "name": "TATA",
    "brand": "TATA",
    "type": "tai",
    "price": 0,
    "oldPrice": null,
    "badge": null,
    "year": 2022,
    "km": 0,
    "fuel": "Dầu",
    "gearbox": "",
    "origin": "",
    "body": "Thùng kín dài 2m7",
    "engine": "",
    "color": "",
    "plate": "",
    "location": "Showroom Bảo Thắng, Dĩ An, TP. Hồ Chí Minh",
    "description": "Xe tải TATA đời 2022, tải trọng 1 tấn 130 kg, máy dầu, thùng kín dài 2m7. Máy lạnh đầy đủ, nguyên rin, không đâm đụng, không ngập nước.",
    "features": [
      "Tải trọng 1 tấn 130 kg",
      "Máy dầu",
      "Thùng kín dài 2m7",
      "Máy lạnh đầy đủ",
      "Nguyên rin",
      "Không đâm đụng, không ngập nước"
    ],
    "images": [
      "assets/images/tata-2022-1.jpg",
      "assets/images/tata-2022-2.jpg",
      "assets/images/tata-2022-3.jpg",
      "assets/images/tata-2022-4.jpg",
      "assets/images/tata-2022-5.jpg",
      "assets/images/tata-2022-6.jpg"
    ],
    "tonnage": "1,13 tấn"
  },
  {
    "id": "thaco-2016",
    "name": "Thaco",
    "brand": "Thaco",
    "type": "tai",
    "price": 100000000,
    "oldPrice": null,
    "badge": null,
    "year": 2016,
    "km": 0,
    "fuel": "",
    "gearbox": "",
    "origin": "",
    "body": "Thùng kèo bạt dài 2m5, bửng mở",
    "engine": "",
    "color": "",
    "plate": "",
    "location": "Showroom Bảo Thắng, Dĩ An, TP. Hồ Chí Minh",
    "description": "Xe tải Thaco đời 2016, tải trọng 775 kg, thùng kèo bạt bửng mở dài 2m5. Máy lạnh đầy đủ, không đâm đụng, không ngập nước.",
    "features": [
      "Tải trọng 775 kg",
      "Thùng dài 2m5, bửng mở",
      "Máy lạnh đầy đủ",
      "Không đâm đụng, không ngập nước"
    ],
    "images": [
      "assets/images/thaco-2016-1.jpg",
      "assets/images/thaco-2016-2.jpg",
      "assets/images/thaco-2016-3.jpg",
      "assets/images/thaco-2016-4.jpg",
      "assets/images/thaco-2016-5.jpg",
      "assets/images/thaco-2016-6.jpg"
    ],
    "tonnage": "775 kg"
  },
  {
    "id": "veam-2016",
    "name": "Veam",
    "brand": "Veam",
    "type": "tai",
    "price": 198000000,
    "oldPrice": null,
    "badge": null,
    "year": 2016,
    "km": 0,
    "fuel": "",
    "gearbox": "",
    "origin": "",
    "body": "Thùng kín dài 6m1",
    "engine": "",
    "color": "",
    "plate": "",
    "location": "Showroom Bảo Thắng, Dĩ An, TP. Hồ Chí Minh",
    "description": "Xe tải Veam đời 2016, tải trọng 3 tấn 5, thùng kín dài 6m1.",
    "features": [
      "Tải trọng 3,5 tấn",
      "Thùng kín dài 6m1"
    ],
    "images": [
      "assets/images/veam-2016-1.jpg",
      "assets/images/veam-2016-2.jpg",
      "assets/images/veam-2016-3.jpg",
      "assets/images/veam-2016-4.jpg",
      "assets/images/veam-2016-5.jpg",
      "assets/images/veam-2016-6.jpg"
    ],
    "tonnage": "3,5 tấn"
  }
];

/* ---------- 3. HÀM TIỆN ÍCH ---------- */
function formatPrice(value) {
  if (!value || value <= 0) return 'Liên hệ';
  if (value >= 1000000000) {
    const ty = (value / 1000000000).toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
    return ty.replace('.', ',') + ' tỷ';
  }
  return Math.round(value / 1000000) + ' triệu';
}

function formatKm(km) {
  if (!km) return '';
  return Number(km).toLocaleString('vi-VN') + ' km';
}

function placeholder(text, w = 400, h = 260) {
  const label = encodeURIComponent(text).replace(/%20/g, '+');
  return `https://placehold.co/${w}x${h}/e6ebf2/64748b?text=${label}`;
}

function typeLabel(type) {
  return type === 'tai' ? 'Xe tải' : 'Ô tô con';
}

function getCarById(id) {
  return CARS.find(car => car.id === id) || null;
}

/* ---------- 4. XE YÊU THÍCH ---------- */
const SAVED_KEY = 'btauto_saved';

function getSaved() {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function setSaved(list) {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(list));
  } catch (e) {}
  updateSavedCount();
}

function toggleSaved(id) {
  const list = getSaved();
  const index = list.indexOf(id);
  if (index > -1) list.splice(index, 1);
  else list.push(id);
  setSaved(list);
  return index === -1; 
}

function updateSavedCount() {
  const el = document.getElementById('savedCount');
  if (el) el.textContent = '(' + getSaved().length + ')';
}

/* ---------- MENU MOBILE ---------- */
function initNavToggle() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.innerHTML = open ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>' : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- 5. TẠO THẺ XE ---------- */
function buildCarCard(car) {
  const saved = getSaved().includes(car.id);
  const img = car.images && car.images[0] ? car.images[0] : placeholder(car.name);
  const tonnage = car.type === 'tai' && car.tonnage ? `<li><i class="fa-solid fa-weight-hanging" aria-hidden="true"></i> ${car.tonnage}</li>` : '';

  const card = document.createElement('article');
  card.className = 'car-card';
  card.dataset.id = car.id;
  card.tabIndex = 0;
  card.setAttribute('role', 'link');
  card.innerHTML = `
    <div class="car-img">
      ${car.badge ? `<span class="car-badge">${car.badge}</span>` : ''}
      <button type="button" class="save-btn ${saved ? 'is-saved' : ''}" aria-label="Lưu xe này">
        <i class="fa-${saved ? 'solid' : 'regular'} fa-heart" aria-hidden="true"></i>
      </button>
      <img src="${img}" alt="${car.name}" loading="lazy"
           onerror="this.onerror=null; this.src='${placeholder(car.name)}'">
    </div>
    <div class="car-body">
      <span class="car-type">${typeLabel(car.type)}</span>
      <h3 class="car-name">${car.name}</h3>
      <ul class="car-specs">
        ${[['fa-regular fa-calendar',car.year],['fa-solid fa-gauge-high',formatKm(car.km)],['fa-solid fa-gas-pump',car.fuel],['fa-solid fa-gears',car.gearbox]].filter(x=>x[1]).map(x=>`<li><i class="${x[0]}" aria-hidden="true"></i> ${x[1]}</li>`).join('')}
        ${tonnage}
      </ul>
      <div class="car-price-row">
        <div>
          <span class="car-price">${formatPrice(car.price)}</span>
          ${car.oldPrice ? `<span class="car-price-old">${formatPrice(car.oldPrice)}</span>` : ''}
        </div>
        <span class="car-link">Xem chi tiết <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
      </div>
    </div>`;

  const goDetail = () => { window.location.href = 'detail.html?id=' + encodeURIComponent(car.id); };
  card.addEventListener('click', goDetail);
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goDetail(); }
  });

  const saveBtn = card.querySelector('.save-btn');
  saveBtn.addEventListener('click', e => {
    e.stopPropagation();
    const nowSaved = toggleSaved(car.id);
    saveBtn.classList.toggle('is-saved', nowSaved);
    saveBtn.innerHTML = `<i class="fa-${nowSaved ? 'solid' : 'regular'} fa-heart" aria-hidden="true"></i>`;
  });

  return card;
}

/* ---------- 6. TRANG CHỦ ---------- */
function initHomePage() {
  const grid = document.getElementById('latest-cars-grid');
  if (!grid) return; 

  const state = { type: 'all', brand: '', gear: '', fuel: '', maxPrice: 0, sort: 'new' };

  const brandSelect = document.getElementById('filterBrand');
  const gearSelect = document.getElementById('filterGear');
  const fuelSelect = document.getElementById('filterFuel');
  const priceSelect = document.getElementById('filterPrice');
  const sortSelect = document.getElementById('sortSelect');
  const countEl = document.getElementById('resultCount');
  const statTotal = document.getElementById('statTotal');

  if (statTotal) statTotal.textContent = CARS.length;

  if (brandSelect) {
    [...new Set(CARS.map(c => c.brand))].sort().forEach(brand => {
      const opt = document.createElement('option');
      opt.value = brand;
      opt.textContent = brand;
      brandSelect.appendChild(opt);
    });
  }

  function applyFilter() {
    let list = CARS.filter(car => {
      if (state.type !== 'all' && car.type !== state.type) return false;
      if (state.brand && car.brand !== state.brand) return false;
      if (state.gear && car.gearbox && car.gearbox !== state.gear) return false;
      if (state.fuel && car.fuel && car.fuel !== state.fuel) return false;
      if (state.maxPrice && car.price > state.maxPrice) return false;
      return true;
    });

    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (state.sort === 'km-asc') list.sort((a, b) => (a.km || 1e12) - (b.km || 1e12));

    renderGrid(list);
  }

  function renderGrid(list) {
    grid.innerHTML = '';

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
          <h3>Chưa có xe khớp bộ lọc này</h3>
          <p>Bạn thử nới mức giá hoặc bỏ chọn hãng xe. Cần gấp thì gọi ${CONTACT.hotlineText}, chúng tôi tìm xe theo yêu cầu.</p>
        </div>`;
    } else {
      const frag = document.createDocumentFragment();
      list.forEach(car => frag.appendChild(buildCarCard(car)));
      grid.appendChild(frag);
    }

    if (countEl) {
      countEl.textContent = list.length
        ? `Đang hiển thị ${list.length} trong ${CARS.length} xe tại showroom`
        : 'Không có xe nào khớp bộ lọc';
    }
  }

  const tabs = document.getElementById('typeTabs');
  if (tabs) {
    tabs.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn) return;
      tabs.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.type = btn.dataset.type;
      applyFilter();
    });
  }

  document.querySelectorAll('[data-filter-type]').forEach(link => {
    link.addEventListener('click', () => {
      state.type = link.dataset.filterType;
      if (tabs) {
        tabs.querySelectorAll('button').forEach(b => {
          b.classList.toggle('active', b.dataset.type === state.type);
        });
      }
      applyFilter();
    });
  });

  const form = document.getElementById('searchForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      state.brand = brandSelect ? brandSelect.value : '';
      state.gear = gearSelect ? gearSelect.value : '';
      state.fuel = fuelSelect ? fuelSelect.value : '';
      state.maxPrice = priceSelect ? Number(priceSelect.value || 0) : 0;
      applyFilter();
      document.getElementById('danh-sach-xe').scrollIntoView({ behavior: 'smooth' });
    });

    form.addEventListener('reset', () => {
      setTimeout(() => {
        state.brand = state.gear = state.fuel = '';
        state.maxPrice = 0;
        state.type = 'all';
        if (tabs) {
          tabs.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.type === 'all'));
        }
        applyFilter();
      }, 0);
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      applyFilter();
    });
  }

  const brandGrid = document.getElementById('brandGrid');
  if (brandGrid) {
    brandGrid.addEventListener('click', e => {
      const btn = e.target.closest('.brand-item');
      if (!btn) return;
      const brand = btn.dataset.brand;
      const same = state.brand === brand;

      brandGrid.querySelectorAll('.brand-item').forEach(b => b.classList.remove('active'));
      state.brand = same ? '' : brand;
      if (!same) btn.classList.add('active');
      if (brandSelect) brandSelect.value = state.brand;

      state.type = 'all';
      if (tabs) tabs.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.type === 'all'));

      applyFilter();
      document.getElementById('danh-sach-xe').scrollIntoView({ behavior: 'smooth' });
    });
  }

  const reviewsGrid = document.getElementById('reviewsGrid');
  document.querySelectorAll('[data-scroll]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!reviewsGrid) return;
      reviewsGrid.scrollBy({ left: Number(btn.dataset.scroll) * 300, behavior: 'smooth' });
    });
  });

  applyFilter();
}

/* ---------- 7. TRANG CHI TIẾT ---------- */
function initDetailPage() {
  const content = document.getElementById('detailContent');
  if (!content) return; 

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const car = getCarById(id);

  if (!car) {
    content.hidden = true;
    const nf = document.getElementById('notFound');
    if (nf) nf.hidden = false;
    document.title = 'Không tìm thấy xe - Ô tô Bảo Thắng';
    return;
  }

  document.title = car.name + ' - Ô tô Bảo Thắng';

  const metaDesc = `${car.name} đời ${car.year}, giá ${formatPrice(car.price)}. ${car.description}`.slice(0, 155);
  const metaDescEl = document.getElementById('metaDescription');
  if (metaDescEl) metaDescEl.setAttribute('content', metaDesc);
  const ogTitleEl = document.getElementById('ogTitle');
  if (ogTitleEl) ogTitleEl.setAttribute('content', car.name + ' - Ô tô Bảo Thắng');
  const ogDescEl = document.getElementById('ogDescription');
  if (ogDescEl) ogDescEl.setAttribute('content', metaDesc);
  const ogImageEl = document.getElementById('ogImage');
  if (ogImageEl && car.images && car.images[0]) ogImageEl.setAttribute('content', car.images[0]);

  document.getElementById('crumbType').textContent = typeLabel(car.type);
  document.getElementById('crumbName').textContent = car.name;
  document.getElementById('carTitle').textContent = car.name;
  document.getElementById('carTitleMobile').textContent = car.name;
  document.getElementById('carPrice').textContent = formatPrice(car.price);
  document.getElementById('carPriceMobile').textContent = formatPrice(car.price);

  const oldPriceEl = document.getElementById('carOldPrice');
  if (car.oldPrice) {
    oldPriceEl.textContent = 'Giá cũ ' + formatPrice(car.oldPrice);
    oldPriceEl.hidden = false;
  }

  document.getElementById('carMeta').innerHTML =
    [car.year, formatKm(car.km), car.gearbox, car.fuel].filter(Boolean).map(v => '<span>' + v + '</span>').join('');

  const badgeEl = document.getElementById('galleryBadge');
  if (car.badge) {
    badgeEl.textContent = car.badge;
    badgeEl.hidden = false;
  }

  const mainImage = document.getElementById('mainImage');
  const thumbs = document.getElementById('galleryThumbs');
  const images = (car.images && car.images.length) ? car.images : [placeholder(car.name, 800, 520)];

  mainImage.src = images[0];
  mainImage.alt = car.name;

  thumbs.innerHTML = '';
  images.forEach((src, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'thumb' + (i === 0 ? ' active' : '');
    btn.setAttribute('aria-label', `Xem ảnh ${i + 1}`);
    btn.innerHTML = `<img src="${src}" alt="${car.name} ảnh ${i + 1}" loading="lazy"
        onerror="this.onerror=null; this.src='${placeholder('Anh ' + (i + 1), 160, 110)}'">`;
    btn.addEventListener('click', () => {
      mainImage.src = src;
      thumbs.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
    });
    thumbs.appendChild(btn);
  });

  const quick = [
    { icon: 'fa-regular fa-calendar', label: 'Đời xe', value: car.year },
    { icon: 'fa-solid fa-gauge-high', label: 'Số km đã đi', value: formatKm(car.km) },
    { icon: 'fa-solid fa-gears', label: 'Hộp số', value: car.gearbox },
    { icon: 'fa-solid fa-gas-pump', label: 'Nhiên liệu', value: car.fuel }
  ];
  document.getElementById('quickSpecs').innerHTML = quick.filter(i => i.value).map(item => `
    <div class="quick-item">
      <i class="${item.icon}"></i>
      <div><span>${item.label}</span><strong>${item.value}</strong></div>
    </div>`).join('');

  const specs = [
    ['Hãng xe', car.brand],
    ['Loại xe', typeLabel(car.type)],
    ['Kiểu dáng', car.body],
    car.tonnage ? ['Tải trọng', car.tonnage] : null,
    ['Đời xe', car.year],
    ['Số km đã đi', formatKm(car.km)],
    ['Động cơ', car.engine],
    ['Nhiên liệu', car.fuel],
    ['Hộp số', car.gearbox],
    ['Xuất xứ', car.origin],
    ['Màu ngoại thất', car.color],
    ['Giấy tờ', car.plate],
    ['Vị trí xem xe', car.location]
  ].filter(s => s && s[1]);

  document.getElementById('specTable').innerHTML = specs
    .map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('');

  document.getElementById('carDescription').textContent = car.description;
  document.getElementById('featureList').innerHTML = (car.features || [])
    .map(f => `<li><i class="fa-solid fa-check" aria-hidden="true"></i> ${f}</li>`).join('');

  const btnZalo = document.getElementById('btnZalo');
  if (btnZalo) {
    btnZalo.href = CONTACT.zalo;
    btnZalo.target = '_blank';
    btnZalo.rel = 'noopener';
  }

  const leadForm = document.getElementById('leadForm');
  const leadStatus = document.getElementById('leadStatus');
  if (leadForm) {
    leadForm.addEventListener('submit', e => {
      e.preventDefault();
      const phone = document.getElementById('leadPhone').value.trim();
      const digits = phone.replace(/\D/g, '');

      if (digits.length < 9 || digits.length > 11) {
        leadStatus.textContent = 'Số điện thoại cần 10 số, ví dụ 0977634440.';
        leadStatus.className = 'form-status error';
        return;
      }

      leadStatus.textContent = `Đã nhận yêu cầu cho xe ${car.name}. `;
      leadStatus.className = 'form-status success';
      leadForm.reset();
    });
  }

  const relatedGrid = document.getElementById('relatedGrid');
  if (relatedGrid) {
    const related = CARS
      .filter(c => c.id !== car.id)
      .sort((a, b) => Math.abs(a.price - car.price) - Math.abs(b.price - car.price))
      .slice(0, 4);

    const frag = document.createDocumentFragment();
    related.forEach(c => frag.appendChild(buildCarCard(c)));
    relatedGrid.appendChild(frag);
  }
}

/* ---------- KHỞI ĐỘNG ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initNavToggle();
  updateSavedCount();
  initHomePage();
  initDetailPage();
});