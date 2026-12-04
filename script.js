// 1. Управление темой оформления (День/Ночь)
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

if (themeToggle && themeIcon) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            themeIcon.textContent = '☀️';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeIcon.textContent = '🌙';
        }
    });
}

// 2. Словарь переводов (RU / EN / KO)
const translations = {
    ru: {
        logo_text: "Лотос Релакс",
        nav_about: "О нас", nav_services: "Услуги", nav_booking: "Запись", nav_contacts: "Контакты",
        about_title: "О нас",
        about_p1: "Добро пожаловать в пространство гармонии и восстановления. Наш массажный салон предлагает профессиональные программы ухода за телом, помогающие вернуть тонус, снять накопленный стресс и обрести внутренний баланс.",
        about_p2: "Мы используем исключительно натуральные премиальные масла и индивидуальный подход к каждому гостю, сочетая традиционные техники с современными методиками оздоровления.",
        about_img_placeholder: "[Фото интерьера или мастера салона]",
        catalog_title: "Каталог услуг",
        catalog_subtitle: "Погрузитесь в атмосферу спокойствия и здоровья. Наши услуги(длительность 40-90 мин):",
        price_from: "от",
        service1_title: "Классический (общий)", service1_desc: "Классические техники для снятия напряжения, улучшения кровообращения и общего тонуса мышц.",
        service2_title: "Расслабляющий (SPA)", service2_desc: "Мягкий антистресс-массаж с аромамаслами для глубокого релакса и восстановления сил.",
        service3_title: "Лечебно-восстановительный", service3_desc: "Направленная проработка проблемных зон, снятие зажимов и восстановление подвижности.",
        service4_title: "Лимфодренажный", service4_desc: "Ускорение лимфотока, выведение лишней жидкости и бережное очищение организма от токсинов.",
        service5_title: "Тейпирование (Одна аппликация)", service5_desc: "Наложение эластичных лент для поддержки мышц, фиксации суставов и снятия болевого синдрома.",
        service6_title: "Лечебная физкультура", service6_desc: "Индивидуальный комплекс упражнений под контролем мастера для закрепления эффекта массажа.",
        booking_title: "Запись на прием / обратная связь",
        opt_default: "Вид услуги:",
        btn_submit: "Оставить заявку", btn_question: "Задать вопрос мастеру",
        contacts_heading: "Контакты:", phone_label: "Телефон:", email_label: "Почта:", address_label: "Адрес:", current_address: " Москва, переулок Сивцев Вражек, 37/16", time_label: "Время работы:", days_label: " пн-пт",
        map_placeholder: "📍 [Место на карте: здесь будет Яндекс.Карта]",
        footer_span: "Полезные ссылки:", footer_link1: "Политика конфиденциальности", footer_link2: "Правила студии", footer_link3: "Подарочные сертификаты",
        ph_name: "Ваше имя:", ph_contact: "Номер телефона / Почта:", ph_date: "Дата / желаемое время:", ph_comment: "Ваши пожелания или противопоказания...",
        status_tg_success: '🎉 Заявка успешно отправлена!',
        status_email_success: '📧 Заявка успешно отправлена!',
        status_error: '❌ Ошибка: не удалось Вас записать.',
        status_sending: '⏳ Отправка заявки...',
        status_backup: '🔄 Проблемы с Telegram. Отправка на почту...'
    },
    en: {
        logo_text: "Lotus Relax",
        nav_about: "About", nav_services: "Services", nav_booking: "Book Now", nav_contacts: "Contacts",
        about_title: "About Us",
        about_p1: "Welcome to the space of harmony and restoration. Our massage salon offers professional body care programs to help you regain tone, relieve accumulated stress and find inner balance.",
        about_p2: "We use exclusively natural premium oils and a personalized approach to each guest, combining traditional techniques with modern health improvement methods.",
        about_img_placeholder: "[Interior or master photo]",
        catalog_title: "Our Services",
        catalog_subtitle: "Immerse yourself in an atmosphere of peace and health. Our services(duration 40–90 min):",
        price_from: "from",
        service1_title: "Classical (General)", service1_desc: "Classical techniques to relieve tension, improve blood circulation and overall muscle tone.",
        service2_title: "Relaxing (SPA)", service2_desc: "Gentle anti-stress massage with essential oils for deep relaxation and recovery.",
        service3_title: "Therapeutic & Recovery", service3_desc: "Targeted work on problem areas, removing muscle tightness and restoring mobility.",
        service4_title: "Lymphatic Drainage", service4_desc: "Acceleration of lymph flow, removal of excess fluid and gentle toxin cleansing.",
        service5_title: "Taping (One Application)", service5_desc: "Application of elastic tapes to support muscles, fix joints and relieve pain.",
        service6_title: "Physical Therapy (LFK)", service6_desc: "An individual set of exercises under master control to consolidate the massage effect.",
        booking_title: "Appointment / Feedback",
        opt_default: "Type of service:",
        btn_submit: "Submit Request", btn_question: "Ask the Specialist",
        contacts_heading: "Contacts:", phone_label: "Phone:", email_label: "Email:", address_label: "Address:", current_address: " Moscow, Sivtsev Vrazhek lane, 37/16", time_label: "Operating hours:", days_label: " Mon-Fri",
        map_placeholder: "📍 [Location on the map: Yandex.Map here]",
        footer_span: "Useful Links:", footer_link1: "Privacy Policy", footer_link2: "Studio Rules", footer_link3: "Gift Certificates",
        ph_name: "Your name:", ph_contact: "Phone number / Email:", ph_date: "Date / preferred time:", ph_comment: "Your wishes or contraindications...",
        status_tg_success: '🎉 Appointment successfully sent!!',
        status_email_success: '📧 Request successfully submitted!',
        status_error: '❌ Error: unable to register you.',
        status_sending: '⏳ Sending request...',
        status_backup: '🔄 Telegram issues. Sending email...'
    },
    ko: {
        logo_text: "로터스 릴랙스",
        nav_about: "소개", nav_services: "서비스", nav_booking: "예약", nav_contacts: "연락처",
        about_title: "회사 소개",
        about_p1: "조화와 회복의 공간에 오신 것을 환영합니다. 저희 마사지 살롱은 신체의 탄력을 되찾고 누적된 스트레스를 해소하며 내면의 균형을 찾을 수 있도록 돕는 전문적인 바디 케어 프로그램을 제공합니다.",
        about_p2: "저희는 전통적인 기술과 현대적인 건강 관리 방법을 결합하여 엄선된 천연 프리미엄 오일만을 사용하고 고객 한 분 한 분께 맞춤형 서비스를 제공합니다.",
        about_img_placeholder: "[인테리어 또는 마스터 사진]",
        catalog_title: "서비스 안내",
        catalog_subtitle: "평온함과 건강함의 분위기에 빠져보세요. 저희 서비스는 다음과 같습니다(소요 시간 40~90분):",
        price_from: "부터",
        service1_title: "클래식 (전신) 마사지", service1_desc: "긴장 완화, 혈액 순환 개선 및 전반적인 근육 탄력 강화를 위한 전통적인 마사지 기술입니다.",
        service2_title: "릴랙싱 (SPA) 마사지", service2_desc: "깊은 휴식과 활력 회복을 위한 에센셜 오일을 사용한 부드러운 안티스트레스 마사지입니다.",
        service3_title: "치유 및 회복 마사지", service3_desc: "근육의 뭉침을 풀고 통증을 완화하며 관절의 가동성을 회복하는 맞춤형 집중 케어입니다.",
        service4_title: "림프 드레나쥐", service4_desc: "림프 순환을 촉진하고 체내 노폐물과 불필요한 수분을 원활하게 배출해 주는 관리입니다.",
        service5_title: "키네시오 테이핑 (1회 적용)", service5_desc: "근육을 지지하고 관절을 고정하며 통증을 완화하기 위해 탄성 테이프를 부착하는 요법입니다.",
        service6_title: "의료 운동 요법 (LFK)", service6_desc: "마사지 효과를 극대화하고 유지하기 위한 전문가 지도 하의 맞춤형 운동 프로그램입니다.",
        booking_title: "예약 신청 / 문의하기",
        opt_default: "서비스 종류:",
        btn_submit: "예약 신청하기", btn_question: "전문가에게 문의",
        contacts_heading: "연락처:", phone_label: "전화번호:", email_label: "이메일:", address_label: "주소:", current_address: " 모스크바, Sivtsev Vrazhek 레인, 37/16", time_label: "영업시간:", days_label: " 평일",
        map_placeholder: "📍 [지도 위치: 여기에 얀덱스 지도가 표시됩니다]",
        footer_span: "유용한 링크:", footer_link1: "개인정보 처리방침", footer_link2: "스튜디오 이용 규칙", footer_link3: "기프트 카트 안내",
        ph_name: "성함:", ph_contact: "전화번호 / 이메일:", ph_date: "예약 날짜 / 희망 시간:", ph_comment: "요청 사항 또는 주의 사항을 입력하세요...",
        status_tg_success: '🎉 신청이 성공적으로 전송되었습니다!',
        status_email_success: '📧 신청서가 성공적으로 제출되었습니다!',
        status_error: '❌ 오류: 로그인할 수 없습니다.',
        status_sending: '⏳ 신청서 전송 중...',
        status_backup: '🔄 텔레그램 오류. 이메일 전송 중...'
    }
};

