/*
 * Caffè 1100m — solicitud de recorridos por la finca.
 * Arma un mensaje y lo envía al WhatsApp de la finca. No guarda datos en ningún servidor.
 */
(function () {
    'use strict';

    var rootEl = document.getElementById('tour-form-root');
    if (!rootEl) { return; }

    var WHATSAPP = (window.CAFFE_SHOP && window.CAFFE_SHOP.whatsapp) || '522731422271';
    var LANG = (document.documentElement.lang || 'es').toLowerCase().indexOf('en') === 0 ? 'en' : 'es';
    // Máximo de personas por recorrido
    var MAX_PEOPLE = 20;

    var T = {
        es: {
            name: 'Nombre', phone: 'Teléfono (WhatsApp)', date: 'Fecha que prefieres', people: 'Número de personas',
            type: 'Tipo de visita', types: ['Individual o en pareja', 'Familia o amigos', 'Escuela o empresa'],
            notes: 'Comentarios', optional: 'opcional', notesPh: 'Edades, idioma, intereses, horario…',
            send: 'Enviar solicitud por WhatsApp',
            errName: 'Escribe tu nombre.', errPhone: 'Escribe tu teléfono a 10 dígitos.',
            errDate: 'Elige una fecha a partir de hoy.', errPeople: 'Indica cuántas personas vienen (1 a ' + MAX_PEOPLE + ').',
            errSummary: 'Revisa los campos marcados.',
            doneTitle: '¡Ya casi! Envía tu solicitud en WhatsApp',
            doneText: 'Abrimos WhatsApp con tu solicitud {ref}. Solo falta que presiones Enviar. Te respondemos con disponibilidad y precio.',
            doneAgain: '¿No se abrió? Abrir WhatsApp', edit: 'Cambiar mis datos',
            privacy: 'Usamos tus datos solo para organizar tu recorrido.', privacyLink: 'Aviso de privacidad'
        },
        en: {
            name: 'Name', phone: 'Phone (WhatsApp)', date: 'Preferred date', people: 'Number of people',
            type: 'Type of visit', types: ['Individual or couple', 'Family or friends', 'School or company'],
            notes: 'Comments', optional: 'optional', notesPh: 'Ages, language, interests, schedule…',
            send: 'Send request by WhatsApp',
            errName: 'Please enter your name.', errPhone: 'Please enter a phone number with at least 10 digits.',
            errDate: 'Please choose a date from today onwards.', errPeople: 'Tell us how many people are coming (1 to ' + MAX_PEOPLE + ').',
            errSummary: 'Please check the highlighted fields.',
            doneTitle: 'Almost there! Send your request in WhatsApp',
            doneText: 'We opened WhatsApp with your request {ref}. Just press Send. We will reply with availability and price.',
            doneAgain: 'Did not open? Open WhatsApp', edit: 'Change my details',
            privacy: 'We use your details only to organize your tour.', privacyLink: 'Privacy notice (in Spanish)'
        }
    }[LANG];
    // El mensaje siempre va en español; estos son los tipos de visita tal como los lee la finca.
    var TYPES_ES = ['Individual o en pareja', 'Familia o amigos', 'Escuela o empresa'];

    function el(tag, attrs, children) {
        var node = document.createElement(tag);
        Object.keys(attrs || {}).forEach(function (k) {
            var v = attrs[k];
            if (v === null || v === undefined || v === false) { return; }
            if (k === 'class') { node.className = v; }
            else if (k === 'text') { node.textContent = v; }
            else if (v === true) { node.setAttribute(k, ''); }
            else { node.setAttribute(k, v); }
        });
        (children || []).forEach(function (c) {
            if (c) { node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); }
        });
        return node;
    }

    function todayISO() {
        var d = new Date();
        function two(n) { return (n < 10 ? '0' : '') + n; }
        return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());
    }

    var f = {}, e = {};
    function field(id, label, attrs, required) {
        var isArea = attrs.textarea;
        delete attrs.textarea;
        attrs.class = 'cart-field__input';
        attrs.id = 'tour-' + id;
        attrs.name = id;
        if (required) { attrs.required = true; attrs['aria-describedby'] = 'tour-' + id + '-err'; }
        var input = el(isArea ? 'textarea' : 'input', attrs);
        if (isArea) { input.rows = 3; }
        f[id] = input;
        var lab = el('label', { class: 'cart-field__label', for: attrs.id }, [label, required ? null : el('span', { class: 'cart-field__opt', text: ' (' + T.optional + ')' })]);
        var err = null;
        if (required) { err = el('span', { class: 'cart-field__error', id: 'tour-' + id + '-err' }); e[id] = err; }
        return el('div', { class: 'cart-field' }, [lab, input, err]);
    }

    var formError = el('p', { class: 'cart-form__error', role: 'alert' });
    var typeInputs = T.types.map(function (label, i) {
        var input = el('input', { type: 'radio', name: 'tipo', value: String(i), checked: i === 0 });
        return { input: input, node: el('label', { class: 'cart-radio' }, [input, ' ' + label]) };
    });
    var form = el('form', { class: 'tour-form', novalidate: true }, [
        field('nombre', T.name, { type: 'text', autocomplete: 'name' }, true),
        field('telefono', T.phone, { type: 'tel', inputmode: 'tel', autocomplete: 'tel', maxlength: '20' }, true),
        el('div', { class: 'tour-form__row' }, [
            field('fecha', T.date, { type: 'date', min: todayISO() }, true),
            field('personas', T.people, { type: 'number', inputmode: 'numeric', min: '1', max: String(MAX_PEOPLE), value: '2' }, true)
        ]),
        el('fieldset', { class: 'cart-field' }, [el('legend', { class: 'cart-field__label', text: T.type })].concat(typeInputs.map(function (t) { return t.node; }))),
        field('notas', T.notes, { textarea: true, placeholder: T.notesPh, maxlength: '400' }, false),
        formError,
        el('button', { class: 'btn tour-form__send', type: 'submit', text: T.send }),
        el('p', { class: 'tour-form__privacy' }, [T.privacy + ' ', el('a', { href: 'privacidad.html', hreflang: 'es', text: T.privacyLink })])
    ]);

    var doneText = el('p', { class: 'tour-done__text' });
    var doneLink = el('a', { class: 'btn tour-form__send', target: '_blank', rel: 'noopener', text: T.doneAgain });
    var editBtn = el('button', { class: 'tour-done__edit', type: 'button', text: T.edit });
    var done = el('div', { class: 'tour-done', hidden: true, tabindex: '-1' }, [
        el('h3', { class: 'tour-done__title', text: T.doneTitle }), doneText, doneLink, editBtn
    ]);
    editBtn.addEventListener('click', function () {
        done.hidden = true;
        form.hidden = false;
        f.nombre.focus();
    });

    function setError(id, message) {
        e[id].textContent = message || '';
        if (message) { f[id].setAttribute('aria-invalid', 'true'); } else { f[id].removeAttribute('aria-invalid'); }
    }

    function niceDate(iso) {
        var p = iso.split('-');
        var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
        try {
            return d.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        } catch (err) {
            return p[2] + '/' + p[1] + '/' + p[0];
        }
    }

    function requestRef() {
        var d = new Date();
        function two(n) { return (n < 10 ? '0' : '') + n; }
        var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', rnd = '';
        for (var i = 0; i < 4; i++) { rnd += chars.charAt(Math.floor(Math.random() * chars.length)); }
        return 'R' + String(d.getFullYear()).slice(2) + two(d.getMonth() + 1) + two(d.getDate()) + '-' + rnd;
    }

    form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var typeIndex = 0;
        typeInputs.forEach(function (t, i) { if (t.input.checked) { typeIndex = i; } });
        var data = {
            nombre: f.nombre.value.replace(/\s+/g, ' ').trim(),
            telefono: f.telefono.value.replace(/\D/g, ''),
            fecha: f.fecha.value,
            personas: parseInt(f.personas.value, 10),
            notas: f.notas.value.replace(/\s+/g, ' ').trim()
        };
        if (LANG === 'es' && data.telefono.length === 12 && data.telefono.indexOf('52') === 0) { data.telefono = data.telefono.slice(2); }

        var firstBad = null;
        function check(id, ok, message) {
            setError(id, ok ? '' : message);
            if (!ok && !firstBad) { firstBad = f[id]; }
        }
        check('nombre', data.nombre.length >= 2, T.errName);
        // desde la página en inglés puede escribir alguien con número extranjero
        check('telefono', LANG === 'es' ? data.telefono.length === 10 : (data.telefono.length >= 10 && data.telefono.length <= 15), T.errPhone);
        check('fecha', /^\d{4}-\d{2}-\d{2}$/.test(data.fecha) && data.fecha >= todayISO(), T.errDate);
        check('personas', data.personas >= 1 && data.personas <= MAX_PEOPLE, T.errPeople);
        if (firstBad) {
            formError.textContent = T.errSummary;
            firstBad.focus();
            return;
        }
        formError.textContent = '';

        var ref = requestRef();
        var lines = [
            '¡Hola, Caffè 1100m! Quiero reservar un recorrido por la finca:', '',
            '*Solicitud ' + ref + '*', '',
            'Fecha que prefiero: ' + niceDate(data.fecha),
            'Personas: ' + data.personas,
            'Tipo de visita: ' + TYPES_ES[typeIndex],
            '',
            'Nombre: ' + data.nombre,
            'Teléfono: ' + data.telefono
        ];
        if (data.notas) { lines.push('Comentarios: ' + data.notas); }
        lines.push('', '¿Me confirman disponibilidad y precio?');
        if (LANG === 'en') { lines.push('', '(Solicitud hecha desde la página en inglés)'); }

        var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n'));
        var win = null;
        try { win = window.open(url, '_blank'); } catch (err) { win = null; }
        if (win) { try { win.opener = null; } catch (err2) { /* sin importancia */ } }

        doneText.textContent = T.doneText.replace('{ref}', ref);
        doneLink.href = url;
        form.hidden = true;
        done.hidden = false;
        done.focus();
    });

    rootEl.appendChild(form);
    rootEl.appendChild(done);
})();
