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
  hotline: '0909123456',
  hotlineText: '0909 123 456',
  zalo: 'https://zalo.me/0909123456'
};

/* ---------- 2. DỮ LIỆU XE ---------- */
const CARS = [
  // --- NHÓM 1: 8 XE BAN ĐẦU ---
  {
    id: 'vios-2019-g',
    name: 'Toyota Vios 1.5G AT',
    brand: 'Toyota',
    type: 'oto',
    price: 425000000,
    oldPrice: 455000000,
    badge: 'Giảm 30 triệu',
    year: 2019,
    km: 62000,
    fuel: 'Xăng',
    gearbox: 'Tự động',
    origin: 'Lắp ráp trong nước',
    body: 'Sedan 5 chỗ',
    engine: '1.5L, 107 mã lực',
    color: 'Bạc',
    plate: 'Biển TP.HCM, xe 1 chủ',
    location: 'Showroom Bảo Thắng',
    description: 'Xe gia đình sử dụng kỹ, bảo dưỡng đúng hạn tại hãng, sổ bảo dưỡng đầy đủ. Nội thất còn nguyên nilon sàn, máy và hộp số êm, lốp còn khoảng 80%.',
    features: ['Camera lùi', 'Màn hình DVD Android', 'Cảm biến lùi', 'Ghế bọc da', 'Phanh ABS', 'Cân bằng điện tử'],
    images: ['assets/images/vios-1.jpg', 'assets/images/vios-2.jpg', 'assets/images/vios-3.jpg', 'assets/images/vios-4.jpg']
  },
  {
    id: 'morning-2021-xline',
    name: 'KIA Morning X-Line AT',
    brand: 'KIA',
    type: 'oto',
    price: 335000000,
    oldPrice: null,
    badge: 'Xe chạy ít',
    year: 2021,
    km: 31000,
    fuel: 'Xăng',
    gearbox: 'Tự động',
    origin: 'Lắp ráp trong nước',
    body: 'Hatchback 5 chỗ',
    engine: '1.25L, 83 mã lực',
    color: 'Trắng',
    plate: 'Biển Bình Dương',
    location: 'Showroom Bảo Thắng',
    description: 'Xe nữ chủ đi làm nội thành, odo thật 31.000 km. Sơn nguyên bản toàn bộ, gầm chắc, rất tiết kiệm nhiên liệu, phù hợp gia đình mua xe đầu tiên.',
    features: ['Cảm biến lùi', 'Camera lùi', 'Màn hình cảm ứng', 'Điều hoà tự động', 'Khởi động nút bấm'],
    images: ['assets/images/morning-1.jpg', 'assets/images/morning-2.jpg', 'assets/images/morning-3.jpg']
  },
  {
    id: 'mazda3-2020-luxury',
    name: 'Mazda 3 1.5 Luxury',
    brand: 'Mazda',
    type: 'oto',
    price: 565000000,
    oldPrice: 590000000,
    badge: 'Giảm 25 triệu',
    year: 2020,
    km: 48000,
    fuel: 'Xăng',
    gearbox: 'Tự động',
    origin: 'Lắp ráp trong nước',
    body: 'Sedan 5 chỗ',
    engine: '1.5L Skyactiv, 110 mã lực',
    color: 'Đỏ',
    plate: 'Biển TP.HCM',
    location: 'Showroom Bảo Thắng',
    description: 'Bản Luxury còn rất mới, cách âm và nội thất hơn hẳn xe cùng tầm giá. Xe chưa qua sửa chữa lớn, hồ sơ bảo dưỡng tại Mazda chính hãng.',
    features: ['Cruise control', 'Cảm biến trước sau', 'Đèn LED tự động', 'Khởi động từ xa', 'Gương gập điện'],
    images: ['assets/images/mazda3-1.jpg', 'assets/images/mazda3-2.jpg', 'assets/images/mazda3-3.jpg', 'assets/images/mazda3-4.jpg']
  },
  {
    id: 'ranger-2018-xls',
    name: 'Ford Ranger XLS 4x2 AT',
    brand: 'Ford',
    type: 'oto',
    price: 585000000,
    oldPrice: null,
    badge: null,
    year: 2018,
    km: 96000,
    fuel: 'Dầu',
    gearbox: 'Tự động',
    origin: 'Nhập khẩu Thái Lan',
    body: 'Bán tải 5 chỗ',
    engine: '2.2L Diesel, 158 mã lực',
    color: 'Xám',
    plate: 'Biển Đồng Nai',
    location: 'Showroom Bảo Thắng',
    description: 'Bán tải chạy được cả việc gia đình và chở hàng nhẹ, thùng nguyên bản không móp. Máy dầu khoẻ, vừa thay dầu và bộ lọc, gầm được rửa và kiểm tra sạch sẽ.',
    features: ['Lót thùng', 'Nắp thùng cuộn', 'Màn hình Android', 'Camera lùi', 'Bệ bước chân'],
    images: ['assets/images/ranger-1.jpg', 'assets/images/ranger-2.jpg', 'assets/images/ranger-3.jpg']
  },
  {
    id: 'porter-h150-2020',
    name: 'Hyundai New Porter H150 1,5 tấn',
    brand: 'Hyundai',
    type: 'tai',
    price: 320000000,
    oldPrice: 338000000,
    badge: 'Giảm 18 triệu',
    year: 2020,
    km: 78000,
    fuel: 'Dầu',
    gearbox: 'Số sàn',
    origin: 'Lắp ráp trong nước',
    body: 'Thùng mui bạt',
    engine: '2.5L Diesel, 130 mã lực',
    color: 'Trắng',
    plate: 'Biển TP.HCM, còn hạn đăng kiểm',
    tonnage: '1,5 tấn',
    location: 'Showroom Bảo Thắng',
    description: 'Xe tải nhẹ chạy phố rất linh hoạt, vào được nhiều tuyến đường cấm giờ. Thùng mui bạt còn tốt, bạt mới thay, khung thùng không rỉ.',
    features: ['Thùng mui bạt mới', 'Còn hạn đăng kiểm dài', 'Phù hợp chở hàng nội thành', 'Đã thay lốp trước'],
    images: ['assets/images/porter-1.jpg', 'assets/images/porter-2.jpg', 'assets/images/porter-3.jpg']
  },
  {
    id: 'ollin-700b-2019',
    name: 'Thaco Ollin 700B 7 tấn',
    brand: 'Thaco',
    type: 'tai',
    price: 395000000,
    oldPrice: null,
    badge: null,
    year: 2019,
    km: 142000,
    fuel: 'Dầu',
    gearbox: 'Số sàn',
    origin: 'Lắp ráp trong nước',
    body: 'Thùng kín',
    engine: '3.8L Diesel, 140 mã lực',
    color: 'Xanh',
    plate: 'Biển Long An',
    tonnage: '7 tấn',
    location: 'Showroom Bảo Thắng',
    description: 'Xe chở hàng liên tỉnh, máy nguyên bản chưa đại tu. Thùng kín kích thước 6,2 m, sàn thùng còn chắc, nhíp và bạc nhíp vừa kiểm tra.',
    features: ['Thùng kín 6,2 m', 'Máy chưa đại tu', 'Nhíp mới kiểm tra', 'Hỗ trợ vay 70%'],
    images: ['assets/images/ollin-1.jpg', 'assets/images/ollin-2.jpg', 'assets/images/ollin-3.jpg']
  },
  {
    id: 'isuzu-qkr230-2021',
    name: 'Isuzu QKR 230 2,3 tấn',
    brand: 'Isuzu',
    type: 'tai',
    price: 425000000,
    oldPrice: 445000000,
    badge: 'Mới về',
    year: 2021,
    km: 64000,
    fuel: 'Dầu',
    gearbox: 'Số sàn',
    origin: 'Lắp ráp trong nước',
    body: 'Thùng bạt inox',
    engine: '2.8L Diesel, 110 mã lực',
    color: 'Trắng',
    plate: 'Biển TP.HCM',
    tonnage: '2,3 tấn',
    location: 'Showroom Bảo Thắng',
    description: 'Isuzu máy dầu tiết kiệm bậc nhất phân khúc, phù hợp chạy đường dài. Xe một chủ từ đầu, hồ sơ bảo dưỡng tại Isuzu, thùng inox không rỉ.',
    features: ['Thùng inox', 'Máy Isuzu tiết kiệm dầu', 'Xe 1 chủ', 'Bảo dưỡng tại hãng'],
    images: ['assets/images/qkr-1.jpg', 'assets/images/qkr-2.jpg', 'assets/images/qkr-3.jpg']
  },
  {
    id: 'carry-pro-2020',
    name: 'Suzuki Carry Pro 810 kg',
    brand: 'Suzuki',
    type: 'tai',
    price: 248000000,
    oldPrice: null,
    badge: 'Giá tốt',
    year: 2020,
    km: 57000,
    fuel: 'Xăng',
    gearbox: 'Số sàn',
    origin: 'Nhập khẩu Indonesia',
    body: 'Thùng lửng',
    engine: '1.5L, 97 mã lực',
    color: 'Trắng',
    plate: 'Biển TP.HCM',
    tonnage: '810 kg',
    location: 'Showroom Bảo Thắng',
    description: 'Xe tải nhỏ nhập khẩu, bền và ít hỏng, rất phù hợp giao hàng trong thành phố. Máy xăng nổ ngọt, thùng lửng tiện chở vật liệu.',
    features: ['Xe nhập khẩu', 'Máy xăng bền', 'Chi phí bảo dưỡng thấp', 'Dễ đi đường nhỏ'],
    images: ['assets/images/carry-1.jpg', 'assets/images/carry-2.jpg']
  },

  // --- NHÓM 2: 6 XE MỚI THÊM VÀO ---
  {
    id: 'dothanh-iz65-2021',
    name: 'Đô Thành IZ65 Gold 3,5 tấn',
    brand: 'Đô Thành',
    type: 'tai',
    price: 365000000,
    oldPrice: 380000000,
    badge: 'Mới về',
    year: 2021,
    km: 52000,
    fuel: 'Dầu',
    gearbox: 'Số sàn',
    origin: 'Lắp ráp trong nước',
    body: 'Thùng mui bạt',
    engine: '2.8L Isuzu Euro 4',
    color: 'Xanh dương',
    plate: 'Biển Bình Dương',
    tonnage: '3,5 tấn',
    location: 'Showroom Bảo Thắng',
    description: 'Xe máy Isuzu khoẻ và êm, cabin vuông rộng rãi, trang bị sẵn điều hòa và kính chỉnh điện. Thùng bạt tiêu chuẩn 4,3 mét sàn inox sáng đẹp.',
    features: ['Máy Isuzu tiết kiệm', 'Thùng bạt 4,3m', 'Cabin vuông hiện đại', 'Có sẵn định vị'],
    images: ['assets/images/iz65-1.jpg', 'assets/images/iz65-2.jpg']
  },
  {
    id: 'hino-xzuv-300-2018',
    name: 'Hino 300 Series XZU720L 3,5 tấn',
    brand: 'Hino',
    type: 'tai',
    price: 495000000,
    oldPrice: null,
    badge: 'Hàng chuẩn',
    year: 2018,
    km: 118000,
    fuel: 'Dầu',
    gearbox: 'Số sàn',
    origin: 'Nhập khẩu 3 cục Nhật Bản',
    body: 'Thùng kín composite',
    engine: '4.0L Turbo Diesel',
    color: 'Trắng',
    plate: 'Biển TP.HCM',
    tonnage: '3,5 tấn',
    location: 'Showroom Bảo Thắng',
    description: 'Dòng xe tải nồi đồng cối đá hàng đầu phân khúc, máy bền vô đối, chạy đường dài đèo dốc cực bốc. Thùng kín composite giữ nhiệt chở hàng linh kiện, thực phẩm rất tốt.',
    features: ['Động cơ Hino bền bỉ', 'Thùng kín composite', 'Dàn lốp Michelin 85%', 'Khung gầm nguyên bản'],
    images: ['assets/images/hino-1.jpg', 'assets/images/hino-2.jpg']
  },
  {
    id: 'teraco-tera100-2022',
    name: 'Teraco Tera 100 990 kg',
    brand: 'Teraco',
    type: 'tai',
    price: 215000000,
    oldPrice: 228000000,
    badge: 'Lướt 2022',
    year: 2022,
    km: 26000,
    fuel: 'Xăng',
    gearbox: 'Số sàn',
    origin: 'Lắp ráp trong nước',
    body: 'Thùng kín inox',
    engine: '1.3L Mitsubishi Tech',
    color: 'Trắng',
    plate: 'Biển Đồng Nai',
    tonnage: '990 kg',
    location: 'Showroom Bảo Thắng',
    description: 'Xe tải nhẹ máy Mitsubishi êm ái như xe con, chiều dài lòng thùng 2,8m dài nhất phân khúc tải dưới 1 tấn. Xe còn rất mới, lốp sơ cua chưa hạ.',
    features: ['Máy Mitsubishi', 'Thùng dài 2m8', 'Lốp sơ cua chưa hạ', 'Trợ lực lái điện'],
    images: ['assets/images/tera100-1.jpg', 'assets/images/tera100-2.jpg']
  },
  {
    id: 'veam-vt260-2019',
    name: 'Veam VT260-1 1,9 tấn (Thùng 6m2)',
    brand: 'Veam',
    type: 'tai',
    price: 345000000,
    oldPrice: null,
    badge: null,
    year: 2019,
    km: 88000,
    fuel: 'Dầu',
    gearbox: 'Số sàn',
    origin: 'Lắp ráp trong nước',
    body: 'Thùng mui bạt',
    engine: '2.8L Isuzu Diesel',
    color: 'Xanh dương',
    plate: 'Biển Tây Ninh',
    tonnage: '1,9 tấn',
    location: 'Showroom Bảo Thắng',
    description: 'Dòng xe chuyên chở hàng cồng kềnh vào phố: đệm mút, ống nước, sắt thép. Thùng dài đến 6,2 mét nhưng tải trọng dưới 2 tấn không lo cấm giờ.',
    features: ['Thùng siêu dài 6m2', 'Vào phố không cấm tải', 'Máy Isuzu', 'Bạt mới may'],
    images: ['assets/images/veam-1.jpg', 'assets/images/veam-2.jpg']
  },
  {
    id: 'xpander-2020-at',
    name: 'Mitsubishi Xpander 1.5 AT',
    brand: 'Mitsubishi',
    type: 'oto',
    price: 498000000,
    oldPrice: 520000000,
    badge: '7 chỗ gia đình',
    year: 2020,
    km: 55000,
    fuel: 'Xăng',
    gearbox: 'Tự động',
    origin: 'Nhập khẩu Indonesia',
    body: 'MPV 7 chỗ',
    engine: '1.5L MIVEC',
    color: 'Nâu bạc',
    plate: 'Biển TP.HCM',
    location: 'Showroom Bảo Thắng',
    description: 'Vua doanh số phân khúc 7 chỗ gia đình, gầm cao, máy bền bỉ và tiết kiệm xăng. Đã lắp màn hình Android xịn, bọc trần 5D và lót sàn.',
    features: ['7 chỗ rộng rãi', 'Cruise Control', 'Khởi động Start/Stop', 'Đèn LED định vị'],
    images: ['assets/images/xpander-1.jpg', 'assets/images/xpander-2.jpg']
  },
  {
    id: 'city-2021-rs',
    name: 'Honda City 1.5 RS',
    brand: 'Honda',
    type: 'oto',
    price: 515000000,
    oldPrice: 535000000,
    badge: 'Bản thể thao',
    year: 2021,
    km: 39000,
    fuel: 'Xăng',
    gearbox: 'Tự động',
    origin: 'Lắp ráp trong nước',
    body: 'Sedan 5 chỗ',
    engine: '1.5L i-VTEC, 119 mã lực',
    color: 'Đỏ thể thao',
    plate: 'Biển TP.HCM, 1 đời chủ',
    location: 'Showroom Bảo Thắng',
    description: 'Bản RS cao cấp nhất với cánh gió sau thể thao, mâm phay đen 16 inch, lẫy chuyển số trên vô lăng. Khoang lái rộng rãi bậc nhất phân khúc B.',
    features: ['Lẫy chuyển số vô lăng', 'Đèn full LED', 'Khởi động từ xa', 'Dàn âm thanh 8 loa'],
    images: ['assets/images/city-1.jpg', 'assets/images/city-2.jpg']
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
        <li><i class="fa-regular fa-calendar" aria-hidden="true"></i> ${car.year}</li>
        <li><i class="fa-solid fa-gauge-high" aria-hidden="true"></i> ${formatKm(car.km)}</li>
        <li><i class="fa-solid fa-gas-pump" aria-hidden="true"></i> ${car.fuel}</li>
        <li><i class="fa-solid fa-gears" aria-hidden="true"></i> ${car.gearbox}</li>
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
      if (state.gear && car.gearbox !== state.gear) return false;
      if (state.fuel && car.fuel !== state.fuel) return false;
      if (state.maxPrice && car.price > state.maxPrice) return false;
      return true;
    });

    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (state.sort === 'km-asc') list.sort((a, b) => a.km - b.km);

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

  const metaDesc = `${car.name} đời ${car.year}, đã đi ${formatKm(car.km)}, giá ${formatPrice(car.price)}. ${car.description}`.slice(0, 155);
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
    `<span>${car.year}</span><span>${formatKm(car.km)}</span><span>${car.gearbox}</span><span>${car.fuel}</span>`;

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
  document.getElementById('quickSpecs').innerHTML = quick.map(item => `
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
    ['Tình trạng', 'Cam kết không đâm đụng, không ngập nước'],
    ['Vị trí xem xe', car.location]
  ].filter(Boolean);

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
        leadStatus.textContent = 'Số điện thoại cần 10 số, ví dụ 0909123456.';
        leadStatus.className = 'form-status error';
        return;
      }

      leadStatus.textContent = `Đã nhận yêu cầu cho xe ${car.name}. Bảo Thắng Auto sẽ gọi lại trong 15 phút.`;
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