// 3. Логика переключения языков
switchLang = function(lang) {
    // Безопасное снятие класса активности
    ['ru', 'en', 'ko'].forEach(l => {
        const btn = document.getElementById(`lang-${l}`);
        if (btn) btn.classList.remove('active');
    });
    
    // Добавление активности выбранной языковой кнопке
    const activeBtn = document.getElementById(`lang-${lang}`);
    if (activeBtn) activeBtn.classList.add('active');

    // Перевод текстовых блоков с атрибутом data-translate
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // Перевод дефолтного значения в выпадающем списке и плейсхолдеров
    const optDefault = document.getElementById('opt-default');
    if (optDefault) optDefault.textContent = translations[lang].opt_default;

    const inputName = document.getElementById('input-name');
    if (inputName) inputName.placeholder = translations[lang].ph_name;

    const inputContact = document.getElementById('input-contact');
    if (inputContact) inputContact.placeholder = translations[lang].ph_contact;

    const inputDate = document.getElementById('input-date');
    if (inputDate) inputDate.placeholder = translations[lang].ph_date;

    const inputComment = document.getElementById('input-comment');
    if (inputComment) inputComment.placeholder = translations[lang].ph_comment;
};

//Отправка уведомлений через бота
document.getElementById('appointmentForm').addEventListener('submit', async function(event) {

    // 1. Отменяем перезагрузку страницы
    event.preventDefault(); 

    // 2. Данные вашего Telegram-бота (вставьте свои)
    const TELEGRAM_TOKEN = '9071768226:AAEk3Ug4XCsPevzC7_FkuNsZuIS7xbJQtv4';
    const TELEGRAM_CHAT_ID = '1842523911';

    // 3. Собираем данные из полей вашей формы
    const name = document.getElementById('input-name').value;
    const contact = document.getElementById('input-contact').value;
    const serviceSelect = document.getElementById('select-service');
    const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text; // Получаем текст услуги, а не value
    const date = document.getElementById('input-date').value;
    const comment = document.getElementById('input-comment').value;
    const statusText = document.getElementById('formStatus');

    const templateParams = {
        client_name: name,
        client_contact: contact,
        service: serviceText,
        booking_date: date,
        message: comment
    };

    // Форматируем дату, если она заполнена
    const formattedDate = date ? new Date(date).toLocaleDateString('ru-RU') : 'Не указана';

    // 4. Составляем текст уведомления
    const text = `🔔 *Новая заявка с сайта!*\n\n` +
                 `👤 *Имя:* ${name}\n` +
                 `📞 *Контакты:* ${contact}\n` +
                 `💆‍♂️ *Услуга:* ${serviceText}\n` +
                 `📅 *Дата:* ${formattedDate}\n` +
                 `💬 *Комментарий:* ${comment || 'Нет'}`;

    const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;

    const currentLang = document.querySelector('.flag-btn.active')?.id.replace('lang-', '') || 'ru';

    statusText.innerText = translations[currentLang]['status_sending'] || 'Отправка...';
    statusText.style.color = 'orange';

  // 1. Создаем контроллер для отмены запроса по таймауту
    const controller = new AbortController();
  // Устанавливаем время ожидания Telegram — 4000 миллисекунд (4 секунды)
    const timeoutId = setTimeout(() => controller.abort(), 4000);

  // 5. Отправка запроса в Telegram либо на почту
    try {
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: text,
        parse_mode: 'Markdown'
        }),
        signal: controller.signal // Привязываем таймаут к запросу
    });

    clearTimeout(timeoutId); // Отменяем таймаут, так как Telegram успел ответить

    if (response.ok) {
        // Находим активный язык по кнопке с классом .active
        const currentLang = document.querySelector('.flag-btn.active')?.id.replace('lang-', '') || 'ru';

        // Берем готовый текст напрямую из базы переводов и выводим на экран
        statusText.innerText = translations[currentLang]['status_tg_success'] || '🎉 Заявка успешно отправлена!';
        statusText.style.color = 'green';

        document.getElementById('appointmentForm').reset();


    } else {
      // Telegram вернул ошибку (например, неверный ID чата) -> включаем запасной вариант
        console.warn('Telegram вернул ошибку, запускаем EmailJS...');
        sendBackupEmail();
    }

    } catch (error) {
    clearTimeout(timeoutId); // На всякий случай очищаем таймер
    
    // Проверяем, произошла ли ошибка из-за таймаута (прерывания запроса)
    if (error.name === 'AbortError') {
        console.error('Telegram не ответил за 4 секунды. Время вышло!');
    } else {
        console.error('Ошибка сети Telegram:', error);
    }

    // В любом случае запускаем резервную отправку почты
    sendBackupEmail(templateParams);
    }


  // Функция запасной отправки на почту
    function sendBackupEmail(templateParams) {
    const currentLang = document.querySelector('.flag-btn.active')?.id.replace('lang-', '') || 'ru';

    // Берём перевод статуса загрузки из вашего объекта translations
    statusText.innerText = translations[currentLang]['status_backup'] || '🔄 Проблемы с Telegram. Отправка на почту...';
    statusText.style.color = 'orange';

    // Инициализация EmailJS вашим Public Key
    emailjs.init("C6DiUKS6TsVOJSTMz");

    
    // Отправляем форму appointmentForm
    emailjs.send('service_r6ei2pd', 'template_w8owwyv', templateParams)
        .then(() => {
        const currentLang = document.querySelector('.flag-btn.active')?.id.replace('lang-', '') || 'ru';

        statusText.innerText = translations[currentLang]['status_email_success'] || '📧 Заявка успешно отправлена!';
        statusText.style.color = 'white';

        document.getElementById('appointmentForm').reset();


        })
        .catch((emailError) => {
        const currentLang = document.querySelector('.flag-btn.active')?.id.replace('lang-', '') || 'ru';

        statusText.innerText = translations[currentLang]['status_error'] || '❌ Ошибка: не удалось Вас записать';
        statusText.style.color = 'red';

        console.error('Ошибка EmailJS:', emailError);


        });
    }
});

