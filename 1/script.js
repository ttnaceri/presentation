/* =========================================================
   Здоровый образ жизни. Что это?
   СОР-2 · 10 класс · 2026–2027
   Авторы: Нормингиёев Нажотбек, Равшанов МухаммадЮсуф,
           Суюнов Умид, Саидов Сардорбек
   ========================================================= */

// 1. Barcha SVG rasmlar va ikonkalar eng yuqorida turishi kerak!
const svgHeart = `
<svg width="360" height="360" viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="180" cy="180" r="150" fill="#DCFCE7"/>
  <circle cx="180" cy="180" r="115" fill="#FFFFFF"/>
  <path d="M180 265C180 265 95 210 95 155C95 120 130 100 155 115C168 123 180 140 180 140C180 140 192 123 205 115C230 100 265 120 265 155C265 210 180 265 180 265Z" fill="#22C55E"/>
  <path d="M110 155h30l12-25 18 55 16-40 14 30h50" stroke="#14532D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const svgBalance = `
<svg width="340" height="340" viewBox="0 0 340 340" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="170" cy="170" r="140" fill="#DCFCE7"/>
  <rect x="90" y="70" width="160" height="200" rx="18" fill="#FFFFFF"/>
  <circle cx="170" cy="140" r="38" fill="#22C55E"/>
  <path d="M170 125v18M170 154h.01" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
  <rect x="115" y="195" width="110" height="12" rx="6" fill="#14532D" opacity=".8"/>
  <rect x="115" y="220" width="80" height="12" rx="6" fill="#22C55E" opacity=".8"/>
  <rect x="115" y="245" width="95" height="12" rx="6" fill="#14532D" opacity=".4"/>
</svg>`;

const svgRun = `
<svg width="320" height="320" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="160" cy="160" r="130" fill="#DCFCE7"/>
  <circle cx="190" cy="80" r="20" fill="#14532D"/>
  <path d="M180 110l-18 50 28 18 8 50M162 160l-28 28M188 178l34 28" stroke="#14532D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M200 230l-12 18M170 230l-10 18" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/>
  <path d="M100 210c-20-20-20-50 0-70" stroke="#22C55E" stroke-width="6" stroke-linecap="round" opacity=".5"/>
</svg>`;

const svgMoon = `
<svg width="320" height="320" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="160" cy="160" r="130" fill="#DCFCE7"/>
  <path d="M205 95a70 70 0 1 0 0 130 60 60 0 1 1 0-130Z" fill="#22C55E"/>
  <circle cx="120" cy="90" r="5" fill="#14532D" opacity=".5"/>
  <circle cx="90" cy="130" r="4" fill="#14532D" opacity=".4"/>
  <circle cx="230" cy="230" r="5" fill="#14532D" opacity=".4"/>
</svg>`;

const svgNo = `
<svg width="300" height="300" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="150" cy="150" r="120" fill="#DCFCE7"/>
  <circle cx="150" cy="150" r="75" fill="#FFFFFF" stroke="#14532D" stroke-width="8"/>
  <line x1="98" y1="98" x2="202" y2="202" stroke="#EF4444" stroke-width="12" stroke-linecap="round"/>
  <circle cx="150" cy="150" r="75" stroke="#EF4444" stroke-width="12" fill="none"/>
</svg>`;

const icoLeaf = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M5 19c3-4 6-6 9-8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const icoApple = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 7c-2-2-5-2-7 0s-2 6 1 9 6 3 6 3 3 0 6-3 3-7 1-9-5-2-7 0Z" stroke="currentColor" stroke-width="1.8"/><path d="M12 7c0-2 1-4 3-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const icoRun = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="14" cy="4" r="2" stroke="currentColor" stroke-width="1.8"/><path d="M13 8l-3 4 3 2 1 4M10 12l-3 2M16 14l3 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const icoClock = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.8"/><path d="M12 8v4l3 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const icoDrop = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 3s6 6 6 11a6 6 0 1 1-12 0c0-5 6-11 6-11Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
const icoNo = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M6 18 18 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const icoBrush = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M6 20l10-10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M14 6l4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="4" y="18" width="4" height="3" rx="1" stroke="currentColor" stroke-width="1.5"/></svg>`;
const icoShower = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M6 6h12M12 3v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M8 10v2M12 10v3M16 10v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const icoSun = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;

