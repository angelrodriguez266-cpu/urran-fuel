/* ==========================================================================
   URRAN FUEL — Motor Interactivo (Catálogo, Stack Builder, Carrito & UI)
   ========================================================================== */

const PRODUCTS = {
    whey: {
        id: 'whey',
        name: 'Whey Protein',
        subtitle: 'Construcción Muscular Magra • 2 LB (907g)',
        price: 149900,
        oldPrice: 169900,
        image: 'Images2/Proteina.png',
        defaultFlavor: 'Chocolate Suizo',
        description: 'Proteína de suero concentrada y aislada de rápida asimilación. Formulada para maximizar la síntesis proteica muscular tras entrenamientos exigentes sin causar pesadez digestiva.',
        nutrition: [
            ['Proteína por servicio', '25 g'],
            ['BCAAs naturales', '5.5 g'],
            ['Azúcares añadidos', '0 g (Low Sugar)'],
            ['Servicios por envase', '30 scoops'],
            ['Momento ideal', 'Post-entreno o entre comidas']
        ]
    },
    preworkout: {
        id: 'preworkout',
        name: 'Pre-Workout',
        subtitle: 'Energía Explosiva & Bombeo • 30 Servicios',
        price: 119900,
        oldPrice: 134900,
        image: 'Images2/Pre entreno.png',
        defaultFlavor: 'Fruit Punch',
        description: 'Fórmula pre-entrenamiento de alto impacto con matriz energética equilibrada, Beta-Alanina y L-Citrulina para elevar el flujo sanguíneo, retrasar la fatiga y lograr enfoque láser.',
        nutrition: [
            ['Matriz Energética & Cafeína', '500 mg Complex'],
            ['Beta-Alanina (CarnoSyn®)', '3.5 g'],
            ['L-Citrulina Malato', '5,000 mg'],
            ['Enfoque Nootrópico', 'Alta Claridad Mental'],
            ['Momento ideal', '20 - 25 min antes de entrenar']
        ]
    },
    creatina: {
        id: 'creatina',
        name: 'Creatina Micronizada',
        subtitle: 'Potencia ATP & Fuerza Pura • 100 Servicios (300g)',
        price: 99900,
        oldPrice: 114900,
        image: 'Images2/Creatina.png',
        defaultFlavor: 'Sin Sabor (100% Pura)',
        description: 'Monohidrato de creatina 100% puro micronizado a malla 200. Incrementa la fuerza explosiva, mejora la recuperación entre series pesadas y favorece el volumen celular.',
        nutrition: [
            ['Monohidrato de Creatina', '5,000 mg (5 g)'],
            ['Grado de Micronización', '200 Mesh Ultra-Fine'],
            ['Calorías / Carbohidratos', '0 kcal / 0 g'],
            ['Servicios por envase', '100 porciones'],
            ['Momento ideal', '5 g diarios (todos los días)']
        ]
    },
    vitamina: {
        id: 'vitamina',
        name: 'Sports Vitamins',
        subtitle: 'Inmunidad, Energía Diaria & Salud • 90 Cápsulas',
        price: 69900,
        oldPrice: 84900,
        image: 'Images2/Vitamina.png',
        defaultFlavor: '90 Cápsulas Soft-Release',
        description: 'Complejo multivitamínico y mineral diseñado específicamente para el desgaste físico de personas activas. Refuerza defensas, metabolismo energético y salud articular.',
        nutrition: [
            ['Vitaminas & Minerales', '25 Micronutrientes'],
            ['Complejo B + Vitamina C & D3', '100%+ Valor Diario'],
            ['Minerales Quelados', 'Zinc, Magnesio y Selenio'],
            ['Contenido total', '90 cápsulas'],
            ['Momento ideal', '2 cápsulas con el desayuno']
        ]
    }
};

