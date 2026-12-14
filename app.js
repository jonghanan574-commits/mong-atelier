/* =========================================================
   MONG ATELIER — app.js
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- data ---------------- */
  const PRODUCTS = [
    {
      id: 'knit-01',
      name: '시그니처 캐시미어 니트',
      en: 'Signature Cashmere Knit',
      cat: 'outer', catName: '아우터·니트',
      price: 89000, original: 119000,
      colorList: [{ n: '오트밀', c: '#D8C9B0' }, { n: '크림', c: '#EDE4D6' }, { n: '세이지', c: '#A8B29B' }],
      sizes: ['S', 'M', 'L', 'XL'],
      soldOut: ['XL'],
      rating: 4.9, reviews: 128,
      badge: 'BEST', isNew: false, added: 5,
      img: 'p_knit', alt: 'alt_knit',
      desc: '몽 아틀리에의 시그니처 핸드메이드 니트. 12게이지 캐시미어 블렌드 원사로 짜서 가볍지만 보온성이 뛰어나고, 목둘레를 넉넉하게 잡아 털 빠짐이 적은 아이도 편하게 입습니다.',
      thumbs: ['p_knit', 'alt_knit', 'hero']
    },
    {
      id: 'pad-02',
      name: '오트밀 퀼팅 패딩 베스트',
      en: 'Quilted Padding Vest',
      cat: 'outer', catName: '아우터·니트',
      price: 129000, original: 159000,
      colorList: [{ n: '세이지', c: '#9DAE96' }, { n: '샌드', c: '#D6C6AE' }, { n: '차콜', c: '#3B3A36' }],
      sizes: ['S', 'M', 'L', 'XL'],
      soldOut: [],
      rating: 4.8, reviews: 86,
      badge: 'NEW', isNew: true, added: 9,
      img: 'p_padding', alt: 'alt_padding',
      desc: '한겨울 산책을 위한 라이트 퀼팅 베스트. 물을 튕겨내는 나일론 원단과 코듀로이 트리밍, 브라스 스냅 단추로 마감했습니다. 안감은 부드러운 저지 소재로 배 부위가 눌리지 않습니다.',
      thumbs: ['p_padding', 'alt_padding']
    },
    {
      id: 'harn-03',
      name: '클래식 레더 하네스',
      en: 'Classic Leather Harness',
      cat: 'harness', catName: '하네스·리드줄',
      price: 64000, original: 0,
      colorList: [{ n: '테라코타', c: '#B4664B' }, { n: '브라운', c: '#6B4A34' }],
      sizes: ['S', 'M', 'L'],
      soldOut: [],
      rating: 4.9, reviews: 214,
      badge: 'BEST', isNew: false, added: 4,
      img: 'p_harness', alt: 'alt_harness',
      desc: '식물성으로 무두질한 이탈리아 베지터블 가죽 하네스. 쓰면 쓸수록 손에 익고 아이의 털색에 맞춰 깊어지는 색. 목에 무리가 가지 않는 Y자 구조이며 모든 하드웨어는 무니켈 브라스입니다.',
      thumbs: ['p_harness', 'alt_harness']
    },
    {
      id: 'leash-04',
      name: '브레이드 로프 리드줄',
      en: 'Braided Rope Leash',
      cat: 'harness', catName: '하네스·리드줄',
      price: 38000, original: 48000,
      colorList: [{ n: '크림×테라코타', c: '#C97C5B' }, { n: '세이지×크림', c: '#9DAE96' }],
      sizes: ['FREE'],
      soldOut: [],
      rating: 4.7, reviews: 97,
      badge: 'SALE', isNew: false, added: 3,
      img: 'p_leash', alt: 'alt_harness',
      desc: '면 로프를 3가닥으로 직접 꼬아 만든 1.8m 리드줄. 손잡이는 부드러운 가죽으로 감싸 장시간 산책에도 손이 아프지 않습니다. 당김 흡수가 좋아 목에 부담이 적어요.',
      thumbs: ['p_leash', 'alt_harness']
    },
    {
      id: 'house-05',
      name: '린넨 도넛 하우스',
      en: 'Linen Donut House',
      cat: 'house', catName: '하우스·쿠션',
      price: 159000, original: 189000,
      colorList: [{ n: '오트밀', c: '#D8C9B0' }, { n: '크림', c: '#EDE4D6' }],
      sizes: ['M', 'L'],
      soldOut: ['L'],
      rating: 4.8, reviews: 64,
      badge: 'NEW', isNew: true, added: 8,
      img: 'p_house', alt: 'editor_mood',
      desc: '둥근 도넛 형태에 고밀도 워싱 린넨 커버를 씌운 하우스. 볼을 감싸 안기는 구조라 잠들 때 안정감을 줍니다. 커버는 지퍼로 분리해 세탁할 수 있고, 속 통은 메모리폼입니다.',
      thumbs: ['p_house', 'editor_mood']
    },
    {
      id: 'cush-06',
      name: '부클 스퀘어 쿠션',
      en: 'Boucle Square Cushion',
      cat: 'house', catName: '하우스·쿠션',
      price: 72000, original: 0,
      colorList: [{ n: '샌드', c: '#D6C6AE' }, { n: '세이지', c: '#9DAE96' }],
      sizes: ['S', 'M', 'L'],
      soldOut: [],
      rating: 4.6, reviews: 41,
      badge: '', isNew: false, added: 2,
      img: 'p_cushion', alt: 'editor_mood',
      desc: '거실 인테리어와도 잘 어울리는 부클 쿠션. 촘촘한 루프 조직이 따뜻한 분위기를 만들고, 바닥에 놓아도 미끄러지지 않는 논슬립 바닥면을 넣었습니다.',
      thumbs: ['p_cushion', 'editor_mood']
    },
    {
      id: 'bag-07',
      name: '캔버스 산책 백',
      en: 'Canvas Walk Bag',
      cat: 'walk', catName: '산책용품',
      price: 58000, original: 69000,
      colorList: [{ n: '베이지', c: '#D9CDB8' }, { n: '차콜', c: '#4A4640' }],
      sizes: ['FREE'],
      soldOut: [],
      rating: 4.8, reviews: 152,
      badge: 'BEST', isNew: false, added: 6,
      img: 'p_bag', alt: 'editor_mood',
      desc: '간식, 배변봉투, 접이식 물그릇이 한 번에 들어가는 12온스 캔버스 백. 가죽 스트랩은 어깨에 걸거나 유모차 손잡이에 걸 수 있게 길이를 조절할 수 있습니다.',
      thumbs: ['p_bag', 'p_bottle']
    },
    {
      id: 'bottle-08',
      name: '스테인리스 워크 보틀',
      en: 'Steel Walk Bottle',
      cat: 'walk', catName: '산책용품',
      price: 32000, original: 0,
      colorList: [{ n: '토프', c: '#B8A894' }, { n: '크림', c: '#EDE4D6' }],
      sizes: ['350ml'],
      soldOut: [],
      rating: 4.5, reviews: 33,
      badge: '', isNew: false, added: 1,
      img: 'p_bottle', alt: 'p_bag',
      desc: '이중 진공 구조로 6시간 보온되는 산책용 물병. 뚜껑을 돌리면 물그릇이 되는 2-in-1 구조이고, 가죽 스트랩으로 손목에 걸 수 있습니다.',
      thumbs: ['p_bottle', 'p_bag']
    }
  ];

  const CAT_LABEL = { all: '전체', outer: '아우터·니트', harness: '하네스·리드줄', house: '하우스·쿠션', walk: '산책용품' };
  const FREE_SHIP = 50000;
  const SHIP_FEE = 3000;
  const won = n => n.toLocaleString('ko-KR') + '원';
  const img = (k, ext) => './images/' + k + '.jpg';

  /* ---------------- state ---------------- */
  const state = {
    cat: 'all',
    sort: 'reco',
    shown: pageSize(),
    wish: load('mong_wish', []),
    cart: load('mong_cart', []),
    qv: null,        // {product, color, size, qty, thumb}
    search: ''
  };

  function pageSize() { return window.innerWidth <= 560 ? 6 : 8; }
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------------- helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  function stars(rating) {
    const full = Math.round(rating);
    let s = '';
    for (let i = 0; i < 5; i++) s += i < full ? '★' : '<span class="off">★</span>';
    return s;
  }

  let toastT;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove('is-on'), 2400);
  }

  function moneyTotals() {
    const goods = state.cart.reduce((s, l) => s + findProduct(l.id).price * l.qty, 0);
    const ship = goods === 0 ? 0 : (goods >= FREE_SHIP ? 0 : SHIP_FEE);
    return { goods, ship, total: goods + ship };
  }

  function findProduct(id) { return PRODUCTS.find(p => p.id === id); }

  /* ---------------- product card ---------------- */
  function cardHTML(p, opts) {
    const o = opts || {};
    const on = state.wish.includes(p.id);
    const off = p.original ? Math.round((1 - p.price / p.original) * 100) : 0;
    const badge = [];
    if (p.badge === 'BEST') badge.push('<span class="b-best">BEST</span>');
    if (p.isNew) badge.push('<span class="b-new">NEW</span>');
    if (off) badge.push('<span class="b-sale">' + off + '%</span>');

    return '' +
    '<article class="card" data-id="' + p.id + '">' +
      '<div class="card__media" data-open-qv="' + p.id + '" role="button" tabindex="0" aria-label="' + p.name + ' 상세 보기">' +
        '<img class="card__img card__img--main" src="' + img(p.img) + '" alt="' + p.name + '" loading="lazy" />' +
        '<img class="card__img card__img--alt" src="' + img(p.alt) + '" alt="" aria-hidden="true" loading="lazy" />' +
        (badge.length ? '<div class="card__badge">' + badge.join('') + '</div>' : '') +
        '<button class="heart' + (on ? ' is-on' : '') + '" data-wish="' + p.id + '" aria-label="위시리스트 ' + (on ? '해제' : '담기') + '" aria-pressed="' + on + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2S3.8 15.4 3.8 9.6A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 8.2 2.2c0 5.8-8.2 10.6-8.2 10.6Z"/></svg>' +
        '</button>' +
        '<button class="quick" data-open-qv="' + p.id + '">QUICK VIEW <span>＋</span></button>' +
      '</div>' +
      '<div class="card__body">' +
        '<p class="card__brandline">MONG ATELIER</p>' +
        '<h3 class="card__name"><a href="#" data-open-qv="' + p.id + '">' + p.name + '</a></h3>' +
        '<p class="card__en">' + p.en + '</p>' +
        '<div class="card__price">' +
          (off ? '<span class="card__off">' + off + '%</span>' : '') +
          '<span class="card__now">' + won(p.price) + '</span>' +
          (p.original ? '<s class="card__was">' + won(p.original) + '</s>' : '') +
        '</div>' +
        '<div class="card__meta">' +
          '<div class="swatches">' + p.colorList.map(c => '<i class="sw" style="background:' + c.c + '" title="' + c.n + '"></i>').join('') + '</div>' +
          '<div class="sizes-mini">' + p.sizes.map(s => '<i>' + s + '</i>').join('') + '</div>' +
        '</div>' +
        '<div class="card__rate"><span class="stars">' + stars(p.rating) + '</span> ' + p.rating.toFixed(1) + ' <em>(' + p.reviews + ')</em></div>' +
      '</div>' +
    '</article>';
  }

  /* ---------------- grid ---------------- */
  function visibleProducts() {
    let list = PRODUCTS.slice();
    if (state.cat !== 'all') list = list.filter(p => p.cat === state.cat);
    switch (state.sort) {
      case 'new': list.sort((a, b) => b.added - a.added); break;
      case 'low': list.sort((a, b) => a.price - b.price); break;
      case 'high': list.sort((a, b) => b.price - a.price); break;
      case 'review': list.sort((a, b) => b.reviews - a.reviews); break;
      default: break; // 추천순 = 데이터 순서(큐레이션 순)
    }
    return list;
  }

  function renderGrid() {
    const list = visibleProducts();
    const slice = list.slice(0, state.shown);
    const grid = $('#grid');
    grid.innerHTML = slice.map(p => cardHTML(p)).join('');
    $('#gridEmpty').hidden = list.length !== 0;

    // stagger
    $$('.card', grid).forEach((c, i) => { c.style.animationDelay = (i % 8) * 40 + 'ms'; });

    // counts
    $('#countAll').textContent = PRODUCTS.length;
    const total = list.length;
    const more = total - slice.length;
    const btn = $('#loadMore');
    if (more > 0) { btn.hidden = false; $('#moreCount').textContent = '(' + more + ')'; }
    else btn.hidden = true;
  }

  /* ---------------- wishlist ---------------- */
  function toggleWish(id) {
    const i = state.wish.indexOf(id);
    if (i > -1) { state.wish.splice(i, 1); toast('위시리스트에서 삭제했습니다'); }
    else { state.wish.push(id); toast('위시리스트에 담았습니다 ♡'); }
    save('mong_wish', state.wish);
    syncWishUI();
  }

  function syncWishUI() {
    const n = state.wish.length;
    const b = $('#wishCount');
    b.textContent = n; b.hidden = n === 0;
    $('#wishHeadCount').textContent = n;
    $$('[data-wish]').forEach(el => {
      const on = state.wish.includes(el.dataset.wish);
      el.classList.toggle('is-on', on);
      el.setAttribute('aria-pressed', on);
      el.setAttribute('aria-label', '위시리스트 ' + (on ? '해제' : '담기'));
    });
    renderWish();
  }

  function renderWish() {
    const body = $('#wishBody');
    const items = state.wish.map(findProduct).filter(Boolean);
    $('#wishEmpty').classList.toggle('is-on', items.length === 0);
    body.innerHTML = items.map(p => '' +
      '<div class="wline">' +
        '<img src="' + img(p.img) + '" alt="' + p.name + '" />' +
        '<div class="wline__info">' +
          '<p class="wline__name">' + p.name + '</p>' +
          '<p class="wline__price">' + won(p.price) + '</p>' +
          '<div class="wline__btns">' +
            '<button data-open-qv="' + p.id + '">옵션 보기</button>' +
            '<button data-unwish="' + p.id + '">삭제</button>' +
          '</div>' +
        '</div>' +
      '</div>').join('');
  }

  /* ---------------- cart ---------------- */
  function addToCart(id, color, size, qty) {
    const key = id + '|' + color + '|' + size;
    const line = state.cart.find(l => l.key === key);
    if (line) line.qty = Math.min(99, line.qty + qty);
    else state.cart.push({ key, id, color, size, qty });
    save('mong_cart', state.cart);
    syncCartUI();
  }

  function syncCartUI() {
    const n = state.cart.reduce((s, l) => s + l.qty, 0);
    const cb = $('#cartCount');
    cb.textContent = n; cb.hidden = n === 0;
    $('#cartHeadCount').textContent = n;
    renderCart();
  }

  function renderCart() {
    const body = $('#cartBody');
    const empty = state.cart.length === 0;
    $('#cartEmpty').classList.toggle('is-on', empty);
    $('#cartFoot').hidden = empty;
    $('.ship').style.display = empty ? 'none' : '';
    body.innerHTML = state.cart.map(l => {
      const p = findProduct(l.id);
      if (!p) return '';
      return '' +
      '<div class="cline">' +
        '<img class="cline__img" src="' + img(p.img) + '" alt="' + p.name + '" />' +
        '<div class="cline__info">' +
          '<p class="cline__name">' + p.name + '</p>' +
          '<p class="cline__opt">' + l.color + ' · ' + l.size + '</p>' +
          '<p class="cline__price">' + won(p.price * l.qty) + '</p>' +
          '<div class="cline__row">' +
            '<div class="stepper">' +
              '<button data-cart-q="-1" data-key="' + l.key + '" aria-label="수량 줄이기">−</button>' +
              '<em>' + l.qty + '</em>' +
              '<button data-cart-q="1" data-key="' + l.key + '" aria-label="수량 늘리기">+</button>' +
            '</div>' +
            '<button class="cline__del" data-cart-del="' + l.key + '">삭제</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    const t = moneyTotals();
    $('#sumGoods').textContent = won(t.goods);
    $('#sumShip').textContent = t.ship === 0 ? (t.goods > 0 ? '무료' : '0원') : won(t.ship);
    $('#sumTotal').textContent = won(t.total);

    const left = Math.max(0, FREE_SHIP - t.goods);
    const pct = Math.min(100, t.goods / FREE_SHIP * 100);
    $('#shipFill').style.width = pct + '%';
    $('#shipText').innerHTML = left > 0
      ? '<b>' + won(left) + '</b> 더 담으면 무료배송'
      : '무료배송 조건을 달성했습니다 🎉';
  }

  /* ---------------- quick view ---------------- */
  function openQV(id, preset) {
    const p = findProduct(id);
    if (!p) return;
    state.qv = { product: p, color: p.colorList[0].n, size: preset && preset.size || null, qty: 1, thumb: 0 };

    $('#qvName').textContent = p.name;
    $('#qvEn').textContent = p.en;
    $('#qvPrice').textContent = won(p.price);
    $('#qvOrig').textContent = p.original ? won(p.original) : '';
    $('#qvOrig').style.display = p.original ? '' : 'none';
    $('#qvOff').textContent = p.original ? Math.round((1 - p.price / p.original) * 100) + '%' : '';
    $('#qvOff').style.display = p.original ? '' : 'none';
    $('#qvStars').innerHTML = stars(p.rating);
    $('#qvReviews').textContent = p.reviews;
    $('#qvDesc').textContent = p.desc;
    $('#qvImg').src = img(p.thumbs[0]);
    $('#qvImg').alt = p.name;
    $('#qvQty').textContent = '1';
    $('#qvColorName').textContent = p.colorList[0].n;
    $('#qvWish').classList.toggle('is-on', state.wish.includes(p.id));

    $('#qvThumbs').innerHTML = p.thumbs.map((t, i) =>
      '<button data-thumb="' + i + '" class="' + (i === 0 ? 'is-on' : '') + '"><img src="' + img(t) + '" alt="" /></button>'
    ).join('');

    $('#qvColors').innerHTML = p.colorList.map(c =>
      '<button data-color="' + c.n + '" class="' + (c.n === p.colorList[0].n ? 'is-on' : '') + '" style="background:' + c.c + '" title="' + c.n + '" aria-label="' + c.n + '"></button>'
    ).join('');

    $('#qvSizes').innerHTML = p.sizes.map(s =>
      '<button data-size="' + s + '"' + (p.soldOut.includes(s) ? ' disabled' : '') + '>' + s + (p.soldOut.includes(s) ? ' 품절' : '') + '</button>'
    ).join('');

    openModal('qv');
  }

  function qvQtyAdd(d) {
    if (!state.qv) return;
    state.qv.qty = Math.max(1, Math.min(20, state.qv.qty + d));
    $('#qvQty').textContent = state.qv.qty;
  }

  /* ---------------- modals / drawers ---------------- */
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
  }
  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
    if (!$$('.modal.is-open').length) document.body.classList.remove('is-locked');
  }

  const scrim = $('#scrim');
  function openDrawer(id) {
    scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add('is-on'));
    document.getElementById(id).classList.add('is-open');
    document.getElementById(id).setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
  }
  function closeDrawers() {
    $$('.drawer').forEach(d => { d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true'); });
    scrim.classList.remove('is-on');
    setTimeout(() => { scrim.hidden = true; }, 400);
    if (!$$('.modal.is-open').length) document.body.classList.remove('is-locked');
  }

  /* ---------------- events ---------------- */
  document.addEventListener('click', function (e) {
    const t = e.target;

    // wishlist toggles
    const w = t.closest('[data-wish]');
    if (w) { e.preventDefault(); toggleWish(w.dataset.wish); return; }

    const uw = t.closest('[data-unwish]');
    if (uw) { toggleWish(uw.dataset.unwish); return; }

    // quick view open
    const qvOpen = t.closest('[data-open-qv]');
    if (qvOpen) { e.preventDefault(); openQV(qvOpen.dataset.openQv || qvOpen.dataset.id); return; }

    // chips
    const chip = t.closest('.chip');
    if (chip) {
      state.cat = chip.dataset.cat;
      state.shown = pageSize();
      $$('.chip').forEach(c => { c.classList.toggle('is-on', c === chip); c.setAttribute('aria-selected', c === chip); });
      renderGrid();
      return;
    }

    // lookbook
    const look = t.closest('[data-look]');
    if (look) {
      const map = { editor_mood: 'house-05', alt_knit: 'knit-01', alt_padding: 'pad-02', hero: 'knit-01', p_bag: 'bag-07', alt_harness: 'harn-03' };
      openQV(map[look.dataset.look] || 'knit-01');
      return;
    }

    // close buttons
    const closeBtn = t.closest('[data-close]');
    if (closeBtn) {
      const target = closeBtn.dataset.close;
      closeModal(target);
      const open = closeBtn.dataset.open;
      if (open) setTimeout(() => openModal(open), 120);
      return;
    }

    // cart qty
    const cq = t.closest('[data-cart-q]');
    if (cq) {
      const line = state.cart.find(l => l.key === cq.dataset.key);
      if (line) {
        line.qty += Number(cq.dataset.cartQ);
        if (line.qty <= 0) state.cart = state.cart.filter(l => l.key !== line.key);
        save('mong_cart', state.cart); syncCartUI();
      }
      return;
    }
    const cd = t.closest('[data-cart-del]');
    if (cd) {
      state.cart = state.cart.filter(l => l.key !== cd.dataset.cartDel);
      save('mong_cart', state.cart); syncCartUI(); toast('상품을 삭제했습니다');
      return;
    }

    // qv color / size / thumb
    const col = t.closest('[data-color]');
    if (col && state.qv) {
      state.qv.color = col.dataset.color;
      $('#qvColorName').textContent = col.dataset.color;
      $$('#qvColors [data-color]').forEach(b => b.classList.toggle('is-on', b === col));
      return;
    }
    const sz = t.closest('[data-size]');
    if (sz && state.qv) {
      if (sz.disabled) return;
      state.qv.size = sz.dataset.size;
      $$('#qvSizes [data-size]').forEach(b => b.classList.toggle('is-on', b === sz));
      return;
    }
    const th = t.closest('[data-thumb]');
    if (th && state.qv) {
      const i = Number(th.dataset.thumb);
      state.qv.thumb = i;
      $('#qvImg').src = img(state.qv.product.thumbs[i]);
      $$('#qvThumbs [data-thumb]').forEach(b => b.classList.toggle('is-on', b === th));
      return;
    }

    // qv qty
    const q = t.closest('.qv__qty [data-q]');
    if (q) { qvQtyAdd(Number(q.dataset.q)); return; }

    // outside click closes modal
    if (t.classList.contains('modal')) { closeModal(t.id); return; }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeDrawers();
      $$('.modal.is-open').forEach(m => closeModal(m.id));
      $('#search').classList.remove('is-open');
      $('#mobileMenu').classList.remove('is-open');
      document.body.classList.remove('is-locked');
    }
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.dataset.openQv) {
      e.preventDefault();
      openQV(document.activeElement.dataset.openQv);
    }
  });

  // header buttons
  $('#cartOpen').addEventListener('click', () => openDrawer('cartDrawer'));
  $('#cartClose').addEventListener('click', closeDrawers);
  $('#cartGoShop').addEventListener('click', () => { closeDrawers(); document.getElementById('shop').scrollIntoView({ behavior: 'smooth' }); });
  $('#wishOpen').addEventListener('click', () => { syncWishUI(); openDrawer('wishDrawer'); });
  $('#wishClose').addEventListener('click', closeDrawers);
  scrim.addEventListener('click', closeDrawers);

  $('#sizeGuideOpen').addEventListener('click', () => openModal('sg'));

  $('#menuOpen').addEventListener('click', () => { $('#mobileMenu').classList.add('is-open'); document.body.classList.add('is-locked'); });
  $('#menuClose').addEventListener('click', () => { $('#mobileMenu').classList.remove('is-open'); document.body.classList.remove('is-locked'); });
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => { $('#mobileMenu').classList.remove('is-open'); document.body.classList.remove('is-locked'); }));

  // qv actions
  $('#qvAdd').addEventListener('click', () => {
    if (!state.qv) return;
    const p = state.qv.product;
    if (p.sizes.length > 1 && !state.qv.size) {
      toast('사이즈를 선택해 주세요');
      $('#qvSizes').animate([{ transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], { duration: 260 });
      return;
    }
    addToCart(p.id, state.qv.color, state.qv.size || p.sizes[0], state.qv.qty);
    closeModal('qv');
    setTimeout(() => openDrawer('cartDrawer'), 180);
    toast('장바구니에 담았습니다');
  });
  $('#qvWish').addEventListener('click', () => {
    if (!state.qv) return;
    toggleWish(state.qv.product.id);
    $('#qvWish').classList.toggle('is-on', state.wish.includes(state.qv.product.id));
  });

  // cart checkout
  $('#checkout').addEventListener('click', () => {
    const t = moneyTotals();
    toast('데모 사이트입니다 · 실제 결제 ' + won(t.total) + '는 진행되지 않습니다');
  });

  // sort
  $('#sort').addEventListener('change', e => { state.sort = e.target.value; state.shown = pageSize(); renderGrid(); });
  $('#loadMore').addEventListener('click', () => { state.shown += pageSize(); renderGrid(); });

  // jump to category from nav
  $$('[data-jump-cat]').forEach(a => a.addEventListener('click', () => {
    state.cat = 'all'; state.shown = pageSize();
    $$('.chip').forEach(c => c.classList.toggle('is-on', c.dataset.cat === 'all'));
    renderGrid();
  }));

  // search
  function openSearch() {
    $('#search').classList.add('is-open');
    document.body.classList.add('is-locked');
    setTimeout(() => $('#searchInput').focus(), 260);
    renderSearch('');
  }
  function closeSearch() {
    $('#search').classList.remove('is-open');
    if (!$$('.modal.is-open').length) document.body.classList.remove('is-locked');
  }
  function renderSearch(q) {
    const key = q.trim().toLowerCase();
    const list = key ? PRODUCTS.filter(p =>
      (p.name + p.en + p.catName + (CAT_LABEL[p.cat] || '')).toLowerCase().includes(key)
    ) : PRODUCTS.slice(0, 4);
    $('#searchResults').innerHTML = list.length
      ? list.map(p => cardHTML(p)).join('')
      : '<p class="search__none">검색 결과가 없습니다. 다른 단어로 찾아보세요.</p>';
    if (!key) $('#searchResults').insertAdjacentHTML('afterbegin',
      '<p class="search__none" style="text-align:left;padding:0 0 6px;grid-column:1/-1;font-size:11px;letter-spacing:.16em;color:#8A8178">POPULAR NOW</p>');
  }
  $('#searchOpen').addEventListener('click', openSearch);
  $('#searchClose').addEventListener('click', closeSearch);
  $('#searchInput').addEventListener('input', e => renderSearch(e.target.value));
  $('#searchForm').addEventListener('submit', e => { e.preventDefault(); renderSearch($('#searchInput').value); });
  $$('.search__tags button').forEach(b => b.addEventListener('click', () => {
    $('#searchInput').value = b.dataset.q; renderSearch(b.dataset.q);
  }));

  // newsletter
  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#newsEmail').value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { toast('이메일 주소를 확인해 주세요'); return; }
    $('#newsEmail').value = '';
    toast('웰컴 10% 쿠폰이 발급되었습니다 (데모)');
  });

  // scroll states
  const hdr = $('#header');
  const toTop = $('#toTop');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    hdr.classList.toggle('is-stuck', y > 10);
    toTop.classList.toggle('is-on', y > 700);
  }, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  window.addEventListener('resize', () => {
    const ps = pageSize();
    if (state.shown < ps) { state.shown = ps; renderGrid(); }
  });

  /* ---------------- init ---------------- */
  renderGrid();
  syncWishUI();
  syncCartUI();
})();
