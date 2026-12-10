/* Каталог Apple: категорії, моделі, порівняння.
   Ціни — мінімальні, знайдені на jabko.ua 10.12.2026. Характеристики — з карток товарів jabko.ua,
   доповнення з apple.com/ua позначено в полі notes / src. */
window.DB = window.DB || {};
(function (DB) {
  const PHONE_SPECS = [
    { k: 'chip', label: 'Процесор' },
    { k: 'display', label: 'Дисплей', better: 'high' },
    { k: 'hz', label: 'Частота оновлення', better: 'high' },
    { k: 'res', label: 'Роздільна здатність' },
    { k: 'ram', label: 'Оперативна пам’ять', better: 'high' },
    { k: 'storage', label: 'Пам’ять (варіанти)' },
    { k: 'camera', label: 'Основні камери' },
    { k: 'zoom', label: 'Оптичний зум' },
    { k: 'front', label: 'Фронтальна камера', better: 'high' },
    { k: 'battery', label: 'Автономність', better: 'high' },
    { k: 'mah', label: 'Акумулятор', better: 'high' },
    { k: 'charge', label: 'Зарядка', better: 'high' },
    { k: 'weight', label: 'Вага', better: 'low' },
    { k: 'thick', label: 'Товщина', better: 'low' },
    { k: 'body', label: 'Корпус' },
    { k: 'bio', label: 'Біометрія' },
    { k: 'sim', label: 'SIM' },
    { k: 'ip', label: 'Захист' },
    { k: 'extra', label: 'Особливості' },
  ];

  DB.specLabels = { port: 'Роз’єми', pencil: 'Стилус', kbd: 'Клавіатура', size: 'Розмір', case: 'Кейс', anc: 'Шумозаглушення', type: 'Тип', sensors: 'Датчики', compat: 'Сумісність', glass: 'Скло', net: 'Зв’язок', os: 'Система' };

  DB.categories = [
    {
      id: 'iphone', name: 'iPhone', group: 'Apple', icon: 'phone', aka: 'айфон смартфон apple',
      desc: 'Лінійки 2024–2026: iPhone 16, 17, Air, 17 Pro, 18 Pro і складаний iPhone Duo.',
      specs: PHONE_SPECS, key: ['chip', 'display', 'camera'], quizKeys: ['chip', 'display', 'battery', 'weight', 'ram'], flashKeys: ['chip', 'display', 'hz', 'camera', 'battery', 'body'],
      intro: `<h3 style="margin-top:0">Як орієнтуватися в лінійці iPhone</h3>
        <ul>
          <li><b>Базовий iPhone (16, 17)</b> — найкращий баланс ціни. З iPhone 17 базова модель отримала 120 Гц ProMotion, 256 ГБ на старті та фронтальну камеру 18 Мп Center Stage.</li>
          <li><b>iPhone Air</b> — найтонший (5,64 мм) і легкий (165 г), титановий корпус, одна камера 48 Мп, лише eSIM. Для тих, хто цінує дизайн і легкість більше за камеру та батарею.</li>
          <li><b>Pro / Pro Max</b> — три камери 48 Мп з телефото, найпотужніший чип, найбільша автономність у Pro Max, сканер LiDAR.</li>
          <li><b>iPhone Duo</b> — перший складаний iPhone: внутрішній екран 7,6", зовнішній 5,4", титан, Touch ID замість Face ID, лише eSIM.</li>
        </ul>
        <h4>Що означає позначка «(e-Sim)» у назві на сайті</h4>
        <p>Це версії без лотка для фізичної SIM-картки (переважно для ринку США). Працюють лише з eSIM. Перед продажем обов’язково перевір, що оператор клієнта видає eSIM (Київстар, lifecell і Vodafone в Україні підтримують eSIM). Ціна eSIM-версій на jabko.ua зазвичай інша, ніж у версій з фізичною SIM.</p>
        <h4>Головні питання до клієнта</h4>
        <ul><li>Що зараз за телефон і що в ньому не влаштовує?</li><li>Наскільки важлива камера (діти, подорожі, відео)?</li><li>Скільки часу проводить у телефоні — чи доживає батарея до вечора?</li><li>Який бюджет і чи розглядає оплату частинами?</li><li>Скільки фото/відео зберігає — 256 ГБ вистачить?</li></ul>
        <div class="callout info"><strong>Пам’ять у 2026</strong>Усі актуальні iPhone 17/18 стартують з 256 ГБ. iPhone 16 — ще з 128 ГБ: для клієнта, який багато знімає відео, це аргумент доплатити.</div>`,
    },
    {
      id: 'ipad', name: 'iPad', group: 'Apple', icon: 'tablet', aka: 'айпад планшет',
      desc: 'iPad (A16), iPad mini, iPad Air (M4) та iPad Pro (M5): для навчання, малювання, роботи.',
      specs: [
        { k: 'chip', label: 'Процесор' }, { k: 'display', label: 'Дисплей' }, { k: 'hz', label: 'Частота оновлення', better: 'high' }, { k: 'res', label: 'Роздільна здатність' },
        { k: 'ram', label: 'Оперативна пам’ять', better: 'high' }, { k: 'storage', label: 'Пам’ять (старт)' }, { k: 'bio', label: 'Біометрія' }, { k: 'port', label: 'Роз’єм' },
        { k: 'pencil', label: 'Apple Pencil' }, { k: 'kbd', label: 'Клавіатура' }, { k: 'battery', label: 'Автономність' }, { k: 'weight', label: 'Вага', better: 'low' }, { k: 'thick', label: 'Товщина', better: 'low' }, { k: 'extra', label: 'Особливості' },
      ],
      key: ['chip', 'display', 'pencil'], quizKeys: ['chip', 'display', 'ram', 'bio'], flashKeys: ['chip', 'display', 'hz', 'bio', 'pencil'],
      intro: `<h3 style="margin-top:0">Чотири iPad — чотири сценарії</h3>
        <ul>
          <li><b>iPad (A16)</b> — навчання, YouTube, серіали, нотатки. Найдешевший вхід в екосистему.</li>
          <li><b>iPad mini</b> — компактний (8,3–8,5"), для читання, подорожей, пілотів, лікарів, як «записник».</li>
          <li><b>iPad Air (M4)</b> — «золота середина»: чип рівня Mac, підтримка Apple Pencil Pro, Magic Keyboard. Для студентів, дизайнерів-початківців.</li>
          <li><b>iPad Pro (M5)</b> — Ultra Retina XDR (tandem OLED) 120 Гц, Face ID, Thunderbolt. Для професійного малювання, монтажу, тих, хто хоче замінити ноутбук.</li>
        </ul>
        <h4>Найчастіша помилка — несумісний стилус</h4>
        <p>Перед продажем Apple Pencil завжди перевіряй модель iPad (див. розділ <a href="#/cat/pencil">Apple Pencil</a>). Базовий iPad (A16) <b>не підтримує</b> Apple Pencil Pro та Apple Pencil 2.</p>
        <h4>Wi-Fi чи Wi-Fi + LTE (Cellular)?</h4>
        <p>Версія з LTE має eSIM/SIM і працює з мобільним інтернетом без телефона. Підходить для поїздок і роботи поза Wi-Fi. Wi-Fi версію можна підключати до точки доступу з iPhone.</p>`,
    },
    {
      id: 'mac', name: 'MacBook та Mac', group: 'Apple', icon: 'laptop', aka: 'макбук мак ноутбук apple imac',
      desc: 'MacBook Neo, MacBook Air (M5), MacBook Pro (M5 / M5 Pro / M5 Max) та iMac (M4).',
      specs: [
        { k: 'chip', label: 'Чип' }, { k: 'cpu', label: 'Ядра CPU / GPU' }, { k: 'ram', label: 'Пам’ять (RAM)', better: 'high' }, { k: 'storage', label: 'SSD (старт)', better: 'high' },
        { k: 'display', label: 'Дисплей' }, { k: 'hz', label: 'Частота оновлення', better: 'high' }, { k: 'res', label: 'Роздільна здатність' }, { k: 'port', label: 'Роз’єми' },
        { k: 'battery', label: 'Автономність', better: 'high' }, { k: 'weight', label: 'Вага', better: 'low' }, { k: 'extra', label: 'Особливості' },
      ],
      key: ['chip', 'ram', 'display'], quizKeys: ['chip', 'ram', 'battery', 'weight', 'port'], flashKeys: ['chip', 'cpu', 'ram', 'display', 'port', 'battery'],
      intro: `<h3 style="margin-top:0">Як вибрати Mac за 30 секунд</h3>
        <ul>
          <li><b>MacBook Neo</b> — найдоступніший MacBook на чипі A18 Pro (як в iPhone), 8 ГБ RAM, 2 × USB-C. Навчання, документи, браузер, фільми.</li>
          <li><b>MacBook Air (M5)</b> — тихий (без вентилятора), легкий, 16 ГБ RAM з коробки, до 18 год роботи. Найпопулярніший вибір для роботи та навчання.</li>
          <li><b>MacBook Pro 14 (M5)</b> — екран Liquid Retina XDR 120 Гц, HDMI і SD-карта, до 24 год. Для фото, монтажу, програмування.</li>
          <li><b>MacBook Pro з M5 Pro / M5 Max</b> — для важкого відео, 3D, ML, великих проєктів; Thunderbolt 5.</li>
          <li><b>iMac (M4)</b> — моноблок 24" 4.5K для дому й офісу: монітор, камера, динаміки — все в одному.</li>
        </ul>
        <div class="callout info"><strong>Пам’ять важливіша за ядра</strong>RAM і SSD у Mac не можна розширити після покупки. Якщо клієнт вагається між 16 і 24 ГБ та планує користуватися 4–5 років — радь більше пам’яті.</div>
        <div class="callout"><strong>Новинка на apple.com/ua</strong>Apple вже показала MacBook Pro 14" на чипі M6. На момент збору даних (10.12.2026) у каталозі jabko.ua його ще не було — стеж за появою.</div>`,
    },
    {
      id: 'watch', name: 'Apple Watch', group: 'Apple', icon: 'watch', aka: 'епл вотч годинник',
      desc: 'SE 3, Series 11/12 та Ultra 3/4: здоров’я, спорт, безпека.',
      specs: [
        { k: 'chip', label: 'Чип' }, { k: 'size', label: 'Розміри корпусу' }, { k: 'display', label: 'Дисплей' }, { k: 'body', label: 'Корпус' }, { k: 'glass', label: 'Скло' },
        { k: 'battery', label: 'Автономність', better: 'high' }, { k: 'sensors', label: 'Здоров’я' }, { k: 'net', label: 'Зв’язок' }, { k: 'ip', label: 'Захист' }, { k: 'extra', label: 'Особливості' },
      ],
      key: ['chip', 'size', 'battery'], quizKeys: ['chip', 'battery', 'size', 'glass'], flashKeys: ['chip', 'size', 'battery', 'glass', 'sensors'],
      intro: `<h3 style="margin-top:0">Три рівні Apple Watch</h3>
        <ul>
          <li><b>SE 3</b> — базовий: сповіщення, тренування, пульс, виявлення падінь, Apple Pay. Немає ЕКГ і вимірювання кисню.</li>
          <li><b>Series 11 / 12</b> — повний набір здоров’я (ЕКГ, кисень у крові, температура, сповіщення про гіпертонію*), до 24 год.</li>
          <li><b>Ultra 3 / 4</b> — 49 мм, титан, сапфірове скло, найяскравіший екран і найдовша автономність (Ultra 4 — до 50 год за карткою jabko.ua). Для спорту, гір, дайвінгу, походів.</li>
        </ul>
        <div class="callout warn"><strong>Сумісність</strong>Apple Watch працюють <b>лише з iPhone</b>. Власникам Android — Samsung Galaxy Watch, Google Pixel Watch або Garmin.</div>
        <p class="small muted">* Доступність окремих функцій здоров’я залежить від регіону та версії watchOS — перевіряй на apple.com/ua.</p>
        <h4>GPS чи GPS + LTE (Cellular)?</h4>
        <p>LTE-версія має eSIM: дзвінки, повідомлення, музика без iPhone поруч (пробіжка без телефона). Потрібна підтримка послуги в оператора.</p>
        <h4>Розмір корпусу</h4><p>Менший (40/42 мм) — для тонкого зап’ястя, більший (44/46/49 мм) — більший екран і трохи довша батарея. Дай клієнту приміряти обидва.</p>`,
    },
    {
      id: 'airpods', name: 'AirPods', group: 'Apple', icon: 'buds', aka: 'аірподс навушники',
      desc: 'AirPods 4, AirPods 5, AirPods Pro 2/3 та AirPods Max: від простих вкладишів до накладних.',
      specs: [
        { k: 'type', label: 'Тип' }, { k: 'chip', label: 'Чип' }, { k: 'anc', label: 'Шумозаглушення' }, { k: 'battery', label: 'Робота від заряду', better: 'high' },
        { k: 'case', label: 'Кейс / зарядка' }, { k: 'weight', label: 'Вага', better: 'low' }, { k: 'ip', label: 'Захист' }, { k: 'extra', label: 'Особливості' },
      ],
      key: ['type', 'anc', 'battery'], quizKeys: ['type', 'battery', 'chip'], flashKeys: ['type', 'chip', 'anc', 'battery', 'case'],
      intro: `<h3 style="margin-top:0">Вкладиші, внутрішньоканальні чи накладні?</h3>
        <ul>
          <li><b>Вкладиші (AirPods 4/5)</b> — без силіконових амбушур, не тиснуть у вусі. Шумозаглушення є у версіях ANC, але воно слабше, ніж у Pro, бо вухо не закрите повністю.</li>
          <li><b>Внутрішньоканальні (AirPods Pro)</b> — з амбушурами, найкраща ізоляція: метро, літак, офіс. Мають функції здоров’я слуху.</li>
          <li><b>Накладні (AirPods Max)</b> — повнорозмірні, найкращий звук і комфорт для дому, офісу, перельотів.</li>
        </ul>
        <div class="callout info"><strong>Чому AirPods краще з iPhone</strong>Автоматичне перемикання між iPhone, iPad і Mac, підключення в один дотик, просторове аудіо з відстеженням голови, пошук через «Локатор». З Android працюють як звичайні Bluetooth-навушники — без більшості фішок.</div>`,
    },
    {
      id: 'pencil', name: 'Apple Pencil', group: 'Apple', icon: 'pencil', aka: 'стилус пенсил',
      desc: 'Apple Pencil Pro та Apple Pencil (USB-C): хто з яким iPad працює.',
      specs: [{ k: 'pressure', label: 'Чутливість до натиску' }, { k: 'charge', label: 'Заряджання / під’єднання' }, { k: 'extra', label: 'Функції' }, { k: 'compat', label: 'Сумісність' }, { k: 'size', label: 'Розмір / вага' }],
      key: ['pressure', 'charge'], quizKeys: ['pressure', 'charge'], flashKeys: ['pressure', 'charge', 'compat'],
      intro: `<h3 style="margin-top:0">Шпаргалка сумісності</h3>
        <div class="table-wrap"><table><thead><tr><th>Стилус</th><th>Сумісні iPad (основні)</th></tr></thead><tbody>
          <tr><td><b>Apple Pencil Pro</b></td><td>iPad Pro (M4, M5), iPad Air (M2, M3, M4), iPad mini (A17 Pro) і новіші. Точну модель звіряй у картці товару.</td></tr>
          <tr><td><b>Apple Pencil (USB-C)</b></td><td>Усі iPad з роз’ємом USB-C: iPad (10-го покоління, A16), iPad Air (4-го покоління і новіші), iPad mini (6, 7), iPad Pro (з USB-C).</td></tr>
          <tr><td>Apple Pencil 2 <span class="badge">попереднє покоління</span></td><td>iPad Pro 11" (1–4 покоління), iPad Pro 12,9" (3–6), iPad Air 4/5, iPad mini 6. <b>Не працює</b> з iPad Pro M4/M5 та iPad Air M2+.</td></tr>
          <tr><td>Apple Pencil 1 <span class="badge">попереднє покоління</span></td><td>Старі iPad з Lightning і iPad 10/A16 (через перехідник USB-C).</td></tr>
        </tbody></table></div>
        <div class="callout warn"><strong>Правило</strong>Спочатку питай «який у вас iPad?» і лише потім пропонуй стилус. Неправильний стилус — найчастіша причина повернень у цій категорії.</div>`,
    },
    {
      id: 'appleacc', name: 'Аксесуари Apple', group: 'Apple', icon: 'plug', aka: 'аксесуари клавіатура airtag magic mouse',
      desc: 'Клавіатури для iPad, Magic Mouse/Trackpad/Keyboard, AirTag, HomeView.',
      specs: [{ k: 'type', label: 'Тип' }, { k: 'compat', label: 'Сумісність' }, { k: 'port', label: 'Заряджання / роз’єм' }, { k: 'extra', label: 'Особливості' }],
      key: ['type', 'compat'], quizKeys: [], flashKeys: ['type', 'compat', 'extra'],
      intro: `<h3 style="margin-top:0">Що пропонувати до чого</h3>
        <ul>
          <li><b>iPhone</b>: чохол і захисне скло (одразу при покупці), блок живлення USB-C (у коробці його немає), MagSafe-зарядка, AirTag на ключі.</li>
          <li><b>iPad</b>: Apple Pencil потрібного типу, клавіатура (Magic Keyboard / Folio), чохол.</li>
          <li><b>Mac</b>: Magic Mouse або Trackpad, хаб/перехідник (для MacBook Neo та Air — особливо), чохол, зовнішній SSD.</li>
          <li><b>Apple Watch</b>: додатковий ремінець, захисне скло/кейс, док-станція.</li>
        </ul>
        <div class="callout info"><strong>Комплектація</strong>У коробці iPhone є лише кабель USB-C — блоку живлення немає. Це природний момент запропонувати адаптер на 20 Вт і більше або MagSafe-зарядку.</div>`,
    },
  ];

  const M = [];
  /* ---------------- iPhone ---------------- */
  M.push(
    {
      id: 'iphone-18-pro-max', cat: 'iphone', name: 'iPhone 18 Pro Max', gen: 'iPhone 18 · 2026', year: 2026, isNew: true, price: 77499, src: 'jabko',
      tagline: 'Найбільший екран і найдовша автономність серед iPhone',
      specs: { chip: 'A20 Pro', display: '6,9" OLED Super Retina XDR', hz: '120 Гц ProMotion', res: '2868 × 1320', ram: '12 ГБ', storage: '256 ГБ / 512 ГБ / 1 ТБ / 2 ТБ', camera: '48 + 48 + 48 Мп (основна, ширококутна, телефото)', front: '18 Мп Center Stage', battery: 'до 43 год відео', charge: 'до 60 Вт (дріт), бездротова', weight: '249 г', thick: '8,75 мм', body: 'алюміній + скло, Ceramic Shield', bio: 'Face ID', sim: 'nano-SIM + eSIM (є eSIM-only версії)', ip: 'IP68', extra: 'Сканер LiDAR, інтегрований AI (Apple Intelligence)' },
      pros: ['Найдовша автономність у лінійці', 'Три камери 48 Мп, основна зі змінною діафрагмою (за apple.com/ua)', 'Найбільший екран для відео та ігор'],
      cons: ['Найважчий iPhone (249 г)', 'Великий для однієї руки'],
      forWhom: 'Тим, хто багато знімає, дивиться відео, грає і хоче, щоб батареї вистачало на півтора дня.',
      pitch: 'Це iPhone, якому не потрібна зарядка вдень: найбільший екран, найдовша батарея і три камери по 48 Мп — з телефото можна знімати здалеку без втрати якості.',
      notes: 'За apple.com/ua основна камера Fusion 48 Мп має змінну діафрагму (ƒ/1.48–ƒ/4.0), а дротова зарядка дає ≈50% за ≈15 хв. Кольори: бордовий (Burgundy), сріблястий, чорний та ін.',
      terms: ['ram', 'promotion', 'oled', 'ip-rating', 'fast-charge', 'esim', 'telephoto', 'lidar'],
    },
    {
      id: 'iphone-18-pro', cat: 'iphone', name: 'iPhone 18 Pro', gen: 'iPhone 18 · 2026', year: 2026, isNew: true, price: 71199, src: 'jabko',
      tagline: 'Pro-камери та A20 Pro у компактному корпусі 6,3"',
      specs: { chip: 'A20 Pro', display: '6,3" OLED Super Retina XDR', hz: '120 Гц ProMotion', res: '2622 × 1206', ram: '12 ГБ', storage: '256 ГБ / 512 ГБ / 1 ТБ / 2 ТБ', camera: '48 + 48 + 48 Мп (основна, ширококутна, телефото)', front: '18 Мп Center Stage', battery: 'до 36 год відео', charge: 'до 60 Вт (дріт), бездротова', weight: '211 г', thick: '8,75 мм', body: 'алюміній + скло, Ceramic Shield', bio: 'Face ID', sim: 'nano-SIM + eSIM (є eSIM-only версії)', ip: 'IP68', extra: 'Сканер LiDAR, інтегрований AI' },
      pros: ['Усі Pro-камери в компактному розмірі', 'Найновіший чип A20 Pro', 'Швидка зарядка до 60 Вт'],
      cons: ['Батарея менша, ніж у Pro Max', 'Помітно дорожчий за iPhone 17 Pro'],
      forWhom: 'Тим, хто хоче найкращу камеру, але не хоче великий телефон.',
      pitch: 'Усе найкраще з Pro Max — камери, чип, швидкість — але телефон зручно тримати однією рукою.',
      terms: ['ram', 'promotion', 'chip', 'telephoto', 'lidar', 'fast-charge'],
    },
    {
      id: 'iphone-duo', cat: 'iphone', name: 'iPhone Duo', gen: 'iPhone 18 · 2026', year: 2026, isNew: true, price: 123299, badge: 'Складаний', src: 'jabko',
      tagline: 'Перший складаний iPhone: смартфон і міні-планшет в одному',
      specs: { chip: 'A20 Pro', display: '7,6" внутрішній + 5,4" зовнішній, OLED', hz: '120 Гц', res: '1878 × 2670 / 1398 × 2034', ram: '12 ГБ', storage: '256 ГБ / 512 ГБ / 1 ТБ / 2 ТБ', camera: '48 + 48 Мп (основна, ширококутна)', front: '12 Мп (під дисплеєм)', battery: 'до 31 год відео (внутр. екран), до 44 год (зовн.)', charge: '40–60 Вт (за карткою jabko.ua), бездротова', body: 'титан, Ceramic Shield', bio: 'Touch ID (відбиток пальця)', sim: 'лише eSIM', ip: 'IP68', extra: 'Складний корпус, нанотекстурне покриття внутрішнього екрана (за apple.com/ua)' },
      pros: ['Великий екран для роботи, читання, відео', 'Титановий корпус', 'Дві камери 48 Мп'],
      cons: ['Найдорожчий iPhone', 'Лише eSIM', 'Немає телефото та Face ID'],
      forWhom: 'Підприємцям і тим, хто хоче замінити телефон + планшет одним пристроєм; фанатам новинок.',
      pitch: 'Розгорнули — і у вас екран 7,6" для таблиць, книжок і фільмів; склали — звичайний iPhone у кишені.',
      notes: 'Розблокування — Touch ID (сканер відбитка), а не Face ID. Кольори: «Біла зоря» (Star White) та «Нічне небо» (Night Sky).',
      terms: ['esim', 'oled', 'chip', 'touch-id'],
    },
    {
      id: 'iphone-17-pro-max', cat: 'iphone', name: 'iPhone 17 Pro Max', gen: 'iPhone 17 · 2025', year: 2025, price: 61499, src: 'jabko',
      tagline: 'Флагман 2025 року з рекордною на той час автономністю',
      specs: { chip: 'A19 Pro', display: '6,9" OLED Super Retina XDR', hz: '120 Гц ProMotion', res: '2868 × 1320', ram: '12 ГБ', storage: '256 ГБ / 512 ГБ / 1 ТБ / 2 ТБ', camera: '48 + 48 + 48 Мп', zoom: 'телефото 4× (до 8× оптичної якості)', front: '18 Мп Center Stage', battery: 'до 39 год відео', charge: 'до 40 Вт (дріт), MagSafe', weight: '233 г', thick: '8,75 мм', body: 'алюмінієвий уніборі, Ceramic Shield', bio: 'Face ID', sim: 'nano-SIM + eSIM', ip: 'IP68', extra: 'LiDAR, випарна камера охолодження, кнопка Camera Control' },
      pros: ['Дуже довга автономність', 'Відмінна камера з телефото', 'Дешевший за 18 Pro Max'],
      cons: ['Важкий', 'Попередній чип (A19 Pro)'],
      forWhom: 'Тим, хто хоче великий Pro iPhone, але економить порівняно з 18 Pro Max.',
      pitch: 'Майже флагманський досвід 18 Pro Max, але помітно дешевше: та сама система з трьох камер по 48 Мп і батарея на весь день.',
      terms: ['promotion', 'telephoto', 'camera-control', 'lidar'],
    },
    {
      id: 'iphone-17-pro', cat: 'iphone', name: 'iPhone 17 Pro', gen: 'iPhone 17 · 2025', year: 2025, price: 56599, src: 'jabko',
      tagline: 'Компактний Pro 2025 року за розумну ціну',
      specs: { chip: 'A19 Pro', display: '6,3" OLED Super Retina XDR', hz: '120 Гц ProMotion', res: '2622 × 1206', ram: '12 ГБ', storage: '256 ГБ / 512 ГБ / 1 ТБ', camera: '48 + 48 + 48 Мп', zoom: 'телефото 4× (до 8× оптичної якості)', front: '18 Мп Center Stage', battery: 'до 33 год відео', charge: 'до 40 Вт (дріт), MagSafe', weight: '206 г', thick: '8,75 мм', body: 'алюмінієвий уніборі, Ceramic Shield', bio: 'Face ID', sim: 'nano-SIM + eSIM', ip: 'IP68', extra: 'LiDAR, кнопка Camera Control' },
      pros: ['Pro-камера за ціною нижчою, ніж 18 Pro', 'Зручний розмір'],
      cons: ['Батарея скромніша за Pro Max'],
      forWhom: 'Тим, кому потрібна телефото-камера і Pro-функції в компактному корпусі.',
      pitch: 'Якщо фото важливі, а 18 Pro виходить за бюджет — 17 Pro дає ту саму ідею трьох камер по 48 Мп на тисячі гривень дешевше.',
      terms: ['promotion', 'telephoto', 'camera-control'],
    },
    {
      id: 'iphone-air', cat: 'iphone', name: 'iPhone Air', aka: 'iPhone 17 Air', gen: 'iPhone 17 · 2025', year: 2025, price: 45699, src: 'jabko',
      tagline: 'Найтонший iPhone — 5,64 мм і 165 г',
      specs: { chip: 'A19 Pro', display: '6,5" OLED Super Retina XDR', hz: '120 Гц ProMotion', res: '2736 × 1260', ram: '12 ГБ', storage: '256 ГБ / 512 ГБ / 1 ТБ', camera: '48 Мп (одна камера)', front: '18 Мп Center Stage', battery: 'до 27 год відео', charge: '20 Вт (за карткою jabko.ua), MagSafe', weight: '165 г', thick: '5,64 мм', body: 'титан, Ceramic Shield', bio: 'Face ID', sim: 'лише eSIM', ip: 'IP68', extra: 'Найтонший і найлегший iPhone' },
      pros: ['Неймовірно тонкий і легкий', 'Великий екран 6,5" з 120 Гц', 'Титан і чип A19 Pro'],
      cons: ['Одна камера (немає ширококутної і телефото)', 'Найменша автономність у лінійці', 'Лише eSIM'],
      forWhom: 'Тим, для кого важливі дизайн, легкість і великий екран, а камера потрібна «для життя», не для професійної зйомки.',
      pitch: 'Ви забудете, що він у кишені: 165 грамів, 5,6 мм, але великий екран 6,5" і швидкий чип Pro-рівня.',
      notes: 'Чесно попереджай про одну камеру та батарею: для активного дня може знадобитися павербанк (у Apple є MagSafe-акумулятор для Air).',
      terms: ['esim', 'promotion', 'chip'],
    },
    {
      id: 'iphone-17', cat: 'iphone', name: 'iPhone 17', gen: 'iPhone 17 · 2025', year: 2025, price: 43999, badge: 'Хіт', src: 'jabko',
      tagline: 'Базовий iPhone, який отримав 120 Гц і 256 ГБ',
      specs: { chip: 'A19', display: '6,3" OLED Super Retina XDR', hz: '120 Гц ProMotion', res: '2622 × 1206', ram: '8 ГБ', storage: '256 ГБ / 512 ГБ', camera: '48 + 48 Мп (основна, ширококутна)', front: '18 Мп Center Stage', battery: 'до 30 год відео', charge: 'до 40 Вт (дріт), MagSafe', weight: '177 г', thick: '7,95 мм', body: 'алюміній + скло, Ceramic Shield', bio: 'Face ID', sim: 'nano-SIM + eSIM', ip: 'IP68', extra: 'Кнопка Camera Control, кнопка дії' },
      pros: ['120 Гц як у Pro', '256 ГБ на старті', 'Найкраще співвідношення ціни та можливостей'],
      cons: ['Немає телефото', '8 ГБ RAM проти 12 ГБ у Pro/Air'],
      forWhom: 'Більшості покупців: плавний екран, гарна камера, батарея на день, розумна ціна.',
      pitch: 'Це iPhone, у якого немає слабких місць: екран 120 Гц як у Pro, 256 ГБ пам’яті і дві камери по 48 Мп.',
      terms: ['promotion', 'camera-control', 'action-button'],
    },
    {
      id: 'iphone-16', cat: 'iphone', name: 'iPhone 16', gen: 'iPhone 16 · 2024', year: 2024, price: 38599, src: 'jabko',
      tagline: 'Найдоступніший новий iPhone з Dynamic Island',
      specs: { chip: 'A18', display: '6,1" OLED Super Retina XDR', hz: '60 Гц', res: '2556 × 1179', ram: '8 ГБ', storage: '128 ГБ / 256 ГБ / 512 ГБ', camera: '48 + 12 Мп (основна, ширококутна)', front: '12 Мп', battery: 'до 22 год відео', charge: 'до 30 Вт (дріт), MagSafe', weight: '170 г', thick: '7,8 мм', body: 'алюміній + скло', bio: 'Face ID', sim: 'nano-SIM + eSIM', ip: 'IP68', extra: 'Dynamic Island, кнопка Camera Control, кнопка дії' },
      pros: ['Найнижча ціна серед нових', 'Компактний 6,1"'],
      cons: ['Екран 60 Гц', 'Старт з 128 ГБ', 'Помітно менша автономність, ніж у 17'],
      forWhom: 'Тим, хто хоче новий iPhone за мінімальний бюджет і не знімає багато відео.',
      pitch: 'Новий iPhone з гарантією, чипом A18 і камерою 48 Мп — за найменшу ціну в лінійці.',
      notes: 'Різниця з iPhone 17 близько 5 тис. грн, а 17 дає 120 Гц, 256 ГБ і +8 год відео. Часто доплата виправдана — покажи клієнту.',
      terms: ['dynamic-island', 'camera-control', 'hz'],
    },
  );

  /* ---------------- iPad ---------------- */
  M.push(
    {
      id: 'ipad-11-a16', cat: 'ipad', name: 'iPad 11 (A16)', gen: 'iPad', year: 2025, price: 21499, src: 'jabko',
      tagline: 'Найдоступніший iPad для навчання та розваг',
      specs: { chip: 'A16', display: '11" Liquid Retina', hz: '60 Гц', res: '2360 × 1640', ram: '6 ГБ', storage: '128 / 256 / 512 ГБ', bio: 'Touch ID (у верхній кнопці)', port: 'USB-C', pencil: 'Apple Pencil (USB-C), Apple Pencil 1 (через перехідник)', kbd: 'Magic Keyboard Folio', battery: 'до 10 год', weight: '477 г', thick: '7 мм', extra: 'Камери 12 Мп (фронтальна — у горизонтальному положенні)' },
      pros: ['Найнижча ціна', 'Великий екран 11"', 'Достатньо для навчання'],
      cons: ['Не підтримує Apple Pencil Pro', '60 Гц, неламінований екран'],
      forWhom: 'Школярам, студентам, для фільмів і серіалів, як сімейний планшет.',
      pitch: 'Повноцінний iPad 11" для навчання і відео за найнижчу ціну в лінійці.',
      terms: ['touch-id', 'usb-c', 'liquid-retina'],
    },
    {
      id: 'ipad-mini-8', cat: 'ipad', name: 'iPad mini 8', gen: 'iPad mini', year: 2026, isNew: true, price: 43499, src: 'jabko',
      tagline: 'Компактний iPad тепер з OLED-екраном і A20 Pro',
      specs: { chip: 'A20 Pro', display: '8,5" OLED', hz: '60 Гц (за карткою jabko.ua)', res: '2316 × 1512', ram: '8 ГБ', storage: '128 / 256 ГБ…', bio: 'Touch ID', port: 'USB-C', pencil: 'Apple Pencil Pro, Apple Pencil (USB-C) — звір у картці', battery: 'до 10 год', weight: '255 г', thick: '5,4 мм', extra: 'Варіант з нанотекстурним склом' },
      pros: ['OLED-екран', 'Дуже легкий — 255 г', 'Чип як в iPhone 18 Pro'],
      cons: ['Дорожчий за iPad mini 7 і базовий iPad'],
      forWhom: 'Для читання, подорожей, роботи «на ходу», пілотам і лікарям, тим, хто любить компактність.',
      pitch: 'Планшет, який поміщається в кишеню куртки, але з OLED-екраном і потужністю флагманського iPhone.',
      terms: ['oled', 'touch-id', 'nano-texture'],
    },
    {
      id: 'ipad-mini-7', cat: 'ipad', name: 'iPad mini 7 (A17 Pro)', gen: 'iPad mini', year: 2024, price: 27999, src: 'jabko',
      tagline: 'Компактний 8,3" iPad з підтримкою Apple Pencil Pro',
      specs: { chip: 'A17 Pro', display: '8,3" Liquid Retina', hz: '60 Гц', storage: '128 / 256 / 512 ГБ', bio: 'Touch ID', port: 'USB-C', pencil: 'Apple Pencil Pro, Apple Pencil (USB-C)', battery: 'до 10 год', extra: 'Wi-Fi або Wi-Fi + LTE' },
      pros: ['Значно дешевший за mini 8', 'Підтримує Apple Pencil Pro'],
      cons: ['LCD замість OLED', 'Попередній чип'],
      forWhom: 'Тим, хто хоче компактний iPad і економить.',
      pitch: 'Той самий зручний формат mini з підтримкою Apple Pencil Pro — на ~15 тис. грн дешевше за новинку.',
      terms: ['liquid-retina', 'touch-id'],
    },
    {
      id: 'ipad-air-11-m4', cat: 'ipad', name: 'iPad Air 11 (M4)', gen: 'iPad Air', year: 2026, isNew: true, price: 35499, src: 'jabko',
      tagline: 'Чип M4 і підтримка Apple Pencil Pro за ціною середнього класу',
      specs: { chip: 'M4 (8 ядер CPU)', display: '11" Liquid Retina', hz: '60 Гц', res: '2360 × 1640', ram: '12 ГБ', storage: '128 / 256 / 512 ГБ / 1 ТБ', bio: 'Touch ID', port: 'USB-C', pencil: 'Apple Pencil Pro, Apple Pencil (USB-C)', kbd: 'Magic Keyboard для iPad Air', battery: 'до 10 год', weight: '464 г', thick: '6,1 мм', extra: 'Wi-Fi або Wi-Fi + LTE' },
      pros: ['Потужність рівня MacBook', 'Підтримка Pencil Pro і Magic Keyboard', '12 ГБ RAM'],
      cons: ['Екран 60 Гц, а не 120 Гц як у Pro', 'Немає Face ID'],
      forWhom: 'Студентам, дизайнерам-початківцям, тим, хто хоче iPad на роки вперед.',
      pitch: 'Чип M4 як у комп’ютерів Mac, 12 ГБ пам’яті і підтримка Apple Pencil Pro — цього вистачить на 5+ років.',
      terms: ['chip', 'ram', 'touch-id', 'apple-silicon'],
    },
    {
      id: 'ipad-air-13-m4', cat: 'ipad', name: 'iPad Air 13 (M4)', gen: 'iPad Air', year: 2026, isNew: true, price: 41799, src: 'jabko',
      tagline: 'Великий екран 13" для малювання і багатозадачності',
      specs: { chip: 'M4 (8 ядер CPU)', display: '13" Liquid Retina', hz: '60 Гц', ram: '12 ГБ', storage: '128 / 256 ГБ …', bio: 'Touch ID', port: 'USB-C', pencil: 'Apple Pencil Pro, Apple Pencil (USB-C)', kbd: 'Magic Keyboard для iPad Air 13', battery: 'до 10 год' },
      pros: ['Великий робочий простір', 'Дешевше за iPad Pro 13'], cons: ['Важчий і менш портативний, ніж 11"'],
      forWhom: 'Художникам, студентам-архітекторам, для двох вікон поруч.',
      pitch: 'Як аркуш А4 — для малювання і роботи в двох застосунках одночасно.',
      terms: ['chip', 'touch-id'],
    },
    {
      id: 'ipad-pro-11-m5', cat: 'ipad', name: 'iPad Pro 11 (M5)', gen: 'iPad Pro', year: 2025, price: 57399, src: 'jabko',
      tagline: 'Найкращий екран і найпотужніший чип в iPad',
      specs: { chip: 'M5 (9 ядер CPU у 256/512 ГБ)', display: '11" Ultra Retina XDR (tandem OLED)', hz: '120 Гц ProMotion', res: '2420 × 1668', ram: '12 ГБ (256/512 ГБ)', storage: '256 ГБ / 512 ГБ / 1 ТБ / 2 ТБ', bio: 'Face ID', port: 'Thunderbolt / USB 4', pencil: 'Apple Pencil Pro, Apple Pencil (USB-C)', kbd: 'Magic Keyboard для iPad Pro', battery: 'до 10 год', weight: '444 г', thick: '5,3 мм', extra: 'LiDAR, нанотекстурне скло у версіях 1–2 ТБ' },
      pros: ['Tandem OLED 120 Гц', 'Thunderbolt для швидкої передачі файлів', 'Face ID'],
      cons: ['Висока ціна', 'Потенціал розкривається лише у проф. задачах'],
      forWhom: 'Ілюстраторам, відеомонтажерам, фотографам і тим, хто хоче замінити ноутбук.',
      pitch: 'Найкращий екран, який Apple ставить у планшет: справжній чорний, 120 Гц і яскравість для HDR. Плюс M5 — це вже рівень MacBook Pro.',
      notes: 'Конфігурації 1–2 ТБ мають більше ядер і більше RAM (на сайті Apple — 16 ГБ) та опцію нанотекстурного скла.',
      terms: ['tandem-oled', 'promotion', 'thunderbolt', 'face-id', 'nano-texture'],
    },
    {
      id: 'ipad-pro-13-m5', cat: 'ipad', name: 'iPad Pro 13 (M5)', gen: 'iPad Pro', year: 2025, price: 66799, src: 'jabko',
      tagline: 'Максимальний iPad: 13" Ultra Retina XDR',
      specs: { chip: 'M5', display: '13" Ultra Retina XDR (tandem OLED)', hz: '120 Гц ProMotion', storage: '256 ГБ / 512 ГБ / 1 ТБ / 2 ТБ', bio: 'Face ID', port: 'Thunderbolt / USB 4', pencil: 'Apple Pencil Pro, Apple Pencil (USB-C)', kbd: 'Magic Keyboard для iPad Pro 13', battery: 'до 10 год' },
      pros: ['Найбільший і найкращий екран iPad'], cons: ['Найдорожчий iPad'],
      forWhom: 'Професіоналам, які малюють і монтують на iPad щодня.',
      pitch: 'Полотно 13" з tandem OLED — максимум для творчості.',
      terms: ['tandem-oled', 'thunderbolt'],
    },
  );

  /* ---------------- Mac ---------------- */
  M.push(
    {
      id: 'macbook-neo', cat: 'mac', name: 'MacBook Neo', gen: 'MacBook Neo · 2026', year: 2026, isNew: true, price: 35099, src: 'jabko',
      tagline: 'Найдоступніший MacBook на чипі A18 Pro',
      specs: { chip: 'A18 Pro', cpu: '6 CPU / 5 GPU', ram: '8 ГБ', storage: '256 ГБ / 512 ГБ', display: '13" Liquid Retina', hz: '60 Гц', res: '2408 × 1506', port: '2 × USB-C, 3,5 мм', battery: 'до 16 год', weight: '1,23 кг', extra: 'Кольори: Indigo, Silver, Blush, Citrus' },
      pros: ['Найнижча ціна входу в macOS', 'Легкий, яскраві кольори', 'До 16 год роботи'],
      cons: ['8 ГБ RAM — лише для простих задач', 'Лише 2 порти USB-C, немає MagSafe'],
      forWhom: 'Школярам, студентам, для документів, браузера, онлайн-навчання, фільмів.',
      pitch: 'Справжній MacBook з macOS і всіма зв’язками з iPhone — за ціною хорошого Windows-ноутбука.',
      notes: 'Якщо клієнт планує фото/відеомонтаж, програмування чи «на 5 років» — веди до MacBook Air M5 з 16 ГБ.',
      terms: ['ram', 'apple-silicon', 'usb-c'],
    },
    {
      id: 'macbook-air-13-m5', cat: 'mac', name: 'MacBook Air 13 (M5)', gen: 'MacBook Air · 2026', year: 2026, isNew: true, price: 68199, badge: 'Хіт', src: 'jabko',
      tagline: 'Тихий, легкий, 16 ГБ і до 18 годин роботи',
      specs: { chip: 'M5', cpu: '10 CPU / 8 GPU (базова), 10 / 10', ram: '16 ГБ (опції 24 / 32 ГБ)', storage: '512 ГБ / 1 ТБ / 2 ТБ', display: '13,6" Liquid Retina', hz: '60 Гц', res: '2560 × 1664', port: '2 × Thunderbolt 4, MagSafe 3, 3,5 мм', battery: 'до 18 год', weight: '1,24 кг', extra: 'Без вентилятора (абсолютно тихий), Wi-Fi 7 (за apple.com/ua)' },
      pros: ['Найкращий ноутбук для більшості', '16 ГБ RAM і 512 ГБ SSD з коробки', 'Безшумний'],
      cons: ['Екран 60 Гц', 'При тривалому важкому навантаженні знижує частоти (немає вентилятора)'],
      forWhom: 'Студентам, офісу, фрілансерам, легкому фото- та відеомонтажу.',
      pitch: 'Ноутбук, про який забуваєш: не шумить, не гріється, працює цілий день і важить 1,24 кг.',
      terms: ['apple-silicon', 'thunderbolt', 'magsafe', 'ram', 'ssd'],
    },
    {
      id: 'macbook-air-15-m5', cat: 'mac', name: 'MacBook Air 15 (M5)', gen: 'MacBook Air · 2026', year: 2026, isNew: true, price: 77999, src: 'jabko',
      tagline: 'Великий екран 15" у тонкому корпусі',
      specs: { chip: 'M5', cpu: '10 CPU / 10 GPU', ram: '16 ГБ (опції 24 / 32 ГБ)', storage: '512 ГБ / 1 ТБ', display: '15,3" Liquid Retina', hz: '60 Гц', port: '2 × Thunderbolt 4, MagSafe 3, 3,5 мм', battery: 'до 18 год', extra: 'Без вентилятора, шість динаміків (за apple.com)' },
      pros: ['Великий екран без ваги MacBook Pro', '10-ядерна графіка в базі'], cons: ['Менш портативний, ніж 13"'],
      forWhom: 'Тим, хто працює з таблицями, двома вікнами, дивиться фільми і хоче великий екран.',
      pitch: 'Простір 15-дюймового екрана, але все ще тонкий і тихий MacBook Air.',
      terms: ['apple-silicon', 'magsafe'],
    },
    {
      id: 'macbook-pro-14-m5', cat: 'mac', name: 'MacBook Pro 14 (M5)', gen: 'MacBook Pro', year: 2025, price: 90999, src: 'jabko',
      tagline: 'XDR-екран 120 Гц, HDMI, SD і до 24 годин',
      specs: { chip: 'M5', cpu: '10 CPU / 10 GPU', ram: '16 ГБ (опції 24 / 32 ГБ)', storage: '512 ГБ / 1 ТБ', display: '14,2" Liquid Retina XDR (mini-LED)', hz: '120 Гц ProMotion', res: '3024 × 1964', port: '3 × Thunderbolt 4, HDMI, SDXC, MagSafe 3, 3,5 мм', battery: 'до 24 год', weight: '1,55 кг', extra: 'Активне охолодження, опція нанотекстурного екрана' },
      pros: ['Найкращий екран серед MacBook', 'Багато портів', 'Тримає навантаження завдяки вентилятору'],
      cons: ['Важчий і дорожчий за Air'],
      forWhom: 'Фотографам, відеографам, програмістам, тим, кому потрібні HDMI і SD.',
      pitch: 'Екран для роботи з кольором і HDR, порти без перехідників і автономність на два робочі дні.',
      terms: ['mini-led', 'promotion', 'thunderbolt', 'hdr', 'nano-texture'],
    },
    {
      id: 'macbook-pro-16-m5pro', cat: 'mac', name: 'MacBook Pro 16 (M5 Pro)', gen: 'MacBook Pro', year: 2026, isNew: true, price: 135999, src: 'jabko',
      tagline: 'Робоча станція: M5 Pro, 16" і Thunderbolt 5',
      specs: { chip: 'M5 Pro', cpu: '18 CPU / 20 GPU', ram: '24 ГБ (опція 48 ГБ)', storage: '1 ТБ / 2 ТБ', display: '16,2" Liquid Retina XDR', hz: '120 Гц ProMotion', res: '3456 × 2234', port: '3 × Thunderbolt 5, HDMI, SDXC, MagSafe 3, 3,5 мм', battery: 'до 24 год', weight: '2,14 кг', extra: 'Є версії з M5 Max (до 40 ядер GPU) від ~186 тис. грн' },
      pros: ['Максимальна продуктивність', 'Великий XDR-екран', 'Thunderbolt 5'], cons: ['Вага 2,14 кг', 'Висока ціна'],
      forWhom: 'Монтаж 4K/8K, 3D, кольорокорекція, розробка, машинне навчання.',
      pitch: 'Для тих, у кого час — це гроші: рендер і експорт у рази швидше, ніж на Air.',
      terms: ['thunderbolt', 'mini-led', 'apple-silicon'],
    },
    {
      id: 'imac-m4', cat: 'mac', name: 'iMac 24 (M4)', gen: 'iMac', year: 2024, price: 67999, src: 'jabko',
      tagline: 'Моноблок 4.5K у семи кольорах',
      specs: { chip: 'M4', cpu: '8 CPU / 8 GPU (база), 10 / 10', ram: '16 ГБ (опція 24 ГБ)', storage: '256 ГБ / 512 ГБ', display: '24" Retina 4.5K', port: 'Thunderbolt / USB-C (кількість залежить від конфігурації)', extra: 'Вбудовані камера Center Stage 12 Мп і динаміки, кольори корпусу' },
      pros: ['Усе в одному — мінімум дротів', 'Чудовий екран 4.5K'], cons: ['Не портативний', 'Базова версія має менше портів'],
      forWhom: 'Для дому, сім’ї, ресепшену, офісу, домашнього навчання.',
      pitch: 'Поставили, підключили один кабель живлення — і у вас комп’ютер, монітор 4.5K, камера та динаміки.',
      terms: ['apple-silicon', 'retina'],
    },
  );

  /* ---------------- Apple Watch ---------------- */
  M.push(
    {
      id: 'watch-ultra-4', cat: 'watch', name: 'Apple Watch Ultra 4', gen: 'Ultra', year: 2026, isNew: true, price: 43999, src: 'jabko',
      tagline: 'Найвитриваліший Apple Watch — до 50 год роботи',
      specs: { chip: 'S11', size: '49 мм', display: 'OLED 422 × 514', body: 'титан', glass: 'сапфірове', battery: 'до 50 год', sensors: 'пульс, ЕКГ, кисень, температура, цикл', net: 'GPS + LTE (eSIM)', ip: 'IP6X, водозахист для дайвінгу', extra: 'Кнопка дії, сирена' },
      pros: ['Найдовша автономність', 'Міцний титан і сапфір', 'LTE в усіх версіях'], cons: ['Великий для тонкого зап’ястя', 'Дорогий'],
      forWhom: 'Бігунам на довгі дистанції, туристам, дайверам, тим, хто ненавидить щоденну зарядку.',
      pitch: 'Годинник, який витримає марафон, гори і море — і проживе два дні без зарядки.',
      terms: ['ip-rating', 'esim', 'sapphire'],
    },
    {
      id: 'watch-s12', cat: 'watch', name: 'Apple Watch Series 12', gen: 'Series', year: 2026, isNew: true, price: 20799, src: 'jabko',
      tagline: 'Новий чип S11 та яскравий Always-On екран',
      specs: { chip: 'S11', size: '42 / 46 мм', display: 'OLED Always-On (до 2000 ніт за apple.com/ua)', body: 'алюміній (є кераміка)', battery: 'до 24 год (38 год в енергозбереженні)', sensors: 'пульс, кисень, температура, ВСР', net: 'GPS або GPS + LTE', ip: 'IP6X + водозахист', extra: 'Siri з AI (за apple.com/ua)' },
      pros: ['Найновіший чип', 'Повний набір функцій здоров’я'], cons: ['Автономність як у S11'],
      forWhom: 'Більшості власників iPhone: здоров’я, спорт, сповіщення, оплата.',
      pitch: 'Ваш персональний лікар і тренер на зап’ясті, який завжди показує час і сповіщення.',
      terms: ['always-on', 'esim', 'ip-rating'],
    },
    {
      id: 'watch-ultra-3', cat: 'watch', name: 'Apple Watch Ultra 3', gen: 'Ultra', year: 2025, price: 31999, src: 'jabko',
      tagline: 'Ultra 2025 року помітно дешевше за Ultra 4',
      specs: { chip: 'S10', size: '49 мм', display: 'OLED 422 × 514, широкий кут огляду', body: 'титан', glass: 'сапфірове', battery: 'до 42 год', sensors: 'пульс, ЕКГ, кисень, температура, глибиномір', net: 'GPS + LTE', ip: 'IP6X, водозахист для дайвінгу', extra: 'Сповіщення про гіпертонію*' },
      pros: ['Майже всі можливості Ultra 4', 'Економія ~12 тис. грн'], cons: ['На 8 год менше автономності, ніж Ultra 4'],
      forWhom: 'Тим, хто хоче Ultra, але економить.', pitch: 'Ultra без переплати за новинку.',
      terms: ['sapphire', 'esim'],
    },
    {
      id: 'watch-s11', cat: 'watch', name: 'Apple Watch Series 11', gen: 'Series', year: 2025, price: 16599, src: 'jabko',
      tagline: 'Повний набір здоров’я за меншу ціну',
      specs: { chip: 'S10', size: '42 / 46 мм', display: 'OLED Always-On', body: 'алюміній', glass: 'Ion-X', battery: 'до 24 год', sensors: 'пульс, ЕКГ, кисень, температура', net: 'GPS або GPS + LTE', ip: 'IP6X + водозахист', extra: 'Сповіщення про гіпертонію*, переклад у реальному часі' },
      pros: ['Дешевше за S12 на ~4 тис. грн', 'Та ж автономність'], cons: ['Попередній чип'],
      forWhom: 'Тим, хто хоче повний функціонал здоров’я і не женеться за новинкою.', pitch: 'Усе важливе для здоров’я — дешевше, ніж у новинки.',
      terms: ['always-on'],
    },
    {
      id: 'watch-se3', cat: 'watch', name: 'Apple Watch SE 3', gen: 'SE', year: 2025, price: 12499, src: 'jabko',
      tagline: 'Перший Apple Watch за доступну ціну',
      specs: { chip: 'S10', size: '40 / 44 мм', display: 'OLED Always-On', body: 'алюміній', glass: 'Ion-X', battery: 'до 18 год', sensors: 'пульс, температура (без ЕКГ та кисню)', net: 'GPS', ip: '5 ATM', extra: 'Виявлення падінь і аварій, SOS, Apple Pay' },
      pros: ['Найнижча ціна', 'Безпека: падіння, аварії, SOS'], cons: ['Немає ЕКГ і вимірювання кисню', 'Батарея до 18 год'],
      forWhom: 'Дітям (через Family Setup), батькам, тим, хто вперше купує годинник.',
      pitch: 'Сповіщення, тренування, оплата і безпека — усе, що потрібно для першого Apple Watch.',
      terms: ['always-on', 'atm'],
    },
  );

  /* ---------------- AirPods ---------------- */
  M.push(
    {
      id: 'airpods-max-2', cat: 'airpods', name: 'AirPods Max 2', gen: 'AirPods Max', year: 2026, isNew: true, price: 23099, src: 'jabko',
      tagline: 'Повнорозмірні з чипом H2 і кращим шумозаглушенням',
      specs: { type: 'накладні (повнорозмірні)', chip: 'Apple H2', anc: 'так, до 1,5× краще за перші AirPods Max', battery: 'до 20 год', case: 'USB-C, чохол Smart Case', weight: '386 г', extra: 'Адаптивне аудіо, просторове аудіо' },
      pros: ['Найкращий звук і ANC серед AirPods', 'Чип H2 — усі нові функції'], cons: ['Важкі', 'Дорогі'],
      forWhom: 'Для дому, офісу, перельотів, меломанам в екосистемі Apple.',
      pitch: 'Тиша в літаку й офісі та студійний звук з усіма фішками iPhone.',
      terms: ['anc', 'spatial-audio', 'h2'],
    },
    {
      id: 'airpods-max-usbc', cat: 'airpods', name: 'AirPods Max (USB-C, 2024)', gen: 'AirPods Max', year: 2024, price: 19999, src: 'jabko',
      tagline: 'Попереднє покоління Max — дешевше',
      specs: { type: 'накладні', chip: 'Apple H1', anc: 'так', battery: 'до 20 год', case: 'USB-C, Smart Case' },
      pros: ['Преміальний звук дешевше за Max 2'], cons: ['Старий чип H1 — немає частини нових функцій'],
      forWhom: 'Тим, хто хоче Max і економить.', pitch: 'Класичні AirPods Max з USB-C.', terms: ['anc'],
    },
    {
      id: 'airpods-pro-3', cat: 'airpods', name: 'AirPods Pro 3', gen: 'AirPods Pro', year: 2025, price: 12299, badge: 'Хіт', src: 'jabko',
      tagline: 'Найкраще шумозаглушення в маленьких AirPods',
      specs: { type: 'внутрішньоканальні (з амбушурами)', chip: 'Apple H2', anc: 'так, адаптивне', battery: 'до 8 год', case: 'MagSafe, бездротова, USB-C', weight: '≈44 г (комплект)', ip: 'IP57 (за apple.com)', extra: 'Датчик пульсу, живий переклад, функції здоров’я слуху' },
      pros: ['Найкраща ізоляція', 'Пульс під час тренувань', 'Довга автономність'], cons: ['Амбушури підходять не всім'],
      forWhom: 'Для метро, офісу, спорту, перельотів — тим, хто хоче тиші.',
      pitch: 'Вставили — і місто зникло. Плюс пульс на тренуванні та переклад розмови в реальному часі.',
      terms: ['anc', 'h2', 'ip-rating', 'magsafe'],
    },
    {
      id: 'airpods-pro-2', cat: 'airpods', name: 'AirPods Pro 2 (USB-C)', gen: 'AirPods Pro', year: 2023, price: 10299, src: 'jabko',
      tagline: 'Перевірені Pro з H2 і MagSafe-кейсом',
      specs: { type: 'внутрішньоканальні', chip: 'Apple H2', anc: 'так, адаптивне', battery: 'до 6 год', case: 'MagSafe, USB-C, динамік у кейсі' },
      pros: ['Дешевше за Pro 3', 'Чип H2'], cons: ['Менша автономність, немає датчика пульсу'],
      forWhom: 'Тим, хто хоче Pro дешевше.', pitch: 'Pro-шумозаглушення за меншу ціну.', terms: ['anc', 'h2'],
    },
    {
      id: 'airpods-5-anc', cat: 'airpods', name: 'AirPods 5 ANC', gen: 'AirPods', year: 2026, isNew: true, price: 7299, src: 'jabko',
      tagline: 'Вкладиші з шумозаглушенням, ефективнішим за AirPods 4',
      specs: { type: 'вкладиші (без амбушур)', chip: 'Apple H2', anc: 'так, до 1,5× ефективніше за AirPods 4 (apple.com/ua)', battery: 'до 4 год (з ANC)', case: 'USB-C', weight: '32,3 г (комплект)' },
      pros: ['Шумозаглушення без амбушур', 'Ціна нижча за Pro'], cons: ['Ізоляція слабша, ніж у Pro'],
      forWhom: 'Тим, хто не любить «затички», але хоче приглушити шум.', pitch: 'Комфорт вкладишів + шумозаглушення.',
      notes: 'У каталозі jabko.ua є дві версії AirPods 5: «ANC» (MKFW4) та «with Wireless Charging Case» (MKFT4). Різницю в комплектації звіряй у картках товарів перед консультацією.',
      terms: ['anc', 'h2'],
    },
    {
      id: 'airpods-5-wcc', cat: 'airpods', name: 'AirPods 5 (Wireless Charging Case)', gen: 'AirPods', year: 2026, isNew: true, price: 8499, src: 'jabko',
      tagline: 'AirPods 5 з бездротовою зарядкою кейса',
      specs: { type: 'вкладиші', chip: 'Apple H2', anc: 'так (за карткою jabko.ua)', battery: 'до 5 год', case: 'USB-C + бездротова зарядка', weight: '34,7 г (комплект)', extra: 'Ізоляція голосу, персоналізована гучність, адаптивний еквалайзер' },
      pros: ['Бездротова зарядка кейса'], cons: ['Деталі відмінностей від версії ANC — звіряй у картці'],
      forWhom: 'Тим, у кого вже є MagSafe/Qi-зарядка.', pitch: 'Поклали кейс на зарядку — і забули про дроти.', terms: ['qi', 'h2'],
    },
    {
      id: 'airpods-4-anc', cat: 'airpods', name: 'AirPods 4 ANC', gen: 'AirPods', year: 2024, price: 7499, src: 'jabko',
      tagline: 'Перші вкладиші Apple з шумозаглушенням',
      specs: { type: 'вкладиші', chip: 'Apple H2', anc: 'так', battery: 'до 5 год (4 год з ANC)', case: 'USB-C, бездротова, динамік для пошуку' },
      pros: ['ANC без амбушур'], cons: ['На сайті AirPods 5 ANC вже дешевші'],
      forWhom: 'Тим, хто знайшов вигідну ціну.', pitch: 'Вкладиші з тишею.', terms: ['anc'],
    },
    {
      id: 'airpods-4', cat: 'airpods', name: 'AirPods 4', gen: 'AirPods', year: 2024, price: 6399, src: 'jabko',
      tagline: 'Найдоступніші AirPods',
      specs: { type: 'вкладиші', chip: 'Apple H2', anc: 'ні', battery: 'до 5 год', case: 'USB-C' },
      pros: ['Найнижча ціна', 'Чип H2, ізоляція голосу'], cons: ['Без шумозаглушення'],
      forWhom: 'Для дзвінків, подкастів, музики вдома.', pitch: 'Класичні AirPods для щодня.', terms: ['h2'],
    },
  );

  /* ---------------- Apple Pencil ---------------- */
  M.push(
    {
      id: 'pencil-pro', cat: 'pencil', name: 'Apple Pencil Pro', gen: 'Актуальні', year: 2024, price: 5999, src: 'jabko',
      tagline: 'Найфункціональніший стилус: стискання, обертання, вібровідгук',
      specs: { pressure: 'так', charge: 'магнітне кріплення: під’єднання та заряджання на боці iPad', extra: 'Стискання (палітра інструментів), обертання пера, тактильний відгук, подвійний дотик, пошук у «Локаторі»', compat: 'iPad Pro (M4/M5), iPad Air (M2/M3/M4), iPad mini 7 і новіші', size: '166 мм, 19,15 г' },
      pros: ['Найкращий досвід малювання', 'Не загубиться — є в «Локаторі»'], cons: ['Працює лише з новими iPad'],
      forWhom: 'Художникам, дизайнерам, студентам, які пишуть конспекти.', pitch: 'Стиснули — з’явилась палітра; повернули — змінився нахил пензля. Як справжній інструмент.',
      terms: ['pencil-compat'],
    },
    {
      id: 'pencil-usbc', cat: 'pencil', name: 'Apple Pencil (USB-C)', gen: 'Актуальні', year: 2023, price: 5199, src: 'jabko',
      tagline: 'Доступний стилус для нотаток з будь-яким iPad з USB-C',
      specs: { pressure: 'ні', charge: 'кабель USB-C; магнітом кріпиться збоку (без заряджання)', extra: 'Нахил, наведення (на сумісних iPad Pro / Air)', compat: 'Усі iPad з USB-C, включно з iPad (A16)' },
      pros: ['Сумісний з базовим iPad', 'Дешевший'], cons: ['Без чутливості до натиску — для художників не годиться'],
      forWhom: 'Для нотаток, підписів, навчання.', pitch: 'Пишіть конспекти й підписуйте документи прямо на iPad.',
      terms: ['pencil-compat', 'usb-c'],
    },
  );

  /* ---------------- Аксесуари Apple ---------------- */
  M.push(
    { id: 'airtag-2', cat: 'appleacc', name: 'AirTag 2', year: 2026, isNew: true, price: 1699, src: 'jabko', tagline: 'Трекер друге покоління: ключі, сумка, багаж', specs: { type: 'трекер «Локатор»', compat: 'iPhone / iPad з «Локатором»', extra: 'Комплект з 4 шт. — від 5 699 ₴. Перше покоління — від 1 499 ₴.' }, pitch: 'Прикріпіть до ключів чи валізи — і iPhone покаже, де вони, навіть якщо загубились в іншому місті.', forWhom: 'Усім, хто губить ключі, мандрівникам (валіза), власникам велосипедів.', terms: ['find-my'] },
    { id: 'homeview', cat: 'appleacc', name: 'Apple HomeView', year: 2026, isNew: true, price: 0, src: 'jabko', tagline: 'Домашній екран-хаб Apple з камерою та динаміками', specs: { type: 'смарт-дисплей для дому', compat: 'Екосистема Apple, застосунок «Дім»', port: 'USB-C, живлення від мережі', extra: 'Екран 7" 1088 × 1088, чип A18, камера 12 Мп, датчики температури й вологості, версії для стіни (Wall Mounted)' }, notes: 'На момент збору ціна на jabko.ua не вказана (очікується / під замовлення).', forWhom: 'Тим, хто керує розумним домом і хоче центр управління, FaceTime і музику на кухні.', terms: ['smart-home'] },
    { id: 'mk-ipad-pro', cat: 'appleacc', name: 'Magic Keyboard для iPad Pro (M4/M5)', price: 16999, src: 'jabko', tagline: 'Клавіатура з рядком функціональних клавіш і великим трекпадом', specs: { type: 'клавіатура-чохол', compat: 'iPad Pro 11 / 13 (M4, M5) — звір розмір', extra: 'Алюмінієва підставка для долонь, ряд функціональних клавіш' }, forWhom: 'Тим, хто перетворює iPad Pro на ноутбук.' },
    { id: 'mk-ipad-air', cat: 'appleacc', name: 'Magic Keyboard для iPad Air', price: 13399, src: 'jabko', tagline: 'Для iPad Air 11/13 (M2 і новіші)', specs: { type: 'клавіатура-чохол', compat: 'iPad Air 11 / 13 — звір покоління і розмір у картці', extra: 'Трекпад, ряд функціональних клавіш' }, forWhom: 'Студентам з iPad Air.' },
    { id: 'mk-folio', cat: 'appleacc', name: 'Magic Keyboard Folio', price: 11799, src: 'jabko', tagline: 'Двосекційна клавіатура для базового iPad', specs: { type: 'клавіатура + задня панель', compat: 'iPad 10-го покоління та iPad 11 (A16)', extra: 'Знімна клавіатура, підставка з регульованим кутом' }, forWhom: 'Власникам базового iPad для навчання.' },
    { id: 'magic-mouse', cat: 'appleacc', name: 'Magic Mouse (USB-C)', price: 3499, src: 'jabko', specs: { type: 'бездротова миша з сенсорною поверхнею', compat: 'Mac, iPad', port: 'USB-C' }, tagline: 'Жести прокрутки і перемикання', forWhom: 'Власникам iMac та MacBook.' },
    { id: 'magic-trackpad', cat: 'appleacc', name: 'Magic Trackpad (USB-C)', price: 6199, src: 'jabko', specs: { type: 'трекпад Force Touch', compat: 'Mac, iPad', port: 'USB-C' }, tagline: 'Усі жести macOS на столі', forWhom: 'Тим, хто звик до жестів MacBook і працює з монітором.' },
    { id: 'mk-touchid', cat: 'appleacc', name: 'Magic Keyboard з Touch ID (USB-C)', price: 7099, src: 'jabko', specs: { type: 'бездротова клавіатура', compat: 'Touch ID працює лише з Mac на Apple silicon', port: 'USB-C' }, tagline: 'Вхід і оплата відбитком пальця', forWhom: 'Власникам Mac mini, Mac Studio, iMac.' },
  );

  DB.models = (DB.models || []).concat(M);

  DB.comparisons = (DB.comparisons || []).concat([
    {
      id: 'iphone-17-family', cat: 'iphone', title: 'iPhone 17 vs iPhone Air vs 17 Pro vs 17 Pro Max', models: ['iphone-17', 'iphone-air', 'iphone-17-pro', 'iphone-17-pro-max'],
      verdict: 'Усі чотири мають 120 Гц, Face ID, IP68 і 18-Мп фронтальну камеру. Різниця — у камерах, батареї та вазі. iPhone 17 — найкраща ціна; Air — найлегший, але з однією камерою і найслабшою батареєю; Pro — компактний з телефото; Pro Max — максимум батареї та екрана.',
      points: ['Камера: 17 — дві камери 48 Мп; Air — одна; Pro і Pro Max — три з телефото 4×.', 'Батарея (відео): Air 27 год → 17 30 год → 17 Pro 33 год → Pro Max 39 год.', 'Вага: Air 165 г, 17 — 177 г, 17 Pro — 206 г, Pro Max — 233 г.', 'Оперативна пам’ять: 8 ГБ у 17, 12 ГБ у Air і Pro.', 'SIM: Air — лише eSIM, решта — nano-SIM + eSIM (на сайті є й eSIM-only версії).'],
      who: [['iphone-17', 'більшості людей — немає компромісів за розумні гроші'], ['iphone-air', 'естетам і тим, хто ненавидить важкі телефони'], ['iphone-17-pro', 'фото- та відеолюбителям з компактним бюджетом на розмір'], ['iphone-17-pro-max', 'тим, хто не хоче заряджатися вдень і любить великий екран']],
      phrase: 'Якщо коротко: 17 — найкращий за свої гроші, Air — найлегший, Pro — найкраща камера, Pro Max — найдовша батарея. Що з цього вам найважливіше?',
    },
    {
      id: 'iphone-18pro-vs-17pro', cat: 'iphone', title: 'iPhone 18 Pro vs iPhone 17 Pro: чи варто доплачувати?', models: ['iphone-18-pro', 'iphone-17-pro'],
      verdict: 'iPhone 18 Pro отримав новіший чип A20 Pro, швидшу зарядку (до 60 Вт проти 40 Вт), довшу автономність (до 36 год відео проти 33) і, за apple.com/ua, основну камеру зі змінною діафрагмою. Розмір, екран, RAM і система з трьох камер 48 Мп — схожі. Різниця в ціні — близько 15 тис. грн.',
      points: ['Чип: A20 Pro проти A19 Pro — запас швидкодії на роки.', 'Зарядка: до 60 Вт проти 40 Вт.', 'Автономність: +3 год відео.', 'Камера: змінна діафрагма у 18 Pro (більше контролю над розмиттям фону).'],
      who: [['iphone-18-pro', 'тим, хто купує на 4–5 років і хоче найновіше'], ['iphone-17-pro', 'тим, хто хоче Pro-камеру і зекономити']],
      phrase: '17 Pro — розумна економія, 18 Pro — запас на роки і швидша зарядка. Як довго плануєте користуватися телефоном?',
    },
    {
      id: 'iphone-18pro-vs-max', cat: 'iphone', title: 'iPhone 18 Pro vs 18 Pro Max', models: ['iphone-18-pro', 'iphone-18-pro-max'],
      verdict: 'Однакові чип, камери, RAM і пам’ять. Pro Max — це більший екран (6,9" проти 6,3") і помітно більша батарея (до 43 год відео проти 36), але на 38 г важчий.',
      who: [['iphone-18-pro', 'тим, хто цінує компактність'], ['iphone-18-pro-max', 'тим, хто багато дивиться відео й грає, і заряджається рідко']],
      phrase: 'Камера однакова — вибір лише між зручністю в руці та батареєю.',
    },
    {
      id: 'iphone-duo-vs-18pm', cat: 'iphone', title: 'iPhone Duo vs iPhone 18 Pro Max', models: ['iphone-duo', 'iphone-18-pro-max'],
      verdict: 'Duo — про формат: великий складаний екран 7,6" для роботи й читання. 18 Pro Max — про камеру та батарею: телефото, LiDAR, Face ID і до 43 год відео. Duo дорожчий приблизно на 45 тис. грн і має лише eSIM.',
      who: [['iphone-duo', 'тим, хто працює з документами та хоче «два в одному»'], ['iphone-18-pro-max', 'тим, кому важливі камера й автономність']],
      phrase: 'Що для вас важливіше: великий екран для роботи чи найкраща камера?',
    },
    {
      id: 'iphone-16-vs-17', cat: 'iphone', title: 'iPhone 16 vs iPhone 17', models: ['iphone-16', 'iphone-17'],
      verdict: 'За різницю близько 5 тис. грн iPhone 17 дає екран 120 Гц замість 60 Гц, 256 ГБ замість 128 ГБ на старті, другу камеру 48 Мп (ширококутну), фронталку 18 Мп і +8 год відео. Для більшості клієнтів доплата виправдана.',
      points: ['Екран: 120 Гц — плавніша прокрутка.', 'Пам’ять: 256 ГБ на старті.', 'Автономність: 30 год проти 22 год відео.'],
      who: [['iphone-16', 'тим, у кого жорсткий бюджет'], ['iphone-17', 'усім, хто може доплатити ~5 тис. грн']],
      phrase: 'За ціну чохла і скла ви отримуєте вдвічі більше пам’яті, плавніший екран і плюс вісім годин батареї.',
    },
    {
      id: 'mac-entry', cat: 'mac', title: 'MacBook Neo vs MacBook Air M5 vs MacBook Pro 14 M5', models: ['macbook-neo', 'macbook-air-13-m5', 'macbook-pro-14-m5'],
      verdict: 'Neo — вхід у світ Mac для простих задач (8 ГБ RAM, 2 порти). Air M5 — найкращий баланс: 16 ГБ, Thunderbolt, MagSafe, тиша та 18 год. Pro 14 — для професіоналів: екран XDR 120 Гц, HDMI/SD, вентилятор для тривалого навантаження, 24 год.',
      points: ['RAM: 8 → 16 → 16 ГБ (у Pro можна 24/32).', 'Екран: 60 Гц у Neo і Air, 120 Гц XDR у Pro.', 'Порти: Neo — 2 × USB-C; Air — 2 × Thunderbolt + MagSafe; Pro — 3 × Thunderbolt + HDMI + SD + MagSafe.', 'Автономність: 16 → 18 → 24 год.'],
      who: [['macbook-neo', 'школяр, студент, документи і браузер'], ['macbook-air-13-m5', 'більшість офісних і творчих користувачів'], ['macbook-pro-14-m5', 'фото/відео, розробка, робота з кольором']],
      phrase: 'Neo — щоб навчатися, Air — щоб працювати, Pro — щоб заробляти на важких задачах.',
    },
    {
      id: 'air-13-vs-15', cat: 'mac', title: 'MacBook Air 13 vs 15 (M5)', models: ['macbook-air-13-m5', 'macbook-air-15-m5'],
      verdict: 'Однаковий чип M5, однакова пам’ять і автономність. 15" — більший екран і 10-ядерна графіка в базі, але дорожчий приблизно на 10 тис. грн і більший у рюкзаку.',
      who: [['macbook-air-13-m5', 'тим, хто багато носить ноутбук'], ['macbook-air-15-m5', 'тим, хто працює переважно за столом і хоче великий екран']],
    },
    {
      id: 'ipad-lineup', cat: 'ipad', title: 'iPad vs iPad mini vs iPad Air vs iPad Pro', models: ['ipad-11-a16', 'ipad-mini-8', 'ipad-air-11-m4', 'ipad-pro-11-m5'],
      verdict: 'Базовий iPad — для навчання і відео. mini — компактність. Air — потужність M4 і Apple Pencil Pro за помірні гроші. Pro — найкращий екран (tandem OLED 120 Гц), Face ID і Thunderbolt.',
      points: ['Стилус: iPad (A16) — лише Pencil USB-C/1; mini, Air, Pro — Pencil Pro.', 'Екран: лише Pro має 120 Гц.', 'Розблокування: Touch ID у iPad, mini, Air; Face ID у Pro.'],
      who: [['ipad-11-a16', 'навчання, фільми, діти'], ['ipad-mini-8', 'читання, подорожі, робота однією рукою'], ['ipad-air-11-m4', 'студенти, малювання для себе, робота'], ['ipad-pro-11-m5', 'професійне малювання та монтаж']],
      phrase: 'Розкажіть, що будете робити на iPad, — і я скажу, за що не варто переплачувати.',
    },
    {
      id: 'ipad-mini-7-vs-8', cat: 'ipad', title: 'iPad mini 7 vs iPad mini 8', models: ['ipad-mini-7', 'ipad-mini-8'],
      verdict: 'mini 8 отримав OLED-екран 8,5" і чип A20 Pro, він тонший і легший. mini 7 — помітно дешевший і теж підтримує Apple Pencil Pro.',
      who: [['ipad-mini-7', 'економний вибір для читання і нотаток'], ['ipad-mini-8', 'тим, хто хоче найкращий екран і запас потужності']],
    },
    {
      id: 'watch-lineup', cat: 'watch', title: 'Apple Watch SE 3 vs Series 12 vs Ultra 4', models: ['watch-se3', 'watch-s12', 'watch-ultra-4'],
      verdict: 'SE 3 — базові функції та безпека за найменші гроші. Series 12 — повний набір функцій здоров’я і найновіший чип. Ultra 4 — титан, сапфір, 49 мм, LTE і до 50 год роботи.',
      points: ['Здоров’я: ЕКГ і кисень є в Series та Ultra, немає в SE.', 'Автономність: 18 → 24 → 50 год.', 'Матеріали: алюміній → алюміній/кераміка → титан і сапфір.'],
      who: [['watch-se3', 'перший годинник, діти, батьки'], ['watch-s12', 'більшість власників iPhone'], ['watch-ultra-4', 'спорт, походи, рідка зарядка']],
      phrase: 'SE — щоб бути на зв’язку, Series — щоб стежити за здоров’ям, Ultra — щоб не думати про зарядку і подряпини.',
    },
    {
      id: 'watch-11-vs-12', cat: 'watch', title: 'Apple Watch Series 11 vs Series 12', models: ['watch-s11', 'watch-s12'],
      verdict: 'Series 12 має новий чип S11 і, за apple.com/ua, екран до 2000 ніт та Siri з AI. Автономність — однакова (до 24 год). Series 11 дешевший приблизно на 4 тис. грн і має майже той самий набір функцій здоров’я.',
      who: [['watch-s11', 'розумна економія'], ['watch-s12', 'хто хоче новинку і запас на оновлення watchOS']],
    },
    {
      id: 'airpods-lineup', cat: 'airpods', title: 'AirPods 4 ANC vs AirPods 5 ANC vs AirPods Pro 3 vs AirPods Max 2', models: ['airpods-4-anc', 'airpods-5-anc', 'airpods-pro-3', 'airpods-max-2'],
      verdict: 'Вкладиші (AirPods 4/5) — комфорт без «затичок». Pro 3 — найкраща ізоляція в маленькому форматі, пульс і до 8 год. Max 2 — повнорозмірні для дому та перельотів.',
      points: ['Ізоляція: Max 2 ≈ Pro 3 > AirPods 5 ANC > AirPods 4 ANC.', 'Автономність: 4–5 год у вкладишів, 8 год у Pro 3, 20 год у Max 2.'],
      who: [['airpods-5-anc', 'тим, хто не терпить амбушури'], ['airpods-pro-3', 'метро, офіс, спорт'], ['airpods-max-2', 'дім, робота, перельоти']],
      phrase: 'Вам комфортніше, коли навушник просто лежить у вусі, чи коли він повністю відрізає шум?',
    },
    {
      id: 'pencil-pro-vs-usbc', cat: 'pencil', title: 'Apple Pencil Pro vs Apple Pencil (USB-C)', models: ['pencil-pro', 'pencil-usbc'],
      verdict: 'Pencil Pro відчуває силу натиску, заряджається магнітом і має стискання, обертання та вібровідгук — для малювання. Pencil USB-C не відчуває натиску — для нотаток і підписів, зате сумісний з базовим iPad.',
      who: [['pencil-pro', 'малювання, дизайн, iPad Air/Pro/mini'], ['pencil-usbc', 'нотатки, базовий iPad (A16)']],
      phrase: 'Якщо будете малювати — лише Pro: без чутливості до натиску лінія завжди однакової товщини.',
    },
  ]);
})(window.DB);
