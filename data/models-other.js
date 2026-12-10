/* Не-Apple категорії: смартфони, ноутбуки, годинники, навушники, консолі, інша електроніка.
   Ціни — мінімальні на jabko.ua (10.12.2026). src: jabko — характеристики з картки товару;
   mfr — з офіційних даних виробника; gen — загальний опис (точні параметри звіряй у картці). */
(function (DB) {
  const phoneSpecs = DB.categories.find((c) => c.id === 'iphone').specs;
  const G = { mobile: 'Смартфони, ноутбуки, годинники', games: 'Ігри', other: 'Інша електроніка' };

  DB.categories.push(
    {
      id: 'android', name: 'Смартфони Android', group: G.mobile, icon: 'android', aka: 'samsung galaxy google pixel xiaomi андроїд',
      desc: 'Samsung Galaxy (S25, Fold7, A-серія), Google Pixel (10a, 10, 11) та Xiaomi.',
      specs: phoneSpecs, key: ['chip', 'display', 'camera'], quizKeys: ['chip', 'mah', 'charge', 'camera'], flashKeys: ['chip', 'display', 'camera', 'mah', 'charge'],
      intro: `<h3 style="margin-top:0">Samsung, Pixel, Xiaomi — у чому сила кожного</h3>
        <ul>
          <li><b>Samsung Galaxy S</b> — флагмани з найкращими AMOLED-екранами, зумом (Ultra — 200 Мп + два телефото) і вбудованим S Pen в Ultra. Galaxy AI, DeX, 7 років оновлень для флагманів.</li>
          <li><b>Samsung Galaxy Z Fold / Flip</b> — складані: Fold — телефон-планшет, Flip — компактна «розкладачка».</li>
          <li><b>Samsung Galaxy A</b> — середній клас: великий екран, батарея 5000 мАг, захист IP67, довга підтримка оновлень.</li>
          <li><b>Google Pixel</b> — «чистий» Android, найшвидші оновлення, сильна обробка фото (нічна зйомка, портрети), розумні AI-функції.</li>
          <li><b>Xiaomi</b> — багато характеристик за свої гроші, камери з Leica у флагманах, дуже швидка зарядка.</li>
        </ul>
        <div class="callout warn"><strong>Google Pixel в Україні</strong>Google офіційно не постачає Pixel в Україну: гарантію надає магазин, а частина функцій (наприклад, окремі AI-можливості) може залежати від регіону. Чесно говори про це клієнту.</div>
        <h4>Як читати характеристики Android</h4>
        <ul><li><b>мАг</b> — ємність батареї. Але автономність залежить і від чипа, і від екрана: 4000 мАг в одному телефоні можуть працювати як 5000 в іншому.</li><li><b>Вт</b> — потужність зарядки. Блок живлення зазвичай треба купувати окремо — пропонуй сумісний (Samsung Super Fast Charging, USB-C PD/PPS).</li><li><b>Мп</b> — не головне. Важливіші розмір сенсора, стабілізація і обробка.</li></ul>`,
    },
    {
      id: 'laptops', name: 'Ноутбуки', group: G.mobile, icon: 'laptop', aka: 'ноутбук lenovo asus acer hp gigabyte ігровий',
      desc: 'Ноутбуки на Windows: для навчання, офісу та ігор — Lenovo, Asus, Acer, HP, Gigabyte, Dell.',
      specs: [{ k: 'type', label: 'Тип' }, { k: 'cpu', label: 'Процесор' }, { k: 'gpu', label: 'Відеокарта' }, { k: 'display', label: 'Екран' }, { k: 'extra', label: 'Особливості' }],
      key: ['type', 'gpu'], quizKeys: [], flashKeys: ['type', 'gpu', 'display'],
      intro: `<h3 style="margin-top:0">Вибір ноутбука за 5 питань</h3>
        <ol>
          <li><b>Для чого?</b> Навчання/офіс → тонкий ноутбук з вбудованою графікою. Ігри, 3D, монтаж → дискретна відеокарта (NVIDIA RTX).</li>
          <li><b>Процесор</b>: Intel Core i5/Ultra 5 або AMD Ryzen 5 — достатньо для більшості; i7/Ryzen 7 — для важких задач. Дивись покоління, а не лише «i5/i7».</li>
          <li><b>Оперативна пам’ять</b>: мінімум 16 ГБ у 2026 році; 8 ГБ — лише для найпростіших задач.</li>
          <li><b>Накопичувач</b>: тільки SSD, від 512 ГБ.</li>
          <li><b>Екран</b>: IPS або OLED, Full HD і вище. Для ігор — 120–165 Гц.</li>
        </ol>
        <h4>Відеокарти RTX простими словами</h4>
        <p>Друга цифра в назві — рівень: RTX 5050 &lt; 5060 &lt; 5070 &lt; 5080. Перші цифри (30, 40, 50) — покоління: RTX 5060 новіша за RTX 3050 і значно потужніша. Для сучасних ігор у Full HD комфортний мінімум — рівень RTX 4060/5060.</p>
        <h4>Ігрові серії</h4>
        <p>Lenovo LOQ / Legion, Asus TUF / ROG, Acer Nitro / Predator, HP Victus / Omen, Gigabyte Gaming / Aorus, Dell Alienware. Перші в кожній парі — доступніші, другі — преміальні.</p>
        <div class="callout info"><strong>MacBook чи Windows?</strong>MacBook — автономність, тиша, екосистема з iPhone, якість екрана і корпусу. Windows — ігри, спеціалізовані програми (бухгалтерія, САПР), більший вибір за ціною.</div>`,
    },
    {
      id: 'wearables', name: 'Смартгодинники та трекери', group: G.mobile, icon: 'watch', aka: 'garmin galaxy watch pixel watch whoop oura кільце фітнес браслет huawei',
      desc: 'Garmin, Samsung Galaxy Watch, Google Pixel Watch, Whoop, Oura Ring, Fitbit Air, Huawei.',
      specs: [{ k: 'type', label: 'Тип' }, { k: 'display', label: 'Екран' }, { k: 'battery', label: 'Автономність' }, { k: 'compat', label: 'Сумісність' }, { k: 'sub', label: 'Підписка' }, { k: 'body', label: 'Корпус' }, { k: 'ip', label: 'Захист' }, { k: 'extra', label: 'Особливості' }],
      key: ['type', 'battery', 'compat'], quizKeys: ['type', 'compat'], flashKeys: ['type', 'battery', 'compat', 'sub'],
      intro: `<h3 style="margin-top:0">Чотири типи носимих пристроїв</h3>
        <ul>
          <li><b>Смартгодинник</b> (Galaxy Watch, Pixel Watch, Apple Watch) — сповіщення, застосунки, оплата, дзвінки; заряджати раз на 1–2 дні.</li>
          <li><b>Спортивний годинник</b> (Garmin) — точний GPS, тренувальні метрики, карти; батарея від тижня до кількох тижнів.</li>
          <li><b>Безекранний трекер</b> (Whoop, Fitbit Air, Garmin CIRQA) — сон, відновлення, навантаження. Нічого не відволікає.</li>
          <li><b>Смарт-кільце</b> (Oura Ring) — сон і відновлення в найнепомітнішому форматі.</li>
        </ul>
        <div class="callout warn"><strong>Сумісність — перше питання</strong>Galaxy Watch і Pixel Watch працюють лише з Android. Apple Watch — лише з iPhone. Garmin, Whoop, Oura, Huawei — і з iPhone, і з Android (у Huawei з iPhone частина функцій обмежена).</div>
        <h4>Підписки</h4><p>Whoop продається разом з членством (на jabko.ua — комплекти на 12 місяців). Oura потребує підписки для повного доступу до аналітики. Garmin працює без обов’язкової підписки (є опційний Garmin Connect+).</p>
        <h4>Garmin: лінійки</h4><ul><li><b>Forerunner</b> — біг і тріатлон.</li><li><b>Fenix / Enduro</b> — преміум-мультиспорт, титан, сапфір, карти, екстремальна автономність.</li><li><b>Instinct</b> — міцні «тактичні», доступні, часто з сонячною підзарядкою.</li><li><b>Venu / Vivoactive</b> — повсякденні з AMOLED: здоров’я + фітнес.</li></ul>
        <h4>Huawei</h4><p>Серії Watch GT (довга автономність, стиль) та Watch Fit (браслет-годинник). На момент збору даних у каталозі jabko.ua моделей Huawei не знайдено — перевір наявність перед консультацією.</p>`,
    },
    {
      id: 'headphones', name: 'Навушники', group: G.mobile, icon: 'buds', aka: 'навушники sony marshall jbl samsung buds beats sennheiser',
      desc: 'Sony, Sennheiser, Marshall, Samsung Galaxy Buds, Beats, Google, Nothing, Xiaomi.',
      specs: [{ k: 'type', label: 'Тип' }, { k: 'anc', label: 'Шумозаглушення' }, { k: 'battery', label: 'Автономність' }, { k: 'extra', label: 'Особливості' }],
      key: ['type', 'anc'], quizKeys: ['type'], flashKeys: ['type', 'anc', 'battery', 'extra'],
      intro: `<h3 style="margin-top:0">Як підібрати навушники</h3>
        <ul>
          <li><b>Формат</b>: TWS-вкладиші/внутрішньоканальні — для міста і спорту; накладні/повнорозмірні — для дому, офісу, перельотів.</li>
          <li><b>Шумозаглушення (ANC)</b> — якщо метро, літак, open space.</li>
          <li><b>Екосистема</b>: AirPods — для iPhone; Galaxy Buds — найбільше функцій з Samsung; Pixel Buds — з Pixel.</li>
          <li><b>Кодеки</b>: LDAC / aptX — більше деталей на Android; iPhone використовує AAC.</li>
        </ul>
        <div class="callout info"><strong>Аргумент на користь накладних</strong>Великі драйвери й амбушури дають кращу ізоляцію та звук, а батарея живе в рази довше, ніж у TWS.</div>`,
    },
    {
      id: 'consoles', name: 'Консолі та геймінг', group: G.games, icon: 'gamepad', aka: 'playstation ps5 xbox nintendo switch steam deck консоль приставка',
      desc: 'PlayStation 5, Nintendo Switch 2, Steam Deck, ROG Xbox Ally, Xbox Series та аксесуари.',
      specs: [{ k: 'type', label: 'Тип' }, { k: 'display', label: 'Екран' }, { k: 'res', label: 'Роздільна здатність' }, { k: 'storage', label: 'Пам’ять' }, { k: 'ram', label: 'RAM' }, { k: 'battery', label: 'Автономність' }, { k: 'media', label: 'Носії / розширення' }, { k: 'sub', label: 'Підписка' }, { k: 'extra', label: 'Особливості' }],
      key: ['type', 'storage'], quizKeys: ['type', 'storage', 'media'], flashKeys: ['type', 'display', 'storage', 'media', 'sub'],
      intro: `<h3 style="margin-top:0">Яку консоль радити</h3>
        <ul>
          <li><b>PlayStation 5</b> — ексклюзиви Sony (God of War, Spider-Man, The Last of Us, Gran Turismo), найпопулярніша для онлайн-ігор з друзями. Slim — оптимальний вибір; Pro — для великого 4K-телевізора та максимальної графіки.</li>
          <li><b>Nintendo Switch 2</b> — гібрид: вдома на телевізорі, в дорозі — в руках. Ексклюзиви Nintendo (Mario, Zelda, Pokémon). Сімейні та вечірні ігри.</li>
          <li><b>Steam Deck</b> — портативний ПК: бібліотека Steam, часті знижки на ігри. Для тих, у кого вже є ігри в Steam.</li>
          <li><b>ROG Xbox Ally</b> — портативна консоль на Windows з інтерфейсом Xbox: Game Pass, Steam та інші лаунчери.</li>
          <li><b>Xbox Series X/S</b> — Game Pass: сотні ігор за підписку.</li>
        </ul>
        <h4>Підписки</h4><p><b>PlayStation Plus</b> (Essential / Extra / Premium) — онлайн-гра і каталоги ігор. <b>Xbox Game Pass</b> — бібліотека ігор за підписку. <b>Nintendo Switch Online</b> — онлайн і класичні ігри.</p>
        <h4>Що допродати</h4><p>Другий геймпад, зарядна станція, гра, підписка, гарнітура, для Switch 2 — карта microSD Express, чохол і захисне скло.</p>
        <div class="callout warn"><strong>Nintendo Switch 2 і карти пам’яті</strong>Switch 2 приймає лише карти <b>microSD Express</b>. Звичайні microSD від Switch 1 для ігор Switch 2 не підійдуть.</div>`,
    },
    {
      id: 'ebook', name: 'Електронні книги', group: G.other, icon: 'book', aka: 'електронна книга pocketbook onyx boox remarkable e-ink читалка',
      desc: 'PocketBook, Onyx Boox, reMarkable: E Ink для читання та рукописних нотаток.',
      specs: [{ k: 'type', label: 'Тип' }, { k: 'display', label: 'Екран' }, { k: 'os', label: 'Система' }, { k: 'extra', label: 'Особливості' }],
      key: ['type', 'display'], quizKeys: ['type'], flashKeys: ['type', 'display', 'os'],
      intro: `<h3 style="margin-top:0">Чому читалка, а не планшет</h3>
        <p>Екран <b>E Ink</b> («електронне чорнило») не світить в очі — він відбиває світло, як папір. Читати можна годинами, на сонці текст видно ще краще, а заряду вистачає на тижні.</p>
        <ul>
          <li><b>PocketBook</b> — класичні читалки з підтримкою багатьох форматів (EPUB, FB2, PDF, MOBI тощо), кнопки гортання в частині моделей, кольорові екрани в лінійці Color.</li>
          <li><b>Onyx Boox</b> — E Ink на Android: можна встановлювати застосунки (Google Play), є моделі зі стилусом для нотаток.</li>
          <li><b>reMarkable</b> — «паперовий планшет» для рукописних нотаток і роботи з PDF зі стилусом Marker.</li>
        </ul>
        <div class="callout info"><strong>Кольоровий E Ink</strong>Кольоровий екран (Kaleido, Gallery) зручний для коміксів, підручників і схем, але кольори пастельні, не як на планшеті.</div>`,
    },
    {
      id: 'tv', name: 'Телевізори', group: G.other, icon: 'tv', aka: 'телевізор samsung lg hisense xiaomi tcl oled qled',
      desc: 'Samsung, LG, Hisense, Xiaomi, TCL: як обрати діагональ, тип матриці та Smart TV.',
      specs: [{ k: 'size', label: 'Діагональ' }, { k: 'type', label: 'Технологія' }, { k: 'os', label: 'Smart TV' }, { k: 'extra', label: 'Особливості' }],
      key: ['size', 'type'], quizKeys: ['type'], flashKeys: ['size', 'type', 'os'],
      intro: `<h3 style="margin-top:0">Як обрати телевізор</h3>
        <h4>1. Діагональ</h4><p>Для 4K-телевізора орієнтовно: відстань до дивана ≈ 1–1,5 діагоналі. 2 м → 55"; 2,5 м → 65"; 3 м і більше → 75". Найчастіше після покупки шкодують, що взяли <b>замалий</b> екран.</p>
        <h4>2. Технологія матриці</h4>
        <div class="table-wrap"><table><thead><tr><th>Тип</th><th>Як працює</th><th>Кому</th></tr></thead><tbody>
          <tr><td><b>LED (Crystal UHD)</b></td><td>РК-матриця з LED-підсвіткою</td><td>Бюджет, кухня, дача</td></tr>
          <tr><td><b>QLED</b></td><td>РК + шар квантових точок: яскравіші й насиченіші кольори</td><td>Світлі кімнати, середній бюджет</td></tr>
          <tr><td><b>Mini-LED (Neo QLED, QD-Mini LED)</b></td><td>Тисячі дрібних світлодіодів у зонах — глибший чорний, висока яскравість</td><td>HDR, спорт, світла вітальня</td></tr>
          <tr><td><b>OLED</b></td><td>Кожен піксель світиться сам: ідеальний чорний, нескінченний контраст</td><td>Кіно в темній кімнаті, преміум</td></tr>
        </tbody></table></div>
        <h4>3. Для геймерів</h4><p>Частота 100/120 Гц, HDMI 2.1, VRR і ALLM — щоб PS5 і Xbox працювали в 4K 120 fps без розривів кадру.</p>
        <h4>4. Smart TV</h4><p>Samsung — Tizen, LG — webOS, Xiaomi/TCL/Sony — Google TV, Hisense — VIDAA або Google TV. Перевір наявність потрібних застосунків (YouTube, Netflix, MEGOGO, Київстар ТБ тощо).</p>
        <h4>Як читати модель Samsung</h4><p><b>QE</b>50QN90F — QLED / Neo QLED, <b>UE</b> — звичайний LED; число після літер — діагональ у дюймах.</p>
        <div class="callout warn"><strong>Транспортування та перевірка</strong>Перевозити телевізор вертикально, в оригінальній коробці. При видачі — огляд корпусу й екрана на сколи. Пошкодження матриці через механічний удар зазвичай не є гарантійним випадком.</div>`,
    },
    {
      id: 'audio', name: 'Акустика', group: G.other, icon: 'speaker', aka: 'колонка акустика jbl marshall harman kardon bluetooth',
      desc: 'JBL, Marshall, Harman Kardon: портативні, домашні та вечіркові колонки.',
      specs: [{ k: 'type', label: 'Тип' }, { k: 'ip', label: 'Захист' }, { k: 'power', label: 'Живлення' }, { k: 'extra', label: 'Особливості' }],
      key: ['type', 'ip'], quizKeys: ['type'], flashKeys: ['type', 'ip', 'extra'],
      intro: `<h3 style="margin-top:0">Вибір колонки</h3>
        <ul>
          <li><b>Кишенькові</b> (JBL Clip, JBL Grip) — велосипед, рюкзак, душ.</li>
          <li><b>Портативні</b> (JBL Flip, JBL Charge, Marshall Emberton) — пікнік, пляж, дача. Charge може заряджати телефон.</li>
          <li><b>Великі портативні</b> (JBL Xtreme, JBL BoomBox, Marshall Kilburn) — компанія на природі.</li>
          <li><b>Вечіркові</b> (JBL PartyBox) — світлове шоу, вхід для мікрофона/гітари, караоке.</li>
          <li><b>Домашні</b> (Marshall Acton / Woburn, Harman Kardon Aura Studio) — працюють від розетки, звук для кімнати, стильний дизайн.</li>
        </ul>
        <h4>Ключові технології</h4><ul><li><b>IP67/IP68</b> — не боїться води і пилу.</li><li><b>Auracast / PartyBoost / Stack</b> — об’єднання кількох колонок для гучнішого звуку чи стерео.</li><li><b>Стереопара</b> — дві однакові колонки як ліва і права.</li></ul>
        <div class="callout info"><strong>Демонстрація продає</strong>Увімкни колонку з телефона клієнта і його музикою — це переконує краще за будь-які характеристики.</div>`,
    },
    {
      id: 'beauty', name: 'Краса та здоров’я (Dyson)', group: G.other, icon: 'beauty', aka: 'dyson airwrap supersonic airstrait фен стайлер',
      desc: 'Dyson Airwrap, Supersonic, Airstrait, Airsmooth та аксесуари; альтернативи Dreame, Philips.',
      specs: [{ k: 'type', label: 'Тип' }, { k: 'tech', label: 'Технологія' }, { k: 'hair', label: 'Для волосся' }, { k: 'extra', label: 'Особливості' }],
      key: ['type', 'hair'], quizKeys: ['type'], flashKeys: ['type', 'tech', 'hair'],
      intro: `<h3 style="margin-top:0">Чому Dyson коштує стільки</h3>
        <ul>
          <li><b>Власний цифровий мотор</b> — компактний і потужний: сильний потік повітря сушить швидко без перегріву.</li>
          <li><b>Контроль температури</b> — фен вимірює температуру повітря і не дає їй перевищити безпечну межу: менше пошкоджень волосся.</li>
          <li><b>Ефект Коанда (Airwrap)</b> — потік повітря «притягує» і накручує пасмо на насадку сам. Локони без затискання і без гарячих пластин.</li>
        </ul>
        <h4>Лінійка</h4><ul>
          <li><b>Supersonic</b> — фен. <b>Supersonic Nural</b> — з датчиками: знижує температуру, коли наближаєшся до шкіри голови, запам’ятовує налаштування для насадок. <b>Supersonic r</b> — професійний, для салонів.</li>
          <li><b>Airwrap</b> — мультистайлер: сушіння, локони, розгладжування. <b>Airwrap i.d.</b> — з Bluetooth і застосунком, що підбирає налаштування під тип волосся.</li>
          <li><b>Airstrait</b> — випрямляч, який сушить і випрямляє вологе волосся потоком повітря, без гарячих пластин.</li>
        </ul>
        <h4>Аксесуари (окремий урок 169)</h4><p>Насадки (Flyaway, Wide-tooth comb, Pro Concentrator, Gentle air), щітки (Paddle, Vented Barrel, Smoothing), дорожні чохли, підставки, заколки. Перевіряй сумісність: насадки для Supersonic r не підходять до звичайного Supersonic.</p>
        <div class="callout warn"><strong>Тип волосся та довжина</strong>Для Airwrap є версії/насадки для довгого волосся (Long). Завжди питай довжину та тип волосся (пряме, хвилясте, кучеряве).</div>`,
    },
    {
      id: 'kitchen', name: 'Техніка для кухні', group: G.other, icon: 'kitchen', aka: 'кавомашина delonghi philips smeg kitchenaid мультипіч аерогриль гриль tefal ninja',
      desc: 'Кавомашини, SMEG, KitchenAid, мультипечі (аерогрилі) та електрогрилі.',
      specs: [{ k: 'type', label: 'Тип' }, { k: 'milk', label: 'Молочна система' }, { k: 'vol', label: 'Об’єм' }, { k: 'extra', label: 'Особливості' }],
      key: ['type', 'extra'], quizKeys: ['type'], flashKeys: ['type', 'milk', 'vol', 'extra'],
      intro: `<h3 style="margin-top:0">Кавомашини: три типи</h3>
        <div class="table-wrap"><table><thead><tr><th>Тип</th><th>Як працює</th><th>Кому</th></tr></thead><tbody>
          <tr><td><b>Ріжкова</b> (DeLonghi Dedica)</td><td>Мелену каву засипаєш у ріжок, сам темпуєш, сам збиваєш молоко</td><td>Любителям процесу, компактна і недорога</td></tr>
          <tr><td><b>Автоматична</b> (DeLonghi Magnifica/Rivelia, Philips Series, Saeco)</td><td>Сама меле зерно, варить і (у версіях з капучинатором) готує молочні напої однією кнопкою</td><td>Сім’ї та офісу, хто хоче «натиснув і готово»</td></tr>
          <tr><td><b>Капсульна</b></td><td>Капсула — одна порція</td><td>Найпростіше, але дорожча чашка</td></tr>
        </tbody></table></div>
        <ul><li><b>Philips LatteGo</b> — молочна система з двох деталей без трубок, миється за секунди (у моделях з позначкою LatteGo).</li><li><b>DeLonghi LatteCrema</b> — автоматична система молочної піни з окремим глечиком.</li><li><b>Ручний капучинатор (паровик)</b> — піну збиваєш сам у пітчері.</li></ul>
        <h3>SMEG</h3><p>Італійська техніка в ретростилі 50-х: чайники, тостери, блендери, міксери, кавоварки в десятках кольорів. Продаємо <b>дизайн і емоцію</b> — техніка, яку не ховають у шафу. Є лімітовані колаборації (наприклад, з Dolce&amp;Gabbana).</p>
        <h3>KitchenAid</h3><p>Планетарні міксери-легенди: насадка обертається навколо своєї осі й одночасно навколо чаші — тісто вимішується рівномірно. Корпус з литого металу, служать десятиліттями. Через роз’єм спереду підключаються додаткові насадки (м’ясорубка, паста-машина, терка тощо).</p>
        <h3>Мультипечі (аерогрилі)</h3><p>Готують гарячим повітрям, яке швидко циркулює: хрустка скоринка з мінімумом олії. Обирай об’єм за кількістю людей; моделі з двома кошиками дозволяють готувати дві страви одночасно і закінчити їх в один час.</p>
        <h3>Електрогрилі</h3><p>Tefal OptiGrill сам визначає товщину продукту і показує ступінь просмаження (від rare до well done) — стейк як у ресторані без досвіду. Знімні пластини миються в посудомийці; версії 2in1/4in1 мають пластини для запікання і вафель.</p>`,
    },
    {
      id: 'home', name: 'Техніка для дому та хобі', group: G.other, icon: 'home', aka: 'робот пилосос dreame roborock xiaomi екшн камера gopro dji insta360 карти пам яті принтер бфп 3d принтер bambu',
      desc: 'Роботи-пилососи, екшн-камери, карти пам’яті, принтери та БФП, 3D-принтери.',
      specs: [{ k: 'type', label: 'Тип' }, { k: 'extra', label: 'Особливості' }],
      key: ['type'], quizKeys: ['type'], flashKeys: ['type', 'extra'],
      intro: `<h3 style="margin-top:0">Роботи-пилососи</h3>
        <ul><li><b>Навігація</b>: лідар (LiDAR) — точна карта приміщень навіть у темряві; камера/AI — розпізнає шкарпетки, дроти, екскременти тварин.</li><li><b>Потужність всмоктування (Па)</b> — більше = краще прибирає килими.</li><li><b>Станція</b>: проста зарядна → самовивантаження пилу → «Ultra»: миє і сушить мопи, доливає воду, іноді — миючий засіб.</li><li><b>Мопи</b>: підйом мопів на килимах, обертові мопи краще відмивають плями.</li></ul>
        <h3>Екшн-камери</h3><ul><li><b>GoPro</b> — класика: міцні, водозахищені, з величезною кількістю кріплень.</li><li><b>DJI Osmo Action</b> — великий сенсор, гарна зйомка вночі, водозахист без бокса.</li><li><b>Insta360</b> — 360°-камери (знімаєш усе навколо, кадр обираєш потім) та камери з поворотним екраном.</li><li><b>DJI Osmo Pocket</b> — кишеньковий стабілізатор-камера для влогів.</li></ul>
        <h3>Карти пам’яті</h3><p>Обсяг (ГБ) і <b>швидкість запису</b> — головне. Для 4K-відео потрібен клас <b>U3 / V30</b> і вище; для 8K/високого бітрейту — V60/V90. A1/A2 — швидкість роботи застосунків (для смартфонів і Steam Deck). Для Nintendo Switch 2 — тільки <b>microSD Express</b>.</p>
        <h3>Принтери та БФП</h3><ul><li><b>БФП</b> = принтер + сканер + копір.</li><li><b>Струменеві з СНПЧ</b> (Canon MegaTank/G-серія, Epson EcoTank, HP Smart Tank) — фарба в баках, дуже дешевий друк, кольорові фото.</li><li><b>Лазерні</b> — швидкий чорно-білий друк документів, тонер не висихає при рідкому друці.</li><li>Літери в назві: <b>w</b> — Wi-Fi, <b>d</b> — двосторонній друк (duplex).</li></ul>
        <h3>3D-принтери</h3><ul><li><b>FDM</b> (Bambu Lab, Anycubic Kobra) — друк пластиковою ниткою (PLA, PETG, ABS): фігурки, деталі, корисні речі для дому.</li><li><b>Фотополімерні (resin)</b> — ELEGOO Saturn/Mars, Anycubic Photon: дуже висока деталізація (мініатюри, ювелірка), потребують вентиляції та рукавичок.</li><li><b>AMS</b> у Bambu Lab — система автоматичної зміни котушок для багатоколірного друку.</li><li>Закритий корпус (P1S і вище) — для ABS/ASA і стабільнішого друку.</li></ul>`,
    },
  );

  const M = [];
  /* ---------------- Android ---------------- */
  M.push(
    { id: 'galaxy-s25-ultra', cat: 'android', name: 'Samsung Galaxy S25 Ultra', gen: 'Samsung Galaxy S25', year: 2025, price: 41599, src: 'jabko', tagline: 'Флагман Samsung з S Pen і камерою 200 Мп',
      specs: { chip: 'Snapdragon 8 Elite for Galaxy', display: '6,9" AMOLED', hz: '120 Гц', res: '3120 × 1440', ram: '12 ГБ', storage: '256 / 512 ГБ / 1 ТБ', camera: '200 + 50 + 50 + 10 Мп', zoom: 'телефото 3× і 5×', front: '12 Мп', mah: '5000 мАг', charge: '45 Вт, бездротова', weight: '218 г', thick: '8,2 мм', body: 'титан, Gorilla Glass Armor', bio: 'відбиток + обличчя', sim: 'nano-SIM + eSIM', ip: 'IP68', extra: 'Вбудований S Pen, відео 8K, Galaxy AI' },
      pros: ['Найкращий зум серед Android', 'S Pen всередині', 'Антиблікове скло'], cons: ['Великий і важкий'], forWhom: 'Тим, хто хоче «все й одразу»: зум, стилус, великий екран.', pitch: 'Телефон, блокнот і фотоапарат з 5× зумом в одному корпусі.', terms: ['amoled', 'telephoto', 'fast-charge'] },
    { id: 'galaxy-s25', cat: 'android', name: 'Samsung Galaxy S25', gen: 'Samsung Galaxy S25', year: 2025, price: 32999, src: 'jabko', tagline: 'Компактний флагман Samsung',
      specs: { chip: 'Snapdragon 8 Elite for Galaxy', display: '6,2" AMOLED', hz: '120 Гц', res: '2340 × 1080', ram: '12 ГБ', storage: '128 / 256 ГБ', camera: '50 + 12 + 10 Мп', zoom: 'телефото 3×', front: '12 Мп', mah: '4000 мАг', charge: '25 Вт, бездротова', weight: '162 г', thick: '7,2 мм', body: 'алюміній, Gorilla Glass Victus 2', bio: 'відбиток + обличчя', sim: 'nano-SIM + eSIM', ip: 'IP68', extra: 'Galaxy AI' },
      pros: ['Компактний і легкий', 'Флагманський чип'], cons: ['Батарея 4000 мАг і зарядка 25 Вт'], forWhom: 'Тим, хто хоче флагман для однієї руки.', pitch: 'Вся потужність Galaxy в компактному розмірі.', terms: ['amoled'] },
    { id: 'galaxy-s25-fe', cat: 'android', name: 'Samsung Galaxy S25 FE', gen: 'Samsung Galaxy S25', year: 2025, price: 28199, src: 'mfr', tagline: 'Флагманський досвід Samsung дешевше',
      specs: { chip: 'Exynos 2400', display: '6,7" AMOLED', hz: '120 Гц', ram: '8 ГБ', storage: '256 ГБ', camera: '50 + 12 + 8 Мп', zoom: 'телефото 3×', mah: '4900 мАг', charge: '45 Вт', ip: 'IP68', extra: 'Galaxy AI' },
      pros: ['Велика батарея і 45 Вт', 'Телефото 3×'], cons: ['Простіший чип, ніж у S25'], forWhom: 'Тим, хто хоче Galaxy S за меншу ціну.', pitch: 'Головні фішки флагмана — за ціну середнього класу.' },
    { id: 'galaxy-fold7', cat: 'android', name: 'Samsung Galaxy Z Fold7', gen: 'Samsung Galaxy Z', year: 2025, price: 61999, src: 'jabko', tagline: 'Тонкий складаний телефон-планшет',
      specs: { chip: 'Snapdragon 8 Elite', display: '8" AMOLED (внутрішній)', hz: '120 Гц', res: '2184 × 1968', ram: '12 ГБ', storage: '256 / 512 ГБ / 1 ТБ', camera: '200 + 12 + 10 Мп', zoom: 'телефото 3×', front: '10 + 10 Мп', mah: '4400 мАг', charge: '25 Вт, бездротова', weight: '215 г', thick: '4,2 мм (розкладений)', body: 'алюміній, Gorilla Glass Ceramic 2 / Victus 2', bio: 'відбиток', ip: 'IP48', extra: 'Складний корпус, багатозадачність на трьох вікнах' },
      pros: ['Великий екран 8"', 'Дуже тонкий'], cons: ['IP48 — слабший захист від пилу', 'Висока ціна'], forWhom: 'Бізнесу, читанню, роботі з документами на ходу.', pitch: 'Розкрив — і в руках планшет 8" для пошти, таблиць і відео.', terms: ['ip-rating', 'amoled'] },
    { id: 'galaxy-a56', cat: 'android', name: 'Samsung Galaxy A56', gen: 'Samsung Galaxy A', year: 2025, price: 16699, src: 'mfr', tagline: 'Найпопулярніший середній клас Samsung',
      specs: { chip: 'Exynos 1580', display: '6,7" Super AMOLED', hz: '120 Гц', ram: '8 ГБ', storage: '128 / 256 ГБ', camera: '50 + 12 + 5 Мп', mah: '5000 мАг', charge: '45 Вт', ip: 'IP67', extra: 'Тривала підтримка оновлень' },
      pros: ['Велика батарея', 'Захист IP67', 'Яскравий AMOLED'], cons: ['Немає телефото'], forWhom: 'Батькам, підліткам, тим, хто хоче надійний телефон до 20 тис. грн.', pitch: 'Великий яскравий екран, батарея на весь день і захист від води.' },
    { id: 'galaxy-a36', cat: 'android', name: 'Samsung Galaxy A36', gen: 'Samsung Galaxy A', year: 2025, price: 16599, src: 'mfr', tagline: 'Доступний Galaxy з AMOLED і IP67',
      specs: { chip: 'Snapdragon 6 Gen 3', display: '6,7" Super AMOLED', hz: '120 Гц', mah: '5000 мАг', charge: '45 Вт', camera: '50 + 8 + 5 Мп', ip: 'IP67' },
      pros: ['Ціна', 'Батарея'], cons: ['Простіші камери'], forWhom: 'Базовим користувачам.', pitch: 'Надійний Samsung на кожен день.' },
    { id: 'pixel-11-pro', cat: 'android', name: 'Google Pixel 11 Pro', gen: 'Google Pixel 11', year: 2026, isNew: true, price: 47999, src: 'jabko', tagline: 'Флагман Google з трьома камерами і фронталкою 42 Мп',
      specs: { chip: 'Google Tensor G6', display: '6,3" OLED', hz: '120 Гц', res: '1280 × 2856', ram: '12 / 16 ГБ', storage: '256 / 512 ГБ', camera: '50 + 48 + 48 Мп', front: '42 Мп', mah: '4850 мАг', charge: '30 Вт, бездротова', weight: '204 г', body: 'алюміній, Gorilla Glass Victus 2', bio: 'відбиток + обличчя', sim: 'nano-SIM + eSIM', ip: 'IP68', extra: 'AI-функції Google (доступність залежить від регіону)' },
      pros: ['Найкраща обробка фото', 'Чистий Android і швидкі оновлення'], cons: ['Немає офіційної гарантії Google в Україні'], forWhom: 'Фанатам «чистого» Android і мобільної фотографії.', pitch: 'Камера, яка робить гарне фото навіть з тремтячих рук і в темряві.', terms: ['telephoto', 'oled'] },
    { id: 'pixel-11-pro-xl', cat: 'android', name: 'Google Pixel 11 Pro XL', gen: 'Google Pixel 11', year: 2026, isNew: true, price: 48999, src: 'gen', tagline: 'Pixel 11 Pro з більшим екраном і батареєю',
      specs: { chip: 'Google Tensor G6', ram: '12 / 16 ГБ', storage: '256 / 512 ГБ' }, forWhom: 'Тим, хто хоче Pixel Pro з великим екраном.', notes: 'Розмір екрана й ємність батареї звіряй у картці товару.' },
    { id: 'pixel-11', cat: 'android', name: 'Google Pixel 11', gen: 'Google Pixel 11', year: 2026, isNew: true, price: 38699, src: 'jabko', tagline: 'Базовий Pixel з телефото-камерою',
      specs: { chip: 'Google Tensor G6', display: '6,3" OLED', hz: '120 Гц', res: '1080 × 2424', ram: '12 ГБ', storage: '256 / 512 ГБ', camera: '48 + 13 + 10,8 Мп', front: '10,5 Мп', mah: '4985 мАг', charge: '30 Вт, бездротова', weight: '195,6 г', body: 'алюміній, Gorilla Glass Victus 2', ip: 'IP68' },
      pros: ['Три камери в базовій моделі', 'Велика батарея'], cons: ['Без офіційної гарантії Google'], forWhom: 'Тим, хто хоче Pixel без переплати за Pro.', pitch: 'Розумна камера Google з телефото — в базовій моделі.' },
    { id: 'pixel-10', cat: 'android', name: 'Google Pixel 10', gen: 'Google Pixel 10', year: 2025, price: 31099, src: 'mfr', tagline: 'Pixel 2025 року з телефото 5×',
      specs: { chip: 'Google Tensor G5', display: '6,3" OLED', hz: '120 Гц', ram: '12 ГБ', storage: '128 / 256 ГБ', camera: '48 + 13 + 10,8 Мп', zoom: 'телефото 5×', mah: '4970 мАг', ip: 'IP68', extra: 'Магніти Pixelsnap (сумісність з Qi2-аксесуарами)' },
      pros: ['Дешевше за Pixel 11'], cons: ['Попередній чип'], forWhom: 'Економний вибір Pixel.', pitch: 'Майже Pixel 11 — дешевше.', terms: ['qi'] },
    { id: 'pixel-10a', cat: 'android', name: 'Google Pixel 10a', gen: 'Google Pixel 10', year: 2026, price: 23999, src: 'jabko', tagline: 'Найдоступніший Pixel',
      specs: { chip: 'Google Tensor G4', display: '6,3" OLED', hz: '120 Гц', res: '2424 × 1080', ram: '8 ГБ', storage: '128 / 256 ГБ', camera: '48 + 13 Мп', front: '13 Мп', mah: '5100 мАг', charge: '30 Вт, бездротова', weight: '184 г', body: 'алюміній, Gorilla Glass 7i', ip: 'IP68' },
      pros: ['Найбільша батарея серед Pixel', 'Камера Pixel за помірні гроші'], cons: ['Старіший чип'], forWhom: 'Тим, хто хоче чистий Android і гарні фото недорого.', pitch: 'Фото рівня Pixel за ціну середнього класу.' },
    { id: 'xiaomi-18-pro', cat: 'android', name: 'Xiaomi 18 Pro', gen: 'Xiaomi', year: 2026, isNew: true, price: 66999, src: 'gen', tagline: 'Новий флагман Xiaomi', specs: { ram: '12 ГБ', storage: '256 / 512 ГБ' }, notes: 'Детальні характеристики звіряй у картці товару. Є також Xiaomi 18 Pro Max (від 74 999 ₴).' },
    { id: 'xiaomi-17-ultra', cat: 'android', name: 'Xiaomi 17 Ultra', gen: 'Xiaomi', year: 2026, price: 60999, src: 'gen', tagline: 'Камерофон Xiaomi', specs: { ram: '16 ГБ', storage: '512 ГБ' }, notes: 'Флагмани Xiaomi розробляють камери разом з Leica. Характеристики — у картці товару.' },
    { id: 'xiaomi-17t-pro', cat: 'android', name: 'Xiaomi 17T Pro', gen: 'Xiaomi', year: 2025, price: 34599, src: 'gen', tagline: 'Флагманські можливості дешевше', specs: { ram: '12 ГБ', storage: '256 / 512 ГБ' } },
    { id: 'xiaomi-17t', cat: 'android', name: 'Xiaomi 17T', gen: 'Xiaomi', year: 2025, price: 25799, src: 'gen', tagline: 'Найдоступніший у серії T', specs: { ram: '12 ГБ', storage: '256 / 512 ГБ' } },
  );

  /* ---------------- Ноутбуки ---------------- */
  M.push(
    { id: 'lenovo-ideapad-slim3', cat: 'laptops', name: 'Lenovo IdeaPad Slim 3 (15AMN8)', gen: 'Навчання та офіс', price: 28999, src: 'gen', tagline: 'Доступний ноутбук для навчання', specs: { type: 'офісний 15,6"', gpu: 'вбудована AMD Radeon 610M', display: '15,6"' }, forWhom: 'Студентам і для документів.', notes: 'Конфігурації (процесор, RAM, SSD) різняться — звіряй у картці.' },
    { id: 'acer-aspire-14', cat: 'laptops', name: 'Acer Aspire 14 AI', gen: 'Навчання та офіс', price: 35999, src: 'gen', tagline: 'Компактний 14" для роботи', specs: { type: 'офісний 14"', display: '14"' }, forWhom: 'Для роботи в дорозі.' },
    { id: 'hp-omnibook-5', cat: 'laptops', name: 'HP OmniBook 5 16', gen: 'Навчання та офіс', price: 41999, src: 'gen', tagline: 'Великий екран 16" для роботи', specs: { type: 'офісний 16"', display: '16"' }, forWhom: 'Офіс, навчання, таблиці.' },
    { id: 'acer-nitro-v16-3050', cat: 'laptops', name: 'Acer Nitro V 16 AI (RTX 3050)', gen: 'Ігрові', price: 46999, src: 'gen', tagline: 'Вхідний рівень у ігрові ноутбуки', specs: { type: 'ігровий 16"', gpu: 'NVIDIA RTX 3050', display: '16"' }, forWhom: 'Невимогливі та кіберспортивні ігри.', cons: ['RTX 3050 — слабка для нових AAA-ігор на високих'] },
    { id: 'lenovo-loq-essential', cat: 'laptops', name: 'Lenovo LOQ Essential 15', gen: 'Ігрові', price: 53999, src: 'gen', tagline: 'Доступна ігрова серія Lenovo', specs: { type: 'ігровий 15,6"', display: '15,6"' }, forWhom: 'Студентам-геймерам.' },
    { id: 'asus-tuf-a16-5060', cat: 'laptops', name: 'Asus TUF Gaming A16 (RTX 5060)', gen: 'Ігрові', price: 59999, src: 'gen', tagline: 'Міцний ігровий з RTX 5060', specs: { type: 'ігровий 16"', gpu: 'NVIDIA RTX 5060', display: '16"' }, forWhom: 'Сучасні ігри у Full HD/QHD.', pros: ['RTX 5060 — комфортний рівень для сучасних ігор'] },
    { id: 'gigabyte-a16-5060', cat: 'laptops', name: 'Gigabyte Gaming A16 (RTX 5060)', gen: 'Ігрові', price: 55999, src: 'gen', tagline: 'RTX 5060 за доступну ціну', specs: { type: 'ігровий 16"', gpu: 'NVIDIA RTX 5060', display: '16"' }, forWhom: 'Геймерам з обмеженим бюджетом.' },
  );

  /* ---------------- Годинники та трекери ---------------- */
  M.push(
    { id: 'garmin-fenix-9-pro', cat: 'wearables', name: 'Garmin Fenix 9 Pro', gen: 'Garmin', year: 2026, isNew: true, price: 63409, src: 'gen', tagline: 'Новий преміум-флагман Garmin', specs: { type: 'преміум-мультиспорт', display: 'AMOLED', body: 'сапфір', compat: 'iPhone і Android', sub: 'не обов’язкова' }, notes: 'Деталі автономності та нових функцій звіряй у картці товару.' },
    { id: 'garmin-fenix-8', cat: 'wearables', name: 'Garmin Fenix 8', gen: 'Garmin', year: 2024, price: 36999, src: 'mfr', tagline: 'Преміум мультиспорт: AMOLED або Solar', specs: { type: 'преміум-мультиспорт', display: 'AMOLED або MIP Solar (сонячна підзарядка)', body: 'титан / сталь, сапфірове скло', compat: 'iPhone і Android', sub: 'не обов’язкова', extra: 'Топографічні карти, ліхтарик, динамік і мікрофон для дзвінків, дайвінг' }, pros: ['Карти і навігація', 'Дуже міцний', 'Тижні автономності'], cons: ['Великий і дорогий'], forWhom: 'Тріатлоністам, туристам, альпіністам.', pitch: 'Годинник, з яким можна піти в гори на тиждень і не загубитися.' },
    { id: 'garmin-forerunner-965', cat: 'wearables', name: 'Garmin Forerunner 965', gen: 'Garmin', price: 22499, src: 'mfr', tagline: 'Топовий біговий годинник з AMOLED і картами', specs: { type: 'біг і тріатлон', display: 'AMOLED', compat: 'iPhone і Android', sub: 'не обов’язкова', extra: 'Карти, готовність до тренування, план тренувань' }, forWhom: 'Бігунам, які готуються до марафонів.', pitch: 'Персональний тренер з бігу, який каже, коли тренуватися, а коли відпочити.' },
    { id: 'garmin-instinct-3', cat: 'wearables', name: 'Garmin Instinct 3', gen: 'Garmin', price: 15999, src: 'mfr', tagline: 'Міцний «тактичний» годинник', specs: { type: 'міцний outdoor', display: 'AMOLED або Solar', compat: 'iPhone і Android', sub: 'не обов’язкова', ip: 'стандарт MIL-STD-810', extra: 'Ліхтарик' }, forWhom: 'Риболовля, полювання, походи, військовим.', pitch: 'Годинник, який не боїться ударів, води і бруду.' },
    { id: 'garmin-instinct-e', cat: 'wearables', name: 'Garmin Instinct E', gen: 'Garmin', price: 10499, src: 'gen', tagline: 'Найдоступніший Instinct', specs: { type: 'міцний outdoor', compat: 'iPhone і Android' }, forWhom: 'Перший спортивний годинник.' },
    { id: 'garmin-venu-4', cat: 'wearables', name: 'Garmin Venu 4', gen: 'Garmin', year: 2025, price: 22749, src: 'gen', tagline: 'Стильний щоденний Garmin з AMOLED', specs: { type: 'lifestyle / здоров’я', display: 'AMOLED', compat: 'iPhone і Android', sub: 'не обов’язкова' }, forWhom: 'Тим, хто хоче красивий годинник для здоров’я і фітнесу, з батареєю довшою, ніж у смартгодинників.' },
    { id: 'garmin-vivoactive-5', cat: 'wearables', name: 'Garmin Vivoactive 5', gen: 'Garmin', price: 9999, src: 'gen', tagline: 'Доступний фітнес-годинник з AMOLED', specs: { type: 'фітнес', display: 'AMOLED', compat: 'iPhone і Android' }, forWhom: 'Початківцям у спорті.' },
    { id: 'garmin-cirqa', cat: 'wearables', name: 'Garmin CIRQA', gen: 'Garmin', year: 2026, isNew: true, price: 0, src: 'mfr', tagline: 'Безекранний смарт-браслет Garmin для здоров’я та фітнесу', specs: { type: 'безекранний трекер', display: 'немає екрана', compat: 'iPhone і Android (через застосунок Garmin)' }, notes: 'Офіційна сторінка garmin.com описує CIRQA як «Smart Band — Screenless Health & Fitness Tracker». Автономність, датчики, ціну та умови підписки звіряй у картці товару і в матеріалах курсу (урок 160).', forWhom: 'Тим, хто хоче відстежувати сон і відновлення без екрана — конкурент Whoop.' },
    { id: 'whoop-mg', cat: 'wearables', name: 'WHOOP MG (Life, 12 міс.)', gen: 'Whoop', year: 2025, price: 15999, src: 'jabko', tagline: 'Безекранний трекер відновлення з розширеними функціями здоров’я', specs: { type: 'безекранний трекер', display: 'немає', battery: 'до 14 днів', compat: 'iPhone і Android', sub: 'членство Life на 12 місяців у комплекті', ip: 'IP68', extra: 'Бездротовий PowerPack: заряджання без зняття з руки; медичні функції (ЕКГ, оцінка тиску) — за даними WHOOP' }, pros: ['Заряджати не знімаючи', 'Нічого не відволікає'], cons: ['Без підписки не працює', 'Немає екрана і сповіщень'], forWhom: 'Спортсменам і тим, хто оптимізує сон та відновлення.', pitch: 'Щоранку Whoop каже, наскільки ви відновились і яке навантаження сьогодні безпечне.', terms: ['subscription'] },
    { id: 'whoop-5-peak', cat: 'wearables', name: 'WHOOP 5.0 (Peak, 12 міс.)', gen: 'Whoop', year: 2025, price: 12499, src: 'jabko', tagline: 'Whoop 5.0 з тарифом Peak', specs: { type: 'безекранний трекер', display: 'немає', battery: 'до 14 днів', compat: 'iPhone і Android', sub: 'членство Peak на 12 місяців у комплекті', ip: 'IP68' }, forWhom: 'Тим, кому потрібні сон, відновлення, навантаження без медичних функцій MG.', terms: ['subscription'] },
    { id: 'oura-ring-5', cat: 'wearables', name: 'Oura Ring 5', gen: 'Oura', year: 2026, isNew: true, price: 16499, src: 'mfr', tagline: 'Смарт-кільце для сну і відновлення', specs: { type: 'смарт-кільце', display: 'немає', battery: '6–9 днів (залежить від розміру)', compat: 'iPhone і Android', sub: 'потрібне членство Oura для повної аналітики', body: 'титан', ip: 'IP68, до 100 м', extra: 'Пульс і ВСР, SpO2, температура тіла, заряджання ≈80 хв' }, pros: ['Непомітне', 'Точний сон'], cons: ['Підписка', 'Потрібно підібрати розмір (sizing kit)'], forWhom: 'Тим, хто не хоче носити годинник, особливо вночі.', pitch: 'Кільце, яке знає про ваш сон більше, ніж ви.', notes: 'Розмір кільця треба підібрати заздалегідь — за допомогою набору розмірів (sizing kit).', terms: ['subscription'] },
    { id: 'oura-ring-4', cat: 'wearables', name: 'Oura Ring 4', gen: 'Oura', year: 2024, price: 8749, src: 'gen', tagline: 'Попереднє покоління — значно дешевше', specs: { type: 'смарт-кільце', compat: 'iPhone і Android', sub: 'потрібне членство Oura', body: 'титан (є керамічні версії Ceramic)' }, forWhom: 'Економний вхід у смарт-кільця.', terms: ['subscription'] },
    { id: 'fitbit-air', cat: 'wearables', name: 'Google Fitbit Air', gen: 'Google', year: 2026, isNew: true, price: 5499, src: 'jabko', tagline: 'Легкий безекранний браслет за доступну ціну', specs: { type: 'безекранний трекер', display: 'немає', battery: 'до 7 днів', ip: 'IP68, 5 ATM', body: 'пластик, 12 г', extra: 'Без безконтактної оплати і дзвінків' }, forWhom: 'Тим, хто хоче спробувати трекер сну дешево.' },
    { id: 'galaxy-watch-8', cat: 'wearables', name: 'Samsung Galaxy Watch8', gen: 'Samsung', year: 2025, price: 10249, src: 'jabko', tagline: 'Смартгодинник для власників Android', specs: { type: 'смартгодинник (Wear OS)', display: 'Super AMOLED, круглий, 432 × 432', battery: 'до 24 год (за карткою)', compat: 'лише Android (повний функціонал — з Galaxy)', body: 'сапфірове скло', ip: 'IP68, 5 ATM, MIL-STD-810', extra: 'Exynos W1000, NFC-оплата, Gemini' }, pros: ['Найкраща інтеграція з Galaxy'], cons: ['Не працює з iPhone'], forWhom: 'Власникам Samsung Galaxy.', pitch: 'Як Apple Watch, але для вашого Galaxy.' },
    { id: 'galaxy-watch-8-classic', cat: 'wearables', name: 'Samsung Galaxy Watch8 Classic', gen: 'Samsung', year: 2025, price: 14499, src: 'gen', tagline: 'З фізичним обертовим безелем', specs: { type: 'смартгодинник (Wear OS)', compat: 'лише Android', extra: 'Обертовий безель для навігації' }, forWhom: 'Любителям класичного вигляду.' },
    { id: 'galaxy-watch-ultra', cat: 'wearables', name: 'Samsung Galaxy Watch Ultra (2025)', gen: 'Samsung', year: 2025, price: 15999, src: 'gen', tagline: 'Міцний спортивний Galaxy Watch', specs: { type: 'outdoor смартгодинник', compat: 'лише Android', body: 'титан' }, forWhom: 'Спорт і походи з Galaxy.' },
    { id: 'pixel-watch-4', cat: 'wearables', name: 'Google Pixel Watch 4', gen: 'Google', year: 2025, price: 12499, src: 'gen', tagline: 'Годинник Google з Fitbit всередині (41/45 мм)', specs: { type: 'смартгодинник (Wear OS)', compat: 'лише Android', extra: 'Функції Fitbit, Gemini' }, forWhom: 'Власникам Pixel і Android.' },
  );

  /* ---------------- Навушники ---------------- */
  M.push(
    { id: 'sony-xm6', cat: 'headphones', name: 'Sony WH-1000XM6', year: 2025, price: 15999, src: 'mfr', tagline: 'Еталон шумозаглушення серед накладних', specs: { type: 'повнорозмірні бездротові', anc: 'так, топове', battery: 'до 30 год з ANC', extra: 'LDAC, складна конструкція' }, forWhom: 'Перельоти, офіс, меломани на Android та iPhone.', pitch: 'Вмикаєте — і літак стає бібліотекою.', terms: ['anc', 'codec'] },
    { id: 'sony-xm5', cat: 'headphones', name: 'Sony WH-1000XM5', year: 2022, price: 10999, src: 'mfr', tagline: 'Попередній флагман Sony дешевше', specs: { type: 'повнорозмірні бездротові', anc: 'так', battery: 'до 30 год з ANC', extra: 'LDAC' }, terms: ['anc'] },
    { id: 'sennheiser-m5', cat: 'headphones', name: 'Sennheiser MOMENTUM 5 Wireless', year: 2026, price: 20799, src: 'gen', tagline: 'Преміальний звук Sennheiser', specs: { type: 'повнорозмірні бездротові', anc: 'так' }, forWhom: 'Аудіофілам.' },
    { id: 'marshall-major-v', cat: 'headphones', name: 'Marshall Major V', price: 3999, src: 'mfr', tagline: 'Культовий дизайн і рекордна автономність', specs: { type: 'накладні бездротові', anc: 'ні', battery: '100+ год', extra: 'Бездротова зарядка, кнопка M' }, forWhom: 'Тим, хто не любить заряджати навушники.' },
    { id: 'marshall-motif-2', cat: 'headphones', name: 'Marshall Motif II ANC', price: 6199, src: 'gen', tagline: 'TWS від Marshall з шумозаглушенням', specs: { type: 'TWS внутрішньоканальні', anc: 'так' } },
    { id: 'galaxy-buds-4-pro', cat: 'headphones', name: 'Samsung Galaxy Buds 4 Pro', year: 2026, price: 7979, src: 'gen', tagline: 'Найкращі навушники для Galaxy', specs: { type: 'TWS внутрішньоканальні', anc: 'так' }, forWhom: 'Власникам Samsung Galaxy.' },
    { id: 'galaxy-buds-3-fe', cat: 'headphones', name: 'Samsung Galaxy Buds 3 FE', price: 3999, src: 'gen', tagline: 'Доступні Buds', specs: { type: 'TWS', anc: 'так' } },
    { id: 'powerbeats-pro-2', cat: 'headphones', name: 'Beats Powerbeats Pro 2', year: 2025, price: 10899, src: 'mfr', tagline: 'Спортивні з дужками і датчиком пульсу', specs: { type: 'TWS з заушними дужками', anc: 'так', extra: 'Датчик пульсу, працюють і з iPhone, і з Android' }, forWhom: 'Бігунам і для залу.', pitch: 'Не випадуть навіть на спринті.' },
    { id: 'pixel-buds-2a', cat: 'headphones', name: 'Google Pixel Buds 2a', price: 5999, src: 'gen', tagline: 'Навушники для Pixel', specs: { type: 'TWS', anc: 'так' } },
    { id: 'redmi-buds-8-pro', cat: 'headphones', name: 'Xiaomi Redmi Buds 8 Pro', price: 3299, src: 'gen', tagline: 'Багато функцій за малі гроші', specs: { type: 'TWS', anc: 'так' } },
  );

  /* ---------------- Консолі ---------------- */
  M.push(
    { id: 'ps5-pro', cat: 'consoles', name: 'Sony PlayStation 5 Pro', gen: 'PlayStation', year: 2024, price: 39999, src: 'jabko', tagline: 'Найпотужніша PlayStation для 4K-телевізорів', specs: { type: 'стаціонарна', storage: '2 ТБ SSD', ram: '16 ГБ', res: 'до 4K, апскейл PSSR', media: 'Digital Edition — без дисковода (можна докупити)', sub: 'PlayStation Plus', extra: 'Посилений GPU, Wi-Fi 7' }, pros: ['Найкраща графіка на консолях Sony', '2 ТБ'], cons: ['Дорожча, вигода видна лише на хорошому 4K-ТВ'], forWhom: 'Власникам великого 4K-телевізора, ентузіастам.', pitch: 'Ті самі ігри PS5, але чіткіша картинка і стабільніший FPS.', terms: ['hdmi21'] },
    { id: 'ps5-slim', cat: 'consoles', name: 'Sony PlayStation 5 Slim', gen: 'PlayStation', year: 2023, price: 23999, badge: 'Хіт', src: 'gen', tagline: 'Оптимальна PlayStation 5', specs: { type: 'стаціонарна', storage: '1 ТБ SSD', res: 'до 4K', media: 'з дисководом або Digital (дисковод можна докупити)', sub: 'PlayStation Plus' }, forWhom: 'Більшості геймерів.', pitch: 'Усі ексклюзиви PlayStation і онлайн з друзями.' },
    { id: 'ps-portal', cat: 'consoles', name: 'PlayStation Portal', gen: 'PlayStation', price: 11999, src: 'gen', tagline: 'Дистанційний програвач для PS5', specs: { type: 'стрімінговий пристрій', display: '8" LCD', media: 'потребує PS5 і стабільного Wi-Fi', extra: 'Грати в ігри своєї PS5 з іншої кімнати' }, notes: 'Це не окрема консоль! Без PS5 (або підписки з хмарним стрімінгом) не працює — обов’язково з’ясуй, чи є в клієнта PS5.', forWhom: 'Власникам PS5, у яких телевізор часто зайнятий.' },
    { id: 'switch-2', cat: 'consoles', name: 'Nintendo Switch 2', gen: 'Nintendo', year: 2025, price: 26499, src: 'jabko', tagline: 'Гібрид нового покоління', specs: { type: 'гібридна (портатив + ТВ)', display: '7,9" LCD, 1920 × 1080, HDR, до 120 Гц', storage: '256 ГБ', ram: '12 ГБ', battery: '2–6,5 год', media: 'лише microSD Express', res: 'до 4K на телевізорі', sub: 'Nintendo Switch Online', extra: 'Магнітні Joy-Con 2 з режимом миші, GameChat, сумісна з більшістю ігор Switch 1' }, pros: ['Грай вдома і в дорозі', 'Ексклюзиви Nintendo'], cons: ['Потрібні дорогі карти microSD Express'], forWhom: 'Сім’ям, дітям, фанатам Mario та Zelda.', pitch: 'Одна консоль — і для телевізора, і для дороги.', terms: ['sd-classes'] },
    { id: 'switch-oled', cat: 'consoles', name: 'Nintendo Switch OLED', gen: 'Nintendo', year: 2021, price: 14999, src: 'mfr', tagline: 'Попереднє покоління з OLED', specs: { type: 'гібридна', display: '7" OLED, 1280 × 720', storage: '64 ГБ', battery: '4,5–9 год', media: 'microSD' }, forWhom: 'Економним і дітям.' },
    { id: 'switch-lite', cat: 'consoles', name: 'Nintendo Switch Lite', gen: 'Nintendo', price: 7399, src: 'gen', tagline: 'Лише портативна', specs: { type: 'портативна (без підключення до ТВ)', media: 'microSD' }, forWhom: 'Дітям, як перша консоль.' },
    { id: 'steam-deck-oled', cat: 'consoles', name: 'Valve Steam Deck OLED', gen: 'Valve', price: 34999, src: 'jabko', tagline: 'Портативний ПК для бібліотеки Steam', specs: { type: 'портативна', display: '7,4" HDR OLED, 1280 × 800', storage: '512 ГБ / 1 ТБ SSD', ram: '16 ГБ', battery: 'до 12 год (залежить від гри)', media: 'слот microSD', extra: 'SteamOS 3, вага 640 г, батарея 50 Вт·год' }, pros: ['Уся бібліотека Steam', 'Можна підключити до ТВ'], cons: ['Не всі ігри Steam сумісні'], forWhom: 'Тим, хто вже має ігри в Steam.', notes: 'Ціни на 512 ГБ і 1 ТБ на сайті сильно різняться (є знижки) — уточнюй перед консультацією.' },
    { id: 'steam-machine', cat: 'consoles', name: 'Valve Steam Machine', gen: 'Valve', year: 2026, isNew: true, price: 94799, src: 'gen', tagline: 'Ігровий комп’ютер Valve для телевізора', specs: { type: 'стаціонарна (ПК на SteamOS)', storage: '512 ГБ / 2 ТБ' }, forWhom: 'Тим, хто хоче грати в Steam на телевізорі як на консолі.' },
    { id: 'rog-xbox-ally', cat: 'consoles', name: 'ASUS ROG Xbox Ally', gen: 'Xbox', year: 2025, price: 31369, src: 'gen', tagline: 'Портативна Windows-консоль з інтерфейсом Xbox', specs: { type: 'портативна (Windows)', sub: 'Xbox Game Pass (опційно)', extra: 'Steam, Xbox, Epic та інші лаунчери' }, forWhom: 'Тим, хто грає через Game Pass і ПК-лаунчери.' },
    { id: 'xbox-series-x', cat: 'consoles', name: 'Xbox Series X', gen: 'Xbox', price: 0, src: 'gen', tagline: 'Найпотужніший Xbox', specs: { type: 'стаціонарна', storage: '1 ТБ SSD', res: 'до 4K', media: 'з дисководом (є цифрова версія)', sub: 'Xbox Game Pass' }, notes: 'На момент збору даних консолей Xbox у каталозі jabko.ua не знайдено (є аксесуари). Перевір наявність.' },
    { id: 'xbox-series-s', cat: 'consoles', name: 'Xbox Series S', gen: 'Xbox', price: 0, src: 'gen', tagline: 'Компактний цифровий Xbox', specs: { type: 'стаціонарна', storage: '512 ГБ / 1 ТБ', res: 'до 1440p', media: 'лише цифрові ігри', sub: 'Xbox Game Pass' } },
  );

  /* ---------------- Електронні книги ---------------- */
  M.push(
    { id: 'pocketbook-verse-lite', cat: 'ebook', name: 'PocketBook Verse Lite', price: 6399, src: 'gen', tagline: 'Найдоступніша читалка', specs: { type: 'читалка', display: '6" E Ink' }, forWhom: 'Першої читалки, дітям.' },
    { id: 'pocketbook-era-color', cat: 'ebook', name: 'PocketBook Era Color', price: 13199, src: 'gen', tagline: 'Кольоровий E Ink з кнопками гортання', specs: { type: 'читалка', display: '7" кольоровий E Ink' }, forWhom: 'Комікси, дитячі книги, підручники.' },
    { id: 'pocketbook-inkpad-color-3', cat: 'ebook', name: 'PocketBook InkPad Color 3', price: 14899, src: 'gen', tagline: 'Великий кольоровий екран', specs: { type: 'читалка', display: '7,8" кольоровий E Ink' }, forWhom: 'PDF, журнали, схеми.' },
    { id: 'onyx-boox-go-7', cat: 'ebook', name: 'Onyx Boox Go 7', price: 12499, src: 'gen', tagline: 'Читалка на Android', specs: { type: 'читалка на Android', display: '7" E Ink', os: 'Android (застосунки з Google Play)' }, forWhom: 'Тим, хто читає в Kindle, Google Books чи Yakaboo і хоче їхні застосунки.' },
    { id: 'onyx-boox-palma-2', cat: 'ebook', name: 'Onyx Boox Palma 2', price: 17699, src: 'gen', tagline: 'Читалка у формі смартфона', specs: { type: 'кишенькова читалка на Android', os: 'Android' }, forWhom: 'Читати однією рукою в транспорті.' },
    { id: 'onyx-boox-note-air-5c', cat: 'ebook', name: 'Onyx Boox Note Air 5 C', price: 23499, src: 'gen', tagline: 'Кольоровий E Ink-планшет зі стилусом', specs: { type: 'E Ink-планшет для нотаток', display: 'кольоровий E Ink', os: 'Android', extra: 'Стилус для рукописних нотаток' }, forWhom: 'Студентам, юристам, тим, хто багато працює з PDF.' },
    { id: 'remarkable-paper-pro', cat: 'ebook', name: 'reMarkable Paper Pro', price: 33899, src: 'gen', tagline: 'Паперовий планшет для нотаток', specs: { type: 'планшет для рукописних нотаток', display: 'кольоровий E Ink з підсвіткою', extra: 'Стилус Marker, мінімум відволікань' }, forWhom: 'Керівникам, письменникам, тим, хто думає ручкою.' },
    { id: 'remarkable-paper-pro-move', cat: 'ebook', name: 'reMarkable Paper Pro Move', price: 26499, src: 'gen', tagline: 'Компактний reMarkable', specs: { type: 'планшет для нотаток', display: 'компактний E Ink' } },
  );

  /* ---------------- Телевізори ---------------- */
  M.push(
    { id: 'samsung-qn90f-50', cat: 'tv', name: 'Samsung 50" QN90F (Neo QLED)', price: 48299, src: 'gen', tagline: 'Mini-LED флагман Samsung', specs: { size: '50"', type: 'Neo QLED (mini-LED)', os: 'Tizen' }, forWhom: 'HDR, спорт, світла кімната.' },
    { id: 'samsung-u8000-50', cat: 'tv', name: 'Samsung 50" U8000 (Crystal UHD)', price: 20599, src: 'gen', tagline: '4K LED для щоденного перегляду', specs: { size: '43" / 50"', type: 'LED 4K (Crystal UHD)', os: 'Tizen' }, forWhom: 'Спальня, кухня, бюджет.' },
    { id: 'hisense-65e7q', cat: 'tv', name: 'Hisense 65" E7Q', price: 24999, src: 'gen', tagline: 'Великий QLED за доступні гроші', specs: { size: '65"', type: 'QLED 4K' }, forWhom: 'Великий екран без переплати.' },
    { id: 'xiaomi-tv-a-pro-55', cat: 'tv', name: 'Xiaomi TV A Pro 55 (2026)', price: 20999, src: 'gen', tagline: 'QLED на Google TV', specs: { size: '43" / 55"', type: 'QLED 4K', os: 'Google TV' }, forWhom: 'Тим, хто хоче Google TV і Chromecast.' },
  );

  /* ---------------- Акустика ---------------- */
  M.push(
    { id: 'jbl-clip-5', cat: 'audio', name: 'JBL Clip 5', price: 2699, src: 'mfr', tagline: 'Кишенькова колонка з карабіном', specs: { type: 'кишенькова портативна', ip: 'IP67', power: 'акумулятор', extra: 'Карабін, Auracast' } },
    { id: 'jbl-flip-7', cat: 'audio', name: 'JBL Flip 7', price: 5599, badge: 'Хіт', src: 'mfr', tagline: 'Найпопулярніша портативна колонка', specs: { type: 'портативна', ip: 'IP68', power: 'акумулятор', extra: 'Auracast, ударостійкість' }, forWhom: 'Пікнік, пляж, дача.' },
    { id: 'jbl-charge-6', cat: 'audio', name: 'JBL Charge 6', price: 7999, src: 'mfr', tagline: 'Колонка-павербанк', specs: { type: 'портативна', ip: 'IP68', power: 'акумулятор, може заряджати телефон', extra: 'Auracast' }, forWhom: 'Походи і довгі вихідні на природі.' },
    { id: 'jbl-xtreme-5', cat: 'audio', name: 'JBL Xtreme 5', price: 13999, src: 'gen', tagline: 'Велика портативна з ременем', specs: { type: 'велика портативна', power: 'акумулятор' } },
    { id: 'jbl-boombox-4', cat: 'audio', name: 'JBL BoomBox 4', price: 22999, src: 'gen', tagline: 'Максимальний бас у портативі', specs: { type: 'велика портативна', power: 'акумулятор' }, forWhom: 'Компанія на природі.' },
    { id: 'jbl-partybox-130', cat: 'audio', name: 'JBL PartyBox 130', price: 15999, src: 'gen', tagline: 'Вечіркова зі світлом і мікрофонним входом', specs: { type: 'вечіркова', extra: 'Світлове шоу, караоке' }, forWhom: 'Вечірки, караоке, гараж.' },
    { id: 'marshall-emberton-3', cat: 'audio', name: 'Marshall Emberton III', price: 6999, src: 'mfr', tagline: 'Стильна портативна Marshall', specs: { type: 'портативна', ip: 'IP67', power: 'акумулятор', extra: 'Auracast, звук 360°' }, forWhom: 'Тим, хто хоче стиль і звук.' },
    { id: 'marshall-kilburn-3', cat: 'audio', name: 'Marshall Kilburn III', price: 15999, src: 'gen', tagline: 'Велика портативна Marshall з ручкою', specs: { type: 'велика портативна', power: 'акумулятор' } },
    { id: 'marshall-acton-3', cat: 'audio', name: 'Marshall Acton III', price: 10999, src: 'mfr', tagline: 'Домашня колонка в стилі гітарного комбо', specs: { type: 'домашня', power: 'від розетки', extra: 'Bluetooth' }, forWhom: 'Вітальня, спальня, кабінет.' },
    { id: 'marshall-woburn-3', cat: 'audio', name: 'Marshall Woburn III', price: 21999, src: 'mfr', tagline: 'Найбільша домашня Marshall', specs: { type: 'домашня', power: 'від розетки', extra: 'HDMI ARC (підключення до ТВ), Bluetooth' }, forWhom: 'Велика вітальня, звук для ТВ.' },
    { id: 'hk-aura-studio-5', cat: 'audio', name: 'Harman Kardon Aura Studio 5', price: 13999, src: 'gen', tagline: 'Прозорий дизайн і звук 360°', specs: { type: 'домашня', power: 'від розетки', extra: 'Підсвітка' }, forWhom: 'Для інтер’єру, подарунок.' },
  );

  /* ---------------- Краса ---------------- */
  M.push(
    { id: 'dyson-airwrap-coanda-2x', cat: 'beauty', name: 'Dyson Airwrap Co-anda 2x Multi-styler & Dryer', price: 27999, isNew: true, src: 'gen', tagline: 'Найновіший Airwrap: стайлер і фен', specs: { type: 'мультистайлер + фен', tech: 'ефект Коанда, контроль температури', hair: 'усі типи (є версії для довгого волосся)', extra: 'Набір насадок для локонів, об’єму, розгладжування' }, forWhom: 'Тим, хто щодня робить укладку.', pitch: 'Локони й об’єм як після салону — без гарячих пластин, які палять волосся.', terms: ['coanda'] },
    { id: 'dyson-airwrap-id', cat: 'beauty', name: 'Dyson Airwrap i.d.', price: 20999, src: 'mfr', tagline: 'Розумний Airwrap з Bluetooth', specs: { type: 'мультистайлер', tech: 'ефект Коанда + застосунок MyDyson', hair: 'пряме і хвилясте (версії Straight+Wavy) або кучеряве', extra: 'Автоматична послідовність для локона (i.d. curl)' }, forWhom: 'Тим, хто хоче результат без навчання техніці.', terms: ['coanda'] },
    { id: 'dyson-airstrait', cat: 'beauty', name: 'Dyson Airstrait', price: 19399, src: 'mfr', tagline: 'Сушить і випрямляє повітрям', specs: { type: 'випрямляч', tech: 'потік повітря замість гарячих пластин', hair: 'від вологого до сухого', extra: 'Без сушіння феном перед випрямленням' }, forWhom: 'Власницям довгого волосся, які щодня випрямляють.', pitch: 'Вийшли з душу — і одразу випрямляєте, без фена і без опіків пластинами.' },
    { id: 'dyson-supersonic-nural', cat: 'beauty', name: 'Dyson Supersonic Nural', price: 18699, src: 'mfr', tagline: 'Фен з датчиками захисту шкіри голови', specs: { type: 'фен', tech: 'датчик відстані знижує температуру біля голови, розпізнавання насадок', hair: 'усі типи' }, forWhom: 'Тим, хто сушить волосся щодня і дбає про шкіру голови.' },
    { id: 'dyson-supersonic', cat: 'beauty', name: 'Dyson Supersonic (HD07)', price: 15299, src: 'gen', tagline: 'Класичний фен Dyson', specs: { type: 'фен', tech: 'інтелектуальний контроль температури', hair: 'усі типи' } },
    { id: 'dyson-supersonic-r', cat: 'beauty', name: 'Dyson Supersonic r', price: 20399, src: 'gen', tagline: 'Професійний фен для салонів', specs: { type: 'професійний фен', extra: 'Власні насадки, несумісні з HD07/Nural' }, forWhom: 'Перукарям і салонам.' },
    { id: 'dyson-airsmooth', cat: 'beauty', name: 'Dyson Airsmooth', price: 13499, isNew: true, src: 'gen', tagline: 'Фен-щітка Dyson', specs: { type: 'фен-щітка' }, notes: 'Новинка — деталі звіряй у картці товару.' },
    { id: 'dreame-airstyle-pro', cat: 'beauty', name: 'Dreame Airstyle Pro', price: 11999, src: 'gen', tagline: 'Доступна альтернатива мультистайлеру', specs: { type: 'мультистайлер' }, forWhom: 'Тим, для кого Dyson дорогий.' },
  );

  /* ---------------- Кухня ---------------- */
  M.push(
    { id: 'delonghi-dedica', cat: 'kitchen', name: 'DeLonghi Dedica', gen: 'Кавомашини', price: 6999, src: 'gen', tagline: 'Компактна ріжкова кавоварка', specs: { type: 'ріжкова', milk: 'ручний капучинатор', extra: 'Вузький корпус — поміститься на будь-якій кухні' }, forWhom: 'Любителям готувати каву самостійно.' },
    { id: 'philips-800', cat: 'kitchen', name: 'Philips Series 800', gen: 'Кавомашини', price: 13399, src: 'gen', tagline: 'Найдоступніший автомат Philips', specs: { type: 'автоматична', milk: 'ручний капучинатор' }, forWhom: 'Для еспресо та американо.' },
    { id: 'philips-3200', cat: 'kitchen', name: 'Philips Series 3200', gen: 'Кавомашини', price: 19999, badge: 'Хіт', src: 'gen', tagline: 'Автомат з молочними напоями', specs: { type: 'автоматична', milk: 'є версії з LatteGo' }, forWhom: 'Сім’ям, які п’ють капучино.', pitch: 'Капучино однією кнопкою, а молочна система миється за 10 секунд.', terms: ['lattego'] },
    { id: 'delonghi-magnifica-start', cat: 'kitchen', name: 'DeLonghi Magnifica Start', gen: 'Кавомашини', price: 18699, src: 'gen', tagline: 'Популярний автомат DeLonghi', specs: { type: 'автоматична' } },
    { id: 'delonghi-rivelia', cat: 'kitchen', name: 'DeLonghi Rivelia', gen: 'Кавомашини', price: 31999, src: 'gen', tagline: 'Змінні контейнери для зерна', specs: { type: 'автоматична', extra: 'Можна швидко змінювати сорт зерна (знімні контейнери)' }, forWhom: 'Тим, хто п’є різну каву (наприклад, з кофеїном і без).' },
    { id: 'delonghi-eletta-explore', cat: 'kitchen', name: 'DeLonghi Eletta Explore', gen: 'Кавомашини', price: 41999, src: 'gen', tagline: 'Гарячі й холодні кавові напої', specs: { type: 'автоматична', extra: 'Холодні напої (cold brew), багато рецептів' }, forWhom: 'Любителям айс-кави.' },
    { id: 'saeco-granaroma', cat: 'kitchen', name: 'Saeco GranAroma', gen: 'Кавомашини', price: 44799, src: 'gen', tagline: 'Преміальний автомат Saeco', specs: { type: 'автоматична' } },
    { id: 'smeg-klf03', cat: 'kitchen', name: 'SMEG чайник KLF03 (50’s Style)', gen: 'SMEG', price: 0, src: 'gen', tagline: 'Ікона ретростилю', specs: { type: 'електрочайник', extra: 'Десятки кольорів, стиль 50-х' }, notes: 'Наявність і ціну моделей SMEG перевіряй на сайті.' },
    { id: 'smeg-tsf01', cat: 'kitchen', name: 'SMEG тостер TSF01', gen: 'SMEG', price: 0, src: 'gen', tagline: 'Тостер на 2 скибки в ретродизайні', specs: { type: 'тостер' } },
    { id: 'smeg-smf02', cat: 'kitchen', name: 'SMEG планетарний міксер SMF02', gen: 'SMEG', price: 0, src: 'gen', tagline: 'Міксер у стилі 50-х', specs: { type: 'планетарний міксер' } },
    { id: 'kitchenaid-artisan-48', cat: 'kitchen', name: 'KitchenAid Artisan 4,8 л (відкидний блок)', gen: 'KitchenAid', price: 32999, badge: 'Хіт', src: 'gen', tagline: 'Найпопулярніший планетарний міксер', specs: { type: 'планетарний міксер', vol: '4,8 л', extra: 'Відкидна голова, роз’єм для насадок' }, forWhom: 'Для випічки, тіста, кремів; подарунок.', pitch: 'Міксер, який переживе вашу кухню: металевий корпус і десятки насадок.' },
    { id: 'kitchenaid-classic-43', cat: 'kitchen', name: 'KitchenAid Classic 4,3 л', gen: 'KitchenAid', price: 29699, src: 'gen', tagline: 'Базовий KitchenAid', specs: { type: 'планетарний міксер', vol: '4,3 л' } },
    { id: 'kitchenaid-artisan-56', cat: 'kitchen', name: 'KitchenAid Artisan 5,6 л (підйомна чаша)', gen: 'KitchenAid', price: 45999, src: 'gen', tagline: 'Для великих об’ємів тіста', specs: { type: 'планетарний міксер', vol: '5,6 л', extra: 'Чаша піднімається важелем — стабільніше для важкого тіста' } },
    { id: 'kitchenaid-professional-69', cat: 'kitchen', name: 'KitchenAid Professional 6,9 л', gen: 'KitchenAid', price: 65999, src: 'gen', tagline: 'Професійний міксер', specs: { type: 'планетарний міксер', vol: '6,9 л' }, forWhom: 'Кондитерам, великим родинам.' },
    { id: 'ninja-flexdrawer', cat: 'kitchen', name: 'Ninja Foodi FlexDrawer AF500EU', gen: 'Мультипечі', price: 8699, src: 'gen', tagline: 'Великий кошик з роздільником', specs: { type: 'мультипіч (аерогриль)', vol: '10,4 л', extra: 'Один великий кошик або два відділення' }, forWhom: 'Сім’ї 4+ людей.' },
    { id: 'ninja-double-stack', cat: 'kitchen', name: 'Ninja Double Stack SL300EU', gen: 'Мультипечі', price: 8799, src: 'gen', tagline: 'Два рівні — менше місця на столі', specs: { type: 'мультипіч (аерогриль)', extra: 'Два кошики один над одним' } },
    { id: 'philips-na555', cat: 'kitchen', name: 'Philips Dual Basket Airfryer 5000 (NA555)', gen: 'Мультипечі', price: 9999, src: 'gen', tagline: 'Два кошики Philips', specs: { type: 'мультипіч (аерогриль)', extra: 'Дві страви одночасно' } },
    { id: 'tefal-easy-fry-grill-xxl', cat: 'kitchen', name: 'Tefal Easy Fry & Grill XXL', gen: 'Мультипечі', price: 7899, src: 'gen', tagline: 'Аерогриль з решіткою для гриля', specs: { type: 'мультипіч + гриль' } },
    { id: 'tefal-optigrill-plus', cat: 'kitchen', name: 'Tefal OptiGrill+', gen: 'Грилі', price: 5699, src: 'gen', tagline: 'Гриль, що сам визначає просмаження', specs: { type: 'контактний електрогриль', extra: 'Датчик товщини, індикатор ступеня просмаження, автопрограми' }, forWhom: 'Любителям стейків і ґрилю вдома.', pitch: 'Поклали стейк — гриль сам підкаже, коли він medium.' },
    { id: 'tefal-optigrill-elite', cat: 'kitchen', name: 'Tefal OptiGrill Elite', gen: 'Грилі', price: 9199, src: 'gen', tagline: 'OptiGrill з цифровим екраном', specs: { type: 'контактний електрогриль', extra: 'Дисплей, більше програм' } },
    { id: 'tefal-optigrill-4in1', cat: 'kitchen', name: 'Tefal OptiGrill 4in1', gen: 'Грилі', price: 8799, src: 'gen', tagline: 'Гриль + змінні пластини', specs: { type: 'контактний електрогриль', extra: 'Додаткові пластини (запікання, вафлі — залежно від комплекту)' } },
    { id: 'braun-multigrill-9', cat: 'kitchen', name: 'Braun MultiGrill 9 Pro', gen: 'Грилі', price: 15999, src: 'gen', tagline: 'Преміальний гриль-вафельниця', specs: { type: 'контактний електрогриль', extra: 'Змінні пластини' } },
  );

  /* ---------------- Дім і хобі ---------------- */
  M.push(
    { id: 'dreame-x50-ultra', cat: 'home', name: 'Dreame X50 Ultra', gen: 'Роботи-пилососи', price: 34899, src: 'gen', tagline: 'Флагманський робот з повною станцією', specs: { type: 'робот-пилосос з миттям', extra: 'Станція Ultra: самоочищення, миття і сушіння мопів, вивантаження пилу' }, forWhom: 'Великі квартири, будинки, власники тварин.' },
    { id: 'dreame-l40-ultra', cat: 'home', name: 'Dreame L40 Ultra', gen: 'Роботи-пилососи', price: 23699, src: 'gen', tagline: 'Повна станція дешевше за флагман', specs: { type: 'робот-пилосос з миттям', extra: 'Станція Ultra' } },
    { id: 'roborock-saros-10r', cat: 'home', name: 'Roborock Saros 10R', gen: 'Роботи-пилососи', price: 37999, src: 'gen', tagline: 'Флагман Roborock', specs: { type: 'робот-пилосос з миттям', extra: 'Повна станція' } },
    { id: 'roborock-qrevo-5ae', cat: 'home', name: 'Roborock Qrevo 5AE', gen: 'Роботи-пилососи', price: 22999, src: 'gen', tagline: 'Середній клас Roborock зі станцією', specs: { type: 'робот-пилосос з миттям' } },
    { id: 'xiaomi-x20-plus', cat: 'home', name: 'Xiaomi Robot Vacuum X20+', gen: 'Роботи-пилососи', price: 16899, src: 'gen', tagline: 'Робот зі станцією за доступну ціну', specs: { type: 'робот-пилосос з миттям', extra: 'Станція самоочищення' } },
    { id: 'xiaomi-s20', cat: 'home', name: 'Xiaomi Robot Vacuum S20', gen: 'Роботи-пилососи', price: 10999, src: 'gen', tagline: 'Базовий робот Xiaomi', specs: { type: 'робот-пилосос', extra: 'Без станції самоочищення (версія S20+ — зі станцією)' } },
    { id: 'gopro-hero', cat: 'home', name: 'GoPro HERO', gen: 'Екшн-камери', price: 9499, src: 'mfr', tagline: 'Найменша і найлегша GoPro', specs: { type: 'екшн-камера', extra: '4K-відео, водозахист без бокса' }, forWhom: 'Першої екшн-камери, дітям, подорожам.' },
    { id: 'dji-action-5-pro', cat: 'home', name: 'DJI Osmo Action 5 Pro', gen: 'Екшн-камери', price: 14999, src: 'mfr', tagline: 'Найкраща нічна зйомка серед екшн-камер', specs: { type: 'екшн-камера', extra: 'Великий сенсор, 4K 120 fps, водозахист без бокса, два екрани' }, forWhom: 'Влогерам, дайвінгу, мотоспорту.' },
    { id: 'insta360-ace-pro', cat: 'home', name: 'Insta360 Ace Pro', gen: 'Екшн-камери', price: 12609, src: 'gen', tagline: 'Екшн-камера з відкидним екраном', specs: { type: 'екшн-камера', extra: 'Відкидний екран для селфі-зйомки' } },
    { id: 'dji-pocket-3', cat: 'home', name: 'DJI Osmo Pocket 3', gen: 'Екшн-камери', price: 12499, src: 'mfr', tagline: 'Кишенькова камера зі стабілізатором', specs: { type: 'камера на 3-осьовому стабілізаторі', extra: 'Сенсор 1", поворотний екран — для влогів' }, forWhom: 'Влогерам, тревел-блогерам, батькам.' },
    { id: 'canon-pixma-g3410', cat: 'home', name: 'Canon PIXMA G3410', gen: 'Принтери та БФП', price: 7309, src: 'gen', tagline: 'Струменевий БФП з СНПЧ і Wi-Fi', specs: { type: 'струменевий БФП (СНПЧ, MegaTank)', extra: 'Wi-Fi, кольоровий друк, дешевий відбиток' }, forWhom: 'Дому, школярам, кольоровий друк.' },
    { id: 'epson-l3270', cat: 'home', name: 'Epson EcoTank L3270', gen: 'Принтери та БФП', price: 9499, src: 'gen', tagline: 'БФП з чорнильними баками', specs: { type: 'струменевий БФП (СНПЧ)', extra: 'Wi-Fi' } },
    { id: 'hp-laserjet-m110w', cat: 'home', name: 'HP LaserJet M110w', gen: 'Принтери та БФП', price: 5609, src: 'gen', tagline: 'Компактний лазерний принтер з Wi-Fi', specs: { type: 'лазерний чорно-білий принтер', extra: 'Wi-Fi (літера w)' }, forWhom: 'Документи вдома, рідкий друк.' },
    { id: 'brother-dcp-l2622dw', cat: 'home', name: 'Brother DCP-L2622DW', gen: 'Принтери та БФП', price: 10299, src: 'gen', tagline: 'Лазерний БФП з двостороннім друком', specs: { type: 'лазерний чорно-білий БФП', extra: 'Двосторонній друк (D) і Wi-Fi (W)' }, forWhom: 'Малому офісу.' },
    { id: 'bambu-a1-mini', cat: 'home', name: 'Bambu Lab A1 mini', gen: '3D-принтери', price: 11399, src: 'mfr', tagline: 'Найпростіший старт у 3D-друку', specs: { type: '3D-принтер FDM, відкритий', extra: 'Область друку 180 × 180 × 180 мм, автокалібрування' }, forWhom: 'Новачкам, дітям, хобі.' },
    { id: 'bambu-a1-combo', cat: 'home', name: 'Bambu Lab A1 Combo', gen: '3D-принтери', price: 21199, src: 'mfr', tagline: 'Багатоколірний друк з AMS lite', specs: { type: '3D-принтер FDM, відкритий', extra: 'Область 256 × 256 × 256 мм, AMS lite — до 4 кольорів' }, forWhom: 'Тим, хто хоче кольорові моделі.' },
    { id: 'bambu-p1s', cat: 'home', name: 'Bambu Lab P1S', gen: '3D-принтери', price: 21399, src: 'mfr', tagline: 'Закритий корпус для інженерних пластиків', specs: { type: '3D-принтер FDM, закритий', extra: 'Друк ABS/ASA, сумісний з AMS (версія Combo)' }, forWhom: 'Тим, хто друкує функціональні деталі.' },
    { id: 'elegoo-saturn-4-ultra', cat: 'home', name: 'ELEGOO Saturn 4 Ultra 16K', gen: '3D-принтери', price: 22399, src: 'gen', tagline: 'Фотополімерний принтер з високою деталізацією', specs: { type: '3D-принтер фотополімерний (resin)', extra: 'Роздільна здатність 16K' }, forWhom: 'Мініатюри, фігурки, ювелірні моделі.' },
  );

  DB.models = DB.models.concat(M);

  DB.comparisons = DB.comparisons.concat([
    { id: 's25-vs-ultra', cat: 'android', title: 'Galaxy S25 vs Galaxy S25 Ultra', models: ['galaxy-s25', 'galaxy-s25-ultra'],
      verdict: 'Однаковий чип і 12 ГБ RAM. Ultra додає великий екран 6,9", камеру 200 Мп з двома телефото (3× і 5×), S Pen, батарею 5000 мАг і зарядку 45 Вт, титановий корпус. S25 — компактний і легкий (162 г проти 218 г).',
      who: [['galaxy-s25', 'компактність і ціна'], ['galaxy-s25-ultra', 'камера з зумом, стилус, батарея']] },
    { id: 'pixel-lineup', cat: 'android', title: 'Pixel 10a vs Pixel 11 vs Pixel 11 Pro', models: ['pixel-10a', 'pixel-11', 'pixel-11-pro'],
      verdict: '10a — найдешевший з найбільшою батареєю (5100 мАг), але старішим чипом і двома камерами. Pixel 11 — новий Tensor G6 і три камери. 11 Pro — найкращі камери (50 + 48 + 48 Мп) і фронталка 42 Мп.',
      who: [['pixel-10a', 'бюджет і батарея'], ['pixel-11', 'оптимум'], ['pixel-11-pro', 'максимум камери']] },
    { id: 'flagships-cross', cat: 'android', title: 'iPhone 17 Pro Max vs Galaxy S25 Ultra vs Pixel 11 Pro', models: ['iphone-17-pro-max', 'galaxy-s25-ultra', 'pixel-11-pro'],
      verdict: 'iPhone — екосистема Apple, відео-зйомка, найдовша підтримка і найкраща ціна при перепродажі. Galaxy Ultra — найкращий зум, S Pen і гнучкість Android. Pixel Pro — найрозумніша обробка фото та «чистий» Android.',
      phrase: 'Яким ще технікам ви користуєтесь — Mac, iPad, AirPods? Від цього багато в чому залежить, яка система вам буде зручніша.' },
    { id: 'consoles-big3', cat: 'consoles', title: 'PS5 Pro vs Nintendo Switch 2 vs Steam Deck OLED', models: ['ps5-pro', 'switch-2', 'steam-deck-oled'],
      verdict: 'PS5 Pro — для великого телевізора і максимальної графіки, ексклюзиви Sony. Switch 2 — гібрид для сім’ї і дороги, ексклюзиви Nintendo. Steam Deck — портативний ПК для тих, у кого вже є бібліотека Steam.',
      who: [['ps5-pro', 'ТВ 4K, AAA-ігри, онлайн з друзями'], ['switch-2', 'діти, сім’я, подорожі'], ['steam-deck-oled', 'ПК-геймери, знижки Steam']] },
    { id: 'switch-family', cat: 'consoles', title: 'Switch 2 vs Switch OLED vs Switch Lite', models: ['switch-2', 'switch-oled', 'switch-lite'],
      verdict: 'Switch 2 — нове покоління: більший екран 1080p, 256 ГБ, 4K на ТВ і нові ігри, які не підуть на Switch 1. Switch OLED — гарний екран і дешевше, але лише ігри першого Switch. Lite — тільки портатив, без ТВ.',
      phrase: 'Нові ігри Nintendo вже виходять лише для Switch 2 — якщо купуєте на роки, краще брати її.' },
    { id: 'screenless', cat: 'wearables', title: 'WHOOP MG vs Oura Ring 5 vs Fitbit Air', models: ['whoop-mg', 'oura-ring-5', 'fitbit-air'],
      verdict: 'Усі три — без екрана, для сну, відновлення та активності. Whoop — на зап’ясті/біцепсі, найглибша аналітика навантаження, членство в комплекті, заряджання без зняття. Oura — кільце, найнепомітніше, потрібна підписка. Fitbit Air — найдешевший і найлегший старт.',
      who: [['whoop-mg', 'спортсмени, детальна аналітика'], ['oura-ring-5', 'хто не носить годинник, акцент на сні'], ['fitbit-air', 'спробувати недорого']] },
    { id: 'garmin-lines', cat: 'wearables', title: 'Garmin Forerunner 965 vs Fenix 8 vs Instinct 3', models: ['garmin-forerunner-965', 'garmin-fenix-8', 'garmin-instinct-3'],
      verdict: 'Forerunner — найлегший, для бігу і тріатлону. Fenix — преміум-мультиспорт з картами, ліхтариком, динаміком, титаном і сапфіром. Instinct — міцний і доступний outdoor-годинник.' },
    { id: 'ebooks', cat: 'ebook', title: 'PocketBook vs Onyx Boox vs reMarkable', models: ['pocketbook-verse-lite', 'onyx-boox-go-7', 'remarkable-paper-pro'],
      verdict: 'PocketBook — просто читати: максимум форматів і простота. Boox — читалка на Android: будь-які застосунки для читання. reMarkable — не стільки читалка, скільки «папір» для нотаток стилусом.' },
    { id: 'dyson-styling', cat: 'beauty', title: 'Airwrap Co-anda 2x vs Airwrap i.d. vs Airstrait', models: ['dyson-airwrap-coanda-2x', 'dyson-airwrap-id', 'dyson-airstrait'],
      verdict: 'Airwrap — для локонів, об’єму та укладки; i.d. — те саме з розумними налаштуваннями через застосунок. Airstrait — для гладкого прямого волосся одразу з вологого стану.',
      phrase: 'Яку укладку ви робите найчастіше — локони чи пряме волосся?' },
    { id: 'coffee-types', cat: 'kitchen', title: 'DeLonghi Dedica vs Philips 3200 vs DeLonghi Rivelia', models: ['delonghi-dedica', 'philips-3200', 'delonghi-rivelia'],
      verdict: 'Dedica — ріжкова: недорого, але все робиш сам. Philips 3200 — автомат: мелить, варить, а з LatteGo ще й готує капучино однією кнопкою. Rivelia — преміум-автомат зі знімними контейнерами для різних сортів зерна.' },
    { id: 'bambu-start', cat: 'home', title: 'Bambu Lab A1 mini vs A1 Combo vs P1S', models: ['bambu-a1-mini', 'bambu-a1-combo', 'bambu-p1s'],
      verdict: 'A1 mini — компактний старт для невеликих моделей. A1 Combo — більша область і 4 кольори через AMS lite. P1S — закритий корпус для ABS/ASA і функціональних деталей.' },
  ]);
})(window.DB);
