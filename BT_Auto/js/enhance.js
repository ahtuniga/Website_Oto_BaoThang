/* enhance.js - nâng cấp: Zalo/TikTok, lightbox, chia sẻ, lọc xe đã lưu, SEO schema.
   Nạp sau main.js, không sửa logic gốc. */
(function () {
  'use strict';
  CONTACT.tiktok = 'https://www.tiktok.com/@salonotoquocthang';
  const $ = (s, r = document) => r.querySelector(s);
  const SITE = location.origin + location.pathname.replace(/[^/]*$/, '');
  const abs = p => new URL(p, SITE).href;

  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 3200);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const a = document.createElement('textarea'); a.value = text; document.body.appendChild(a); a.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} a.remove(); return ok;
    }
  }
  // Sửa lỗi hiển thị "((0))" ở nút Đã lưu
  updateSavedCount = function () { const el = $('#savedCount'); if (el) el.textContent = getSaved().length; };

  const carMsg = (c, extra = '') =>
    `Chào Bảo Thắng Auto, mình quan tâm xe ${c.name} ${c.year} (${formatPrice(c.price)}).\nLink: ${SITE}detail.html?id=${c.id}${extra}`;

  function common() {
    document.querySelectorAll('a[aria-label="TikTok"]').forEach(a => { a.href = CONTACT.tiktok; a.target = '_blank'; a.rel = 'noopener'; });
    const fl = $('.float-actions');
    if (fl) fl.insertAdjacentHTML('afterbegin', `<a href="${CONTACT.tiktok}" target="_blank" rel="noopener" class="fc-btn fc-tt" aria-label="Xem video xe trên TikTok"><span class="fc-ico"><i class="fa-brands fa-tiktok" aria-hidden="true"></i></span><span class="fc-txt"><small>Xem video xe</small><strong>TikTok</strong></span></a>`);
    const up = document.createElement('button');
    up.className = 'to-top'; up.setAttribute('aria-label', 'Lên đầu trang'); up.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
    up.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(up);
    addEventListener('scroll', () => up.classList.toggle('show', scrollY > 600), { passive: true });
  }

  function home() {
    const sb = $('.saved-btn');
    if (!$('#latest-cars-grid') || !sb) return;
    sb.addEventListener('click', e => {
      e.preventDefault();
      const on = document.body.classList.toggle('saved-only');
      sb.classList.toggle('on', on);
      if (on && !getSaved().length) toast('Bạn chưa lưu xe nào. Bấm ❤ trên thẻ xe để lưu.');
      $('#danh-sach-xe').scrollIntoView({ behavior: 'smooth' });
    });
  }

  function detail() {
    if (!$('#detailContent')) return;
    const car = getCarById(new URLSearchParams(location.search).get('id'));
    if (!car) return;

    // Zalo: sao chép sẵn tin nhắn có tên xe + link rồi mở Zalo
    const z = $('#btnZalo');
    if (z) z.addEventListener('click', async () => { if (await copy(carMsg(car))) toast('Đã sao chép tin nhắn. Dán vào Zalo để gửi.'); });

    // TikTok
    const cta = $('.cta-group');
    if (cta) cta.insertAdjacentHTML('beforeend', `<a href="${CONTACT.tiktok}" target="_blank" rel="noopener" class="btn-tiktok"><i class="fa-brands fa-tiktok" aria-hidden="true"></i><span>Xem video xe trên TikTok</span></a>`);

    // Form báo giá: gửi qua Zalo thay vì giả lập
    const old = $('#leadForm');
    if (old) {
      const form = old.cloneNode(true); old.replaceWith(form);
      const st = $('#leadStatus', form);
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const name = $('#leadName', form).value.trim(), phone = $('#leadPhone', form).value.trim(), note = $('#leadNote', form).value.trim();
        const d = phone.replace(/\D/g, '');
        if (d.length < 9 || d.length > 11) { st.textContent = 'Số điện thoại cần 10 số, ví dụ 0977634440.'; st.className = 'form-status error'; return; }
        const ok = await copy(carMsg(car, `\nTên: ${name || '(chưa nhập)'}\nSĐT: ${phone}${note ? '\nGhi chú: ' + note : ''}`));
        st.textContent = ok ? 'Đã sao chép yêu cầu. Zalo đang mở, hãy dán và gửi để nhận báo giá.' : 'Hãy bấm nút Chat Zalo để gửi yêu cầu.';
        st.className = 'form-status success';
        window.open(CONTACT.zalo, '_blank', 'noopener');
      });
    }

    // Chia sẻ
    const title = $('#carTitle');
    if (title) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'share-btn'; b.innerHTML = '<i class="fa-solid fa-share-nodes"></i> Chia sẻ xe này';
      b.onclick = async () => {
        const data = { title: car.name, text: `${car.name} - ${formatPrice(car.price)}`, url: location.href };
        if (navigator.share) { try { await navigator.share(data); } catch (_) {} }
        else if (await copy(location.href)) toast('Đã sao chép link xe.');
      };
      title.after(b);
    }

    // Lightbox xem ảnh lớn
    const main = $('#mainImage'), lb = document.createElement('div');
    lb.className = 'lightbox'; lb.hidden = true;
    lb.innerHTML = '<button class="lb-close" aria-label="Đóng">×</button><button class="lb-nav lb-prev" aria-label="Ảnh trước">‹</button><img alt=""><button class="lb-nav lb-next" aria-label="Ảnh sau">›</button>';
    document.body.appendChild(lb);
    let i = 0;
    const srcs = () => [...document.querySelectorAll('#galleryThumbs .thumb img')].map(x => x.src);
    const show = n => { const s = srcs(); if (!s.length) return; i = (n + s.length) % s.length; $('img', lb).src = s[i]; };
    main.addEventListener('click', () => {
      const t = [...document.querySelectorAll('#galleryThumbs .thumb')].findIndex(x => x.classList.contains('active'));
      show(Math.max(t, 0)); lb.hidden = false;
    });
    $('.lb-close', lb).onclick = () => lb.hidden = true;
    $('.lb-prev', lb).onclick = () => show(i - 1);
    $('.lb-next', lb).onclick = () => show(i + 1);
    lb.addEventListener('click', e => { if (e.target === lb) lb.hidden = true; });
    addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') lb.hidden = true;
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'ArrowRight') show(i + 1);
    });

    // SEO: dữ liệu có cấu trúc cho từng xe
    const ld = document.createElement('script'); ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Car', name: car.name, description: car.description,
      brand: { '@type': 'Brand', name: car.brand }, vehicleModelDate: String(car.year), color: car.color,
      fuelType: car.fuel, vehicleTransmission: car.gearbox,
      ...(car.km ? { mileageFromOdometer: { '@type': 'QuantitativeValue', value: car.km, unitCode: 'KMT' } } : {}),
      image: (car.images || []).map(abs),
      ...(car.price ? { offers: { '@type': 'Offer', price: car.price, priceCurrency: 'VND', availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/UsedCondition', url: location.href } } : {})
    });
    document.head.appendChild(ld);
  }

  function extras() {
    document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', async () => { if (await copy(b.dataset.copy)) toast('Đã sao chép: ' + b.dataset.copy); }));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 });
      document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  }
  document.addEventListener('DOMContentLoaded', async () => { await carsReady; extras(); updateSavedCount(); common(); home(); detail(); });
})();