const STACK_PRESETS = {
    masa: {
        title: 'Pack Hipertrofia & Fuerza Pura',
        desc: 'La dupla científicamente más efectiva para construir masa muscular magra y superar tus marcas de levantamiento.',
        items: ['whey', 'creatina'],
        protocols: {
            ligero: 'Toma 5g de Creatina cada mañana y 1 scoop de Whey Protein justo al terminar tus 3 sesiones semanales.',
            intenso: 'Mezcla 1 scoop de Whey + 5g de Creatina juntos después de entrenar para recargar glucógeno y síntesis proteica.',
            elite: '1.5 scoops de Whey post-entreno + 5g de Creatina diarios sin falta, incluso en días de recuperación activa.'
        }
    },
    energia: {
        title: 'Pack Ignición & Récords PR',
        desc: 'Potencia explosiva desde el calentamiento hasta la última serie pesada con máxima regeneración de ATP.',
        items: ['preworkout', 'creatina'],
        protocols: {
            ligero: 'Medio a 1 scoop de Pre-Workout 20 min antes de entrenar + 5g diarios de Creatina Micronizada.',
            intenso: '1 scoop completo de Pre-Workout pre-sesión para bombeo extremo + 5g de Creatina post-entreno.',
            elite: '1 scoop de Pre-Workout en días de alta intensidad + saturación constante de 5g de Creatina diaria.'
        }
    },
    integral: {
        title: 'Arsenal Completo Pro 360°',
        desc: 'Cobertura nutricional absoluta 24/7: energía pre-sesión, fuerza explosiva, construcción muscular y soporte inmune.',
        items: ['whey', 'preworkout', 'creatina', 'vitamina'],
        protocols: {
            ligero: 'Vitamins en el desayuno, Pre-Workout en días clave y Whey + Creatina tras cada sesión.',
            intenso: 'Protocolo pro diario: Vitamins AM, Pre-Workout 20 min antes y batido de Whey + Creatina al finalizar.',
            elite: 'Cobertura de alto rendimiento completa para sostener doble jornada o semanas de volumen máximo sin fatiga.'
        }
    },
    bienestar: {
        title: 'Pack Definición & Vitalidad Limpia',
        desc: 'Proteína baja en calorías combinada con 25 micronutrientes esenciales para mantener músculo y energía todo el día.',
        items: ['whey', 'vitamina'],
        protocols: {
            ligero: '2 cápsulas de Sports Vitamins al desayunar y 1 scoop de Whey como snack saciante o post-ejercicio.',
            intenso: '2 cápsulas con la primera comida + 1 scoop de Whey en agua fría tras entrenar para recuperación ligera.',
            elite: 'Soporte inmunológico diario reforzado + proteína limpia para proteger tu masa magra en déficit calórico.'
        }
    }
};

const FREE_SHIPPING_THRESHOLD = 200000;
const formatCOP = (num) => '$' + Math.round(num).toLocaleString('es-CO');

