export interface Company {
  name: string;
  country: string;
  color: string;
  text: string;
  desc: string;
  game: string;
  tag: string;
  logo?: string;
}

export interface Cargo {
  name: string;
  weight: string;
  pay: string;
  icon: string;
  game: string;
  note: string;
}

export interface Truck {
  brand: string;
  model: string;
  hp: string;
  origin: string;
  color: string;
  desc: string;
  image?: string;
}

export interface DlcItem {
  name: string;
  game: string;
  area: string;
  roads: string;
  year: number;
  color: string;
}

/* ── Компании — игровые из ETS2 / ATS ────────────────────────────────── */
export const COMPANIES: Company[] = [
  /* ETS2 — реальные */
  {
    name: 'Nordfrost', country: 'DE', color: '#005B96', text: '#fff',
    desc: 'Рефрижераторная сеть Скандинавии, грузы ниже −18 °C',
    game: 'ETS2', tag: 'cold-chain',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Nordfrost_Logo.svg',
  },
  {
    name: 'Mammoet', country: 'NL', color: '#FF6600', text: '#fff',
    desc: 'Специализируется на сверхтяжёлых и негабаритных грузах',
    game: 'ETS2', tag: 'heavy',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/e/ed/Mammoet-logo.svg',
  },
  {
    name: 'Lotos', country: 'PL', color: '#E63312', text: '#fff',
    desc: 'Польская нефтяная компания, цистерны с топливом',
    game: 'ETS2', tag: 'fuel',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Lotos_logo.svg',
  },
  {
    name: 'Planzer', country: 'CH', color: '#E30613', text: '#fff',
    desc: 'Швейцарская мультимодальная логистика',
    game: 'ETS2', tag: 'logistics',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7d/Planzer-transport.svg',
  },
  {
    name: "Waberer's", country: 'HU', color: '#003082', text: '#fff',
    desc: 'Крупнейший FTL-перевозчик Восточной Европы',
    game: 'ETS2', tag: 'logistics',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Waberers_nyrt_logo.png',
  },
  /* ETS2 — игровые (fictional) */
  {
    name: 'Grema', country: 'CZ', color: '#E63312', text: '#fff',
    desc: 'Сеть продовольственных магазинов Центральной Европы',
    game: 'ETS2', tag: 'retail',
  },
  {
    name: 'Chemtek', country: 'DE', color: '#4B0082', text: '#fff',
    desc: 'Производство химической продукции, ADR-грузы',
    game: 'ETS2', tag: 'chemicals',
  },
  {
    name: 'Biofa', country: 'DE', color: '#2E7D32', text: '#fff',
    desc: 'Органическая фармацевтика и агрохимия',
    game: 'ETS2', tag: 'pharma',
  },
  {
    name: 'Castellan-Exot', country: 'HU', color: '#AA151B', text: '#fff',
    desc: 'Экзотические продукты и пищевые деликатесы',
    game: 'ETS2', tag: 'food',
  },
  {
    name: 'Cryogen', country: 'DE', color: '#00BCD4', text: '#fff',
    desc: 'Криогенные грузы и сжиженные газы, ADR',
    game: 'ETS2', tag: 'chemicals',
  },
  {
    name: 'GeoFrigo', country: 'IT', color: '#009246', text: '#fff',
    desc: 'Итальянская сеть холодовой цепи',
    game: 'ETS2', tag: 'cold-chain',
  },
  {
    name: 'Eurotrans', country: 'CZ', color: '#003082', text: '#fff',
    desc: 'Среднеевропейский генеральный перевозчик',
    game: 'ETS2', tag: 'logistics',
  },
  {
    name: 'Sinkovits', country: 'HU', color: '#436F4D', text: '#fff',
    desc: 'Венгерская сельскохозяйственная компания, зерно и корма',
    game: 'ETS2', tag: 'agri',
  },
  {
    name: 'Havelka', country: 'CZ', color: '#8B4513', text: '#fff',
    desc: 'Чешский дистрибьютор строительных материалов',
    game: 'ETS2', tag: 'construction',
  },
  {
    name: 'MDS', country: 'DE', color: '#1A237E', text: '#fff',
    desc: 'Немецкая курьерская доставка последней мили',
    game: 'ETS2', tag: 'express',
  },
  {
    name: 'Petroil', country: 'RO', color: '#B71C1C', text: '#fff',
    desc: 'Румынская нефтеперерабатывающая и транспортная сеть',
    game: 'ETS2', tag: 'fuel',
  },
  {
    name: 'Plasit-Berg', country: 'AT', color: '#005B96', text: '#fff',
    desc: 'Австрийский производитель полимеров и пластмасс',
    game: 'ETS2', tag: 'industrial',
  },
  {
    name: 'PKS Polonus', country: 'PL', color: '#CC0000', text: '#fff',
    desc: 'Польские государственные грузоперевозки',
    game: 'ETS2', tag: 'logistics',
  },
  /* ATS — реальные */
  {
    name: 'J.B. Hunt', country: 'US', color: '#CC0000', text: '#fff',
    desc: 'Один из крупнейших трейлерных перевозчиков США',
    game: 'ATS', tag: 'logistics',
    logo: 'https://upload.wikimedia.org/wikipedia/de/f/f3/J.B.-Hunt-Logo.svg',
  },
  {
    name: 'Werner Enterprises', country: 'US', color: '#1565C0', text: '#fff',
    desc: 'Национальный контрактный автоперевозчик',
    game: 'ATS', tag: 'logistics',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Werner_Enterprises_logo.svg',
  },
  {
    name: 'Circle K', country: 'US', color: '#E30613', text: '#fff',
    desc: 'Сеть заправочных станций и магазинов у дороги',
    game: 'ATS', tag: 'fuel',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Circle_K_logo_2015.svg',
  },
  /* ATS — игровые */
  {
    name: 'FreightBoss', country: 'US', color: '#F57C00', text: '#222',
    desc: 'Игровой брокер грузов, специализируется на FTL-рейсах',
    game: 'ATS', tag: 'logistics',
  },
  {
    name: 'Ore Mine Co.', country: 'US', color: '#546E7A', text: '#fff',
    desc: 'Добыча и транспортировка горной породы и руды',
    game: 'ATS', tag: 'industrial',
  },
  {
    name: 'Lone Star Beef', country: 'US', color: '#8D6E63', text: '#fff',
    desc: 'Техасский мясокомбинат, рефрижераторные рейсы',
    game: 'ATS', tag: 'food',
  },
  {
    name: 'SolarGrid', country: 'US', color: '#F9A825', text: '#222',
    desc: 'Поставщик оборудования для солнечных электростанций',
    game: 'ATS', tag: 'industrial',
  },
  {
    name: 'TexOil', country: 'US', color: '#4E342E', text: '#fff',
    desc: 'Нефтяная компания штата Техас, цистерны и НПЗ',
    game: 'ATS', tag: 'fuel',
  },
  /* Обе игры */
  {
    name: 'Schmitz Cargobull', country: 'DE', color: '#E63312', text: '#fff',
    desc: 'Крупнейший европейский производитель прицепов',
    game: 'ETS2+ATS', tag: 'manufacturer',
  },
  {
    name: 'Kögel', country: 'DE', color: '#003082', text: '#fff',
    desc: 'Немецкие рефрижераторные и тентованные полуприцепы',
    game: 'ETS2+ATS', tag: 'manufacturer',
  },
];