// 2. Endi SLIDES massivini e'lon qilamiz
const SLIDES = [
  {
    html: `
      <div class="hero">
        <div>
          <span class="hero__badge">● СОР-2 · Русский язык · 10 класс</span>
          <h1 class="title hero__title">Здоровый образ жизни.<br><span class="accent">Что это?</span></h1>
          <p class="lead">Здоровый образ жизни — это ежедневный выбор в пользу здоровья: правильное питание, движение, режим, гигиена и отказ от вредных привычек.</p>
          <div class="hero__sor">📘 Контрольная работа СОР-2 · 2026–2027</div>
          <div class="hero__authors">
            <span class="author"><span class="author__ava">Н</span>Нормингиёев Нажотбек</span>
            <span class="author"><span class="author__ava">Р</span>Равшанов МухаммадЮсуф</span>
            <span class="author"><span class="author__ava">С</span>Суюнов Умид</span>
            <span class="author"><span class="author__ava">С</span>Саидов Сардорбек</span>
          </div>
        </div>
        <div class="hero__visual">
          ${svgHeart}
        </div>
      </div>
    `
  },
  {
    html: `
      <div>
        <span class="kicker">План работы</span>
        <h2 class="title">О чём мы расскажем</h2>
        <div class="grid grid--3" style="margin-top:26px">
          <div class="card"><div class="card__icon">${icoLeaf}</div><h3>1. Что такое ЗОЖ</h3><p>Определение, основные принципы и значение для человека.</p></div>
          <div class="card"><div class="card__icon">${icoApple}</div><h3>2. Питание</h3><p>Полезные продукты, пирамида питания, питьевой режим.</p></div>
          <div class="card"><div class="card__icon">${icoRun}</div><h3>3. Движение</h3><p>Физическая активность, спорт и утренняя зарядка.</p></div>
          <div class="card"><div class="card__icon">${icoClock}</div><h3>4. Режим дня</h3><p>Сон, отдых и правильное распределение времени.</p></div>
          <div class="card"><div class="card__icon">${icoDrop}</div><h3>5. Гигиена</h3><p>Личная гигиена и профилактика заболеваний.</p></div>
          <div class="card"><div class="card__icon">${icoNo}</div><h3>6. Вредные привычки</h3><p>Почему важно сказать «нет» курению и алкоголю.</p></div>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="split">
        <div>
          <span class="kicker">Определение</span>
          <h2 class="title">Что такое здоровый образ жизни?</h2>
          <p class="lead"><strong>Здоровый образ жизни (ЗОЖ)</strong> — это система привычек и поведения человека, направленная на сохранение и укрепление здоровья.</p>
          <ul class="checklist">
            <li>Соблюдение режима дня и полноценный сон</li>
            <li>Сбалансированное и регулярное питание</li>
            <li>Регулярная физическая активность</li>
            <li>Личная гигиена и закаливание</li>
            <li>Отказ от вредных привычек</li>
          </ul>
        </div>
        <div class="split__visual">${svgBalance}</div>
      </div>
    `
  },
  {
    html: `
      <div>
        <span class="kicker">Цифры и факты</span>
        <h2 class="title">Здоровье — в наших руках</h2>
        <div class="grid grid--4" style="margin-top:26px">
          <div class="card card--stat"><h3>60%</h3><p>здоровья зависит от образа жизни</p></div>
          <div class="card card--stat"><h3>8 ч</h3><p>рекомендуемый сон подростка</p></div>
          <div class="card card--stat"><h3>30 мин</h3><p>активности в день минимум</p></div>
          <div class="card card--stat"><h3>2 л</h3><p>воды в день рекомендуется</p></div>
        </div>
        <p class="note">По данным Всемирной организации здравоохранения (ВОЗ).</p>
      </div>
    `
  },
  {
    html: `
      <div class="split">
        <div>
          <span class="kicker">Принцип 1</span>
          <h2 class="title">Правильное питание</h2>
          <p class="lead">Питание должно быть разнообразным, регулярным и сбалансированным. Важно есть овощи, фрукты, каши, молочные продукты и рыбу.</p>
          <ul class="checklist">
            <li>Завтрак — обязательный приём пищи</li>
            <li>Меньше сахара, соли и фастфуда</li>
            <li>Пить воду вместо сладких напитков</li>
            <li>Есть 4–5 раз в день небольшими порциями</li>
          </ul>
        </div>
        <div class="split__visual">
          <div class="pyramid">
            <div class="pyr-row">Сладости — минимум</div>
            <div class="pyr-row">Мясо, рыба, молоко</div>
            <div class="pyr-row">Овощи и фрукты</div>
            <div class="pyr-row">Крупы, хлеб, вода</div>
          </div>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="split">
        <div class="split__visual">${svgRun}</div>
        <div>
          <span class="kicker">Принцип 2</span>
          <h2 class="title">Движение — это жизнь</h2>
          <p class="lead">Регулярная физическая активность укрепляет сердце, мышцы и иммунитет, улучшает настроение и помогает учиться.</p>
          <div class="grid grid--2" style="margin-top:22px">
            <div class="card"><h3>Утренняя зарядка</h3><p>10–15 минут каждый день бодрят на весь день.</p></div>
            <div class="card"><h3>Спорт и игры</h3><p>Бег, плавание, футбол, танцы — выбирайте по душе.</p></div>
            <div class="card"><h3>Прогулки</h3><p>Ходьба на свежем воздухе укрепляет здоровье.</p></div>
            <div class="card"><h3>Меньше экрана</h3><p>Заменяйте телефон прогулкой или спортом.</p></div>
          </div>
        </div>
      </div>
    `
  },
  {
    html: `
      <div>
        <span class="kicker">Принцип 3</span>
        <h2 class="title">Режим дня школьника</h2>
        <p class="lead">Правильный распорядок помогает успевать больше, меньше уставать и хорошо учиться.</p>
        <div class="timeline">
          <div class="tl-item"><div class="tl-item__time">07:00</div><div class="tl-item__label">Подъём, зарядка</div></div>
          <div class="tl-item"><div class="tl-item__time">08:00</div><div class="tl-item__label">Завтрак</div></div>
          <div class="tl-item"><div class="tl-item__time">09:00</div><div class="tl-item__label">Уроки</div></div>
          <div class="tl-item"><div class="tl-item__time">16:00</div><div class="tl-item__label">Спорт, прогулка</div></div>
          <div class="tl-item"><div class="tl-item__time">22:00</div><div class="tl-item__label">Сон</div></div>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="split">
        <div>
          <span class="kicker">Принцип 4</span>
          <h2 class="title">Здоровый сон</h2>
          <p class="lead">Сон — время восстановления организма. Подростку необходимо спать <strong>8–9 часов</strong> в сутки.</p>
          <ul class="checklist">
            <li>Ложиться и вставать в одно и то же время</li>
            <li>Не пользоваться телефоном за час до сна</li>
            <li>Проветривать комнату перед сном</li>
            <li>Избегать тяжёлой пищи вечером</li>
          </ul>
        </div>
        <div class="split__visual">${svgMoon}</div>
      </div>
    `
  },
  {
    html: `
      <div>
        <span class="kicker">Принцип 5</span>
        <h2 class="title">Личная гигиена</h2>
        <div class="grid grid--3" style="margin-top:26px">
          <div class="card"><div class="card__icon">${icoDrop}</div><h3>Мыть руки</h3><p>Перед едой и после улицы — обязательно.</p></div>
          <div class="card"><div class="card__icon">${icoBrush}</div><h3>Чистить зубы</h3><p>Два раза в день — утром и вечером.</p></div>
          <div class="card"><div class="card__icon">${icoShower}</div><h3>Душ</h3><p>Ежедневно принимать душ и менять одежду.</p></div>
          <div class="card"><div class="card__icon">${icoSun}</div><h3>Закаливание</h3><p>Свежий воздух, прогулки, обтирание.</p></div>
          <div class="card"><div class="card__icon">${icoLeaf}</div><h3>Чистота</h3><p>Убирать комнату, проветривать помещение.</p></div>
          <div class="card"><div class="card__icon">${icoClock}</div><h3>Режим</h3><p>Соблюдать распорядок дня каждый день.</p></div>
        </div>
      </div>
    `
  },
  {
    html: `
      <div class="split">
        <div class="split__visual">${svgNo}</div>
        <div>
          <span class="kicker">Принцип 6</span>
          <h2 class="title">Скажем «нет» вредным привычкам</h2>
          <p class="lead">Курение, алкоголь и наркотики разрушают здоровье, снижают память и портят отношения с людьми.</p>
          <ul class="checklist">
            <li>Вредные привычки наносят вред всему организму</li>
            <li>Они мешают учёбе и спорту</li>
            <li>Умение сказать «нет» — признак силы</li>
            <li>Лучшая альтернатива — спорт и творчество</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    html: `
      <div>
        <span class="kicker">Психологическое здоровье</span>
        <h2 class="title">Здоровье — это и хорошее настроение</h2>
        <p class="lead">Психическое здоровье не менее важно, чем физическое. Умение справляться со стрессом, общаться и отдыхать помогает чувствовать себя лучше.</p>
        <div class="grid grid--3" style="margin-top:26px">
          <div class="card"><h3>Общение</h3><p>Поддерживайте друзей и близких, делитесь переживаниями.</p></div>
          <div class="card"><h3>Отдых</h3><p>Находите время для любимых занятий и хобби.</p></div>
          <div class="card"><h3>Позитив</h3><p>Улыбка и добрые мысли укрепляют здоровье.</p></div>
        </div>
      </div>
    `
  },
  {
    html: `
      <div>
        <span class="kicker">Памятка</span>
        <h2 class="title">10 правил здорового образа жизни</h2>
        <div class="grid grid--2" style="margin-top:22px">
          <ul class="checklist" style="margin-top:0">
            <li>Соблюдай режим дня</li>
            <li>Спи не менее 8 часов</li>
            <li>Питайся правильно</li>
            <li>Пей достаточно воды</li>
            <li>Занимайся спортом</li>
          </ul>
          <ul class="checklist" style="margin-top:0">
            <li>Гуляй на свежем воздухе</li>
            <li>Соблюдай гигиену</li>
            <li>Откажись от вредных привычек</li>
            <li>Береги нервную систему</li>
            <li>Верь в себя и будь позитивным</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    html: `
      <div>
        <span class="kicker">Проверь себя</span>
        <h2 class="title">Мини-тест по теме</h2>
        <div class="quiz" id="quiz">
          <div class="quiz-q" data-answer="b">
            <div class="quiz-q__text">1. Сколько часов рекомендуется спать подростку?</div>
            <div class="quiz-opts">
              <button class="quiz-opt" data-opt="a">4–5 часов</button>
              <button class="quiz-opt" data-opt="b">8–9 часов</button>
              <button class="quiz-opt" data-opt="c">12 часов</button>
            </div>
          </div>
          <div class="quiz-q" data-answer="c">
            <div class="quiz-q__text">2. Что относится к здоровому питанию?</div>
            <div class="quiz-opts">
              <button class="quiz-opt" data-opt="a">Фастфуд каждый день</button>
              <button class="quiz-opt" data-opt="b">Много сладких напитков</button>
              <button class="quiz-opt" data-opt="c">Овощи, фрукты, каши</button>
            </div>
          </div>
          <div class="quiz-q" data-answer="a">
            <div class="quiz-q__text">3. Что такое ЗОЖ?</div>
            <div class="quiz-opts">
              <button class="quiz-opt" data-opt="a">Система привычек для укрепления здоровья</button>
              <button class="quiz-opt" data-opt="b">Только занятия спортом</button>
              <button class="quiz-opt" data-opt="c">Только правильное питание</button>
            </div>
          </div>
        </div>
        <div class="quiz-result" id="quizResult"></div>
      </div>
    `,
    onMount: initQuiz
  },
  {
    html: `
      <div>
        <span class="kicker">Выводы</span>
        <h2 class="title">Почему важен здоровый образ жизни?</h2>
        <div class="grid grid--2" style="margin-top:26px">
          <div class="card"><h3>Крепкое здоровье</h3><p>ЗОЖ снижает риск болезней и укрепляет иммунитет.</p></div>
          <div class="card"><h3>Хорошая учёба</h3><p>Здоровый человек лучше учится и запоминает информацию.</p></div>
          <div class="card"><h3>Отличное настроение</h3><p>Спорт и правильное питание улучшают самочувствие.</p></div>
          <div class="card"><h3>Долгая активная жизнь</h3><p>Полезные привычки сохраняют здоровье на долгие годы.</p></div>
        </div>
        <p class="note">Здоровье — это главная ценность человека. Берегите его с молодости!</p>
      </div>
    `
  },
  {
    html: `
      <div class="final">
        <span class="kicker">СОР-2 · 10 класс · 2026–2027</span>
        <h2 class="title">Спасибо за внимание!</h2>
        <p class="lead" style="max-width:52ch;margin:0 auto">Будьте здоровы и выбирайте здоровый образ жизни каждый день.</p>
        <div class="final__authors">
          <span class="author"><span class="author__ava">Н</span>Нормингиёев Нажотбек</span>
          <span class="author"><span class="author__ava">Р</span>Равшанов МухаммадЮсуф</span>
          <span class="author"><span class="author__ava">С</span>Суюнов Умид</span>
          <span class="author"><span class="author__ava">С</span>Саидов Сардорбек</span>
        </div>
        <div class="hero__sor" style="margin-top:10px">📘 Контрольная работа СОР-2 · Русский язык</div>
      </div>
    `
  }
];

