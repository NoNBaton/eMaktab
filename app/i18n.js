// Переводы интерфейса. Ключ — русский текст, значение — [узбекский, английский].
// Если перевода нет, показывается исходный русский текст.

export const LANG_LABELS = ["Русский", "O'zbekcha", "English"];
const CODE = { Русский: "ru", "O'zbekcha": "uz", English: "en" };

let cur = "ru";
export const setLang = (label) => {
  cur = CODE[label] || "ru";
};
export const langCode = (label) => CODE[label] || "ru";

const D = {
  // --- вход / регистрация ---
  "Готовим ваше расписание 📚": [
    "Jadvalingiz tayyorlanmoqda 📚",
    "Preparing your schedule 📚",
  ],
  "Имя и фамилия": ["Ism va familiya", "Full name"],
  "Класс (необязательно)": ["Sinf (ixtiyoriy)", "Class (optional)"],
  Логин: ["Login", "Username"],
  Пароль: ["Parol", "Password"],
  Войти: ["Kirish", "Log in"],
  Зарегистрироваться: ["Ro'yxatdan o'tish", "Sign up"],
  "Забыли логин или пароль?": [
    "Login yoki parolni unutdingizmi?",
    "Forgot your login or password?",
  ],
  "Войти по QR-коду": ["QR-kod orqali kirish", "Log in with QR code"],
  "Уже есть аккаунт? Войти": [
    "Akkauntingiz bormi? Kirish",
    "Already have an account? Log in",
  ],
  "Нет аккаунта? Регистрация": [
    "Akkaunt yo'qmi? Ro'yxatdan o'tish",
    "No account? Sign up",
  ],
  "Введите логин и пароль": [
    "Login va parolni kiriting",
    "Enter your login and password",
  ],
  "Логин: минимум 3 символа, латиница, цифры, _ . -": [
    "Login: kamida 3 ta belgi, lotin harflari, raqamlar, _ . -",
    "Login: at least 3 characters, Latin letters, digits, _ . -",
  ],
  "Неверный логин или пароль": [
    "Login yoki parol noto'g'ri",
    "Wrong login or password",
  ],
  "Пароль: минимум 4 символа": [
    "Parol: kamida 4 ta belgi",
    "Password: at least 4 characters",
  ],
  "Такой логин уже занят": ["Bunday login band", "This login is already taken"],
  "Данные хранятся на этом устройстве. Если забыли пароль, создайте новый аккаунт.":
    [
      "Ma'lumotlar shu qurilmada saqlanadi. Parolni unutsangiz, yangi akkaunt yarating.",
      "Data is stored on this device. If you forgot your password, create a new account.",
    ],
  "Выйти из аккаунта? Данные сохранены, войдите снова.": [
    "Akkauntdan chiqasizmi? Ma'lumotlar saqlangan, qayta kirishingiz mumkin.",
    "Log out? Your data is saved, you can log in again.",
  ],

  // --- окна: QR, аккаунты, подписка ---
  Закрыть: ["Yopish", "Close"],
  "QR-код для входа": ["Kirish uchun QR-kod", "QR code for login"],
  "Вход по QR-коду": ["QR-kod orqali kirish", "Log in with QR code"],
  "Связанные аккаунты": ["Bog'langan akkauntlar", "Linked accounts"],
  "Политика конфиденциальности": ["Maxfiylik siyosati", "Privacy policy"],
  "Восстановить подписку": ["Obunani tiklash", "Restore subscription"],
  "ПРО-подписка": ["PRO obuna", "PRO subscription"],
  "Покажите этот код или скопируйте его и вставьте на экране входа («Войти по QR-коду»). Работает на этом устройстве.":
    [
      "Bu kodni ko'rsating yoki nusxalab, kirish ekranida («QR-kod orqali kirish») qo'ying. Faqat shu qurilmada ishlaydi.",
      "Show this code, or copy it and paste it on the login screen (“Log in with QR code”). Works on this device only.",
    ],
  "Скопировать код": ["Kodni nusxalash", "Copy code"],
  "Код скопирован": ["Kod nusxalandi", "Code copied"],
  "Не удалось скопировать": ["Nusxalab bo'lmadi", "Could not copy"],
  "Вставьте код, скопированный из раздела «QR-код для входа» в профиле.": [
    "Profildagi «Kirish uchun QR-kod» bo'limidan nusxalangan kodni qo'ying.",
    "Paste the code copied from “QR code for login” in your profile.",
  ],
  "Неверный код. Скопируйте его с экрана «QR-код для входа».": [
    "Kod noto'g'ri. Uni «Kirish uchun QR-kod» ekranidan nusxalang.",
    "Invalid code. Copy it from the “QR code for login” screen.",
  ],
  "Код не подошёл или устарел.": [
    "Kod mos kelmadi yoki eskirgan.",
    "The code didn't match or has expired.",
  ],
  "Аккаунты, созданные на этом устройстве. Нажмите, чтобы переключиться.": [
    "Shu qurilmada yaratilgan akkauntlar. Almashtirish uchun bosing.",
    "Accounts created on this device. Tap to switch.",
  ],
  "Добавить аккаунт": ["Akkaunt qo'shish", "Add account"],
  "Где хранятся данные": [
    "Ma'lumotlar qayerda saqlanadi",
    "Where data is stored",
  ],
  "Оценки, расписание, сообщения, настройки и фото профиля хранятся только в памяти браузера на этом устройстве (localStorage). Они не отправляются на сервер.":
    [
      "Baholar, jadval, xabarlar, sozlamalar va profil rasmi faqat shu qurilmadagi brauzer xotirasida (localStorage) saqlanadi. Ular serverga yuborilmaydi.",
      "Grades, schedule, messages, settings and profile photo are stored only in this device's browser memory (localStorage). They are not sent to a server.",
    ],
  "Пароль сохраняется на устройстве в закодированном виде. Если вы забыли его, восстановить нельзя: создайте новый аккаунт.":
    [
      "Parol qurilmada kodlangan holda saqlanadi. Uni unutsangiz, tiklab bo'lmaydi: yangi akkaunt yarating.",
      "The password is stored on the device in encoded form. If you forget it, it can't be recovered: create a new account.",
    ],
  "Код содержит ваш логин и случайный ключ. Не показывайте его посторонним: с ним можно войти в ваш аккаунт на этом устройстве.":
    [
      "Kod loginingiz va tasodifiy kalitni o'z ichiga oladi. Uni begonalarga ko'rsatmang: u bilan shu qurilmada akkauntingizga kirish mumkin.",
      "The code contains your login and a random key. Don't show it to others: it lets them log in to your account on this device.",
    ],
  "Удаление данных": ["Ma'lumotlarni o'chirish", "Deleting data"],
  "Очистка данных сайта в настройках браузера полностью удаляет все аккаунты и записи.":
    [
      "Brauzer sozlamalarida sayt ma'lumotlarini tozalash barcha akkaunt va yozuvlarni butunlay o'chiradi.",
      "Clearing site data in your browser settings permanently deletes all accounts and records.",
    ],
  "ПРО уже активна до ": [
    "PRO allaqachon faol, muddati: ",
    "PRO is already active until ",
  ],
  "ПРО-подписка на 7 дней активирована 🎉": [
    "PRO obuna 7 kunga faollashtirildi 🎉",
    "PRO subscription activated for 7 days 🎉",
  ],
  "Подписка активна до ": [
    "Obuna faol, muddati: ",
    "Subscription active until ",
  ],
  "Подписка не найдена": ["Obuna topilmadi", "Subscription not found"],
  "Все функции ПРО доступны на этом аккаунте.": [
    "Bu akkauntda barcha PRO funksiyalari mavjud.",
    "All PRO features are available on this account.",
  ],
  "На этом аккаунте нет активной ПРО-подписки. Вы можете получить пробные 7 дней.":
    [
      "Bu akkauntda faol PRO obuna yo'q. Siz 7 kunlik sinov muddatini olishingiz mumkin.",
      "This account has no active PRO subscription. You can get a 7-day trial.",
    ],
  "Получить ПРО на 7 дней": ["7 kunlik PRO olish", "Get PRO for 7 days"],
  "Расширенная статистика и рейтинг": [
    "Kengaytirilgan statistika va reyting",
    "Advanced statistics and ranking",
  ],
  "Редактор оценок и расписания без ограничений": [
    "Baholar va jadval muharriri cheklovsiz",
    "Unlimited grades and schedule editor",
  ],
  "Приоритетная поддержка": ["Ustuvor qo'llab-quvvatlash", "Priority support"],
  "ПРО активна до ": ["PRO faol, muddati: ", "PRO active until "],
  "Активировать на 7 дней": ["7 kunga faollashtirish", "Activate for 7 days"],
  "ПРО до ": ["PRO muddati: ", "PRO until "],
  "Базовая версия": ["Asosiy versiya", "Basic version"],
  "ПРО-подписка активна": ["PRO obuna faol", "PRO subscription active"],
  "Получить доступ к ПРО-подписке": [
    "PRO obunaga ega bo'lish",
    "Get access to PRO subscription",
  ],

  // --- профиль и настройки ---
  Профиль: ["Profil", "Profile"],
  Язык: ["Til", "Language"],
  Уведомления: ["Bildirishnomalar", "Notifications"],
  "Редактор оценок и расписания": [
    "Baholar va jadval muharriri",
    "Grades and schedule editor",
  ],
  "Тема оформления": ["Mavzu", "Theme"],
  Поддержка: ["Qo'llab-quvvatlash", "Support"],
  "Выход из аккаунта": ["Akkauntdan chiqish", "Log out"],
  "Вкл.": ["Yoq.", "On"],
  "Выкл.": ["O'ch.", "Off"],
  Светлая: ["Yorug'", "Light"],
  Тёмная: ["Qorong'i", "Dark"],
  "Напоминать о ДЗ": ["Uy vazifasi haqida eslatish", "Remind about homework"],
  "Светлая тема": ["Yorug' mavzu", "Light theme"],
  "Настройки и темная тема": [
    "Sozlamalar va qorong'i mavzu",
    "Settings and dark theme",
  ],
  Настройки: ["Sozlamalar", "Settings"],

  // --- главная ---
  Сегодня: ["Bugun", "Today"],
  сегодня: ["bugun", "today"],
  день: ["kun", "the day"],
  дней: ["kun", "days"],
  "ДЗ на": ["Uy vazifasi:", "Homework for"],
  "Нет уроков": ["Darslar yo'q", "No lessons"],
  "Отличный день, чтобы отдохнуть!": [
    "Dam olish uchun ajoyib kun!",
    "A great day to rest!",
  ],
  "Есть домашнее задание": ["Uy vazifasi bor", "Homework due"],
  "Рейтинг в классе": ["Sinfdagi reyting", "Class ranking"],
  "Рейтинг в параллели": [
    "Parallel sinflardagi reyting",
    "Grade-level ranking",
  ],
  События: ["Voqealar", "Events"],
  Чаты: ["Chatlar", "Chats"],
  "В школе": ["Maktabda", "At school"],
  "Последние оценки": ["So'nggi baholar", "Recent grades"],
  Все: ["Hammasi", "All"],
  бесплатно: ["bepul", "free"],
  "Вам подарок 🎁": ["Sizga sovg'a 🎁", "A gift for you 🎁"],
  "PRO-подписка на 7 дней!": ["7 kunlik PRO obuna!", "7 days of PRO!"],
  "Получить подарок": ["Sovg'ani olish", "Get the gift"],
  Расписание: ["Jadval", "Schedule"],
  "Пока нет публикаций": ["Hozircha e'lonlar yo'q", "No posts yet"],
  "Скоро здесь появятся интересные новости и объявления": [
    "Tez orada bu yerda qiziqarli yangiliklar va e'lonlar paydo bo'ladi",
    "Interesting news and announcements will appear here soon",
  ],
  "Узнать оценки": ["Baholarni bilish", "Check grades"],
  "Узнать ДЗ и оценки": [
    "Uy vazifasi va baholarni bilish",
    "Check homework and grades",
  ],
  "К сегодняшнему дню": ["Bugungi kunga", "Go to today"],

  // --- оценки и рейтинг ---
  четверть: ["chorak", "quarter"],
  Итоговые: ["Yakuniy", "Finals"],
  "Формативные баллы": ["Formativ ballar", "Formative scores"],
  Средний: ["O'rtacha", "Average"],
  "Суммативные баллы ещё": ["Jamlovchi ballar hali", "Summative scores are"],
  "не выставлены": ["qo'yilmagan", "not set yet"],
  "Суммативные баллы": ["Jamlovchi ballar", "Summative scores"],
  рейтинг: ["reyting", "rank"],
  "в классе": ["sinfda", "in class"],
  "Оценок пока нет": ["Hozircha baholar yo'q", "No grades yet"],
  "Ты на 1 месте!": ["Sen 1-o'rindasan!", "You're in 1st place!"],
  "Так держать,": ["Shunday davom et,", "Keep it up,"],
  "Итоговый балл": ["Yakuniy ball", "Final score"],
  "Общий балл": ["Umumiy ball", "Total score"],
  Оценки: ["Baholar", "Grades"],
  "Средний балл": ["O'rtacha ball", "Average score"],

  // --- редактор ---
  Редактор: ["Muharrir", "Editor"],
  "✏️ Свой предмет…": ["✏️ O'z faningiz…", "✏️ Custom subject…"],
  "Название предмета": ["Fan nomi", "Subject name"],
  "Загрузить фото": ["Rasm yuklash", "Upload photo"],
  "Убрать фото": ["Rasmni olib tashlash", "Remove photo"],
  "Имя (в шапке)": ["Ism (sarlavhada)", "Name (in header)"],
  "Имя и фамилия (в профиле)": [
    "Ism va familiya (profilda)",
    "Full name (in profile)",
  ],
  Класс: ["Sinf", "Class"],
  "Или ссылка на фото": ["Yoki rasm havolasi", "Or a photo link"],
  Оценка: ["Baho", "Grade"],
  Новая: ["Yangi", "New"],
  Балл: ["Ball", "Score"],
  "Дата, например ОТВ, ЗА 13 ОКТ.": [
    "Sana, masalan JAVOB, 13-OKT. UCHUN",
    "Date, e.g. ANSWER, FOR OCT 13",
  ],
  "Время, например 8:00-8:45": [
    "Vaqt, masalan 8:00-8:45",
    "Time, e.g. 8:00-8:45",
  ],
  "Домашнее задание": ["Uy vazifasi", "Homework"],
  "Оценок нет": ["Baholar yo'q", "No grades"],
  Урок: ["Dars", "Lesson"],
  "Новый урок": ["Yangi dars", "New lesson"],
  "Редактируется день:": ["Tahrirlanayotgan kun:", "Editing day:"],
  ". Расписание повторяется каждую неделю, воскресенье и праздники — отдых.": [
    ". Jadval har hafta takrorlanadi, yakshanba va bayramlar — dam olish.",
    ". The schedule repeats every week; Sundays and holidays are days off.",
  ],
  "В этот день уроков нет": ["Bu kuni dars yo'q", "No lessons on this day"],
  "Сбросить отметки ДЗ": [
    "Uy vazifasi belgilarini tozalash",
    "Reset homework marks",
  ],
  "Сбросить всё": ["Hammasini tiklash", "Reset all"],
  Ребенок: ["Bola", "Child"],
  "Сохранить изменения": ["O'zgarishlarni saqlash", "Save changes"],
  "Изменения успешно сохранены!": [
    "O'zgarishlar muvaffaqiyatli saqlandi!",
    "Changes saved successfully!",
  ],
  "Сбросить оценки, расписание и отметки ДЗ к исходным?": [
    "Baholar, jadval va uy vazifasi belgilarini dastlabki holatga qaytarasizmi?",
    "Reset grades, schedule and homework marks to defaults?",
  ],
  Формативная: ["Formativ", "Formative"],
  Суммативная: ["Jamlovchi", "Summative"],
  Текущая: ["Joriy", "Current"],
  Важная: ["Muhim", "Important"],
  "Сообщение...": ["Xabar...", "Message..."],

  // --- данные: предметы ---
  Геометрия: ["Geometriya", "Geometry"],
  НДП: ["Dastlabki harbiy tayyorgarlik", "Pre-conscription training"],
  ОГП: ["Davlat va huquq asoslari", "Basics of State and Law"],
  "История Узбекистана": ["O'zbekiston tarixi", "History of Uzbekistan"],
  География: ["Geografiya", "Geography"],
  "Всемирная история": ["Jahon tarixi", "World history"],
  Воспитание: ["Tarbiya", "Upbringing"],
  Информатика: ["Informatika", "Computer science"],
  "Узбекский язык": ["O'zbek tili", "Uzbek language"],
  Алгебра: ["Algebra", "Algebra"],
  Химия: ["Kimyo", "Chemistry"],
  Физика: ["Fizika", "Physics"],
  Биология: ["Biologiya", "Biology"],
  "Русский язык": ["Rus tili", "Russian language"],
  Литература: ["Adabiyot", "Literature"],
  "Англ. язык": ["Ingliz tili", "English"],
  Математика: ["Matematika", "Mathematics"],
  Физкультура: ["Jismoniy tarbiya", "Physical education"],
  Музыка: ["Musiqa", "Music"],
  ИЗО: ["Tasviriy san'at", "Art"],
  Технология: ["Texnologiya", "Technology"],

  // --- данные: даты оценок и ДЗ ---
  "ОТВ, ЗА 13 ОКТ.": ["JAVOB, 13-OKT. UCHUN", "ANSWER, FOR OCT 13"],
  "ОТВ, ЗА 8 ОКТ.": ["JAVOB, 8-OKT. UCHUN", "ANSWER, FOR OCT 8"],
  "ОТВ, ЗА 14 ОКТ.": ["JAVOB, 14-OKT. UCHUN", "ANSWER, FOR OCT 14"],
  "СОР, за 5 окт.": ["BJB, 5-okt. uchun", "SOR, for Oct 5"],
  "Параграф 7, ответить на вопросы": [
    "7-paragraf, savollarga javob berish",
    "Paragraph 7, answer the questions",
  ],
  "Прочитать §5, составить план": [
    "5-§ ni o'qish, reja tuzish",
    "Read §5, make an outline",
  ],
  "Упражнения 12–15": ["12–15-mashqlar", "Exercises 12–15"],
  "Подготовить сообщение": ["Ma'ruza tayyorlash", "Prepare a presentation"],
  "Практическая работа №3": ["3-amaliy ish", "Practical work no. 3"],
  "Выучить новые слова": ["Yangi so'zlarni yodlash", "Learn the new words"],
  "Стр. 48, № 214–218": ["48-bet, № 214–218", "p. 48, no. 214–218"],
  "Стр. 40": ["40-bet", "p. 40"],
  "Упр. 35": ["35-mashq", "Ex. 35"],
  "Читать рассказ": ["Hikoyani o'qish", "Read the story"],
  "Упр. 18": ["18-mashq", "Ex. 18"],
  "Задачи 25–28": ["25–28-masalalar", "Problems 25–28"],
  "Задание 4": ["4-topshiriq", "Task 4"],
  "Слова Unit 3": ["Unit 3 so'zlari", "Unit 3 words"],
  Конспект: ["Konspekt", "Summary notes"],
  "Параграф 4": ["4-paragraf", "Paragraph 4"],
  "Задачи 31–33": ["31–33-masalalar", "Problems 31–33"],
  "Упр. 40": ["40-mashq", "Ex. 40"],
  "Выучить стих": ["She'rni yodlash", "Learn the poem"],

  // --- данные: чаты ---
  "Класс 5-А": ["5-A sinf", "Class 5-A"],
  "Общий чат": ["Umumiy chat", "General chat"],
  "Ребята, кто сделал ДЗ по алгебре?": [
    "Bolalar, algebradan uy vazifasini kim qildi?",
    "Guys, who did the algebra homework?",
  ],
  "Я, стр. 48 всё": ["Men, 48-bet hammasi", "Me, p. 48 all done"],
  "Классный руководитель": ["Sinf rahbari", "Class teacher"],
  "Родительское собрание в пятницу": [
    "Juma kuni ota-onalar yig'ilishi",
    "Parent meeting on Friday",
  ],
  "Напоминаю: родительское собрание в пятницу в 18:00.": [
    "Eslatib o'taman: juma kuni soat 18:00 da ota-onalar yig'ilishi.",
    "Reminder: parent meeting on Friday at 18:00.",
  ],
  "Учитель математики": ["Matematika o'qituvchisi", "Math teacher"],
  "Контрольная перенесена": ["Nazorat ishi ko'chirildi", "Test rescheduled"],
  "Контрольная перенесена на следующую неделю.": [
    "Nazorat ishi keyingi haftaga ko'chirildi.",
    "The test has been moved to next week.",
  ],
  вчера: ["kecha", "yesterday"],
  "Хорошо, спасибо!": ["Yaxshi, rahmat!", "Okay, thanks!"],
  "Поддержка emaktab": ["emaktab qo'llab-quvvatlash", "emaktab Support"],
  "Добро пожаловать!": ["Xush kelibsiz!", "Welcome!"],
  "Добро пожаловать в emaktab!": [
    "emaktab'ga xush kelibsiz!",
    "Welcome to emaktab!",
  ],
  "12 окт.": ["12-okt.", "Oct 12"],

  // --- данные: дни недели, месяцы, праздники ---
  Вс: ["Yak", "Sun"],
  Пн: ["Dush", "Mon"],
  Вт: ["Sesh", "Tue"],
  Ср: ["Chor", "Wed"],
  Чт: ["Pay", "Thu"],
  Пт: ["Jum", "Fri"],
  Сб: ["Shan", "Sat"],
  "янв.": ["yan.", "Jan"],
  "февр.": ["fev.", "Feb"],
  "мар.": ["mar.", "Mar"],
  "апр.": ["apr.", "Apr"],
  мая: ["may", "May"],
  "июн.": ["iyun", "Jun"],
  "июл.": ["iyul", "Jul"],
  "авг.": ["avg.", "Aug"],
  "сент.": ["sent.", "Sep"],
  "окт.": ["okt.", "Oct"],
  "нояб.": ["noy.", "Nov"],
  "дек.": ["dek.", "Dec"],
  "Новый год": ["Yangi yil", "New Year"],
  "Международный женский день": [
    "Xalqaro xotin-qizlar kuni",
    "International Women's Day",
  ],
  Навруз: ["Navro'z", "Navruz"],
  "День памяти и почестей": [
    "Xotira va qadrlash kuni",
    "Day of Remembrance and Honor",
  ],
  "День независимости": ["Mustaqillik kuni", "Independence Day"],
  "День учителя": ["O'qituvchilar kuni", "Teachers' Day"],
  "День Конституции": ["Konstitutsiya kuni", "Constitution Day"],
  "Рамазан хайит": ["Ramazon hayiti", "Eid al-Fitr"],
  "Курбан хайит": ["Qurbon hayiti", "Eid al-Adha"],
  Отдых: ["Dam olish", "Day off"],

  // --- новые экраны ---
  "Показывать рейтинг": ["Reytingni ko'rsatish", "Show ranking"],
  Системная: ["Tizim", "System"],
  "Такая же, как на устройстве": ["Qurilmadagi kabi", "Same as on the device"],
  "Новые оценки": ["Yangi baholar", "New grades"],
  "Новые объявления": ["Yangi e'lonlar", "New announcements"],
  "Входы/выходы Маячка": ["Mayak kirish/chiqishlari", "Beacon entries/exits"],
  "Комментарии учителей": ["O'qituvchi izohlari", "Teacher comments"],
  "Новые сообщения": ["Yangi xabarlar", "New messages"],
  "Новости сообществ": ["Hamjamiyat yangiliklari", "Community news"],
  Диагностика: ["Diagnostika", "Diagnostics"],
  "Настройки устройства": ["Qurilma sozlamalari", "Device settings"],
  "Регистрация устройства": [
    "Qurilmani ro'yxatdan o'tkazish",
    "Device registration",
  ],
  "Тестовое уведомление": ["Sinov bildirishnomasi", "Test notification"],
  "Проверить уведомления": [
    "Bildirishnomalarni tekshirish",
    "Check notifications",
  ],
  "Все аккаунты": ["Barcha akkauntlar", "All accounts"],
  "Основной аккаунт": ["Asosiy akkaunt", "Main account"],
  "Код действует": ["Kod amal qiladi", "Code valid for"],
  с: ["s", "s"],
  "Отсканируйте код и войдите в приложение": [
    "Kodni skanerlang va ilovaga kiring",
    "Scan the code and log in to the app",
  ],
  "В мобильном приложении нажмите «Войти по QR-коду».": [
    "Mobil ilovada «QR-kod orqali kirish» tugmasini bosing.",
    "In the mobile app, tap “Log in with QR code”.",
  ],
  "Наведите камеру на QR-код, дождитесь успешной авторизации.": [
    "Kamerani QR-kodga qarating, muvaffaqiyatli avtorizatsiyani kuting.",
    "Point the camera at the QR code and wait for successful login.",
  ],
};

export function tx(s) {
  if (cur === "ru" || typeof s !== "string" || !s) return s;
  const i = cur === "uz" ? 0 : 1;
  const hit = D[s];
  if (hit) return hit[i];
  // «1. Предмет» — сохраняем номер и переводим остальное
  const m = s.match(/^(\d+\.\s*)(.+)$/);
  if (m && D[m[2]]) return m[1] + D[m[2]][i];
  return s;
}