document.addEventListener('DOMContentLoaded', () => {
    /* ----------------------------------------------------------------------
       Estado Global del Carrito
    ---------------------------------------------------------------------- */
    let cart = [];
    let discountRate = 0;
    let activeCoupon = '';

    try {
        const saved = localStorage.getItem('urran_fuel_cart');
        if (saved) cart = JSON.parse(saved);
    } catch (_) {
        cart = [];
    }

    const saveCart = () => {
        try {
            localStorage.setItem('urran_fuel_cart', JSON.stringify(cart));
        } catch (_) {}
    };

    /* ----------------------------------------------------------------------
       Notificaciones Toast
    ---------------------------------------------------------------------- */
    const toastContainer = document.getElementById('toastContainer');
    const showToast = (message) => {
        if (!toastContainer) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toastContainer.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            toast.style.transition = '0.25s ease';
            setTimeout(() => toast.remove(), 260);
        }, 3100);
    };

    /* ----------------------------------------------------------------------
       Scroll Progress, Header Dinámico, Menú Activo & Back to Top
    ---------------------------------------------------------------------- */
    const siteHeader = document.getElementById('siteHeader');
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const handleScroll = () => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

        if (scrollProgress) scrollProgress.style.width = `${pct}%`;
        if (siteHeader) siteHeader.classList.toggle('scrolled', scrollY > 40);
        if (backToTop) backToTop.classList.toggle('visible', scrollY > 520);

        let currentSection = 'inicio';
        if (scrollY >= 180) {
            sections.forEach((sec) => {
                const top = sec.getBoundingClientRect().top + scrollY;
                if (scrollY >= top - 220) {
                    currentSection = sec.getAttribute('id');
                }
            });
        }

        navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${currentSection}`);
        });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ----------------------------------------------------------------------
       Menú Hamburguesa Móvil
    ---------------------------------------------------------------------- */
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            menuToggle.classList.toggle('open', isOpen);
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                menuToggle.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ----------------------------------------------------------------------
       Hero: Modo Video 4K + Parallax Suave + Contadores Animados
    ---------------------------------------------------------------------- */
    const heroSection = document.getElementById('inicio');
    const heroBgVideo = document.getElementById('heroBgVideo');
    const heroMediaToggle = document.getElementById('heroMediaToggle');
    const heroMediaIcon = document.getElementById('heroMediaIcon');
    const heroMediaText = document.getElementById('heroMediaText');

    if (heroMediaToggle && heroBgVideo && heroSection) {
        heroMediaToggle.addEventListener('click', () => {
            const active = heroSection.classList.toggle('video-active');
            heroMediaToggle.classList.toggle('active', active);
            if (active) {
                heroBgVideo.play().catch(() => {});
                if (heroMediaIcon) heroMediaIcon.textContent = '❚❚';
                if (heroMediaText) heroMediaText.textContent = 'Modo Foto Hero';
            } else {
                heroBgVideo.pause();
                if (heroMediaIcon) heroMediaIcon.textContent = '▶';
                if (heroMediaText) heroMediaText.textContent = 'Modo Acción 4K';
            }
        });
    }

    const heroStage = document.getElementById('heroStage');
    if (heroStage && window.matchMedia('(pointer: fine)').matches) {
        heroSection.addEventListener('mousemove', (e) => {
            const rect = heroSection.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            heroStage.style.transform = `translate3d(${x * 16}px, ${y * 14}px, 0)`;
        });
        heroSection.addEventListener('mouseleave', () => {
            heroStage.style.transform = 'translate3d(0, 0, 0)';
        });
    }

    const animateCounter = (el) => {
        const target = parseFloat(el.dataset.target || '0');
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const duration = 1400;
        const start = performance.now();

        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;
            const formatted = decimals > 0
                ? current.toFixed(decimals)
                : Math.round(current).toLocaleString('es-CO');
            el.textContent = `${prefix}${formatted}${suffix}`;
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };

    /* ----------------------------------------------------------------------
       Reveal on Scroll + Barras de Progreso + Contadores
    ---------------------------------------------------------------------- */
    const revealEls = document.querySelectorAll('.reveal');
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    const progressMetrics = document.getElementById('progressMetrics');
    let statsAnimated = false;
    let barsAnimated = false;

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

        revealEls.forEach((el) => revealObserver.observe(el));

        const metricsObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                if (entry.target.classList.contains('hero-stats') && !statsAnimated) {
                    statsAnimated = true;
                    statNumbers.forEach(animateCounter);
                }
                if (entry.target.id === 'progressMetrics' && !barsAnimated) {
                    barsAnimated = true;
                    entry.target.querySelectorAll('.metric-bar span').forEach((bar) => {
                        bar.style.width = bar.dataset.width || '95%';
                    });
                }
            });
        }, { threshold: 0.3 });

        const heroStats = document.querySelector('.hero-stats');
        if (heroStats) metricsObserver.observe(heroStats);
        if (progressMetrics) metricsObserver.observe(progressMetrics);
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    /* ----------------------------------------------------------------------
       Filtros de Productos + Efecto 3D Tilt en Tarjetas
    ---------------------------------------------------------------------- */
    const filterChips = document.querySelectorAll('.filter-chip');
    const productCards = document.querySelectorAll('.product-card');

    filterChips.forEach((chip) => {
        chip.addEventListener('click', () => {
            const filter = chip.dataset.filter;
            filterChips.forEach((c) => c.classList.remove('active'));
            chip.classList.add('active');

            productCards.forEach((card) => {
                const match = filter === 'todos' || card.dataset.category === filter;
                card.classList.toggle('is-hidden', !match);
                if (match) {
                    card.style.animation = 'none';
                    card.offsetHeight; // reflow
                    card.style.animation = 'fadeUp 0.35s ease forwards';
                }
            });
        });
    });

    if (window.matchMedia('(pointer: fine)').matches) {
        document.querySelectorAll('.tilt-card').forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-4px)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    /* ----------------------------------------------------------------------
       Tabs del Spotlight de Creatina + Control del Video 4K
    ---------------------------------------------------------------------- */
    const spotTabs = document.querySelectorAll('.spot-tab');
    const spotPanels = document.querySelectorAll('.spot-panel');

    spotTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            spotTabs.forEach((t) => t.classList.remove('active'));
            spotPanels.forEach((p) => p.classList.remove('active'));
            tab.classList.add('active');
            const targetPanel = document.getElementById(`spot-${tab.dataset.spotTab}`);
            if (targetPanel) targetPanel.classList.add('active');
        });
    });

    const promoVideo = document.getElementById('promoVideo');
    const promoVideoBtn = document.getElementById('promoVideoBtn');
    if (promoVideo && promoVideoBtn) {
        promoVideoBtn.addEventListener('click', () => {
            if (promoVideo.paused) {
                promoVideo.play().catch(() => {});
                promoVideoBtn.textContent = '❚❚ Pausar Video';
            } else {
                promoVideo.pause();
                promoVideoBtn.textContent = '▶ Reproducir Video';
            }
        });
    }

    /* ----------------------------------------------------------------------
       Modal de Ficha Nutricional / Vista Rápida
    ---------------------------------------------------------------------- */
    const productModal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    const modalClose = document.getElementById('modalClose');

    const openQuickView = (productId) => {
        const prod = PRODUCTS[productId];
        if (!prod || !productModal || !modalBody) return;

        const rowsHtml = prod.nutrition
            .map(([label, val]) => `<div class="nutrition-row"><span>${label}</span><strong>${val}</strong></div>`)
            .join('');

        modalBody.innerHTML = `
            <div class="modal-visual-box">
                <img src="${prod.image}" alt="${prod.name}">
            </div>
            <div class="modal-details">
                <span class="modal-sub">${prod.subtitle}</span>
                <h3 id="modalTitle">${prod.name}</h3>
                <p>${prod.description}</p>
                <div class="nutrition-table">${rowsHtml}</div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
                    <div>
                        <span class="price-old">${formatCOP(prod.oldPrice)}</span>
                        <strong class="price-current" style="display:block;font-size:1.7rem;">${formatCOP(prod.price)}</strong>
                    </div>
                    <button type="button" class="btn btn-neon" id="modalAddBtn">
                        Agregar a Mi Stack +
                    </button>
                </div>
            </div>
        `;

        const modalAddBtn = document.getElementById('modalAddBtn');
        if (modalAddBtn) {
            modalAddBtn.addEventListener('click', () => {
                addToCart(prod.id, prod.defaultFlavor, 1);
                closeQuickView();
                openCart();
            });
        }

        productModal.classList.add('open');
        productModal.setAttribute('aria-hidden', 'false');
    };

    const closeQuickView = () => {
        if (!productModal) return;
        productModal.classList.remove('open');
        productModal.setAttribute('aria-hidden', 'true');
    };

    document.querySelectorAll('[data-quick-view]').forEach((trigger) => {
        trigger.addEventListener('click', () => openQuickView(trigger.dataset.quickView));
    });

    if (modalClose) modalClose.addEventListener('click', closeQuickView);
    if (productModal) {
        productModal.addEventListener('click', (e) => {
            if (e.target === productModal) closeQuickView();
        });
    }

    /* ----------------------------------------------------------------------
       Recomendador Interactivo "Arma tu Stack Ideal"
    ---------------------------------------------------------------------- */
    let selectedGoal = 'masa';
    let selectedFreq = 'intenso';

    const stackTitle = document.getElementById('stackTitle');
    const stackDesc = document.getElementById('stackDesc');
    const stackItemsPreview = document.getElementById('stackItemsPreview');
    const stackProtocol = document.getElementById('stackProtocol');
    const stackOldPrice = document.getElementById('stackOldPrice');
    const stackFinalPrice = document.getElementById('stackFinalPrice');
    const addStackBtn = document.getElementById('addStackBtn');

    const renderStackRecommendation = () => {
        const preset = STACK_PRESETS[selectedGoal];
        if (!preset || !stackItemsPreview) return;

        stackTitle.textContent = preset.title;
        stackDesc.textContent = preset.desc;

        let totalBase = 0;
        stackItemsPreview.innerHTML = preset.items
            .map((id) => {
                const p = PRODUCTS[id];
                totalBase += p.price;
                return `
                    <div class="stack-mini-item">
                        <img src="${p.image}" alt="${p.name}">
                        <div style="flex:1">
                            <strong>${p.name}</strong>
                            <span>${p.subtitle}</span>
                        </div>
                        <strong>${formatCOP(p.price)}</strong>
                    </div>
                `;
            })
            .join('');

        const finalPackPrice = Math.round(totalBase * 0.85);
        stackProtocol.innerHTML = `<strong>Protocolo sugerido:</strong> ${preset.protocols[selectedFreq]}`;
        stackOldPrice.textContent = formatCOP(totalBase);
        stackFinalPrice.textContent = formatCOP(finalPackPrice);
    };

    document.querySelectorAll('#goalOptions .goal-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#goalOptions .goal-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            selectedGoal = btn.dataset.goal;
            renderStackRecommendation();
        });
    });

    document.querySelectorAll('#freqOptions .freq-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#freqOptions .freq-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            selectedFreq = btn.dataset.freq;
            renderStackRecommendation();
        });
    });

    if (addStackBtn) {
        addStackBtn.addEventListener('click', () => {
            const preset = STACK_PRESETS[selectedGoal];
            if (!preset) return;
            preset.items.forEach((id) => {
                addToCart(id, PRODUCTS[id].defaultFlavor, 1, true);
            });
            discountRate = 0.15;
            activeCoupon = 'PACK15 (15% OFF)';
            renderCart();
            showToast(`🔥 ¡${preset.title} agregado con 15% OFF!`);
            openCart();
        });
    }

    renderStackRecommendation();

    /* ----------------------------------------------------------------------
       Carrito de Compras (Drawer Lateral)
    ---------------------------------------------------------------------- */
    const cartToggle = document.getElementById('cartToggle');
    const cartClose = document.getElementById('cartClose');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartCount = document.getElementById('cartCount');
    const cartSubtitle = document.getElementById('cartSubtitle');
    const shippingMsg = document.getElementById('shippingMsg');
    const shippingFill = document.getElementById('shippingFill');
    const cartItemsEl = document.getElementById('cartItems');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const discountRow = document.getElementById('discountRow');
    const cartDiscount = document.getElementById('cartDiscount');
    const cartTotal = document.getElementById('cartTotal');
    const couponInput = document.getElementById('couponInput');
    const applyCouponBtn = document.getElementById('applyCouponBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');

    const openCart = () => {
        if (!cartDrawer || !cartOverlay) return;
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('open');
        cartDrawer.setAttribute('aria-hidden', 'false');
    };

    const closeCart = () => {
        if (!cartDrawer || !cartOverlay) return;
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('open');
        cartDrawer.setAttribute('aria-hidden', 'true');
    };

    if (cartToggle) cartToggle.addEventListener('click', openCart);
    if (cartClose) cartClose.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    const addToCart = (productId, flavor, qty = 1, silent = false) => {
        const prod = PRODUCTS[productId];
        if (!prod) return;

        const chosenFlavor = flavor || prod.defaultFlavor;
        const key = `${productId}__${chosenFlavor}`;
        const existing = cart.find((item) => item.key === key);

        if (existing) {
            existing.qty += qty;
        } else {
            cart.push({
                key,
                id: productId,
                name: prod.name,
                flavor: chosenFlavor,
                price: prod.price,
                image: prod.image,
                qty
            });
        }

        saveCart();
        renderCart();

        if (cartCount) {
            cartCount.classList.remove('bump');
            void cartCount.offsetWidth;
            cartCount.classList.add('bump');
        }

        if (!silent) {
            showToast(`✓ ${prod.name} (${chosenFlavor}) añadido a tu Stack`);
        }
    };

    const updateQty = (key, delta) => {
        const idx = cart.findIndex((i) => i.key === key);
        if (idx === -1) return;
        cart[idx].qty += delta;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        if (cart.length === 0) {
            discountRate = 0;
            activeCoupon = '';
        }
        saveCart();
        renderCart();
    };

    const renderCart = () => {
        const totalUnits = cart.reduce((acc, item) => acc + item.qty, 0);
        const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
        const discountAmount = Math.round(subtotal * discountRate);
        const finalTotal = Math.max(0, subtotal - discountAmount);

        if (cartCount) cartCount.textContent = String(totalUnits);
        if (cartSubtitle) {
            cartSubtitle.textContent = `${totalUnits} ${totalUnits === 1 ? 'producto seleccionado' : 'productos seleccionados'}`;
        }

        const shipPct = Math.min(100, (finalTotal / FREE_SHIPPING_THRESHOLD) * 100);
        if (shippingFill) shippingFill.style.width = `${shipPct}%`;
        if (shippingMsg) {
            if (finalTotal >= FREE_SHIPPING_THRESHOLD) {
                shippingMsg.innerHTML = '🎉 <strong>¡Felicidades! Tienes Envío Gratis asegurado 🚀</strong>';
            } else {
                const missing = FREE_SHIPPING_THRESHOLD - finalTotal;
                shippingMsg.innerHTML = `Te faltan <strong>${formatCOP(missing)}</strong> para <strong>Envío Gratis 🚀</strong>`;
            }
        }

        if (cartItemsEl) {
            if (cart.length === 0) {
                cartItemsEl.innerHTML = `
                    <div class="cart-empty">
                        <p>Tu Stack está vacío todavía.</p>
                        <a href="#productos" class="btn btn-outline" id="emptyGoProducts">Explorar Suplementos</a>
                    </div>
                `;
                const emptyGo = document.getElementById('emptyGoProducts');
                if (emptyGo) emptyGo.addEventListener('click', closeCart);
            } else {
                cartItemsEl.innerHTML = cart
                    .map((item) => `
                        <div class="cart-item">
                            <img src="${item.image}" alt="${item.name}">
                            <div class="cart-item-info">
                                <strong>${item.name}</strong>
                                <small>${item.flavor}</small>
                                <span class="cart-item-price">${formatCOP(item.price * item.qty)}</span>
                            </div>
                            <div class="qty-controls">
                                <button type="button" class="qty-btn" data-key="${item.key}" data-delta="-1" aria-label="Disminuir cantidad">−</button>
                                <span>${item.qty}</span>
                                <button type="button" class="qty-btn" data-key="${item.key}" data-delta="1" aria-label="Aumentar cantidad">+</button>
                            </div>
                        </div>
                    `)
                    .join('');

                cartItemsEl.querySelectorAll('.qty-btn').forEach((btn) => {
                    btn.addEventListener('click', () => {
                        updateQty(btn.dataset.key, parseInt(btn.dataset.delta, 10));
                    });
                });
            }
        }

        if (cartSubtotal) cartSubtotal.textContent = formatCOP(subtotal);
        if (discountRow && cartDiscount) {
            if (discountAmount > 0) {
                discountRow.hidden = false;
                cartDiscount.textContent = `-${formatCOP(discountAmount)} (${activeCoupon})`;
            } else {
                discountRow.hidden = true;
            }
        }
        if (cartTotal) cartTotal.textContent = formatCOP(finalTotal);
    };

    document.querySelectorAll('[data-add-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.addId;
            const card = btn.closest('.product-card');
            let flavor = PRODUCTS[id]?.defaultFlavor;
            if (card) {
                const select = card.querySelector('.flavor-select');
                if (select) flavor = select.value;
            }
            addToCart(id, flavor, 1);
        });
    });

    if (applyCouponBtn && couponInput) {
        applyCouponBtn.addEventListener('click', () => {
            const code = couponInput.value.trim().toUpperCase();
            if (!code) return;
            if (code === 'URRAN10') {
                discountRate = Math.max(discountRate, 0.10);
                activeCoupon = discountRate === 0.15 ? 'PACK15 (15% OFF)' : 'URRAN10 (10% OFF)';
                renderCart();
                showToast('🎉 ¡Cupón URRAN10 aplicado correctamente!');
            } else if (code === 'PACK15') {
                discountRate = 0.15;
                activeCoupon = 'PACK15 (15% OFF)';
                renderCart();
                showToast('🔥 ¡Descuento especial de 15% activado!');
            } else {
                showToast('⚠️ Cupón no válido. Prueba con URRAN10');
            }
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast('Agrega al menos un suplemento a tu Stack primero.');
                return;
            }
            const lines = cart.map((i) => `• ${i.qty}x ${i.name} (${i.flavor}) — ${formatCOP(i.price * i.qty)}`).join('\n');
            const totalText = cartTotal ? cartTotal.textContent : '';
            const msg = `¡Hola URRAN FUEL! 💪 Quiero realizar este pedido:\n\n${lines}\n\nTotal estimado: ${totalText}`;
            showToast('🚀 Preparando resumen de tu pedido para WhatsApp...');
            const waUrl = `https://wa.me/573158004490?text=${encodeURIComponent(msg)}`;
            window.open(waUrl, '_blank', 'noopener');
        });
    }

    renderCart();

    /* ----------------------------------------------------------------------
       Preguntas Frecuentes (Acordeón)
    ---------------------------------------------------------------------- */
    document.querySelectorAll('#faqList .faq-question').forEach((btn) => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isOpen = item.classList.contains('active');

            document.querySelectorAll('#faqList .faq-item').forEach((other) => {
                other.classList.remove('active');
                const q = other.querySelector('.faq-question');
                const icon = other.querySelector('.faq-icon');
                if (q) q.setAttribute('aria-expanded', 'false');
                if (icon) icon.textContent = '+';
            });

            if (!isOpen) {
                item.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
                const icon = item.querySelector('.faq-icon');
                if (icon) icon.textContent = '−';
            }
        });
    });

    /* ----------------------------------------------------------------------
       Formulario de Contacto y Newsletter
    ---------------------------------------------------------------------- */
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nombre = document.getElementById('nombre').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!nombre || !telefono || !correo || !mensaje) {
                formFeedback.textContent = 'Por favor completa todos los campos obligatorios.';
                formFeedback.className = 'form-feedback err';
                return;
            }

            if (!emailRegex.test(correo)) {
                formFeedback.textContent = 'Ingresa un correo electrónico válido.';
                formFeedback.className = 'form-feedback err';
                return;
            }

            formFeedback.textContent = `¡Gracias, ${nombre}! Recibimos tu mensaje y un asesor deportivo de URRAN FUEL te responderá muy pronto.`;
            formFeedback.className = 'form-feedback ok';
            showToast(`✅ Mensaje enviado con éxito, ${nombre}`);
            contactForm.reset();
        });
    }

    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('🎁 ¡Bienvenido al Club URRAN! Usa el cupón URRAN10 en tu carrito.');
            newsletterForm.reset();
        });
    }

    /* ----------------------------------------------------------------------
       Cerrar modales con tecla Escape
    ---------------------------------------------------------------------- */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeQuickView();
            closeCart();
            if (navMenu && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                menuToggle?.classList.remove('open');
            }
        }
    });
});
