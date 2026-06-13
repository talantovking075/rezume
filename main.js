/* ===========================
   SPOTLIGHT EFFECT
   =========================== */
const spotlight = document.getElementById('spotlight');

document.addEventListener('mousemove', (e) => {
  spotlight.style.left = e.clientX + 'px';
  spotlight.style.top  = e.clientY + 'px';
});

/* ===========================
   NAV SCROLL STATE
   =========================== */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

/* ===========================
   TRANSLATIONS
   =========================== */
const translations = {
  uz: {
    nav_about: "Haqimda",
    nav_resume: "Tajriba",
    nav_skills: "Ko'nikmalar",
    nav_contact: "Aloqa",
    nav_available: "Mavjud",

    hero_eyebrow: "// 2010 yildan beri",
    hero_line1: "Men",
    hero_line2: "Kod",
    hero_line3: "orqali",
    hero_line4: "Dunyoni",
    hero_line5: "O'zgartiraman.",
    hero_sub: "15 yoshli dasturchi, frontend ustasi va tizim optimizatori.<br>Yoshligim — cheklov emas, kuchim.",
    hero_cta1: "Bog'lanish",
    hero_cta2: "Tajribam →",

    stat_born: "Tug'ilgan yil",
    stat_exp: "Yil tajriba",
    stat_projects: "Loyihalar",

    resume_label: "// tajriba va ta'lim",
    resume_title1: "Mening",
    resume_title2: "Rezyumem",

    col_work: "ISH_TAJRIBASI",
    col_edu: "TA'LIM",

    job1_title: "Frontend Dasturchi",
    job1_desc: "Freelance loyihalar · React, JavaScript, TailwindCSS",
    job2_title: "Tizim Optimizatori",
    job2_desc: "Windows & Android tizimlarini tezlashtirish va sozlash",
    job3_title: "UI/UX Dizayner",
    job3_desc: "Figma · zamonaviy interfeys va tajriba dizayni",

    edu1_title: "Kiberxavfsizlik",
    edu1_desc: "O'z-o'zini o'qitish · TryHackMe, HackTheBox",
    edu2_title: "Web Dasturlash",
    edu2_desc: "HTML · CSS · JavaScript · React · Git",
    edu3_title: "Maktab Ta'limi",
    edu3_desc: "O'rta maktab · Toshkent, O'zbekiston",

    skills_label: "// imkoniyatlar",
    skills_title1: "Texnik",
    skills_title2: "Ko'nikmalar",
    skills_sub: "15 yoshda bu darajaga yetishim — faqat boshlanish.<br>Har kuni yangi narsa o'rganish mening odatim.",

    skill3: "Tizim Optimizatsiyasi",
    skill4: "Kiberxavfsizlik",

    contact_label: "// aloqa",
    contact_title1: "Birga",
    contact_title2: "Qilamiz!",
    contact_desc: "Yangi loyiha, hamkorlik yoki oddiy salomlashish — xabarlashing, tez javob beraman.",
    label_phone: "TELEFON",
    label_location: "MANZIL",
    location_val: "Toshkent shahar, O'zbekiston",

    testimonial_text: "\"Behruzning ishi juda sifatli. 15 yoshida bunday darajada ishlashi hayratlanarli — natijalar kutganimdan ham yaxshi chiqdi.\"",
    testimonial_role: "Mijoz · Toshkent",
  },

  ru: {
    nav_about: "Обо мне",
    nav_resume: "Опыт",
    nav_skills: "Навыки",
    nav_contact: "Контакты",
    nav_available: "Доступен",

    hero_eyebrow: "// с 2010 года",
    hero_line1: "Я",
    hero_line2: "Кодом",
    hero_line3: "меняю",
    hero_line4: "Мир",
    hero_line5: "",
    hero_sub: "15-летний разработчик, мастер фронтенда и системный оптимизатор.<br>Молодость — не ограничение, а сила.",
    hero_cta1: "Связаться",
    hero_cta2: "Мой опыт →",

    stat_born: "Год рождения",
    stat_exp: "Лет опыта",
    stat_projects: "Проектов",

    resume_label: "// опыт и образование",
    resume_title1: "Моё",
    resume_title2: "Резюме",

    col_work: "ОПЫТ РАБОТЫ",
    col_edu: "ОБРАЗОВАНИЕ",

    job1_title: "Frontend Разработчик",
    job1_desc: "Фриланс проекты · React, JavaScript, TailwindCSS",
    job2_title: "Системный Оптимизатор",
    job2_desc: "Ускорение и настройка Windows & Android",
    job3_title: "UI/UX Дизайнер",
    job3_desc: "Figma · современный интерфейс и UX",

    edu1_title: "Кибербезопасность",
    edu1_desc: "Самообучение · TryHackMe, HackTheBox",
    edu2_title: "Веб-программирование",
    edu2_desc: "HTML · CSS · JavaScript · React · Git",
    edu3_title: "Школьное образование",
    edu3_desc: "Средняя школа · Ташкент, Узбекистан",

    skills_label: "// возможности",
    skills_title1: "Технические",
    skills_title2: "Навыки",
    skills_sub: "Достичь такого уровня в 15 лет — это только начало.<br>Учиться новому каждый день — моя привычка.",

    skill3: "Оптимизация Систем",
    skill4: "Кибербезопасность",

    contact_label: "// контакты",
    contact_title1: "Давай",
    contact_title2: "Сделаем!",
    contact_desc: "Новый проект, сотрудничество или просто привет — пишите, отвечу быстро.",
    label_phone: "ТЕЛЕФОН",
    label_location: "АДРЕС",
    location_val: "г. Ташкент, Узбекистан",

    testimonial_text: "\"Работа Беhrуза очень качественная. В 15 лет работать на таком уровне — удивительно, результат даже лучше ожидаемого.\"",
    testimonial_role: "Клиент · Ташкент",
  },

  en: {
    nav_about: "About",
    nav_resume: "Resume",
    nav_skills: "Skills",
    nav_contact: "Contact",
    nav_available: "Available",

    hero_eyebrow: "// since 2010",
    hero_line1: "I",
    hero_line2: "Code",
    hero_line3: "to",
    hero_line4: "Change",
    hero_line5: "the World.",
    hero_sub: "15-year-old developer, frontend master & system optimizer.<br>Youth is not a limitation — it's power.",
    hero_cta1: "Get in Touch",
    hero_cta2: "My Experience →",

    stat_born: "Birth Year",
    stat_exp: "Years Exp.",
    stat_projects: "Projects",

    resume_label: "// experience & education",
    resume_title1: "My",
    resume_title2: "Resume",

    col_work: "WORK EXPERIENCE",
    col_edu: "EDUCATION",

    job1_title: "Frontend Developer",
    job1_desc: "Freelance Projects · React, JavaScript, TailwindCSS",
    job2_title: "System Optimizer",
    job2_desc: "Speed up & optimize Windows & Android systems",
    job3_title: "UI/UX Designer",
    job3_desc: "Figma · Modern interfaces & user experience",

    edu1_title: "Cybersecurity",
    edu1_desc: "Self-taught · TryHackMe, HackTheBox",
    edu2_title: "Web Development",
    edu2_desc: "HTML · CSS · JavaScript · React · Git",
    edu3_title: "School Education",
    edu3_desc: "Secondary School · Tashkent, Uzbekistan",

    skills_label: "// capabilities",
    skills_title1: "Technical",
    skills_title2: "Skills",
    skills_sub: "Reaching this level at 15 is just the beginning.<br>Learning something new every day is my habit.",

    skill3: "System Optimization",
    skill4: "Cybersecurity",

    contact_label: "// contact",
    contact_title1: "Let's",
    contact_title2: "Build Together!",
    contact_desc: "New project, collaboration or just saying hi — message me, I reply fast.",
    label_phone: "PHONE",
    label_location: "LOCATION",
    location_val: "Tashkent, Uzbekistan",

    testimonial_text: "\"Behruz's work is very high quality. Working at this level at 15 is impressive — the results exceeded my expectations.\"",
    testimonial_role: "Client · Tashkent",
  }
};

