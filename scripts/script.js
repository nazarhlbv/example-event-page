document.addEventListener('DOMContentLoaded', () => {

    // 1. АНІМАЦІЯ ПОЯВИ ПРИ СКРОЛІ (Reveal)
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 2. FAQ АКОРДЕОН (Відкриття питань)
    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const faqItem = button.parentElement;
            const answer = faqItem.querySelector('.faq-answer');

            // Закриваємо інші відкриті питання
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                    item.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // Перемикаємо поточне питання
            faqItem.classList.toggle('active');
            if (faqItem.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                answer.style.maxHeight = null;
            }
        });
    });

    // 3. ТАЙМЕР ЗВОРОТНОГО ВІДЛІКУ
    const timerElement = document.getElementById('timer');
    if (timerElement) {
        // Встановлюємо дату: 15 Травня 2026 року, 09:00
        const eventDate = new Date('May 15, 2026 09:00:00').getTime();

        const updateTimer = () => {
            const now = new Date().getTime();
            const distance = eventDate - now;

            if (distance < 0) {
                clearInterval(timerInterval);
                timerElement.innerHTML = "<h2 style='color: var(--primary);'>The Event has Started!</h2>";
                return;
            }

            // Розрахунок часу
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Додаємо нуль попереду, якщо число менше 10 (наприклад: 09 замість 9)
            document.getElementById('days').innerText = days < 10 ? '0' + days : days;
            document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
            document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;
            document.getElementById('seconds').innerText = seconds < 10 ? '0' + seconds : seconds;
        };

        // Оновлюємо кожну секунду
        const timerInterval = setInterval(updateTimer, 1000);
        updateTimer(); // Запускаємо одразу, щоб не чекати 1 секунду
    }
    // 4. ЛОГІКА МОДАЛЬНОГО ВІКНА (КУПІВЛЯ КВИТКІВ)
    const modal = document.getElementById('checkout-modal');
    const closeBtn = document.getElementById('close-checkout');
    const buyBtns = document.querySelectorAll('.pricing-grid .btn'); 
    const ticketSelect = document.getElementById('ticket-select');
    
    // Знаходимо нашу нову кнопку в навігації
    const navRegisterBtn = document.getElementById('nav-register-btn');

    if (modal && closeBtn) {
        
        // Функція відкриття модалки (щоб не дублювати код)
        const openModal = (ticketType) => {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            ticketSelect.value = ticketType;
        };

        // Кліки по кнопках у картках цін
        buyBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const type = btn.classList.contains('btn-primary') ? 'in-person' : 'online';
                openModal(type);
            });
        });

        // Клік по головній кнопці в навігації
        if (navRegisterBtn) {
            navRegisterBtn.addEventListener('click', (e) => {
                e.preventDefault();
                // За замовчуванням пропонуємо звичайний квиток
                openModal('online'); 
            });
        }

        // Закриття на хрестик
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Закриття при кліку на темний фон
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Обробка "успішної" покупки
        const form = document.getElementById('checkout-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btnSubmit = form.querySelector('button[type="submit"]');
            btnSubmit.innerHTML = "Processing...";
            
            setTimeout(() => {
                btnSubmit.style.backgroundColor = "#10b981";
                btnSubmit.style.boxShadow = "0 0 20px rgba(16, 185, 129, 0.6)";
                btnSubmit.innerHTML = "Success! See you there.";
                
                setTimeout(() => {
                    modal.classList.remove('active');
                    document.body.style.overflow = '';
                    setTimeout(() => {
                        btnSubmit.style = "width: 100%; margin-top: 10px;";
                        btnSubmit.innerHTML = "Complete Purchase";
                        form.reset();
                    }, 500);
                }, 2000);
            }, 1500);
        });
    }
    // 5. ЛОГІКА БОКОВОЇ ПАНЕЛІ РОЗКЛАДУ
    // Знаходимо кнопку по тексту або href. У нас це кнопка з посиланням на #about
    const scheduleBtn = document.querySelector('.hero-actions .btn-outline');
    const schedulePanel = document.getElementById('schedule-panel');
    const scheduleOverlay = document.getElementById('schedule-overlay');
    const closeScheduleBtn = document.getElementById('close-schedule');

    if (scheduleBtn && schedulePanel) {
        // Відкрити панель при кліку на кнопку "View Schedule"
        scheduleBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Зупиняємо стандартний скрол
            schedulePanel.classList.add('active');
            scheduleOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Блокуємо скрол сторінки
        });

        // Функція для закриття панелі
        const closeSchedule = () => {
            schedulePanel.classList.remove('active');
            scheduleOverlay.classList.remove('active');
            document.body.style.overflow = '';
        };

        // Закрити на хрестик або при кліку на темний фон
        closeScheduleBtn.addEventListener('click', closeSchedule);
        scheduleOverlay.addEventListener('click', closeSchedule);
    }
});