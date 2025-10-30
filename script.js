// JAVASCRIPT PARA INTERATIVIDADE E ACESSIBILIDADE
document.addEventListener('DOMContentLoaded', function() {
    // PAINEL DE ACESSIBILIDADE
    const accessibilityToggle = document.getElementById('accessibility-toggle');
    const accessibilityMenu = document.getElementById('accessibility-menu');
    const highContrastBtn = document.getElementById('high-contrast-btn');
    const increaseFontBtn = document.getElementById('increase-font-btn');
    const decreaseFontBtn = document.getElementById('decrease-font-btn');
    const resetFontBtn = document.getElementById('reset-font-btn');
    const underlineLinksBtn = document.getElementById('underline-links-btn');
    const resetAllBtn = document.getElementById('reset-all-btn');

    let currentFontSize = 16;
    let isMenuOpen = false;
    accessibilityToggle.addEventListener('click', function() {
        isMenuOpen = !isMenuOpen;
        accessibilityMenu.style.display = isMenuOpen ? 'block' : 'none';
        this.setAttribute('aria-expanded', isMenuOpen);
        
        if (isMenuOpen) {
            // Focar no primeiro botão quando abrir
            highContrastBtn.focus();
        }
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', function(e) {
        if (!accessibilityToggle.contains(e.target) && !accessibilityMenu.contains(e.target)) {
            isMenuOpen = false;
            accessibilityMenu.style.display = 'none';
            accessibilityToggle.setAttribute('aria-expanded', 'false');
        }
    });

    // ALTO CONTRASTE - Modo fundo preto com texto branco
    highContrastBtn.addEventListener('click', function() {
        const isActive = document.body.classList.toggle('high-contrast');
        this.setAttribute('aria-pressed', isActive);
        
        // Salvar preferência no localStorage
        localStorage.setItem('high-contrast', isActive);
        
        // Feedback para o usuário
        announceToScreenReader(isActive ? 'Alto contraste ativado' : 'Alto contraste desativado');
    });

    // AUMENTAR FONTE
    increaseFontBtn.addEventListener('click', function() {
        if (currentFontSize < 24) {
            currentFontSize += 2;
            document.documentElement.style.fontSize = currentFontSize + 'px';
            document.body.className = document.body.className.replace(/font-size-\w+/g, '');
            
            if (currentFontSize === 18) document.body.classList.add('font-size-large');
            else if (currentFontSize === 20) document.body.classList.add('font-size-xl');
            else if (currentFontSize >= 22) document.body.classList.add('font-size-xxl');
            
            localStorage.setItem('font-size', currentFontSize);
            announceToScreenReader('Fonte aumentada para ' + currentFontSize + 'px');
        }
    });

    // DIMINUIR FONTE
    decreaseFontBtn.addEventListener('click', function() {
        if (currentFontSize > 12) {
            currentFontSize -= 2;
            document.documentElement.style.fontSize = currentFontSize + 'px';
            document.body.className = document.body.className.replace(/font-size-\w+/g, '');
            
            if (currentFontSize === 14) document.body.classList.add('font-size-small');
            else if (currentFontSize === 16) document.body.classList.add('font-size-normal');
            else if (currentFontSize === 18) document.body.classList.add('font-size-large');
            
            localStorage.setItem('font-size', currentFontSize);
            announceToScreenReader('Fonte diminuída para ' + currentFontSize + 'px');
        }
    });

    // RESETAR FONTE
    resetFontBtn.addEventListener('click', function() {
        currentFontSize = 16;
        document.documentElement.style.fontSize = '16px';
        document.body.className = document.body.className.replace(/font-size-\w+/g, '');
        document.body.classList.add('font-size-normal');
        localStorage.setItem('font-size', 16);
        announceToScreenReader('Fonte resetada para tamanho normal');
    });

    // SUBLINHAR LINKS
    underlineLinksBtn.addEventListener('click', function() {
        const isActive = document.body.classList.toggle('underline-links');
        this.setAttribute('aria-pressed', isActive);
        localStorage.setItem('underline-links', isActive);
        announceToScreenReader(isActive ? 'Links sublinhados ativados' : 'Links sublinhados desativados');
    });



    // RESETAR TODAS AS CONFIGURAÇÕES
    resetAllBtn.addEventListener('click', function() {
        // Remover todas as classes de acessibilidade
        document.body.classList.remove('high-contrast', 'underline-links');
        document.body.className = document.body.className.replace(/font-size-\w+/g, '');
        
        // Resetar fonte
        currentFontSize = 16;
        document.documentElement.style.fontSize = '16px';
        document.body.classList.add('font-size-normal');
        
        // Resetar estados dos botões
        highContrastBtn.setAttribute('aria-pressed', 'false');
        underlineLinksBtn.setAttribute('aria-pressed', 'false');
        
        // Limpar localStorage
        localStorage.removeItem('high-contrast');
        localStorage.removeItem('font-size');
        localStorage.removeItem('underline-links');
        
        announceToScreenReader('Todas as configurações de acessibilidade foram resetadas');
    });

    // CARREGAR PREFERÊNCIAS SALVAS
    function loadAccessibilityPreferences() {
        // Alto contraste
        if (localStorage.getItem('high-contrast') === 'true') {
            document.body.classList.add('high-contrast');
            highContrastBtn.setAttribute('aria-pressed', 'true');
        }
        
        // Tamanho da fonte
        const savedFontSize = localStorage.getItem('font-size');
        if (savedFontSize) {
            currentFontSize = parseInt(savedFontSize);
            document.documentElement.style.fontSize = currentFontSize + 'px';
            
            document.body.className = document.body.className.replace(/font-size-\w+/g, '');
            if (currentFontSize === 14) document.body.classList.add('font-size-small');
            else if (currentFontSize === 16) document.body.classList.add('font-size-normal');
            else if (currentFontSize === 18) document.body.classList.add('font-size-large');
            else if (currentFontSize === 20) document.body.classList.add('font-size-xl');
            else if (currentFontSize >= 22) document.body.classList.add('font-size-xxl');
        }
        
        // Sublinhar links
        if (localStorage.getItem('underline-links') === 'true') {
            document.body.classList.add('underline-links');
            underlineLinksBtn.setAttribute('aria-pressed', 'true');
        }
    }

    // FUNÇÃO PARA ANUNCIAR MUDANÇAS PARA LEITORES DE TELA
    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        // Remove o elemento após 1 segundo
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }

    // NAVEGAÇÃO POR TECLADO NO MENU DE ACESSIBILIDADE
    accessibilityMenu.addEventListener('keydown', function(e) {
        const buttons = this.querySelectorAll('button');
        const currentIndex = Array.from(buttons).indexOf(document.activeElement);
        
        switch(e.key) {
            case 'ArrowDown':
                e.preventDefault();
                const nextIndex = (currentIndex + 1) % buttons.length;
                buttons[nextIndex].focus();
                break;
                
            case 'ArrowUp':
                e.preventDefault();
                const prevIndex = (currentIndex - 1 + buttons.length) % buttons.length;
                buttons[prevIndex].focus();
                break;
                
            case 'Escape':
                e.preventDefault();
                isMenuOpen = false;
                accessibilityMenu.style.display = 'none';
                accessibilityToggle.setAttribute('aria-expanded', 'false');
                accessibilityToggle.focus();
                break;
        }
    });

    // Carregar preferências ao inicializar
    loadAccessibilityPreferences();

    // MENU MOBILE - Usabilidade: navegação em dispositivos móveis
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const menuLinks = document.querySelectorAll('.nav-menu a');

    // Toggle do menu mobile
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // ACESSIBILIDADE: Atualizar aria-expanded para leitores de tela
        const isExpanded = navMenu.classList.contains('active');
        menuToggle.setAttribute('aria-expanded', isExpanded);
        
        // UX: Animação do ícone hambúrguer
        menuToggle.classList.toggle('active');
        
        // ACESSIBILIDADE: Gerenciar foco no menu
        if (isExpanded) {
            menuLinks[0]?.focus();
        }
    });

    // Fechar menu ao clicar em um link - UX: comportamento intuitivo
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.classList.remove('active');
        });
    });

    // Fechar menu ao clicar fora - UX: comportamento esperado
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.classList.remove('active');
        }
    });



    // VALIDAÇÃO DO FORMULÁRIO - Usabilidade: feedback imediato
    const contactForm = document.querySelector('.contact-form');
    const formInputs = contactForm.querySelectorAll('input, textarea');

    // Validação em tempo real
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            // Remove erro ao começar a digitar - UX: feedback positivo
            if (this.classList.contains('error')) {
                clearError(this);
            }
        });
    });

    // Validação no envio do formulário
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        formInputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        if (isValid) {
            // UX: Feedback de sucesso
            showSuccessMessage();
            contactForm.reset();
        } else {
            // ACESSIBILIDADE: Focar no primeiro campo com erro
            const firstError = contactForm.querySelector('.error');
            if (firstError) {
                firstError.focus();
            }
        }
    });

    // FUNÇÃO DE VALIDAÇÃO - Acessibilidade: mensagens de erro claras
    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.getAttribute('name');
        const errorElement = document.getElementById(`${fieldName}-error`);
        
        let isValid = true;
        let errorMessage = '';

        // Validação por tipo de campo
        switch (fieldName) {
            case 'nome':
                if (value.length < 2) {
                    errorMessage = 'Nome deve ter pelo menos 2 caracteres';
                    isValid = false;
                }
                break;
                
            case 'telefone':
                const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
                if (!phoneRegex.test(value) && value.length > 0) {
                    errorMessage = 'Formato: (XX) XXXXX-XXXX';
                    isValid = false;
                } else if (value.length === 0) {
                    errorMessage = 'Telefone é obrigatório';
                    isValid = false;
                }
                break;
                
            case 'mensagem':
                if (value.length < 10) {
                    errorMessage = 'Mensagem deve ter pelo menos 10 caracteres';
                    isValid = false;
                }
                break;
        }

        // Aplicar ou remover erro
        if (!isValid) {
            showError(field, errorMessage);
        } else {
            clearError(field);
        }

        return isValid;
    }

    // Mostrar erro - ACESSIBILIDADE: ARIA para leitores de tela
    function showError(field, message) {
        const errorElement = document.getElementById(`${field.name}-error`);
        field.classList.add('error');
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', `${field.name}-error`);
        errorElement.textContent = message;
        errorElement.setAttribute('role', 'alert');
    }

    // Limpar erro
    function clearError(field) {
        const errorElement = document.getElementById(`${field.name}-error`);
        field.classList.remove('error');
        field.removeAttribute('aria-invalid');
        errorElement.textContent = '';
        errorElement.removeAttribute('role');
    }

    // Mensagem de sucesso - UX: feedback positivo
    function showSuccessMessage() {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
        successDiv.setAttribute('role', 'alert');
        successDiv.setAttribute('aria-live', 'polite');
        
        // Estilo da mensagem de sucesso
        successDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background-color: #4CAF50;
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 1001;
            animation: fadeInScale 0.3s ease-out;
        `;

        document.body.appendChild(successDiv);

        // Remover mensagem após 3 segundos
        setTimeout(() => {
            successDiv.style.animation = 'fadeOutScale 0.3s ease-in';
            setTimeout(() => {
                document.body.removeChild(successDiv);
            }, 300);
        }, 3000);
    }

    // FORMATAÇÃO AUTOMÁTICA DO TELEFONE - UX: input inteligente
    const phoneInput = document.getElementById('telefone');
    phoneInput.addEventListener('input', function() {
        let value = this.value.replace(/\D/g, '');
        
        if (value.length <= 11) {
            if (value.length <= 2) {
                value = value.replace(/(\d{0,2})/, '($1');
            } else if (value.length <= 6) {
                value = value.replace(/(\d{2})(\d{0,4})/, '($1) $2');
            } else if (value.length <= 10) {
                value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
            } else {
                value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
            }
        }
        
        this.value = value;
    });

    // SCROLL ANIMADO PARA ELEMENTOS - UX: revelação progressiva
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    const animatedElements = document.querySelectorAll('.product-card, .about-text, .contact-info');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // HEADER DINÂMICO - UX: header que se adapta ao scroll
    let lastScrollTop = 0;
    const header = document.querySelector('.header');

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Adicionar sombra ao header quando scrollar
        if (scrollTop > 50) {
            header.style.backgroundColor = 'rgba(248, 240, 227, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = 'var(--cor-bege)';
            header.style.backdropFilter = 'none';
        }

        lastScrollTop = scrollTop;
    });

    // ACESSIBILIDADE: Navegação por teclado melhorada
    document.addEventListener('keydown', function(e) {
        // Fechar menu mobile com Escape
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.focus();
        }
        
        // Navegação por Tab melhorada no formulário
        if (e.key === 'Tab' && document.activeElement.closest('.contact-form')) {
            const formElements = contactForm.querySelectorAll('input, textarea, button');
            const firstElement = formElements[0];
            const lastElement = formElements[formElements.length - 1];
            
            if (e.shiftKey && document.activeElement === firstElement) {
                e.preventDefault();
                lastElement.focus();
            } else if (!e.shiftKey && document.activeElement === lastElement) {
                e.preventDefault();
                firstElement.focus();
            }
        }
    });

    // PERFORMANCE: Lazy loading para imagens
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src || img.src;
        });
    } else {
        // Fallback para navegadores mais antigos
        const script = document.createElement('script');
        script.src = 'https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserver';
        document.head.appendChild(script);
    }

    // ANALYTICS: Rastreamento de interações (simulado)
    function trackEvent(category, action, label) {
        console.log(`Analytics: ${category} - ${action} - ${label}`);
        // Aqui seria integrado com Google Analytics ou similar
    }

    // Rastrear cliques importantes
    document.querySelector('.cta-button')?.addEventListener('click', function() {
        trackEvent('CTA', 'Click', 'Hero Button');
    });

    document.querySelector('.submit-button')?.addEventListener('click', function() {
        trackEvent('Form', 'Submit', 'Contact Form');
    });

    // FILTROS DE PRODUTOS - Funcionalidade para página de produtos
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Adiciona active ao botão clicado
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            productCards.forEach(card => {
                if (filter === 'all') {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease-out';
                } else {
                    const category = card.getAttribute('data-category');
                    if (category === filter) {
                        card.style.display = 'block';
                        card.style.animation = 'fadeInUp 0.5s ease-out';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
            
            // Analytics tracking para filtros
            trackEvent('Filter', 'Click', filter);
        });
    });

    // VALIDAÇÃO APRIMORADA PARA FORMULÁRIO DE CONTATO
    const emailInput = document.getElementById('email');
    const eventoSelect = document.getElementById('evento');
    const dataInput = document.getElementById('data');
    const pessoasInput = document.getElementById('pessoas');

    // Validação de email
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const email = this.value.trim();
            if (email && !isValidEmail(email)) {
                showError(this, 'Por favor, insira um e-mail válido');
            } else {
                clearError(this);
            }
        });
    }

    // Validação de data (não pode ser no passado)
    if (dataInput) {
        dataInput.addEventListener('change', function() {
            const selectedDate = new Date(this.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                showError(this, 'A data do evento não pode ser no passado');
            } else {
                clearError(this);
            }
        });
    }

    // Validação de número de pessoas
    if (pessoasInput) {
        pessoasInput.addEventListener('blur', function() {
            const pessoas = parseInt(this.value);
            if (this.value && (pessoas < 1 || pessoas > 1000)) {
                showError(this, 'Número de pessoas deve estar entre 1 e 1000');
            } else {
                clearError(this);
            }
        });
    }

    // Função para validar email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // SMOOTH SCROLL PARA PÁGINAS INTERNAS
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // HIGHLIGHT DO MENU ATIVO
    function highlightActiveMenu() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const menuLinks = document.querySelectorAll('.nav-menu a');
        
        menuLinks.forEach(link => {
            const linkPage = link.getAttribute('href');
            if (linkPage === currentPage || 
                (currentPage === '' && linkPage === 'index.html') ||
                (currentPage === '/' && linkPage === 'index.html')) {
                link.classList.add('active');
            }
        });
    }

    // Executar highlight do menu
    highlightActiveMenu();

    // FAQ ACCORDION (se existir)
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('h3');
        if (question) {
            question.style.cursor = 'pointer';
            question.addEventListener('click', function() {
                const answer = item.querySelector('p');
                const isOpen = answer.style.display === 'block';
                
                // Fechar todas as outras
                faqItems.forEach(otherItem => {
                    const otherAnswer = otherItem.querySelector('p');
                    if (otherAnswer) {
                        otherAnswer.style.display = 'none';
                        otherItem.classList.remove('open');
                    }
                });
                
                // Abrir/fechar atual
                if (!isOpen) {
                    answer.style.display = 'block';
                    item.classList.add('open');
                }
                
                trackEvent('FAQ', 'Click', question.textContent);
            });
        }
    });

    // LAZY LOADING APRIMORADO
    function setupLazyLoading() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        }
    }

    setupLazyLoading();

    // UX: Garantir visibilidade
    document.body.classList.add('loaded');

    // SCROLL TO TOP BUTTON
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.setAttribute('aria-label', 'Voltar ao topo');
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: var(--cor-verde);
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        cursor: pointer;
        display: none;
        z-index: 1000;
        box-shadow: var(--sombra-suave);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    // Mostrar/esconder botão baseado no scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
    
    // Funcionalidade do botão
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        trackEvent('Navigation', 'Scroll to Top', 'Button');
    });
});