/* ===========================
   LANGUAGE SWITCHER
   =========================== */
function setLanguage(lang) {
  document.documentElement.lang = lang;

  // Update all translatable elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = translations[lang][key];
      } else {
        el.innerHTML = translations[lang][key];
      }
    }
  });

  // Update active button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  localStorage.setItem('preferredLang', lang);
}

// Initialize language
function initLanguage() {
  const savedLang = localStorage.getItem('preferredLang') || 'uz';
  setLanguage(savedLang);
}

// Event listeners for language buttons
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    setLanguage(btn.dataset.lang);
  });
});

/* ===========================
   SCROLL REVEAL + OTHER ANIMATIONS (unchanged)
   =========================== */
const revealEls = document.querySelectorAll('.hero-eyebrow, .hero-title, .hero-sub, .hero-cta, .hero-stats, .section-label, .section-title, .skills-sub, .resume-item, .skill-row, .contact-left, .testimonial-card, .col-header, .info-row');

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// Skill bars
const skillBars = document.querySelectorAll('.skill-bar');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const targetW = bar.style.getPropertyValue('--w');
      setTimeout(() => bar.style.width = targetW, 150);
      barObserver.unobserve(bar);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => {
  bar.style.width = '0';
  barObserver.observe(bar);
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Stagger delays
document.querySelectorAll('.resume-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 0.08}s`;
});
document.querySelectorAll('.skill-row').forEach((row, i) => {
  row.style.transitionDelay = `${i * 0.07}s`;
});
document.querySelectorAll('.info-row').forEach((row, i) => {
  row.style.transitionDelay = `${i * 0.1}s`;
});

// Initialize everything
initLanguage();