/* ── Грузы ───────────────────────────────────────────────────────────── */
export const CARGO: Cargo[] = [
  { name: 'Контейнеры ISO',         weight: '24 000 кг', pay: 'высокая',       icon: 'box',           game: 'ETS2+ATS', note: 'Стандарт 20/40 ft, морской фрахт + авто' },
  { name: 'Авто на автовозе',        weight: '18 000 кг', pay: 'очень высокая', icon: 'car',           game: 'ETS2+ATS', note: 'Хрупкий груз, штрафы за ДТП' },
  { name: 'Нефтепродукты',           weight: '22 000 кг', pay: 'высокая',       icon: 'droplets',      game: 'ETS2+ATS', note: 'Цистерна, опасный груз ADR класс 3' },
  { name: 'Сталь в рулонах',         weight: '25 000 кг', pay: 'средняя',       icon: 'layers',        game: 'ETS2',     note: 'Негабарит, требует разрешения' },
  { name: 'Зерно',                   weight: '20 000 кг', pay: 'низкая',        icon: 'wheat',         game: 'ETS2+ATS', note: 'Сезонный спрос, bulk-прицеп' },
  { name: 'Лесоматериалы',           weight: '21 000 кг', pay: 'средняя',       icon: 'tree-pine',     game: 'ETS2+ATS', note: 'Длинная рама, осторожно на поворотах' },
  { name: 'Техника Liebherr',        weight: '32 000 кг', pay: 'очень высокая', icon: 'forklift',      game: 'ETS2',     note: 'Негабарит, эскорт, DLC Special Transport' },
  { name: 'Пищевая продукция',       weight: '12 000 кг', pay: 'средняя',       icon: 'utensils',      game: 'ETS2+ATS', note: 'Рефрижератор, температурный режим' },
  { name: 'Ветрогенератор',          weight: '28 000 кг', pay: 'очень высокая', icon: 'wind',          game: 'ETS2',     note: 'Спецперевозка, ограничение скорости' },
  { name: 'Военная техника',         weight: '36 000 кг', pay: 'очень высокая', icon: 'shield',        game: 'ETS2',     note: 'Военный эскорт, Military DLC' },
  { name: 'Стройматериалы',          weight: '14 000 кг', pay: 'низкая',        icon: 'hard-hat',      game: 'ETS2+ATS', note: 'Массовый груз, короткие рейсы' },
  { name: 'Химические продукты',     weight: '18 500 кг', pay: 'высокая',       icon: 'flask-conical', game: 'ETS2+ATS', note: 'ADR класс 3–8, штраф за разлив' },
  { name: 'Трансформатор',           weight: '48 000 кг', pay: 'очень высокая', icon: 'zap',           game: 'ETS2',     note: 'Heavy Cargo DLC, эскорт, спецразрешение' },
  { name: 'Замороженные продукты',   weight: '18 000 кг', pay: 'высокая',       icon: 'thermometer',   game: 'ETS2+ATS', note: 'Рефрижератор, −18 °C, Nordfrost' },
  { name: 'Горная порода/руда',      weight: '26 000 кг', pay: 'средняя',       icon: 'gem',           game: 'ATS',      note: 'Dump trailer, коротко но тяжело' },
  { name: 'Сжиженный газ (LNG)',     weight: '20 000 кг', pay: 'высокая',       icon: 'flame',         game: 'ATS',      note: 'ADR цистерна, техасские НПЗ' },
  { name: 'Солнечные панели',        weight: '15 000 кг', pay: 'высокая',       icon: 'sun',           game: 'ATS',      note: 'Хрупкий груз, SolarGrid' },
  { name: 'Скот',                    weight: '10 000 кг', pay: 'средняя',       icon: 'dog',           game: 'ATS',      note: 'Livestock trailer, специфические маршруты' },
];

