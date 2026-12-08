/* ТВОЕ КИНО — клиентская логика учебного проекта. Данные и пользовательские списки хранятся в браузере. */
const titles = [
  {
    id: 1,
    title: "Мастер и Маргарита",
    year: 2024,
    type: "Фильм",
    genre: "Фэнтези",
    country: "Россия",
    rating: 8.2,
    duration: 157,
    poster: "images/master.jpg",
    moods: ["Атмосферные", "Для размышлений", "Уютные", "Романтичные", "На вечер"],
    desc: "Масштабная экранизация романа Михаила Булгакова о любви, свободе и вечном противостоянии добра и зла.",
    director: "Михаил Локшин",
    cast: "Евгений Цыганов, Юлия Снигирь",
  },
  {
    id: 2,
    title: "Дюна: Часть вторая",
    year: 2024,
    type: "Фильм",
    genre: "Фантастика",
    country: "США",
    rating: 8.1,
    duration: 166,
    poster: "images/dune.jpg",
    moods: ["Динамичные", "Атмосферные", "Вдохновляющие", "На вечер"],
    desc: "Пол Атрейдес объединяется с фременами и продолжает путь, который определит будущее Арракиса.",
    director: "Дени Вильнёв",
    cast: "Тимоти Шаламе, Зендея",
  },
  {
    id: 3,
    title: "Оппенгеймер",
    year: 2023,
    type: "Фильм",
    genre: "Драма",
    country: "США",
    rating: 8.6,
    duration: 180,
    poster: "images/oppenheimer.jpg",
    moods: ["Для размышлений", "Напряжённые", "Мрачные", "На вечер"],
    desc: "История физика Роберта Оппенгеймера и создания атомной бомбы, изменившей ход истории.",
    director: "Кристофер Нолан",
    cast: "Киллиан Мёрфи, Эмили Блант",
  },
  {
    id: 4,
    title: "Очень странные дела",
    year: 2016,
    type: "Сериал",
    genre: "Фантастика",
    country: "США",
    rating: 8.4,
    duration: 50,
    poster: "images/stranger.jpg",
    moods: ["Атмосферные", "Динамичные", "Мрачные", "Загадочные", "На вечер", "Короткие"],
    desc: "В небольшом городе происходят загадочные события, связанные с исчезновением мальчика и необычными экспериментами.",
    director: "Братья Даффер",
    cast: "Милли Бобби Браун, Финн Вулфхард",
  },
  {
    id: 5,
    title: "Шерлок",
    year: 2010,
    type: "Сериал",
    genre: "Детектив",
    country: "Великобритания",
    rating: 8.5,
    duration: 90,
    poster: "images/sherlock.jpg",
    moods: ["Для размышлений", "Атмосферные", "Загадочные", "На вечер", "Короткие"],
    desc: "Современная версия историй о Шерлоке Холмсе и докторе Ватсоне, расследующих сложные преступления.",
    director: "Марк Гэтисс, Стивен Моффат",
    cast: "Бенедикт Камбербэтч, Мартин Фриман",
  },
  {
    id: 6,
    title: "Джентльмены",
    year: 2019,
    type: "Фильм",
    genre: "Криминал",
    country: "Великобритания",
    rating: 8.0,
    duration: 113,
    poster: "images/gentlemen.jpg",
    moods: ["Динамичные", "Лёгкие", "С юмором", "На вечер"],
    desc: "Криминальная история о британском бизнесе, хитрых сделках и цепочке неожиданных событий.",
    director: "Гай Ричи",
    cast: "Мэттью Макконахи, Чарли Ханнэм",
  },

  {
    id: 7, title: "Айда!", year: 2026, type: "Сериал", genre: "Криминал", country: "Россия", rating: null, duration: 50,
    poster: "images/ayda.webp", moods: ["Динамичные", "Напряжённые", "Мрачные", "Загадочные", "Короткие"],
    desc: "Криминальная драма, основанная на событиях конца 1970-х годов в Казани.", director: "Олег Асадулин", cast: "Владимир Вдовиченков, Алексей Онежен, Никита Кологривый, Даниил Воробьёв, Екатерина Климова"
  },
  {
    id: 8, title: "Голодные игры: Рассвет жатвы", year: 2026, type: "Фильм", genre: "Фантастика", country: "США", rating: null, duration: 0,
    poster: "images/hunger-games.webp", moods: ["Динамичные", "Напряжённые", "Вдохновляющие"],
    desc: "Новая история во вселенной «Голодных игр».", director: "Фрэнсис Лоуренс", cast: "Джозеф Зада, Маккенна Грейс, Рэйф Файнс, Эль Фаннинг, Джесси Племонс"
  },
  {
    id: 9, title: "Тайный город", year: 2026, type: "Сериал", genre: "Детектив", country: "Россия", rating: null, duration: 50,
    poster: "images/secret-city.webp", moods: ["Для размышлений", "Напряжённые", "Загадочные", "Мрачные", "Короткие"],
    desc: "Детективная история о тайнах большого города.", director: "Андрей Туманов, Николай Рыбников", cast: "Олег Савостюк, Милош Бикович, Юлия Пересильд, Мария Андреева, Юрий Колокольников"
  },
  {
    id: 10, title: "Тяжёлый люкс", year: 2026, type: "Сериал", genre: "Комедия", country: "Россия", rating: null, duration: 45,
    poster: "images/heavy-luxury.webp", moods: ["Динамичные", "Лёгкие", "С юмором", "На вечер", "Короткие"],
    desc: "История из мира роскоши, амбиций и неожиданных ситуаций.", director: "Илья Аксёнов", cast: "Паулина Андреева, Иван Янковский, Юрий Чурсин, Антон Васильев, Олеся Судзиловская"
  },
  {
    id: 11, title: "Увидеть всё", year: 2026, type: "Фильм", genre: "Документальный", country: "США", rating: null, duration: 174,
    poster: "images/see-everything.webp", moods: ["Для размышлений", "Атмосферные", "Вдохновляющие"],
    desc: "Документальная история о последних днях на свободе основательницы Theranos Элизабет Холмс.", director: "Нэйтан Филдер, Лэнс Оппенгейм", cast: "Элизабет Холмс, Нэйтан Филдер, Аманда Сайфред, Кристофер Эбботт"
  },
  {
    id: 12, title: "Очень сказочные дела", year: 2026, type: "Фильм", genre: "Фэнтези", country: "Россия", rating: null, duration: 0,
    poster: "images/very-fairytale.webp", moods: ["Лёгкие", "Динамичные", "Уютные", "С юмором", "На вечер"],
    desc: "Новогодняя фэнтези-комедия в сказочном мире.", director: "Миша Семичев, Роман Ким", cast: "Тимур Батрутдинов, Андрей Гайдулян, Филипп Киркоров, Владимир Епифанцев, Владимир Яглыч"
  },
  {
    id: 13, title: "Гангстерленд", year: 2025, type: "Сериал", genre: "Криминал", country: "Великобритания", rating: null, duration: 60,
    poster: "images/mobland.webp", moods: ["Динамичные", "Напряжённые", "Мрачные", "На вечер", "Короткие"],
    desc: "Криминальная драма о борьбе влиятельных семей за власть.", director: "Энтони Бирн, Лоуренс Гоф, Гай Ричи, Даниэль Сыркин", cast: "Том Харди, Пирс Броснан, Пэдди Консидайн, Хелен Миррен, Джоэнн Фрогатт"
  },
  {
    id: 14, title: "Слово пацана: Кровь на асфальте", year: 2026, type: "Сериал", genre: "Драма", country: "Россия", rating: null, duration: 50,
    poster: "images/word-boy.webp", moods: ["Напряжённые", "Для размышлений", "Мрачные", "Короткие"],
    desc: "Криминальная драма о подростковых группировках и жизни в конце 1980-х.", director: "Жора Крыжовников", cast: "Леон Кемстач, Рузиль Минекаев, Иван Янковский, Слава Копейкин, Никита Кологривый"
  },
  {
    id: 15, title: "Бегущий по лезвию 2099", year: 2026, type: "Сериал", genre: "Фантастика", country: "США", rating: null, duration: 50,
    poster: "images/blade-runner-2099.webp", moods: ["Атмосферные", "Для размышлений", "Мрачные", "Вдохновляющие", "Короткие"],
    desc: "Новая история в мире «Бегущего по лезвию».", director: "Джонатан ван Тюллекен", cast: "Мишель Йео, Хантер Шафер, Том Бёрк, Льюис Гриббен, Джонни Харрис"
  },
  {
    id: 16, title: "Рождение империи", year: 2026, type: "Фильм", genre: "Исторический", country: "Россия", rating: null, duration: 0,
    poster: "images/birth-of-empire.webp", moods: ["Для размышлений", "Атмосферные", "Вдохновляющие"],
    desc: "Историческая драма о Петре I и борьбе за выход России к морю.", director: "Андрей Кравчук", cast: "Александр Горбатов, Милош Бикович, Юлия Пересильд, Сергей Безруков"
  },
  {
    id: 17,
    title: "Девятая планета",
    year: 2026,
    type: "Фильм",
    genre: "Фантастика",
    country: "Россия",
    rating: 4.9,
    duration: 103,
    poster: "images/poster_17.jpg",
    moods: ["Атмосферные", "Для размышлений", "Загадочные", "Вдохновляющие"],
    desc: "Фантастическая история о загадочной планете и необычном путешествии.",
    director: "Николай Рыбников",
    cast: "Юра Борисов, Ирина Старшенбаум, Алексей Серебряков, Максим Емельянов, Даниил Спиваковский",
  },
  {
    id: 18,
    title: "Бегущий в лабиринте",
    year: 2014,
    type: "Фильм",
    genre: "Фантастика",
    country: "США, Великобритания",
    rating: 6.7,
    duration: 113,
    poster: "images/poster_18.jpg",
    moods: ["Динамичные", "Напряжённые", "Вдохновляющие", "На вечер"],
    desc: "Томас оказывается в загадочном лабиринте вместе с группой подростков и пытается найти выход.",
    director: "Уэс Болл",
    cast: "Дилан О’Брайен, Томас Сэнгстер, Кая Скоделарио, Уилл Поултер, Ки Хон Ли",
  },
  {
    id: 19,
    title: "Битва моторов",
    year: 2026,
    type: "Фильм",
    genre: "Приключения",
    country: "Россия",
    rating: 7.0,
    duration: 144,
    poster: "images/poster_19.jpg",
    moods: ["Динамичные", "Напряжённые", "Вдохновляющие"],
    desc: "Приключенческая драма о мире автомобильных гонок.",
    director: "Илья Маланин",
    cast: "Иван Янковский, Юра Борисов, Паулина Андреева, Ехезкель Лазаров, Алексей Гуськов",
  },
  {
    id: 20,
    title: "Дюна",
    year: 2021,
    type: "Фильм",
    genre: "Фантастика",
    country: "США",
    rating: 7.8,
    duration: 155,
    poster: "images/poster_20.jpg",
    moods: ["Атмосферные", "Для размышлений", "Вдохновляющие", "На вечер"],
    desc: "Пол Атрейдес отправляется на пустынную планету Арракис, где решается судьба его семьи и целого мира.",
    director: "Дени Вильнёв",
    cast: "Тимоти Шаламе, Ребекка Фергюсон, Зендея",
  },
  {
    id: 21,
    title: "Дюна: Часть третья",
    year: 2026,
    type: "Фильм",
    genre: "Фантастика",
    country: "США",
    rating: null,
    duration: 0,
    poster: "images/poster_21.jpg",
    moods: ["Атмосферные", "Напряжённые", "Мрачные", "Вдохновляющие"],
    desc: "Продолжение истории во вселенной «Дюны».",
    director: "Дени Вильнёв",
    cast: "Тимоти Шаламе, Зендея, Ребекка Фергюсон, Флоренс Пью, Роберт Паттинсон",
  },
  {
    id: 22,
    title: "Конец ***го мира",
    year: 2017,
    type: "Сериал",
    genre: "Драма",
    country: "Великобритания",
    rating: null,
    duration: 22,
    poster: "images/poster_22.jpg",
    moods: ["Для размышлений", "Напряжённые", "Мрачные", "Романтичные", "Короткие"],
    desc: "Чёрная комедия о двух подростках, которые отправляются в необычное путешествие.",
    director: "Джонатан Энтвистл, Люси Тчёрниак",
    cast: "Алекс Лоутер, Джессика Барден, Наоми Аки, Стив Орэм",
  },
  {
    id: 23,
    title: "Красота",
    year: 2026,
    type: "Сериал",
    genre: "Драма",
    country: "Россия",
    rating: null,
    duration: 50,
    poster: "images/poster_23.jpg",
    moods: ["Напряжённые", "Для размышлений", "Романтичные", "Мрачные", "Короткие"],
    desc: "Драматическая история о мире внешнего блеска, амбиций и скрытых обстоятельств.",
    director: "Майкл Аппендаль, Алексис Мартин Вудалл, Райан Мёрфи, Кристл Роберсон",
    cast: "Эван Питерс, Энтони Рамос, Эштон Кутчер, Ребекка Холл, Изабелла Росселлини",
  },
  {
    id: 24,
    title: "Менталист",
    year: 2008,
    type: "Сериал",
    genre: "Детектив",
    country: "США",
    rating: null,
    duration: 43,
    poster: "images/poster_24.jpg",
    moods: ["Для размышлений", "Напряжённые", "Загадочные", "На вечер", "Короткие"],
    desc: "Консультант Патрик Джейн помогает расследовать сложные преступления, используя наблюдательность и психологию.",
    director: "Крис Лонг, Эрик Ланёвилль, Джон Шоуолтер",
    cast: "Саймон Бейкер, Робин Танни, Тим Кан, Овайн Йомэн, Аманда Ригетти",
  },
  {
    id: 25,
    title: "Мосгаз",
    year: 2012,
    type: "Сериал",
    genre: "Детектив",
    country: "Россия",
    rating: null,
    duration: 50,
    poster: "images/poster_25.jpg",
    moods: ["Напряжённые", "Для размышлений", "Загадочные", "Мрачные", "Короткие"],
    desc: "Детективный сериал о расследованиях следователя Ивана Черкасова.",
    director: "Андрей Малюков",
    cast: "Андрей Смоляков, Марина Александрова, Максим Матвеев, Юрий Чурсин, Агния Кузнецова",
  },
  {
    id: 26,
    title: "Один дома",
    year: 1990,
    type: "Фильм",
    genre: "Комедия",
    country: "США",
    rating: null,
    duration: 103,
    poster: "images/poster_26.jpg",
    moods: ["Лёгкие", "Динамичные", "Уютные", "С юмором", "На вечер"],
    desc: "Мальчик остаётся дома один накануне Рождества и должен справиться с неожиданными гостями.",
    director: "Крис Коламбус",
    cast: "Маколей Калкин, Джо Пеши",
  },
  {
    id: 27,
    title: "Одиссея",
    year: 2026,
    type: "Фильм",
    genre: "Приключения",
    country: "США, Великобритания",
    rating: null,
    duration: 0,
    poster: "images/poster_27.jpg",
    moods: ["Атмосферные", "Динамичные", "Вдохновляющие", "На вечер"],
    desc: "Кинематографическая адаптация древнегреческого эпоса о путешествии Одиссея.",
    director: "Кристофер Нолан",
    cast: "Мэтт Дэймон, Том Холланд, Энн Хэтэуэй, Роберт Паттинсон, Зендея",
  },
  {
    id: 28,
    title: "Очарованные",
    year: 1998,
    type: "Сериал",
    genre: "Фэнтези",
    country: "США",
    rating: null,
    duration: 42,
    poster: "images/poster_28.jpg",
    moods: ["Атмосферные", "Лёгкие", "Уютные", "Романтичные", "Загадочные", "На вечер", "Короткие"],
    desc: "Три сестры узнают, что обладают магическими способностями, и защищают мир от сверхъестественных угроз.",
    director: "Джеймс Л. Конуэй, Джон Т. Кречмер, Крейг Зиск",
    cast: "Шеннен Доэрти, Холли Мари Комбс, Алисса Милано, Роуз Макгоуэн, Брайан Краузе",
  },
  {
    id: 29,
    title: "Плетёный муж",
    year: 2025,
    type: "Фильм",
    genre: "Драма",
    country: "—",
    rating: null,
    duration: 0,
    poster: "images/poster_29.jpg",
    moods: ["Атмосферные", "Для размышлений", "Мрачные", "Романтичные"],
    desc: "История о необычном создании и отношениях между людьми.",
    director: "Алекс Хьюстон Фишер, Элинор Уилсон",
    cast: "Оливия Колман, Александр Скарсгард, Питер Динклэйдж, Элизабет Дебики, Марли Сиу",
  },
  {
    id: 30,
    title: "Обитель зла",
    year: 2026,
    type: "Фильм",
    genre: "Фантастика",
    country: "США, Германия",
    rating: null,
    duration: 95,
    poster: "images/poster_30.jpg",
    moods: ["Динамичные", "Напряжённые", "Мрачные", "На вечер", "Короткие"],
    desc: "Перезапуск хоррор-франшизы по мотивам игр Resident Evil: самостоятельная история с клаустрофобной атмосферой.",
    director: "Зак Креггер",
    cast: "Пол Уолтер Хаузер, Остин Абрамс, Кали Реис, Зак Черри, Джонно Уилсон",
  },
  {
    id: 31,
    title: "Семь",
    year: 1995,
    type: "Фильм",
    genre: "Триллер",
    country: "США",
    rating: null,
    duration: 127,
    poster: "images/poster_31.jpg",
    moods: ["Напряжённые", "Для размышлений", "Мрачные", "Загадочные"],
    desc: "Два детектива расследуют серию преступлений, связанных с семью смертными грехами.",
    director: "Дэвид Финчер",
    cast: "Брэд Питт, Морган Фриман",
  },
  {
    id: 32,
    title: "Скрудж: Рождественская песнь",
    year: 2022,
    type: "Фильм",
    genre: "Мультфильм",
    country: "Великобритания",
    rating: null,
    duration: 96,
    poster: "images/poster_32.jpg",
    moods: ["Лёгкие", "Атмосферные", "Уютные", "С юмором", "На вечер", "Короткие"],
    desc: "Музыкальная анимационная версия рождественской истории о перемене Скруджа.",
    director: "Стивен Доннелли",
    cast: "Люк Эванс, Оливия Колман, Джесси Бакли, Джонатан Прайс",
  },
  {
    id: 33,
    title: "Уэнсдэй",
    year: 2022,
    type: "Сериал",
    genre: "Фэнтези",
    country: "США",
    rating: null,
    duration: 45,
    poster: "images/poster_33.jpg",
    moods: ["Атмосферные", "Для размышлений", "Загадочные", "Мрачные", "На вечер", "Короткие"],
    desc: "Уэнсдэй Аддамс расследует загадочные события в академии «Невермор».",
    director: "Тим Бёртон, Джеймс Маршалл, Ганджа Монтейру, Пако Кабесас",
    cast: "Дженна Ортега, Эмма Майерс, Хантер Духэн, Кэтрин Зета-Джонс, Луис Гусман",
  },
  {
    id: 34,
    title: "Холод",
    year: 2025,
    type: "Сериал",
    genre: "Драма",
    country: "Россия",
    rating: null,
    duration: 45,
    poster: "images/poster_34.jpg",
    moods: ["Атмосферные", "Напряжённые", "Мрачные", "На вечер", "Короткие"],
    desc: "Драматическая история с атмосферой напряжения и тайны.",
    director: "Алексей Казаков",
    cast: "Любовь Аксёнова, Лариса Гузеева, Линда Лапиньш, Пётр Фёдоров, Александр Аверин",
  },
  {
    id: 35,
    title: "Человек-паук: Новый дом",
    year: 2026,
    type: "Фильм",
    genre: "Фантастика",
    country: "США",
    rating: null,
    duration: 0,
    poster: "images/poster_35.jpg",
    moods: ["Динамичные", "Напряжённые", "Вдохновляющие", "На вечер"],
    desc: "Новая история о Человеке-пауке.",
    director: "Дестин Дэниел Креттон",
    cast: "Том Холланд, Зендея, Джейкоб Баталон, Сэди Синк",
  },
  {
    id: 36,
    title: "Эйфория",
    year: 2019,
    type: "Сериал",
    genre: "Драма",
    country: "США",
    rating: null,
    duration: 55,
    poster: "images/poster_36.jpg",
    moods: ["Для размышлений", "Напряжённые", "Мрачные", "Романтичные", "Короткие"],
    desc: "Драматический сериал о жизни старшеклассников, их отношениях и взрослении.",
    director: "Сэм Левинсон",
    cast: "Зендея, Хантер Шафер",
  }
];

