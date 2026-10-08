/* =========================================================
   BẢO THẮNG AUTO - main.js
   Dùng chung cho index.html và detail.html
   Nội dung:
     1. Cấu hình liên hệ
     2. Nạp dữ liệu xe từ cars.json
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
let CARS = [];
/* Dữ liệu xe nằm ở cars.json — chỉnh sửa file đó để thêm/sửa/xoá xe */
const carsReady = fetch("cars.json", { cache: "no-cache" })
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(data => { CARS = data; return data; })
  .catch(err => {
    console.error("Không tải được cars.json", err);
    const g = document.getElementById("latest-cars-grid");
    if (g) g.innerHTML = "<p class=\"load-error\">Không tải được danh sách xe. Vui lòng tải lại trang hoặc gọi hotline để được tư vấn.</p>";
    return [];
  });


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
document.addEventListener('DOMContentLoaded', async () => {
  await carsReady;
  initNavToggle();
  updateSavedCount();
  initHomePage();
  initDetailPage();
});