/* ── Грузовики ───────────────────────────────────────────────────────── */
export const TRUCKS: Truck[] = [
  {
    brand: 'Volvo', model: 'FH16', hp: '750', origin: 'SE', color: '#003893',
    desc: 'Флагман с лучшей кабиной в классе, Globetrotter XL',
    image: 'https://upload.wikimedia.org/wikipedia/commons/e/e2/Volvo_FH16_700.jpg',
  },
  {
    brand: 'Scania', model: 'S 730', hp: '730', origin: 'SE', color: '#00235F',
    desc: 'Скандинавский красавец, топ-динамика, V8',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/de/Scania_S520.jpg',
  },
  {
    brand: 'Mercedes-Benz', model: 'Actros MP5', hp: '640', origin: 'DE', color: '#222222',
    desc: 'Немецкая надёжность, MirrorCam, GigaSpace',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/26/BANEX_Transport_Mercedes_Actros_MP5_New_2019.jpg',
  },
  {
    brand: 'MAN', model: 'TGX', hp: '640', origin: 'DE', color: '#E63312',
    desc: 'Экономичный и практичный рабочий конь',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/09/MAN_TGX%2C_Nufam_2025%2C_Rheinstetten_%2820250927-P1051359%29.jpg',
  },
  {
    brand: 'DAF', model: 'XF 530', hp: '530', origin: 'NL', color: '#003082',
    desc: 'Высокая Space Cab, просторный интерьер',
    image: 'https://upload.wikimedia.org/wikipedia/commons/9/98/DAF_XF_2017.jpg',
  },
  {
    brand: 'Iveco', model: 'S-Way 570', hp: '570', origin: 'IT', color: '#E4001B',
    desc: 'Итальянский дизайн, Hi-Way кабина',
    image: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Iveco_S-Way_R_Lukas_Hahn_IAA_2022_%28DSC03905%29.jpg',
  },
  {
    brand: 'Renault', model: 'T 520', hp: '520', origin: 'FR', color: '#FFCC00',
    desc: 'Тихий и комфортный для дальняка, Sleep Space',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/01/Renault_T_520_High_Maxispace._Free_image_Spielvogel.JPG',
  },
  {
    brand: 'Peterbilt', model: '389', hp: '600', origin: 'US', color: '#C8102E',
    desc: 'Классический американский тягач с длинным капотом',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/02/Peterbilt_389_on_the_road.jpg',
  },
  {
    brand: 'Kenworth', model: 'W900', hp: '625', origin: 'US', color: '#2D6A9F',
    desc: 'Культовый силуэт, выбор дальнобойщиков США',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Tweed_Transport_Kenworth_W900L_Right-Side.jpg',
  },
  {
    brand: 'International', model: 'LT Series', hp: '565', origin: 'US', color: '#E2231A',
    desc: 'Распространён в корпоративных парках',
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/06/2019_International_LT_625_trailer_truck%2C_front_left.jpg',
  },
  {
    brand: 'Western Star', model: '5700XE', hp: '600', origin: 'US', color: '#1B1B1B',
    desc: 'Агрессивный стиль, тяжёлые грузы',
    image: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/2019_Western_Star_5700XE_vintage_car_transporter_in_Greenwich_CT.jpg',
  },
  {
    brand: 'Freightliner', model: 'Cascadia', hp: '505', origin: 'US', color: '#003082',
    desc: 'Самый распространённый тягач в США, аэродинамичный',
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/Velocity_Truck_Centers_Fontana_%2850683611766%29.jpg',
  },
];