// 3. Qolgan boshqaruv kodlari
const stage = document.getElementById('stage');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const btnFs = document.getElementById('btnFs');
const progressBar = document.getElementById('progressBar');
const pageCurrent = document.getElementById('pageCurrent');
const pageTotal = document.getElementById('pageTotal');
const zoneLeft = document.getElementById('zoneLeft');
const zoneRight = document.getElementById('zoneRight');

let current = 0;
const total = SLIDES.length;

pageTotal.textContent = String(total).padStart(2, '0');

function pad(n) { return String(n).padStart(2, '0'); }

function renderSlide(index, direction) {
  const oldSlides = stage.querySelectorAll('.slide');
  oldSlides.forEach(s => {
    s.classList.remove('is-active');
    s.classList.add('is-prev');
    setTimeout(() => s.remove(), 500);
  });

  const slide = document.createElement('div');
  slide.className = 'slide';
  if (direction === 'prev') {
    slide.style.transform = 'translateX(-60px) scale(0.985)';
  }
  const inner = document.createElement('div');
  inner.className = 'slide__inner';
  inner.innerHTML = SLIDES[index].html;
  slide.appendChild(inner);
  stage.appendChild(slide);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      slide.classList.add('is-active');
      slide.style.transform = '';
    });
  });

  if (typeof SLIDES[index].onMount === 'function') {
    SLIDES[index].onMount();
  }
}