/* Реальные оценки зрителей. src: КП — Кинопоиск, IMDb — IMDb. Данные на декабрь 2026.
   Если оценки нет (фильм ещё не вышел или голосов слишком мало), поле остаётся null — число не придумываем. */
const ratingData = {
  1: [7.6, "КП"], 2: [8.5, "IMDb"], 3: [8.3, "IMDb"], 4: [8.6, "IMDb"], 5: [9.1, "IMDb"], 6: [7.8, "IMDb"],
  13: [8.2, "КП"], 17: [4.9, "КП"], 18: [6.8, "IMDb"], 19: [7.0, "КП"], 20: [8.0, "IMDb"],
  22: [8.0, "IMDb"], 24: [8.2, "IMDb"], 26: [7.7, "IMDb"], 28: [7.1, "IMDb"],
  31: [8.6, "IMDb"], 33: [8.1, "IMDb"], 36: [8.3, "IMDb"],
};
titles.forEach((w) => {
  const r = ratingData[w.id];
  w.rating = r ? r[0] : null;
  w.ratingSrc = r ? r[1] : "";
});
const popularIds = [7, 8, 10, 9, 11, 12, 29, 32, 30, 27, 34, 23, 35, 17, 28, 13, 1, 2, 3, 4, 5, 6, 14, 15, 16, 18, 19, 20, 21, 22, 24, 25, 26, 31, 33, 36];

