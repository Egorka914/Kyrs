 /* =========================
       Enhanced JavaScript
       ========================= */
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    
    if (navToggle && mainNav) {
      navToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        navToggle.textContent = mainNav.classList.contains('active') ? '✕' : '☰';
      });
      
      // Close mobile nav when clicking on a link
      mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          mainNav.classList.remove('active');
          navToggle.textContent = '☰';
        });
      });
    }

    // =========================
    // УЛУЧШЕННЫЙ ПЛАВНЫЙ СКРОЛЛ
    // =========================
    function scrollToSection(selector) {
        const element = document.querySelector(selector);
        if (element) {
            const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    // Плавный скролл для всех якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                scrollToSection(this.getAttribute('href'));
            }
        });
    });

    // Intersection Observer for animations
    const reveals = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if(e.isIntersecting){
          e.target.classList.add('in-view');
          obs.unobserve(e.target);
        }
      });
    }, {threshold: 0.12});

    reveals.forEach(r => obs.observe(r));

    // =========================
    // ОТПРАВКА ФОРМЫ В TELEGRAM
    // =========================
    async function handleFormSubmit(e){
      e.preventDefault();
      const btn = document.getElementById('submitBtn');
      const note = document.getElementById('formNote');
      btn.disabled = true;
      btn.textContent = 'Отправка...';

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const people = document.getElementById('people').value;

      if(!name || !email){
        note.style.display = 'block';
        note.style.color = 'crimson';
        note.textContent = 'Пожалуйста, заполните обязательные поля.';
        btn.disabled = false;
        btn.textContent = 'Записаться';
        return;
      }

      try {
        // Отправка данных в Telegram
        await sendToTelegram(name, email, phone, people);
        
        // Успешная отправка
        btn.textContent = 'Готово';
        note.style.display = 'block';
        note.style.color = 'green';
        note.textContent = 'Спасибо! Мы свяжемся с вами в ближайшее время.';
        
        setTimeout(() => {
          btn.disabled = false;
          btn.textContent = 'Записаться';
          document.getElementById('signupForm').reset();
          updateFormProgress();
        }, 1600);
      } catch (error) {
        // Ошибка отправки
        console.error('Ошибка отправки:', error);
        note.style.display = 'block';
        note.style.color = 'crimson';
        note.textContent = 'Ошибка отправки. Пожалуйста, попробуйте еще раз или свяжитесь с нами напрямую.';
        btn.disabled = false;
        btn.textContent = 'Записаться';
      }
      
      return false;
    }

    // Функция отправки в Telegram
    async function sendToTelegram(name, email, phone, people) {
      // ЗАМЕНИТЕ НА ВАШИ ДАННЫЕ:
      const BOT_TOKEN = '8407087225:AAFIeCCzs0-ZGa4jueRCecZkZ8aqLjh-AI8'; // Токен вашего бота
      const CHAT_ID = '-4815208852';     // ID чата/канала

      const message = `📝 Новая заявка с сайта Freed Family:\n\n👤 Имя: ${name}\n📧 Email: ${email}\n📞 Телефон: ${phone || 'не указан'}\n👥 Участников: ${people}\n\n🕒 Время: ${new Date().toLocaleString()}`;

      const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: 'HTML'
        })
      });

      if (!response.ok) {
        throw new Error('Ошибка отправки в Telegram');
      }

      return await response.json();
    }

    // Keyboard accessibility
    document.querySelectorAll('.btn.primary').forEach(b=>{
      b.addEventListener('keydown', (ev)=>{
        if(ev.key === 'Enter') document.getElementById('name').focus();
      });
    });

    // Logo animation
    document.addEventListener('DOMContentLoaded', function() {
      const logo = document.querySelector('.logo');
      setTimeout(() => {
        logo.style.transform = 'rotate(0deg)';
      }, 500);
    });

    // =========================
    // COUNTDOWN TIMER
    // =========================
    function updateCountdown() {
      const countdownDate = new Date();
      countdownDate.setDate(countdownDate.getDate() + 14); // Set to 14 days from now

      function update() {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('countdown-days').textContent = days.toString().padStart(2, '0');
        document.getElementById('countdown-hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('countdown-minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('countdown-seconds').textContent = seconds.toString().padStart(2, '0');

        if (distance < 0) {
          clearInterval(countdownInterval);
          document.getElementById('countdown').innerHTML = "<h3>Курс начался! Записывайтесь на следующий поток</h3>";
        }
      }

      update();
      const countdownInterval = setInterval(update, 1000);
    }

    // =========================
    // ANIMATED STATISTICS
    // =========================
    function animateStatistics() {
      const statNumbers = document.querySelectorAll('.stat-number');
      
      statNumbers.forEach(stat => {
        const target = parseFloat(stat.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            clearInterval(timer);
            current = target;
          }
          stat.textContent = current.toFixed(stat === statNumbers[2] ? 1 : 0);
        }, 20);
      });
    }

    // Observe statistics section
    const statsSection = document.getElementById('stats');
    if (statsSection) {
      const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateStatistics();
            statsObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      
      statsObserver.observe(statsSection);
    }

    // =========================
    // FORM PROGRESS BAR
    // =========================
    function updateFormProgress() {
      const form = document.getElementById('signupForm');
      const requiredFields = form.querySelectorAll('input[required], select[required]');
      const progressFill = document.querySelector('.form-progress .progress-fill');
      const progressText = document.querySelector('.form-progress .progress-text');

      let filledCount = 0;
      requiredFields.forEach(field => {
        if (field.value.trim() !== '') {
          filledCount++;
        }
      });

      const progress = (filledCount / requiredFields.length) * 100;
      progressFill.style.width = `${progress}%`;
      progressText.textContent = `${Math.round(progress)}% заполнено`;
    }

    document.getElementById('signupForm').addEventListener('input', updateFormProgress);

    // =========================
    // INTERACTIVE QUIZ
    // =========================
    const quizData = [
      {
        question: "Как часто вы практикуете медитацию?",
        options: [
          { text: "Регулярно", score: 3 },
          { text: "Иногда", score: 2 },
          { text: "Никогда", score: 1 }
        ]
      },
      {
        question: "Как вы относитесь к физическим практикам?",
        options: [
          { text: "Очень нравятся", score: 3 },
          { text: "Нейтрально", score: 2 },
          { text: "Не люблю", score: 1 }
        ]
      },
      {
        question: "Ваша цель участия в курсе?",
        options: [
          { text: "Снять стресс и напряжение", score: 3 },
          { text: "Развить осознанность", score: 2 },
          { text: "Попробовать что-то новое", score: 1 }
        ]
      }
    ];

    let currentQuestion = 0;
    let totalScore = 0;

    function initQuiz() {
      showQuestion(0);
    }

    function showQuestion(index) {
      const question = quizData[index];
      const quizQuestion = document.querySelector('.quiz-question');
      const quizResult = document.querySelector('.quiz-result');
      
      document.getElementById('quiz-question-text').textContent = question.question;
      
      const optionsContainer = document.querySelector('.quiz-options');
      optionsContainer.innerHTML = '';
      
      question.options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'quiz-option';
        button.textContent = option.text;
        button.setAttribute('data-score', option.score);
        button.addEventListener('click', () => selectAnswer(option.score));
        optionsContainer.appendChild(button);
      });
      
      // Update progress
      const progress = ((index + 1) / quizData.length) * 100;
      document.querySelector('.quiz-progress .progress-fill').style.width = `${progress}%`;
      document.querySelector('.quiz-progress .progress-text').textContent = `Вопрос ${index + 1} из ${quizData.length}`;
      
      quizQuestion.style.display = 'block';
      quizResult.style.display = 'none';
    }

    function selectAnswer(score) {
      totalScore += score;
      currentQuestion++;
      
      if (currentQuestion < quizData.length) {
        showQuestion(currentQuestion);
      } else {
        showResult();
      }
    }

    function showResult() {
      const quizQuestion = document.querySelector('.quiz-question');
      const quizResult = document.querySelector('.quiz-result');
      const resultTitle = document.getElementById('quiz-result-title');
      const resultText = document.getElementById('quiz-result-text');
      
      quizQuestion.style.display = 'none';
      quizResult.style.display = 'block';
      
      let message = '';
      if (totalScore >= 8) {
        message = 'Вы полностью готовы к практике! Курс поможет вам углубить свои навыки.';
      } else if (totalScore >= 5) {
        message = 'Вы хорошо подготовлены. Курс поможет вам развить практику осознанности.';
      } else {
        message = 'Курс поможет вам мягко войти в практику. Мы обеспечим полную поддержку!';
      }
      
      resultText.textContent = message;
    }

    document.getElementById('quiz-restart').addEventListener('click', () => {
      currentQuestion = 0;
      totalScore = 0;
      showQuestion(0);
    });

    // =========================
    // ROI CALCULATOR
    // =========================
    function updateROI() {
      const sessions = parseInt(document.getElementById('sessions').value) || 0;
      const cost = parseInt(document.getElementById('cost').value) || 0;
      const monthlySavings = sessions * cost * 4; // 4 weeks
      document.getElementById('roi-result').textContent = `${monthlySavings.toLocaleString()} руб`;
    }

    document.getElementById('sessions').addEventListener('input', updateROI);
    document.getElementById('cost').addEventListener('input', updateROI);

    // =========================
    // CHAT BOT С ПОДСКАЗКАМИ
    // =========================
    const chatResponses = {
      "цена": "Стоимость курса зависит от формата участия. Оставьте заявку, и мы подберем оптимальный вариант!",
      "начало": "Следующий поток стартует через 14 дней. Успейте записаться!",
      "формат": "Курс проходит в смешанном формате: онлайн-занятия и очные встречи по запросу.",
      "гарантия": "Мы предоставляем гарантию возврата в течение 7 дней, если курс вам не подойдет.",
      "опыт": "Курс подходит как новичкам, так и опытным практикам. Методика адаптируется под ваш уровень.",
      "привет": "Здравствуйте! Чем могу помочь? Спросите о курсе, стоимости или формате занятий.",
      "помощь": "Я могу ответить на вопросы о: цене, начале курса, формате занятий, гарантии, необходимом опыте."
    };

    function toggleChat() {
      document.getElementById('chatContainer').classList.toggle('active');
    }

    function sendMessage() {
      const input = document.getElementById('chatInput');
      const message = input.value.trim();
      
      if (message) {
        // Add user message
        addMessage(message, 'user');
        input.value = '';
        
        // Скрыть подсказки после первого сообщения
        document.querySelector('.chat-hints').style.display = 'none';
        
        // Simulate typing delay
        setTimeout(() => {
          // Find response
          let response = "Извините, я не понял вопрос. Можете уточнить? Попробуйте спросить о цене, начале курса, формате занятий или гарантии.";
          for (const [keyword, reply] of Object.entries(chatResponses)) {
            if (message.toLowerCase().includes(keyword)) {
              response = reply;
              break;
            }
          }
          
          addMessage(response, 'bot');
        }, 1000);
      }
    }

    function addMessage(text, sender) {
      const messagesContainer = document.getElementById('chatMessages');
      const messageDiv = document.createElement('div');
      messageDiv.className = `chat-message ${sender}`;
      messageDiv.innerHTML = `<p>${text}</p>`;
      messagesContainer.appendChild(messageDiv);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Chat event listeners
    document.getElementById('chatToggle').addEventListener('click', toggleChat);
    document.getElementById('chatClose').addEventListener('click', toggleChat);
    document.getElementById('chatSend').addEventListener('click', sendMessage);
    document.getElementById('chatInput').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });

    // =========================
    // SOCIAL PROOF NOTIFICATION
    // =========================
    function showSocialProof() {
      const notification = document.querySelector('.social-proof-notification');
      const names = ['Алексей', 'Мария', 'Дмитрий', 'Ольга', 'Сергей'];
      const cities = ['Москвы', 'Санкт-Петербурга', 'Казани', 'Новосибирска', 'Екатеринбурга'];
      
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomCity = cities[Math.floor(Math.random() * cities.length)];
      
      notification.innerHTML = `🎯 <strong>Только что записался:</strong> ${randomName} из ${randomCity}`;
      notification.classList.add('show');
      
      setTimeout(() => {
        notification.classList.remove('show');
      }, 5000);
    }

    // Show first notification after delay
    setTimeout(showSocialProof, 3000);
    
    // Repeat every 15-30 seconds
    setInterval(showSocialProof, 15000 + Math.random() * 15000);

    // =========================
    // SPECIAL OFFER MODAL
    // =========================
    function showSpecialOffer() {
      const modal = document.getElementById('specialOfferModal');
      modal.classList.add('active');
      
      // Save to localStorage to not show again today
      localStorage.setItem('offerShown', new Date().toDateString());
    }

    function closeModal() {
      document.getElementById('specialOfferModal').classList.remove('active');
    }

    // Show modal after 30 seconds or on exit intent
    setTimeout(() => {
      if (localStorage.getItem('offerShown') !== new Date().toDateString()) {
        showSpecialOffer();
      }
    }, 30000);

    // Exit intent detection
    document.addEventListener('mouseout', (e) => {
      if (e.clientY < 0 && localStorage.getItem('offerShown') !== new Date().toDateString()) {
        showSpecialOffer();
      }
    });

    document.getElementById('modalClose').addEventListener('click', closeModal);

    // =========================
    // AUDIO PLAYER
    // =========================
    document.getElementById('audioBtn').addEventListener('click', function() {
      const audio = document.getElementById('meditationAudio');
      if (audio.paused) {
        audio.play();
        this.innerHTML = '⏸️ Пауза';
      } else {
        audio.pause();
        this.innerHTML = '🎵 Послушать образец медитации (30 сек)';
      }
    });

    // Initialize everything
    document.addEventListener('DOMContentLoaded', function() {
      updateCountdown();
      initQuiz();
      updateROI();
      updateFormProgress();
    });