function updateUI() {
  pageCurrent.textContent = pad(current + 1);
  progressBar.style.width = ((current + 1) / total * 100) + '%';
  btnPrev.disabled = current === 0;
  btnNext.disabled = current === total - 1;
  zoneLeft.classList.toggle('is-blocked', current === 0);
  zoneRight.classList.toggle('is-blocked', current === total - 1);
}

function goTo(index, direction) {
  if (index < 0 || index >= total || index === current) return;
  const dir = direction || (index > current ? 'next' : 'prev');
  current = index;
  renderSlide(current, dir);
  updateUI();
}

function next() {
  if (current < total - 1) goTo(current + 1, 'next');
}

function prev() {
  if (current > 0) goTo(current - 1, 'prev');
}

function initQuiz() {
  const quiz = document.getElementById('quiz');
  const result = document.getElementById('quizResult');
  if (!quiz) return;
  let answered = 0;
  let correct = 0;

  quiz.querySelectorAll('.quiz-q').forEach(q => {
    const answer = q.dataset.answer;
    q.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (q.dataset.done) return;
        q.dataset.done = '1';
        const opt = btn.dataset.opt;
        answered++;

        if (opt === answer) {
          btn.classList.add('is-correct');
          correct++;
        } else {
          btn.classList.add('is-wrong');
          q.querySelector(`.quiz-opt[data-opt="${answer}"]`).classList.add('is-correct');
        }

        if (answered === quiz.querySelectorAll('.quiz-q').length) {
          result.textContent = `Результат: ${correct} из ${answered} правильных ответов. Молодец!`;
        }
      });
    });
  });
}

