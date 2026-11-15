/*
 * Caffè 1100m — tienda: tarjetas de producto, carrito y pedido por WhatsApp.
 * Sin backend: todo corre en el navegador. Los productos y precios viven en js/products.js.
 */
(function () {
    'use strict';

    var SHOP = window.CAFFE_SHOP;
    if (!SHOP || !SHOP.products) { return; }

    var LANG = (document.documentElement.lang || 'es').toLowerCase().indexOf('en') === 0 ? 'en' : 'es';
    var STORAGE_KEY = 'caffe1100m_cart_v1';
    var MAX_QTY = 99;

    var TEXT = {
        es: {
            size: 'Presentación',
            grind: 'Molienda',
            qty: 'Cantidad',
            less: 'Quitar uno',
            more: 'Agregar uno',
            add: 'Agregar al carrito',
            added: 'Agregado',
            addedToast: 'Se agregó al carrito: ',
            viewCart: 'Ver carrito',
            intensity: 'Intensidad',
            notes: 'Notas de cata',
            cart: 'Tu carrito',
            openCart: 'Abrir carrito',
            closeCart: 'Cerrar carrito',
            itemsOne: '1 artículo',
            itemsMany: '{n} artículos',
            empty: 'Tu carrito está vacío.',
            emptyCta: 'Ver productos',
            remove: 'Quitar',
            subtotal: 'Subtotal',
            shippingNote: 'El costo de envío se confirma por WhatsApp según tu código postal.',
            checkout: 'Datos para tu pedido',
            name: 'Nombre',
            phone: 'Teléfono (WhatsApp)',
            zip: 'Código postal',
            city: 'Ciudad y estado',
            address: 'Dirección',
            optional: 'opcional',
            payment: 'Método de pago preferido',
            spei: 'Transferencia SPEI',
            mp: 'Mercado Pago',
            orderNotes: 'Notas',
            notesPlaceholder: 'Referencias, horario de entrega…',
            send: 'Enviar pedido por WhatsApp',
            errName: 'Escribe tu nombre.',
            errPhone: 'Escribe tu teléfono a 10 dígitos.',
            errZip: 'El código postal debe tener 5 dígitos.',
            errSummary: 'Revisa los campos marcados.',
            doneTitle: '¡Ya casi! Envía tu pedido en WhatsApp',
            doneText: 'Abrimos WhatsApp con tu pedido {ref}. Solo falta que presiones Enviar. Por ahí te confirmamos el costo de envío y los datos de pago.',
            doneAgain: '¿No se abrió? Abrir WhatsApp',
            clear: 'Vaciar carrito',
            keep: 'Seguir comprando',
            cleared: 'Carrito vacío. ¡Gracias por tu pedido!',
            waFloat: 'Escríbenos por WhatsApp',
            waHello: 'Hola, tengo una pregunta sobre Caffè 1100m.',
            mxOnly: 'Envíos solo dentro de México.',
            privacy: 'Usamos tus datos solo para atender tu pedido.',
            privacyLink: 'Aviso de privacidad'
        },
        en: {
            size: 'Size',
            grind: 'Grind',
            qty: 'Quantity',
            less: 'Remove one',
            more: 'Add one',
            add: 'Add to cart',
            added: 'Added',
            addedToast: 'Added to cart: ',
            viewCart: 'View cart',
            intensity: 'Intensity',
            notes: 'Tasting notes',
            cart: 'Your cart',
            openCart: 'Open cart',
            closeCart: 'Close cart',
            itemsOne: '1 item',
            itemsMany: '{n} items',
            empty: 'Your cart is empty.',
            emptyCta: 'See products',
            remove: 'Remove',
            subtotal: 'Subtotal',
            shippingNote: 'Shipping cost is confirmed by WhatsApp based on your postal code.',
            checkout: 'Your order details',
            name: 'Name',
            phone: 'Phone (WhatsApp)',
            zip: 'Postal code',
            city: 'City and state',
            address: 'Address',
            optional: 'optional',
            payment: 'Preferred payment method',
            spei: 'Bank transfer (SPEI)',
            mp: 'Mercado Pago',
            orderNotes: 'Notes',
            notesPlaceholder: 'Delivery references, schedule…',
            send: 'Send order by WhatsApp',
            errName: 'Please enter your name.',
            errPhone: 'Please enter your 10-digit phone number.',
            errZip: 'The postal code must have 5 digits.',
            errSummary: 'Please check the highlighted fields.',
            doneTitle: 'Almost there! Send your order in WhatsApp',
            doneText: 'We opened WhatsApp with your order {ref}. Just press Send. We will confirm the shipping cost and payment details there.',
            doneAgain: 'Did not open? Open WhatsApp',
            clear: 'Empty cart',
            keep: 'Keep shopping',
            cleared: 'Cart emptied. Thank you for your order!',
            waFloat: 'Message us on WhatsApp',
            waHello: 'Hello, I have a question about Caffè 1100m.',
            mxOnly: 'We ship within Mexico only.',
            privacy: 'We use your details only to handle your order.',
            privacyLink: 'Privacy notice (in Spanish)'
        }
    };
    var T = TEXT[LANG];

    var ICON_CART = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="currentColor" d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7.2 14h9.9c.8 0 1.4-.4 1.8-1.1l3-6.3A1 1 0 0 0 21 5H6.2l-.6-2.2A1 1 0 0 0 4.600 2H2v2h1.800l3 10.200-.9 1.700C5.200 17.200 6.100 18.500 7.500 18.500H19v-2H7.500l.700-1.300z"/></svg>';
    var ICON_WA = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200c-1.500 0-3-.4-4.200-1.200l-.3-.2-3 .8.800-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.600.100-.2.300-.7.800-.8 1-.2.200-.3.200-.500.100-.3-.100-1.100-.400-2-1.200-.8-.700-1.300-1.500-1.400-1.800-.2-.200 0-.400.100-.500l.400-.400.200-.400v-.400c0-.100-.600-1.400-.800-1.900-.2-.500-.4-.400-.600-.400h-.500c-.2 0-.400.100-.700.300-.2.300-.900.900-.900 2.200s.9 2.500 1 2.700c.2.200 1.900 2.900 4.600 4 .600.300 1.100.400 1.500.500.600.200 1.200.200 1.700.100.500-.100 1.500-.600 1.700-1.200.2-.600.200-1.100.200-1.200-.100-.100-.300-.200-.500-.300z"/></svg>';
    var ICON_CLOSE = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" d="M5 5l14 14M19 5L5 19"/></svg>';

    /* ---------- utilidades ---------- */

    function el(tag, attrs, children) {
        var node = document.createElement(tag);
        if (attrs) {
            Object.keys(attrs).forEach(function (k) {
                var v = attrs[k];
                if (v === null || v === undefined || v === false) { return; }
                if (k === 'class') { node.className = v; }
                else if (k === 'text') { node.textContent = v; }
                else if (k === 'html') { node.innerHTML = v; }
                else if (k.indexOf('on') === 0) { node.addEventListener(k.slice(2), v); }
                else if (v === true) { node.setAttribute(k, ''); }
                else { node.setAttribute(k, v); }
            });
        }
        (children || []).forEach(function (c) {
            if (c === null || c === undefined || c === false) { return; }
            node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
        });
        return node;
    }

    function money(n) {
        var s;
        try {
            s = new Intl.NumberFormat('es-MX', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n);
        } catch (e) {
            s = String(n);
        }
        return '$' + s + ' ' + SHOP.currency;
    }

    function findProduct(id) {
        for (var i = 0; i < SHOP.products.length; i++) {
            if (SHOP.products[i].id === id) { return SHOP.products[i]; }
        }
        return null;
    }
    function findGrind(id) {
        for (var i = 0; i < SHOP.grinds.length; i++) {
            if (SHOP.grinds[i].id === id) { return SHOP.grinds[i]; }
        }
        return null;
    }
    function sizeLabel(id) {
        for (var i = 0; i < SHOP.sizes.length; i++) {
            if (SHOP.sizes[i].id === id) { return SHOP.sizes[i].label; }
        }
        return id;
    }
    function clampQty(n) {
        n = parseInt(n, 10);
        if (isNaN(n) || n < 1) { return 1; }
        return Math.min(n, MAX_QTY);
    }

    /* ---------- carrito (estado + localStorage) ---------- */

    var cart = loadCart();

    function loadCart() {
        var raw = null;
        try { raw = window.localStorage.getItem(STORAGE_KEY); } catch (e) { return []; }
        if (!raw) { return []; }
        try {
            var list = JSON.parse(raw);
            if (!Array.isArray(list)) { return []; }
            // Solo se aceptan artículos que sigan existiendo en el catálogo
            return list.filter(function (it) {
                var p = it && findProduct(it.id);
                return p && typeof p.prices[it.size] === 'number' && findGrind(it.grind);
            }).map(function (it) {
                return { id: it.id, size: it.size, grind: it.grind, qty: clampQty(it.qty) };
            });
        } catch (e) {
            return [];
        }
    }
    function saveCart() {
        try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (e) { /* almacenamiento bloqueado: el carrito vive solo en esta página */ }
    }
    function linePrice(it) { return findProduct(it.id).prices[it.size] * it.qty; }
    function subtotal() { return cart.reduce(function (sum, it) { return sum + linePrice(it); }, 0); }
    function itemCount() { return cart.reduce(function (sum, it) { return sum + it.qty; }, 0); }

    function addToCart(id, size, grind, qty) {
        for (var i = 0; i < cart.length; i++) {
            if (cart[i].id === id && cart[i].size === size && cart[i].grind === grind) {
                cart[i].qty = clampQty(cart[i].qty + qty);
                saveCart(); renderCart();
                return;
            }
        }
        cart.push({ id: id, size: size, grind: grind, qty: clampQty(qty) });
        saveCart(); renderCart();
    }

    /* ---------- tarjetas de producto ---------- */

    function renderShared() {
        var box = document.getElementById('shop-shared');
        if (!box) { return; }
        box.textContent = '';
        (SHOP.shared[LANG] || []).forEach(function (txt) {
            box.appendChild(el('li', { class: 'shop-shared__item', text: txt }));
        });
    }

    function renderProducts() {
        var grid = document.getElementById('shop-grid');
        if (!grid) { return; }
        grid.textContent = '';
        SHOP.products.forEach(function (p) { grid.appendChild(productCard(p)); });
    }

    function productCard(p) {
        var firstSize = SHOP.sizes[0].id;
        var source = el('source', { type: 'image/webp', srcset: p.photos[firstSize] + '.webp' });
        var img = el('img', { class: 'shop-card__img', src: p.photos[firstSize] + '.jpg', alt: photoAlt(p, firstSize), loading: 'lazy', width: '1000', height: '667' });
        var price = el('p', { class: 'shop-card__price', 'aria-live': 'polite', text: money(p.prices[firstSize]) });
        var qty = el('input', { class: 'qty__input', id: 'qty-' + p.id, type: 'number', inputmode: 'numeric', min: '1', max: String(MAX_QTY), value: '1' });
        var grind = el('select', { class: 'shop-field__select', id: 'grind-' + p.id }, SHOP.grinds.map(function (g) {
            return el('option', { value: g.id, text: g[LANG] });
        }));
        var addBtn = el('button', { class: 'btn shop-card__add', type: 'submit', text: T.add });

        var sizeInputs = SHOP.sizes.map(function (s, i) {
            var input = el('input', { class: 'size-pill__input', type: 'radio', name: 'size-' + p.id, id: 'size-' + p.id + '-' + s.id, value: s.id, checked: i === 0 });
            input.addEventListener('change', function () {
                price.textContent = money(p.prices[s.id]);
                source.srcset = p.photos[s.id] + '.webp';
                img.src = p.photos[s.id] + '.jpg';
                img.alt = photoAlt(p, s.id);
            });
            return el('span', { class: 'size-pill' }, [input, el('label', { class: 'size-pill__label', for: input.id, text: s.label })]);
        });

        function currentSize() {
            for (var i = 0; i < sizeInputs.length; i++) {
                var inp = sizeInputs[i].firstChild;
                if (inp.checked) { return inp.value; }
            }
            return firstSize;
        }

        var form = el('form', { class: 'shop-card__form', novalidate: true }, [
            el('fieldset', { class: 'shop-field shop-field--sizes' }, [el('legend', { class: 'shop-field__label', text: T.size })].concat(sizeInputs)),
            el('div', { class: 'shop-field' }, [el('label', { class: 'shop-field__label', for: grind.id, text: T.grind }), grind]),
            el('div', { class: 'shop-card__buy' }, [
                price,
                el('div', { class: 'qty' }, [
                    el('label', { class: 'visually-hidden', for: qty.id, text: T.qty + ', ' + p.name }),
                    el('button', { class: 'qty__btn', type: 'button', 'aria-label': T.less, text: '−', onclick: function () { qty.value = clampQty((parseInt(qty.value, 10) || 1) - 1); } }),
                    qty,
                    el('button', { class: 'qty__btn', type: 'button', 'aria-label': T.more, text: '+', onclick: function () { qty.value = clampQty((parseInt(qty.value, 10) || 0) + 1); } })
                ])
            ]),
            addBtn
        ]);
        qty.addEventListener('change', function () { qty.value = clampQty(qty.value); });
        form.addEventListener('submit', function (ev) {
            ev.preventDefault();
            var size = currentSize();
            var n = clampQty(qty.value);
            addToCart(p.id, size, grind.value, n);
            qty.value = 1;
            addBtn.textContent = T.added + ' ✓';
            window.setTimeout(function () { addBtn.textContent = T.add; }, 1600);
            toast(T.addedToast + n + ' × ' + p.name + ', ' + sizeLabel(size) + '.');
        });

        var notes = p.tastingNotes && p.tastingNotes[LANG];
        var meter = el('span', { class: 'intensity', role: 'img', 'aria-label': T.intensity + ' ' + p.intensity + '/10' });
        for (var i = 1; i <= 10; i++) { meter.appendChild(el('span', { class: 'intensity__dot' + (i <= p.intensity ? ' is-on' : '') })); }

        return el('article', { class: 'shop-card', id: 'producto-' + p.id }, [
            el('div', { class: 'shop-card__photo' }, [el('picture', null, [source, img])]),
            el('div', { class: 'shop-card__body' }, [
                el('div', { class: 'shop-card__head' }, [
                    el('img', { class: 'shop-card__icon', src: p.icon, alt: '', loading: 'lazy', width: '260', height: '208' }),
                    el('h3', { class: 'shop-card__name', text: p.name })
                ]),
                el('p', { class: 'shop-card__desc', text: p.description[LANG] }),
                el('p', { class: 'shop-card__meta', text: p.composition[LANG] }),
                el('p', { class: 'shop-card__intensity' }, [el('span', { 'aria-hidden': 'true', text: T.intensity + ' ' + p.intensity + '/10' }), meter]),
                notes ? el('p', { class: 'shop-card__notes' }, [el('strong', { text: T.notes + ': ' }), notes]) : null,
                form
            ])
        ]);
    }

    function photoAlt(p, sizeId) {
        return (LANG === 'en' ? 'Caffè 1100m ' + p.name + ' coffee bag, ' : 'Bolsa de café Caffè 1100m ' + p.name + ', ') + sizeLabel(sizeId);
    }

    /* ---------- panel del carrito ---------- */

    var ui = {};
    var lastFocus = null;
    var lastWhatsAppUrl = '';

    function buildCartUI() {
        ui.count = el('span', { class: 'cart-toggle__count', 'aria-hidden': 'true', text: '0' });
        ui.toggle = el('button', { class: 'cart-toggle', type: 'button', 'aria-haspopup': 'dialog', 'aria-controls': 'cart-panel', onclick: openCart }, [
            el('span', { html: ICON_CART }), ui.count
        ]);

        ui.overlay = el('div', { class: 'cart-overlay', onclick: closeCart });
        ui.items = el('ul', { class: 'cart-items' });
        ui.subtotal = el('strong', { class: 'cart-summary__amount' });
        ui.empty = el('div', { class: 'cart-empty' }, [
            el('p', { text: T.empty }),
            el('a', { class: 'btn', href: productsHref(), text: T.emptyCta, onclick: closeCart })
        ]);
        ui.form = buildCheckoutForm();
        ui.cartView = el('div', { class: 'cart-view' }, [
            ui.empty,
            ui.items,
            el('div', { class: 'cart-summary' }, [
                el('p', { class: 'cart-summary__row' }, [el('span', { text: T.subtotal }), ui.subtotal]),
                el('p', { class: 'cart-summary__note', text: T.shippingNote + ' ' + T.mxOnly })
            ]),
            ui.form
        ]);
        ui.doneText = el('p', { class: 'cart-done__text' });
        ui.doneLink = el('a', { class: 'btn cart-done__wa', target: '_blank', rel: 'noopener', text: T.doneAgain });
        ui.doneView = el('div', { class: 'cart-done', hidden: true, tabindex: '-1' }, [
            el('h3', { class: 'cart-done__title', text: T.doneTitle }),
            ui.doneText,
            ui.doneLink,
            el('button', { class: 'cart-link', type: 'button', text: T.clear, onclick: function () {
                cart = []; saveCart(); renderCart(); showCartView(); closeCart(); toast(T.cleared);
            } }),
            el('button', { class: 'cart-link', type: 'button', text: T.keep, onclick: function () { showCartView(); closeCart(); } })
        ]);
        ui.close = el('button', { class: 'cart-panel__close', type: 'button', 'aria-label': T.closeCart, html: ICON_CLOSE, onclick: closeCart });
        ui.panel = el('aside', { class: 'cart-panel', id: 'cart-panel', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'cart-title', hidden: true }, [
            el('div', { class: 'cart-panel__header' }, [el('h2', { class: 'cart-panel__title', id: 'cart-title', text: T.cart }), ui.close]),
            el('div', { class: 'cart-panel__body' }, [ui.cartView, ui.doneView])
        ]);
        ui.panel.addEventListener('keydown', trapFocus);

        ui.toast = el('div', { class: 'shop-toast', role: 'status', 'aria-live': 'polite' });
        ui.wa = el('a', {
            class: 'wa-float', target: '_blank', rel: 'noopener', 'aria-label': T.waFloat, title: T.waFloat,
            href: 'https://wa.me/' + SHOP.whatsapp + '?text=' + encodeURIComponent(T.waHello), html: ICON_WA
        });

        [ui.toggle, ui.overlay, ui.panel, ui.toast, ui.wa].forEach(function (n) { document.body.appendChild(n); });
        document.addEventListener('keydown', function (ev) {
            if (ev.key === 'Escape' && document.body.classList.contains('cart-open')) { closeCart(); }
        });
    }

    function productsHref() {
        if (document.getElementById('shop-grid')) { return '#products'; }
        return (LANG === 'en' ? 'index_en.html' : 'index.html') + '#products';
    }

    function field(id, label, opts) {
        opts = opts || {};
        var attrs = { class: 'cart-field__input', id: 'co-' + id, name: id, type: opts.type || 'text', autocomplete: opts.autocomplete || 'off' };
        if (opts.inputmode) { attrs.inputmode = opts.inputmode; }
        if (opts.maxlength) { attrs.maxlength = opts.maxlength; }
        if (opts.placeholder) { attrs.placeholder = opts.placeholder; }
        if (opts.required) { attrs.required = true; attrs['aria-describedby'] = 'co-' + id + '-err'; }
        var input = el(opts.textarea ? 'textarea' : 'input', attrs);
        if (opts.textarea) { input.removeAttribute('type'); input.rows = 2; }
        var lab = el('label', { class: 'cart-field__label', for: 'co-' + id }, [label, opts.required ? null : el('span', { class: 'cart-field__opt', text: ' (' + T.optional + ')' })]);
        var err = opts.required ? el('span', { class: 'cart-field__error', id: 'co-' + id + '-err' }) : null;
        ui['f_' + id] = input;
        if (err) { ui['e_' + id] = err; }
        return el('div', { class: 'cart-field' }, [lab, input, err]);
    }

    function buildCheckoutForm() {
        ui.formError = el('p', { class: 'cart-form__error', role: 'alert' });
        var form = el('form', { class: 'cart-form', novalidate: true }, [
            el('h3', { class: 'cart-form__title', text: T.checkout }),
            field('nombre', T.name, { required: true, autocomplete: 'name' }),
            field('telefono', T.phone, { required: true, type: 'tel', inputmode: 'tel', autocomplete: 'tel', maxlength: '20' }),
            field('cp', T.zip, { required: true, inputmode: 'numeric', autocomplete: 'postal-code', maxlength: '5' }),
            field('ciudad', T.city, { autocomplete: 'address-level2' }),
            field('direccion', T.address, { autocomplete: 'street-address' }),
            el('fieldset', { class: 'cart-field cart-field--pay' }, [
                el('legend', { class: 'cart-field__label', text: T.payment }),
                el('label', { class: 'cart-radio' }, [el('input', { type: 'radio', name: 'pago', value: 'Transferencia SPEI', checked: true }), ' ' + T.spei]),
                el('label', { class: 'cart-radio' }, [el('input', { type: 'radio', name: 'pago', value: 'Mercado Pago' }), ' ' + T.mp])
            ]),
            field('notas', T.orderNotes, { textarea: true, placeholder: T.notesPlaceholder, maxlength: '300' }),
            ui.formError,
            el('button', { class: 'btn cart-form__send', type: 'submit' }, [el('span', { class: 'cart-form__send-icon', html: ICON_WA }), T.send]),
            el('p', { class: 'cart-form__privacy' }, [
                T.privacy + ' ',
                el('a', { href: 'privacidad.html', hreflang: 'es', text: T.privacyLink })
            ])
        ]);
        form.addEventListener('submit', onCheckout);
        return form;
    }

    function renderCart() {
        if (!ui.panel) { return; }
        var n = itemCount();
        ui.count.textContent = String(n);
        ui.count.classList.toggle('is-empty', n === 0);
        ui.toggle.setAttribute('aria-label', T.openCart + ' (' + (n === 1 ? T.itemsOne : T.itemsMany.replace('{n}', n)) + ')');

        ui.items.textContent = '';
        cart.forEach(function (it, index) {
            var p = findProduct(it.id);
            var name = p.name + ', ' + sizeLabel(it.size);
            var qty = el('input', { class: 'qty__input', type: 'number', inputmode: 'numeric', min: '1', max: String(MAX_QTY), value: String(it.qty), 'aria-label': T.qty + ', ' + name });
            function setQty(v) { it.qty = clampQty(v); saveCart(); renderCart(); }
            qty.addEventListener('change', function () { setQty(qty.value); });
            ui.items.appendChild(el('li', { class: 'cart-item' }, [
                el('img', { class: 'cart-item__img', src: p.photos[it.size] + '.jpg', alt: '', width: '72', height: '48', loading: 'lazy' }),
                el('div', { class: 'cart-item__info' }, [
                    el('p', { class: 'cart-item__name', text: name }),
                    el('p', { class: 'cart-item__grind', text: findGrind(it.grind)[LANG] }),
                    el('div', { class: 'cart-item__row' }, [
                        el('div', { class: 'qty qty--small' }, [
                            el('button', { class: 'qty__btn', type: 'button', 'aria-label': T.less + ': ' + name, text: '−', disabled: it.qty <= 1, onclick: function () { setQty(it.qty - 1); } }),
                            qty,
                            el('button', { class: 'qty__btn', type: 'button', 'aria-label': T.more + ': ' + name, text: '+', onclick: function () { setQty(it.qty + 1); } })
                        ]),
                        el('strong', { class: 'cart-item__price', text: money(linePrice(it)) })
                    ]),
                    el('button', { class: 'cart-link cart-item__remove', type: 'button', text: T.remove, 'aria-label': T.remove + ': ' + name, onclick: function () {
                        cart.splice(index, 1); saveCart(); renderCart(); ui.close.focus();
                    } })
                ])
            ]));
        });

        var isEmpty = cart.length === 0;
        ui.empty.hidden = !isEmpty;
        ui.items.hidden = isEmpty;
        ui.form.hidden = isEmpty;
        ui.subtotal.parentNode.parentNode.hidden = isEmpty;
        ui.subtotal.textContent = money(subtotal());
    }

    function showCartView() { ui.doneView.hidden = true; ui.cartView.hidden = false; }

    function openCart() {
        lastFocus = document.activeElement;
        ui.panel.hidden = false;
        // forzar reflow para que la transición corra
        void ui.panel.offsetWidth;
        document.body.classList.add('cart-open');
        ui.toggle.setAttribute('aria-expanded', 'true');
        ui.close.focus();
    }
    function closeCart() {
        document.body.classList.remove('cart-open');
        ui.toggle.setAttribute('aria-expanded', 'false');
        window.setTimeout(function () {
            if (!document.body.classList.contains('cart-open')) { ui.panel.hidden = true; }
        }, 300);
        if (lastFocus && document.body.contains(lastFocus)) { lastFocus.focus(); } else { ui.toggle.focus(); }
    }
    function trapFocus(ev) {
        if (ev.key !== 'Tab') { return; }
        var nodes = Array.prototype.filter.call(
            ui.panel.querySelectorAll('a[href], button:not([disabled]), input, select, textarea'),
            function (n) { return n.offsetParent !== null; }
        );
        if (!nodes.length) { return; }
        var first = nodes[0], last = nodes[nodes.length - 1];
        if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
        else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    }

    var toastTimer = null;
    function toast(message) {
        ui.toast.textContent = '';
        ui.toast.appendChild(el('span', { text: message + ' ' }));
        ui.toast.appendChild(el('button', { class: 'shop-toast__btn', type: 'button', text: T.viewCart, onclick: function () { hideToast(); openCart(); } }));
        ui.toast.classList.add('is-visible');
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(hideToast, 5000);
    }
    function hideToast() { ui.toast.classList.remove('is-visible'); }

    /* ---------- pedido por WhatsApp ---------- */

    function setError(id, message) {
        ui['e_' + id].textContent = message || '';
        if (message) { ui['f_' + id].setAttribute('aria-invalid', 'true'); }
        else { ui['f_' + id].removeAttribute('aria-invalid'); }
    }

    function orderRef() {
        var d = new Date();
        function two(n) { return (n < 10 ? '0' : '') + n; }
        var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        var rnd = '';
        for (var i = 0; i < 4; i++) { rnd += chars.charAt(Math.floor(Math.random() * chars.length)); }
        return String(d.getFullYear()).slice(2) + two(d.getMonth() + 1) + two(d.getDate()) + '-' + rnd;
    }

    // El mensaje siempre va en español: es el idioma en el que la finca atiende los pedidos.
    function buildMessage(data, ref) {
        var lines = ['¡Hola, Caffè 1100m! Quiero hacer este pedido:', '', '*Pedido ' + ref + '*', ''];
        cart.forEach(function (it) {
            var p = findProduct(it.id);
            lines.push('• ' + it.qty + ' × ' + p.name + ', ' + sizeLabel(it.size) + ', ' + findGrind(it.grind).es + ': ' + money(linePrice(it)));
        });
        lines.push('', '*Subtotal:* ' + money(subtotal()), '(Envío por confirmar según mi código postal)', '', '*Mis datos*');
        lines.push('Nombre: ' + data.nombre);
        lines.push('Teléfono: ' + data.telefono);
        lines.push('C.P.: ' + data.cp);
        if (data.ciudad) { lines.push('Ciudad y estado: ' + data.ciudad); }
        if (data.direccion) { lines.push('Dirección: ' + data.direccion); }
        lines.push('Pago preferido: ' + data.pago);
        if (data.notas) { lines.push('Notas: ' + data.notas); }
        if (LANG === 'en') { lines.push('', '(Pedido hecho desde la página en inglés)'); }
        return lines.join('\n');
    }

    function onCheckout(ev) {
        ev.preventDefault();
        if (!cart.length) { return; }
        var data = {
            nombre: ui.f_nombre.value.replace(/\s+/g, ' ').trim(),
            telefono: ui.f_telefono.value.replace(/\D/g, ''),
            cp: ui.f_cp.value.trim(),
            ciudad: ui.f_ciudad.value.replace(/\s+/g, ' ').trim(),
            direccion: ui.f_direccion.value.replace(/\s+/g, ' ').trim(),
            notas: ui.f_notas.value.replace(/\s+/g, ' ').trim(),
            pago: (ui.form.querySelector('input[name="pago"]:checked') || {}).value || 'Transferencia SPEI'
        };
        if (data.telefono.length === 12 && data.telefono.indexOf('52') === 0) { data.telefono = data.telefono.slice(2); }

        var firstBad = null;
        function check(id, ok, message) {
            setError(id, ok ? '' : message);
            if (!ok && !firstBad) { firstBad = ui['f_' + id]; }
        }
        check('nombre', data.nombre.length >= 2, T.errName);
        check('telefono', data.telefono.length === 10, T.errPhone);
        check('cp', /^\d{5}$/.test(data.cp), T.errZip);
        if (firstBad) {
            ui.formError.textContent = T.errSummary;
            firstBad.focus();
            return;
        }
        ui.formError.textContent = '';

        var ref = orderRef();
        lastWhatsAppUrl = 'https://wa.me/' + SHOP.whatsapp + '?text=' + encodeURIComponent(buildMessage(data, ref));
        var win = null;
        try { win = window.open(lastWhatsAppUrl, '_blank'); } catch (e) { win = null; }
        if (win) { try { win.opener = null; } catch (e2) { /* sin importancia */ } }

        ui.doneText.textContent = T.doneText.replace('{ref}', ref);
        ui.doneLink.href = lastWhatsAppUrl;
        ui.cartView.hidden = true;
        ui.doneView.hidden = false;
        ui.doneView.focus();
    }

    /* ---------- arranque ---------- */

    function init() {
        renderShared();
        renderProducts();
        buildCartUI();
        renderCart();
        document.documentElement.classList.add('shop-ready');
    }
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); }
    else { init(); }
})();
