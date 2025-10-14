// Конфигурация приложения
const CONFIG = {
    countdownTarget: new Date().setDate(new Date().getDate() + 14),
    socialProof: {
        names: ['Алексей', 'Мария', 'Дмитрий', 'Ольга', 'Иван', 'Екатерина', 'Сергей', 'Анна'],
        cities: ['Ростов','Батайск']
    },
    analytics: {
        enabled: true
    },
    telegram: {
        // ЗАМЕНИТЕ НА ВАШИ РЕАЛЬНЫЕ ДАННЫЕ
        botToken: '8407087225:AAFIeCCzs0-ZGa4jueRCecZkZ8aqLjh-AI8',
        chatId: '-4815208852'
    }
};

// Инициализация приложения
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    initScrollAnimations();
    initNavigation();
    initCountdown();
    initForms();
    initSocialProof();
    initAnalytics();
    initHeaderScroll();
    initAccordions();
}

// Анимации появления элементов при скролле
function initScrollAnimations() {
    const reveals = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    reveals.forEach(element => {
        observer.observe(element);
    });
}

// Навигация
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    
    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isExpanded);
            navToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.style.overflow = mainNav.classList.contains('active') ? 'hidden' : '';
        });
    }
    
    // Закрытие меню при клике на ссылку
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
}

function closeMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    
    if (navToggle && mainNav) {
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.classList.remove('active');
        mainNav.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Хедер при скролле
function initHeaderScroll() {
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Плавная прокрутка к секциям
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = document.querySelector('header').offsetHeight;
        const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
        
        // Трекинг аналитики
        trackEvent('navigation', `scroll_to_${sectionId}`);
    }
}

// УЛУЧШЕННЫЕ АККОРДЕОНЫ
function initAccordions() {
    document.querySelectorAll('.accordion-header').forEach(button => {
        button.addEventListener('click', () => {
            const accordionItem = button.parentElement;
            const accordionContent = button.nextElementSibling;
            const isExpanded = button.getAttribute('aria-expanded') === 'true';
            
            // Переключить текущий аккордеон
            accordionItem.classList.toggle('active');
            button.setAttribute('aria-expanded', !isExpanded);
            
            if (accordionItem.classList.contains('active')) {
                accordionContent.style.maxHeight = accordionContent.scrollHeight + 'px';
                trackEvent('accordion', 'open', button.textContent.trim());
            } else {
                accordionContent.style.maxHeight = null;
            }
        });
        
        // Изначально закрыты
        button.setAttribute('aria-expanded', 'false');
    });
}

// Модальные окна
function openApplicationModal(tariff = '') {
    const modal = document.getElementById('applicationModal');
    if (modal) {
        modal.setAttribute('aria-hidden', 'false');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        if (tariff) {
            const select = document.getElementById('modalTariff');
            if (select) select.value = tariff;
        }
        
        trackEvent('modal', 'open', 'application');
    }
}

function closeApplicationModal() {
    const modal = document.getElementById('applicationModal');
    if (modal) {
        modal.setAttribute('aria-hidden', 'true');
        modal.classList.remove('active');
        document.body.style.overflow = '';
        trackEvent('modal', 'close', 'application');
    }
}

function openVideoModal() {
    const modal = document.getElementById('videoModal');
    if (modal) {
        modal.setAttribute('aria-hidden', 'false');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        trackEvent('modal', 'open', 'video');
    }
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    if (modal) {
        modal.setAttribute('aria-hidden', 'true');
        modal.classList.remove('active');
        document.body.style.overflow = '';
        trackEvent('modal', 'close', 'video');
    }
}

// Закрытие модальных окон
document.addEventListener('click', (e) => {
    const applicationModal = document.getElementById('applicationModal');
    const videoModal = document.getElementById('videoModal');
    
    if (applicationModal && e.target === applicationModal) {
        closeApplicationModal();
    }
    
    if (videoModal && e.target === videoModal) {
        closeVideoModal();
    }
});

// Закрытие по ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeApplicationModal();
        closeVideoModal();
    }
});

// Валидация форм
function initForms() {
    const signupForm = document.getElementById('signupForm');
    const modalForm = document.getElementById('modalApplicationForm');
    
    // Валидация в реальном времени
    document.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('blur', function() {
            validateField(this);
        });
        
        field.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
    
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => handleFormSubmit(signupForm, e));
    }
    
    if (modalForm) {
        modalForm.addEventListener('submit', (e) => handleFormSubmit(modalForm, e));
    }
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    
    clearFieldError(field);
    field.classList.remove('invalid', 'valid');
    
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'Это поле обязательно для заполнения');
        return false;
    }
    
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Введите корректный email');
            return false;
        }
    }
    
    if (field.name === 'phone' && value) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]+$/;
        if (!phoneRegex.test(value) || value.replace(/\D/g, '').length < 10) {
            showFieldError(field, 'Введите корректный номер телефона');
            return false;
        }
    }
    
    if (value) {
        field.classList.add('valid');
    }
    
    return true;
}

function showFieldError(field, message) {
    const errorId = `${field.id}-error`;
    let errorElement = document.getElementById(errorId);
    
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.id = errorId;
        field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    field.classList.add('invalid');
}

function clearFieldError(field) {
    const errorId = `${field.id}-error`;
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = '';
    }
    field.classList.remove('invalid');
}