const $ = (s) => document.querySelector(s);
const read = (key, fallback) => {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v ?? fallback;
  } catch {
    return fallback;
  }
};
const favKey = "tk_favorites_v3",
  statusKey = "tk_statuses_v3",
  moodKey = "tk_moods_v3";
const getFav = () => read(favKey, []),
  getStatuses = () => read(statusKey, {}),
  getMood = () => read(moodKey, []);
const isFav = (id) => getFav().includes(id);
function toggleFav(id) {
  const a = getFav();
  localStorage.setItem(
    favKey,
    JSON.stringify(a.includes(id) ? a.filter((x) => x !== id) : [...a, id]),
  );
  refresh();
}
function setStatus(id, status) {
  const s = getStatuses();
  if (status) s[id] = status;
  else delete s[id];
  localStorage.setItem(statusKey, JSON.stringify(s));
  refresh();
}
function statusOf(w) {
  return getStatuses()[w.id] || "";
}
function esc(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function ratingHtml(w) {
  if (w.rating != null && Number.isFinite(Number(w.rating)))
    return `<span class="rating">★ ${Number(w.rating).toFixed(1)}<small>${w.ratingSrc}</small></span>`;
  return `<span class="rating rating-soon">${w.year >= 2025 ? "Новинка" : "Без оценки"}</span>`;
}
function card(w) {
  const fav = isFav(w.id);
  const ratingMarkup = ratingHtml(w);
  return `<article class="movie-card"><div class="poster-wrap"><a href="detail.html?id=${w.id}" aria-label="Открыть ${esc(w.title)}"><img class="poster" src="../${w.poster}" alt="Постер: ${esc(w.title)}" loading="lazy"></a><button class="bookmark ${fav ? "is-active" : ""}" data-fav="${w.id}" aria-label="${fav ? "Убрать из избранного" : "Добавить в избранное"}" title="${fav ? "Убрать из избранного" : "В избранное"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4.5A1.5 1.5 0 0 1 8 3h8a1.5 1.5 0 0 1 1.5 1.5V21L12 17.2 6.5 21z"/></svg></button></div><a class="movie-name" href="detail.html?id=${w.id}">${esc(w.title)}</a><div class="movie-meta">${ratingMarkup}<span>${w.type} · ${w.year}</span></div></article>`;
}
function render(
  el,
  arr,
  empty = "По этому запросу ничего не найдено. Измени параметры поиска.",
) {
  if (!el) return;
  el.innerHTML = arr.length
    ? arr.map(card).join("")
    : `<div class="empty-state">${empty}</div>`;
}
function catalogItems() {
  let q = ($("#catalog-search")?.value || "").trim().toLocaleLowerCase("ru"),
    genre = $("#genre-filter")?.value || "Все",
    type = $("#type-filter")?.value || "Все",
    year = $("#year-filter")?.value || "Все",
    rating = $("#rating-filter")?.value || "Все",
    country = $("#country-filter")?.value || "Все",
    sort = $("#sort-filter")?.value || "Популярные";
  let a = titles.filter(
    (w) =>
      (!q ||
        `${w.title} ${w.genre} ${w.country} ${w.cast}`
          .toLocaleLowerCase("ru")
          .includes(q)) &&
      (genre === "Все" || w.genre === genre) &&
      (type === "Все" || w.type === type) &&
      (year === "Все" || String(w.year) === year) &&
      (country === "Все" || w.country === country) &&
      (rating === "Все" || w.rating >= Number(rating)),
  );
  if (sort === "По названию")
    a.sort((x, y) => x.title.localeCompare(y.title, "ru"));
  else if (sort === "По году") a.sort((x, y) => y.year - x.year);
  else if (sort === "По рейтингу")
    a.sort((x, y) => (y.rating ?? -1) - (x.rating ?? -1));
  else {
    const rank = new Map(popularIds.map((id, index) => [id, index]));
    a.sort((x, y) => rank.get(x.id) - rank.get(y.id));
  }
  return a;
}
function moodItems() {
  const moodButtons = [...document.querySelectorAll("[data-mood]")];
  const moods = moodButtons.length
    ? moodButtons
        .filter((x) => x.classList.contains("selected"))
        .map((x) => x.dataset.mood)
    : getMood();
  if (!moods.length) return [];

  const genre = $("#mood-genre")?.value || "Все";
  const type = $("#mood-type")?.value || "Все";
  const duration = $("#mood-duration")?.value || "Все";

  return titles
    .map((w) => ({
      ...w,
      score: moods.filter((m) => w.moods.includes(m)).length,
    }))
    .filter(
      (w) =>
        w.score > 0 &&
        (genre === "Все" || w.genre === genre) &&
        (type === "Все" || w.type === type) &&
        (duration === "Все" ||
          (duration === "До 2 часов" && w.duration > 0 && w.duration < 120) ||
          (duration === "Более 2 часов" && w.duration >= 120)),
    )
    .sort(
      (a, b) =>
        b.score - a.score ||
        (b.rating ?? 0) - (a.rating ?? 0) ||
        a.title.localeCompare(b.title, "ru"),
    );
}
function collectionItems() {
  const tab =
    new URLSearchParams(location.search).get("tab") ||
    document.querySelector(".tab.active")?.dataset.tab ||
    "Все";

  // В коллекцию попадают только произведения, которые пользователь
  // добавил в избранное или которым назначил личный статус.
  const savedTitles = titles.filter((w) => isFav(w.id) || statusOf(w));

  if (tab === "Все") return savedTitles;
  if (tab === "Фильмы") return savedTitles.filter((w) => w.type === "Фильм");
  if (tab === "Сериалы") return savedTitles.filter((w) => w.type === "Сериал");
  if (tab === "Избранное") return titles.filter((w) => isFav(w.id));
  if (["Смотрю", "Буду смотреть", "Просмотрено"].includes(tab)) {
    return titles.filter((w) => statusOf(w) === tab);
  }
  return [];
}
function searchItems() {
  const q = (
    new URLSearchParams(location.search).get("q") ||
    $("#search-input")?.value ||
    ""
  )
    .trim()
    .toLocaleLowerCase("ru");
  return q
    ? titles.filter((w) =>
        `${w.title} ${w.genre} ${w.country} ${w.cast} ${w.director}`
          .toLocaleLowerCase("ru")
          .includes(q),
      )
    : titles;
}
function showDetail() {
  const el = $("#detail-content");
  if (!el) return;
  const id = Number(new URLSearchParams(location.search).get("id")) || 1,
    w = titles.find((x) => x.id === id) || titles[0];
  document.title = `${w.title} — ТВОЕ КИНО`;
  el.innerHTML = `<div class="detail-layout"><div class="detail-poster"><img src="../${w.poster}" alt="Постер: ${esc(w.title)}"></div><div class="detail-info"><div class="eyebrow">${w.type} · ${w.year} · ${w.country}</div><h1>${esc(w.title)}</h1><div class="detail-facts">${ratingHtml(w)}<span>${w.genre}</span>${w.duration ? `<span>${w.duration} мин.</span>` : ""}</div><p class="detail-desc">${esc(w.desc)}</p><div class="detail-actions"><button class="btn" data-fav="${w.id}">${isFav(w.id) ? "В избранном" : "Добавить в избранное"}</button><label class="status-control">Мой статус<select id="detail-status"><option value="">Не отмечено</option>${["Буду смотреть", "Смотрю", "Просмотрено"].map((s) => `<option ${statusOf(w) === s ? "selected" : ""}>${s}</option>`).join("")}</select></label></div><div class="detail-extra"><p><b>Режиссёр:</b> ${esc(w.director)}</p><p><b>В ролях:</b> ${esc(w.cast)}</p><p><b>Настроение:</b> ${w.moods.map(esc).join(", ")}</p></div></div></div>`;
  $("#detail-status")?.addEventListener("change", (e) =>
    setStatus(w.id, e.target.value),
  );
  render(
    $("#related-grid"),
    titles
      .filter((x) => x.id !== w.id && x.moods.some((m) => w.moods.includes(m)))
      .slice(0, 5),
  );
}
function refresh() {
  render(
    $("#popular-grid"),
    popularIds.slice(0, 10).map((id) => titles.find((w) => w.id === id)).filter(Boolean),
  );
  render($("#catalog-grid"), catalogItems());
  render($("#mood-results"), moodItems(), "Выбери хотя бы одно настроение, чтобы получить подборку.");
  render($("#collection-grid"), collectionItems(), "Коллекция пока пуста. Добавь произведения в избранное или укажи для них статус на странице произведения.");
  render($("#search-results"), searchItems());
  showDetail();
  const count = $("#fav-count");
  if (count) count.textContent = getFav().length;
  const found = $("#mood-count");
  if (found) found.textContent =
    document.querySelectorAll("[data-mood].selected").length || getMood().length
      ? `Найдено: ${moodItems().length}`
      : "Выбери настроение";
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-fav]");
  if (b) {
    e.preventDefault();
    toggleFav(Number(b.dataset.fav));
  }
  const tab = e.target.closest(".tab");
  if (tab) {
    document
      .querySelectorAll(".tab")
      .forEach((x) => x.classList.toggle("active", x === tab));
    const u = new URL(location.href);
    u.searchParams.set("tab", tab.dataset.tab);
    history.replaceState({}, "", u);
    render($("#collection-grid"), collectionItems(), "Коллекция пока пуста. Добавь произведения в избранное или укажи для них статус на странице произведения.");
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(location.search);
  if (params.has("tab")) {
    const activeTab = params.get("tab");
    document.querySelectorAll(".tab").forEach((t) =>
      t.classList.toggle("active", t.dataset.tab === activeTab),
    );
  }
  const requestedMood = params.get("mood");
  if (requestedMood) localStorage.setItem(moodKey, JSON.stringify([requestedMood]));
  const savedMoods = getMood();
  document.querySelectorAll("[data-mood]").forEach((b) => {
    b.classList.toggle("selected", savedMoods.includes(b.dataset.mood));
    b.addEventListener("click", () => {
      b.classList.toggle("selected");
      const sel = [...document.querySelectorAll("[data-mood].selected")].map((x) => x.dataset.mood);
      localStorage.setItem(moodKey, JSON.stringify(sel));
      render($("#mood-results"), moodItems(), "Выбери хотя бы одно настроение, чтобы получить подборку.");
      const n = $("#mood-count");
      if (n) n.textContent = sel.length ? `Найдено: ${moodItems().length}` : "Выбери настроение";
    });
  });
  [
    "#catalog-search",
    "#genre-filter",
    "#type-filter",
    "#year-filter",
    "#rating-filter",
    "#country-filter",
    "#sort-filter",
  ].forEach((s) =>
    $(s)?.addEventListener("input", () =>
      render($("#catalog-grid"), catalogItems()),
    ),
  );
  ["#mood-genre", "#mood-type", "#mood-duration"].forEach((s) =>
    $(s)?.addEventListener("change", () => {
      render($("#mood-results"), moodItems(), "Выбери хотя бы одно настроение, чтобы получить подборку.");
      const n = $("#mood-count");
      if (n) n.textContent = document.querySelectorAll("[data-mood].selected").length
        ? `Найдено: ${moodItems().length}`
        : "Выбери настроение";
    }),
  );
  $("#mood-submit")?.addEventListener("click", () => {
    const m = [...document.querySelectorAll("[data-mood].selected")].map(
      (x) => x.dataset.mood,
    );
    localStorage.setItem(moodKey, JSON.stringify(m));
    render($("#mood-results"), moodItems(), "Выбери хотя бы одно настроение, чтобы получить подборку.");
    const n = $("#mood-count");
    if (n) n.textContent = m.length ? `Найдено: ${moodItems().length}` : "Выбери настроение";
    $("#results")?.scrollIntoView({ behavior: "smooth" });
  });
  $("#mood-reset")?.addEventListener("click", () => {
    localStorage.removeItem(moodKey);
    document
      .querySelectorAll("[data-mood]")
      .forEach((x) => x.classList.remove("selected"));
    ["#mood-genre", "#mood-type", "#mood-duration"].forEach((s) => {
      if ($(s)) $(s).selectedIndex = 0;
    });
    render($("#mood-results"), moodItems(), "Выбери хотя бы одно настроение, чтобы получить подборку.");
    const n = $("#mood-count");
    if (n) n.textContent = "Выбери настроение";
  });
  $("#search-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    location.href =
      "search.html?q=" + encodeURIComponent($("#search-input").value);
  });
  if ($("#search-input") && params.has("q"))
    $("#search-input").value = params.get("q");
  refresh();
});