/* ── DLC ──────────────────────────────────────────────────────────────── */
export const DLC: DlcItem[] = [
  { name: 'Going East!',            game: 'ETS2', area: 'Польша, Чехия, Словакия',                    roads: '+28 000 км', year: 2013, color: '#E63312' },
  { name: 'Scandinavia',            game: 'ETS2', area: 'Норвегия, Швеция, Дания',                    roads: '+40 000 км', year: 2015, color: '#003893' },
  { name: 'Vive la France!',        game: 'ETS2', area: 'Франция',                                    roads: '+32 000 км', year: 2017, color: '#002395' },
  { name: 'Italia',                 game: 'ETS2', area: 'Италия',                                     roads: '+35 000 км', year: 2017, color: '#009246' },
  { name: 'Beyond the Baltic Sea',  game: 'ETS2', area: 'Эстония, Латвия, Литва, Финляндия',         roads: '+29 000 км', year: 2019, color: '#4CA3DD' },
  { name: 'Road to the Black Sea',  game: 'ETS2', area: 'Румыния, Болгария',                          roads: '+18 000 км', year: 2019, color: '#003087' },
  { name: 'Iberia',                 game: 'ETS2', area: 'Испания, Португалия',                        roads: '+38 000 км', year: 2021, color: '#AA151B' },
  { name: 'Heart of Russia',        game: 'ETS2', area: 'Западная Россия',                            roads: '+25 000 км', year: 2024, color: '#E4002B' },
  { name: 'West Balkans',           game: 'ETS2', area: 'Словения, Хорватия, Босния',                 roads: '+20 000 км', year: 2023, color: '#009B77' },
  { name: 'Greece',                 game: 'ETS2', area: 'Греция',                                     roads: '+18 000 км', year: 2024, color: '#0D5EAF' },
  { name: 'Krone Trailer Pack',     game: 'ETS2', area: 'Прицепы Krone',                             roads: '—',          year: 2016, color: '#E5001B' },
  { name: 'Schwarzmüller Trailer',  game: 'ETS2', area: 'Прицепы Schwarzmüller',                     roads: '—',          year: 2016, color: '#003082' },
  { name: 'Special Transport',      game: 'ETS2', area: 'Негабаритные и спецгрузы',                   roads: '—',          year: 2017, color: '#555555' },
  { name: 'Heavy Cargo Pack',       game: 'ETS2', area: 'Тяжёлые грузы — краны, трансформаторы',     roads: '—',          year: 2017, color: '#333333' },
  { name: 'Military Cargo Pack',    game: 'ETS2', area: 'Военная техника с эскортом',                 roads: '—',          year: 2017, color: '#4A5D23' },
  { name: 'Volvo FH Tuning Pack',   game: 'ETS2', area: 'Тюнинг для Volvo FH',                       roads: '—',          year: 2020, color: '#003893' },
  { name: 'Scania S Highline Pack', game: 'ETS2', area: 'Кастомизация кабины Scania S',               roads: '—',          year: 2021, color: '#00235F' },
  { name: 'California',             game: 'ATS',  area: 'Калифорния',                                 roads: '+20 000 км', year: 2016, color: '#CC0000' },
  { name: 'Nevada',                 game: 'ATS',  area: 'Невада',                                     roads: '+15 000 км', year: 2016, color: '#4A90D9' },
  { name: 'Arizona',                game: 'ATS',  area: 'Аризона',                                    roads: '+18 000 км', year: 2017, color: '#CC6600' },
  { name: 'New Mexico',             game: 'ATS',  area: 'Нью-Мексико',                                roads: '+16 000 км', year: 2019, color: '#A0001C' },
  { name: 'Oregon',                 game: 'ATS',  area: 'Орегон',                                     roads: '+22 000 км', year: 2019, color: '#2D6A4F' },
  { name: 'Washington',             game: 'ATS',  area: 'Вашингтон',                                  roads: '+20 000 км', year: 2020, color: '#00695C' },
  { name: 'Utah',                   game: 'ATS',  area: 'Юта',                                        roads: '+19 000 км', year: 2021, color: '#B5451B' },
  { name: 'Idaho',                  game: 'ATS',  area: 'Айдахо',                                     roads: '+18 000 км', year: 2021, color: '#556B2F' },
  { name: 'Colorado',               game: 'ATS',  area: 'Колорадо',                                   roads: '+21 000 км', year: 2022, color: '#4169E1' },
  { name: 'Wyoming',                game: 'ATS',  area: 'Вайоминг',                                   roads: '+17 000 км', year: 2022, color: '#8B6914' },
  { name: 'Texas',                  game: 'ATS',  area: 'Техас',                                      roads: '+35 000 км', year: 2023, color: '#BF0000' },
  { name: 'Montana',                game: 'ATS',  area: 'Монтана',                                    roads: '+24 000 км', year: 2024, color: '#4682B4' },
  { name: 'Nebraska',               game: 'ATS',  area: 'Небраска',                                   roads: '+19 000 км', year: 2024, color: '#C41E3A' },
  { name: 'Kansas',                 game: 'ATS',  area: 'Канзас',                                     roads: '+18 000 км', year: 2025, color: '#6B3F9E' },
  { name: 'Oklahoma',               game: 'ATS',  area: 'Оклахома',                                   roads: '+20 000 км', year: 2025, color: '#7B2D00' },
  { name: 'Heavy Cargo ATS',        game: 'ATS',  area: 'Тяжёлые грузы',                             roads: '—',          year: 2018, color: '#333333' },
  { name: 'Forest Machinery',       game: 'ATS',  area: 'Лесная техника',                             roads: '—',          year: 2023, color: '#2D5A27' },
];