function isInteractiveTarget(target) {
  return target.closest('button, a, input, textarea, select, .quiz-opt, .card, .author, .tl-item, .pyr-row');
}

zoneLeft.addEventListener('click', (e) => {
  if (isInteractiveTarget(e.target)) return;
  prev();
});
zoneRight.addEventListener('click', (e) => {
  if (isInteractiveTarget(e.target)) return;
  next();
});

btnPrev.addEventListener('click', (e) => { e.stopPropagation(); prev(); });
btnNext.addEventListener('click', (e) => { e.stopPropagation(); next(); });

btnFs.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleFullscreen();
});

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen();
  }
}

document.addEventListener('keydown', (e) => {
  switch (e.key) {
    case 'ArrowLeft': prev(); break;
    case 'ArrowRight': case ' ': next(); e.preventDefault(); break;
    case 'Home': goTo(0, 'prev'); break;
    case 'End': goTo(total - 1, 'next'); break;
    case 'f': case 'F': toggleFullscreen(); break;
    case 'Escape': if (document.fullscreenElement) document.exitFullscreen(); break;
  }
});

let touchStartX = 0;
let touchStartY = 0;
let touchMoved = false;

document.addEventListener('touchstart', (e) => {
  if (isInteractiveTarget(e.target)) return;
  touchStartX = e.changedTouches[0].screenX;
  touchStartY = e.changedTouches[0].screenY;
  touchMoved = false;
}, { passive: true });

document.addEventListener('touchmove', () => { touchMoved = true; }, { passive: true });

document.addEventListener('touchend', (e) => {
  if (isInteractiveTarget(e.target)) return;
  if (!touchMoved) return;
  const dx = e.changedTouches[0].screenX - touchStartX;
  const dy = e.changedTouches[0].screenY - touchStartY;
  if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
  if (dx > 0) prev(); else next();
}, { passive: true });

renderSlide(0, 'next');
updateUI();