// Функция отправки в Telegram
async function sendToTelegram(data) {
    const message = `
🎯 *Новая заявка с сайта Freed Family!*

*👤 Имя:* ${data.name}
*📧 Email:* ${data.email}
*📞 Телефон:* ${data.phone}
*💰 Тариф:* ${data.tariff}
*❓ Вопрос:* ${data.message || 'не указан'}

*⏰ Время отправки:* ${new Date().toLocaleString('ru-RU')}
*🌐 Источник:* ${window.location.href}
    `.trim();

    try {
        const response = await fetch(`https://api.telegram.org/bot${CONFIG.telegram.botToken}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: CONFIG.telegram.chatId,
                text: message,
                parse_mode: 'Markdown'
            })
        });

        if (!response.ok) {
            throw new Error(`Ошибка HTTP: ${response.status}`);
        }

        const result = await response.json();
        
        if (!result.ok) {
            throw new Error(result.description || 'Неизвестная ошибка Telegram API');
        }

        return result;
    } catch (error) {
        console.error('Ошибка отправки в Telegram:', error);
        throw error;
    }
}

// Обработка отправки форм
async function handleFormSubmit(form, e) {
    e.preventDefault();
    
    // Валидация всех полей
    let isValid = true;
    const requiredFields = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showNotification('Пожалуйста, заполните все обязательные поля правильно', 'error');
        trackEvent('form', 'validation_error');
        return;
    }
    
    // Собираем данные формы
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Показываем индикатор загрузки
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Отправка...';
    submitButton.disabled = true;
    
    try {
        // Отправка в Telegram
        await sendToTelegram(data);
        
        // Показываем уведомление об успехе
        showNotification('Спасибо! Ваша заявка принята. Мы свяжемся с вами в течение 15 минут.', 'success');
        
        // Трекинг успешной отправки
        trackEvent('form', 'submit_success', data.tariff);
        
        // Сброс формы
        form.reset();
        form.querySelectorAll('.valid, .invalid').forEach(field => {
            field.classList.remove('valid', 'invalid');
        });
        
        // Закрываем модальное окно, если оно открыто
        closeApplicationModal();
        
    } catch (error) {
        console.error('Ошибка отправки формы:', error);
        showNotification('Ошибка отправки. Пожалуйста, попробуйте еще раз или свяжитесь с нами напрямую.', 'error');
        trackEvent('form', 'submit_error');
    } finally {
        // Восстанавливаем кнопку
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
}

// Система уведомлений
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.setAttribute('role', 'alert');
    notification.setAttribute('aria-live', 'assertive');
    
    document.body.appendChild(notification);
    
    // Анимация появления
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Автоматическое скрытие
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Обратный отсчет
function initCountdown() {
    const countdownElement = document.getElementById('countdown');
    if (!countdownElement) return;
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = CONFIG.countdownTarget - now;
        
        if (distance < 0) {
            clearInterval(countdownInterval);
            countdownElement.innerHTML = `
                <h3>Курс начался!</h3>
                <p>Присоединяйтесь к следующему потоку</p>
            `;
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Обновляем элементы
        const daysEl = document.getElementById('countdown-days');
        const hoursEl = document.getElementById('countdown-hours');
        const minutesEl = document.getElementById('countdown-minutes');
        const secondsEl = document.getElementById('countdown-seconds');
        
        if (daysEl) daysEl.textContent = days.toString().padStart(2, '0');
        if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
        if (minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
        if (secondsEl) secondsEl.textContent = seconds.toString().padStart(2, '0');
        
        // Добавляем анимацию пульсации в последние 24 часа
        if (days === 0 && hours < 24) {
            countdownElement.style.animation = 'pulse 1s infinite';
        }
    }
    
    const countdownInterval = setInterval(updateCountdown, 1000);
    updateCountdown();
}

// Социальное доказательство
function initSocialProof() {
    function updateSocialProof() {
        const randomName = CONFIG.socialProof.names[Math.floor(Math.random() * CONFIG.socialProof.names.length)];
        const randomCity = CONFIG.socialProof.cities[Math.floor(Math.random() * CONFIG.socialProof.cities.length)];
        
        const userElement = document.getElementById('current-user');
        if (userElement) {
            userElement.textContent = `${randomName} из ${randomCity}`;
        }
    }
    
    // Обновление каждые 8 секунд
    setInterval(updateSocialProof, 8000);
    updateSocialProof();
}

// Базовая аналитика
function initAnalytics() {
    if (!CONFIG.analytics.enabled) return;
    
    // Трекинг кликов по CTA
    document.querySelectorAll('.btn, .cta, .pricing-card .btn').forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent.trim();
            const section = this.closest('section') ? this.closest('section').id : 'unknown';
            trackEvent('cta_click', buttonText, section);
        });
    });
    
    // Трекинг просмотров секций
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                trackEvent('section_view', entry.target.id);
            }
        });
    }, { threshold: 0.5 });
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

function trackEvent(category, action, label = '') {
    // Здесь можно интегрировать с Google Analytics, Yandex.Metrica и т.д.
    console.log('Event tracked:', { category, action, label, timestamp: new Date().toISOString() });
    
    // Пример для Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
    
    // Пример для Yandex.Metrica
    if (typeof ym !== 'undefined') {
        ym('reachGoal', action, { category, label });
    }
}

// Публичные функции для глобального доступа
window.scrollToSection = scrollToSection;
window.openApplicationModal = openApplicationModal;
window.closeApplicationModal = closeApplicationModal;
window.openVideoModal = openVideoModal;
window.closeVideoModal = closeVideoModal;
window.closeMobileMenu = closeMobileMenu;