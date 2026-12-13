// Western Europe place names, vocabulary and map settings.
(() => {
  const worksheetSentences = [
      {
          nl: "Zoek de namen op in de atlas.",
          speak: "Zoek de namen op in de atlas",
          he: { trans: "חפש את השמות באטלס.", pron: "הגייה: זוּק דֶה נַאמֶן אוֹפּ אִין דֶה אַטְלַס" },
          ru: { trans: "Найдите названия в атласе.", pron: "Произношение: Зук де намен оп ин де атлас" },
          en: { trans: "Look up the names in the atlas.", pron: "Pronunciation: Zook de nah-men op in de at-las" },
          nl_info: { trans: "Gebruik het register achterin de atlas om de plaatsen te vinden.", pron: "Zoek = חפש / חפשו" }
      },
      {
          nl: "Gebruik de kaart op bladzijde 48.",
          speak: "Gebruik de kaart op bladzijde acht en veertig",
          he: { trans: "השתמש במפה בעמוד 48.", pron: "הגייה: חֶבְּרַאוּיק דֶה קַארְט אוֹפּ בְּלַדְזַיידֶה 48" },
          ru: { trans: "Используйте карту на странице 48.", pron: "Произношение: Хебрёйк де карт оп бладзейде 48" },
          en: { trans: "Use the map on page 48.", pron: "Pronunciation: Kheb-ruyk de kahrt op blad-zigh-de 48" },
          nl_info: { trans: "Kijk op pagina 48 van de atlas voor de kaart van West-Europa.", pron: "Bladzijde = pagina" }
      },
      {
          nl: "Kleur de bolletjes van de Plus TOPO die je ook voor de toets leert.",
          speak: "Kleur de bolletjes van de Plus TOPO die je ook voor de toets leert",
          he: { trans: "צבע את העיגולים של ה-Plus TOPO שאתה גם לומד למבחן.", pron: "טוֹטְס (toets) = מבחן | בּוֹלֶטְיֶס = עיגולים קטנים" },
          ru: { trans: "Закрасьте кружочки Plus TOPO, которые вы тоже учите к тесту.", pron: "тутс (toets) = тест | боллетьес = кружочки" },
          en: { trans: "Color the circles of the Plus TOPO that you are also learning for the test.", pron: "toets = test | bolletjes = little circles" },
          nl_info: { trans: "Niet iedereen hoeft de Plus TOPO te leren; kleur wat jij moet kennen.", pron: "De toets = het proefwerk" }
      }
  ];

  // 1. מילון מונחי הבסיס בהולנדית ב-4 שפות
  const coreVocabData = [
      {
          nl: "Landen",
          he: "מדינות", pron: "לַנְדֶן", tip: "יחיד: Land (ארץ / מדינה)",
          ru: "Страны", pron_ru: "Ланден", tip_ru: "Ед. число: het land (страна)",
          en: "Countries", pron_en: "lahn-den", tip_en: "Singular: het land (country)",
          nl_desc: "Staten met eigen grenzen (enkelvoud: het land)", pron_nl: "Lan-den", tip_nl: "A t/m G op de kaart"
      },
      {
          nl: "Hoofdsteden",
          he: "ערי בירה", pron: "הוֹפְד-סְטֶדֶן", tip: "Hoofd = ראש, Steden = ערים",
          ru: "Столицы", pron_ru: "Хофд-стеден", tip_ru: "Hoofd = голова/главный, Steden = города",
          en: "Capital Cities", pron_en: "hohfd-stay-den", tip_en: "Hoofd = head/main, Steden = cities",
          nl_desc: "De belangrijkste stad van een land, waar de regering zit", pron_nl: "Hoofd-ste-den", tip_nl: "1 t/m 6 op de kaart"
      },
      {
          nl: "Steden",
          he: "ערים", pron: "סְטֶדֶן", tip: "יחיד: Stad (עיר)",
          ru: "Города", pron_ru: "Стеден", tip_ru: "Ед. число: de stad (город)",
          en: "Cities", pron_en: "stay-den", tip_en: "Singular: de stad (city)",
          nl_desc: "Grote plaatsen waar veel mensen wonen (enkelvoud: de stad)", pron_nl: "Ste-den", tip_nl: "7 t/m 15 op de kaart"
      },
      {
          nl: "Wateren",
          he: "גופי מים (ימים ונהרות)", pron: "וַאטֶרֶן", tip: "Water = מים",
          ru: "Водные объекты (моря и реки)", pron_ru: "Ватерен", tip_ru: "Zee = море, Rivier = река",
          en: "Bodies of Water (Seas & Rivers)", pron_en: "vah-te-ren", tip_en: "Includes oceans, seas and rivers",
          nl_desc: "Oceanen, zeeën en rivieren op de kaart", pron_nl: "Wa-te-ren", tip_nl: "Kleine letters a t/m k"
      },
      {
          nl: "Gebieden",
          he: "אזורים / חבלים", pron: "חֶבִּידֶן", tip: "האות G בהולנדית נהגית כמו ח'",
          ru: "Регионы / области", pron_ru: "Хебиден", tip_ru: "Ед. число: het gebied (область)",
          en: "Regions / Areas", pron_en: "khe-bee-den", tip_en: "Singular: het gebied (area/region)",
          nl_desc: "Delen van een land of streken met een eigen naam", pron_nl: "Ge-bie-den", tip_nl: "Hoofdletters H t/m L"
      },
      {
          nl: "Gebergten",
          he: "רכסי הרים", pron: "חֶבֶּרְחְטֶן", tip: "Berg = הר",
          ru: "Горные хребты", pron_ru: "Хеберхтен", tip_ru: "De berg = гора",
          en: "Mountain Ranges", pron_en: "khe-berkh-ten", tip_en: "Berg = mountain",
          nl_desc: "Gebieden met veel hoge bergen bij elkaar", pron_nl: "Ge-berg-ten", tip_nl: "Kleine letters l, m, n"
      },
      {
          nl: "De kaart",
          he: "המפה", pron: "דֶה קַארְט", tip: "מופיע בהוראות המבחן",
          ru: "Карта", pron_ru: "Де карт", tip_ru: "De blinde kaart = контурная карта",
          en: "The Map", pron_en: "de kahrt", tip_en: "Used in test instructions",
          nl_desc: "Tekening van een gebied van bovenaf gezien", pron_nl: "De kaart", tip_nl: "Bladzijde 48 in de atlas"
      },
      {
          nl: "De toets",
          he: "המבחן / הבוחן", pron: "דֶה טוּטְס", tip: "Voor de toets = לקראת המבחן",
          ru: "Тест / контрольная", pron_ru: "Де тутс", tip_ru: "Voor de toets = для теста",
          en: "The Test / Quiz", pron_en: "de toots", tip_en: "Voor de toets = for the test",
          nl_desc: "Proefwerk op school om te kijken wat je hebt geleerd", pron_nl: "De toets", tip_nl: "Topografietoets"
      },
      {
          nl: "Bladzijde 48",
          he: "עמוד 48", pron: "בְּלַדְזַיידֶה 48", tip: "העמוד באטלס לבדיקת השמות",
          ru: "Страница 48", pron_ru: "Бладзейде 48", tip_ru: "Страница в школьном атласе",
          en: "Page 48", pron_en: "blad-zigh-de 48", tip_en: "The page number in the school atlas",
          nl_desc: "Acht-en-veertig: pagina in de atlas van West-Europa", pron_nl: "Blad-zij-de 48", tip_nl: "Kijk in de atlas"
      }
  ];

  // תרגומי כל 48 המקומות לרוסית, אנגלית והולנדית (עברית כבר קיימת ב-topoData)
  const itemI18n = {
      L_A: {
          ru: { name: "Ирландия", pron: "Ирланд", desc: "Островное государство к западу от Великобритании. Столица — Дублин (1)." },
          en: { name: "Ireland", pron: "EER-land", desc: "Island country west of Great Britain. Its capital city is Dublin (1)." },
          nl: { name: "Land (A)", pron: "Ier-land", desc: "Eilandstaat ten westen van het Verenigd Koninkrijk. De hoofdstad is Dublin (1)." }
      },
      L_B: {
          ru: { name: "Великобритания (Соединённое Королевство)", pron: "Ференихд Конинкрейк", desc: "Обведено пунктирной линией: включает Англию, Шотландию, Уэльс и Северную Ирландию. Столица — Лондон (2)." },
          en: { name: "United Kingdom", pron: "ver-AY-nikhd KOH-nink-riyk", desc: "Marked by a dashed line around England, Scotland, Wales, and Northern Ireland. Capital: London (2)." },
          nl: { name: "Land (B)", pron: "Ver-e-nigd Ko-nink-rijk", desc: "Bestaat uit Engeland, Schotland, Wales en Noord-Ierland. De hoofdstad is Londen (2)." }
      },
      L_C: {
          ru: { name: "Нидерланды (Голландия)", pron: "Недерланд", desc: "Граничит с Северным морем (c), Германией (D) и Бельгией (E)." },
          en: { name: "The Netherlands", pron: "NAY-der-land", desc: "Borders the North Sea (c), Germany (D), and Belgium (E)." },
          nl: { name: "Land (C)", pron: "Ne-der-land", desc: "Ligt aan de Noordzee (c), tussen Duitsland (D) en België (E)." }
      },
      L_D: {
          ru: { name: "Германия", pron: "Дёйтсланд", desc: "Большая страна к востоку от Нидерландов. Столица — Берлин (5)." },
          en: { name: "Germany", pron: "DOYTS-land", desc: "Large country east of the Netherlands. Its capital is Berlin (5)." },
          nl: { name: "Land (D)", pron: "Duits-land", desc: "Groot buurland ten oosten van Nederland. De hoofdstad is Berlijn (5)." }
      },
      L_E: {
          ru: { name: "Бельгия", pron: "Белхие", desc: "Южный сосед Нидерландов. Показана также на врезке внизу слева. Столица — Брюссель (3)." },
          en: { name: "Belgium", pron: "BEL-khee-uh", desc: "Southern neighbor of the Netherlands. Also shown in the inset map. Capital: Brussels (3)." },
          nl: { name: "Land (E)", pron: "Bel-gi-ë", desc: "Zuiderbuur van Nederland. Staat ook op het inzetkaartje linksonder. Hoofdstad: Brussel (3)." }
      },
      L_F: {
          ru: { name: "Люксембург (страна)", pron: "Люксембюрх", desc: "Маленькое государство между Бельгией, Германией и Францией." },
          en: { name: "Luxembourg (country)", pron: "LUK-sem-burkh", desc: "Small country located between Belgium, Germany, and France." },
          nl: { name: "Land (F)", pron: "Lux-em-burg", desc: "Klein landje ten zuiden van België, tussen Frankrijk en Duitsland." }
      },
      L_G: {
          ru: { name: "Франция", pron: "Франкрейк", desc: "Самая большая страна Западной Европы. Столица — Париж (6 - Parijs)." },
          en: { name: "France", pron: "FRANK-riyk", desc: "The largest country in Western Europe. Its capital is Paris (6 - Parijs)." },
          nl: { name: "Land (G)", pron: "Frank-rijk", desc: "Groot land in het zuiden van West-Europa. De hoofdstad is Parijs (6)." }
      },
      H_1: {
          ru: { name: "Дублин (столица Ирландии)", pron: "Даблин", desc: "Столица Ирландии (A), на восточном побережье острова." },
          en: { name: "Dublin (capital of Ireland)", pron: "DUB-lin", desc: "Capital city of Ireland (A), on the east coast of the island." },
          nl: { name: "Hoofdstad van Ierland (1)", pron: "Dub-lin", desc: "De hoofdstad van Ierland (A), aan de oostkust." }
      },
      H_2: {
          ru: { name: "Лондон (столица Великобритании)", pron: "Лонден", desc: "Столица Великобритании (B), расположена на реке Темзе (f)." },
          en: { name: "London (capital of the UK)", pron: "LON-den", desc: "Capital of the United Kingdom (B), located on the River Thames (f)." },
          nl: { name: "Hoofdstad van het VK (2)", pron: "Lon-den", desc: "Hoofdstad van het Verenigd Koninkrijk (B), ligt aan de rivier de Theems (f)." }
      },
      H_3: {
          ru: { name: "Брюссель (столица Бельгии)", pron: "Брюссел", desc: "Столица Бельгии (E). Также отмечена цифрой 3 на врезке Бельгии." },
          en: { name: "Brussels (capital of Belgium)", pron: "BRUS-sel", desc: "Capital of Belgium (E). Also shown in the Belgium inset map." },
          nl: { name: "Hoofdstad van België (3)", pron: "Brus-sel", desc: "Hoofdstad van België (E), ligt midden in het land." }
      },
      H_4: {
          ru: { name: "Люксембург (столица)", pron: "Люксембюрх", desc: "Столица государства Люксембург (F)." },
          en: { name: "Luxembourg City (capital)", pron: "LUK-sem-burkh", desc: "Capital city of the country of Luxembourg (F)." },
          nl: { name: "Hoofdstad van Luxemburg (4)", pron: "Lux-em-burg", desc: "De hoofdstad van het land Luxemburg (F), heeft dezelfde naam als het land." }
      },
      H_5: {
          ru: { name: "Берлин (столица Германии)", pron: "Берлейн", desc: "Столица Германии (D), расположена на северо-востоке страны." },
          en: { name: "Berlin (capital of Germany)", pron: "ber-LIYN", desc: "Capital of Germany (D), in the northeast of the country." },
          nl: { name: "Hoofdstad van Duitsland (5)", pron: "Ber-lijn", desc: "De hoofdstad van Duitsland (D), in het oosten van het land." }
      },
      H_6: {
          ru: { name: "Париж (столица Франции)", pron: "Парейс", desc: "Столица Франции (G), стоит на реке Сене (j - Seine)." },
          en: { name: "Paris (capital of France)", pron: "pa-RIYS", desc: "Capital of France (G), on the River Seine (j)." },
          nl: { name: "Hoofdstad van Frankrijk (6)", pron: "Pa-rijs", desc: "De hoofdstad van Frankrijk (G), ligt aan de rivier de Seine (j)." }
      },
      S_7: {
          ru: { name: "Глазго", pron: "Хласго", desc: "Крупный город в Шотландии (H - Schotland)." },
          en: { name: "Glasgow", pron: "GLAS-go", desc: "Major city in Scotland (H - Schotland)." },
          nl: { name: "Stad in Schotland (7)", pron: "Glas-gow", desc: "Grote stad in Schotland (H), in het noorden van het Verenigd Koninkrijk." }
      },
      S_8: {
          ru: { name: "Ливерпуль", pron: "Ливерпул", desc: "Портовый город на северо-западе Англии (I)." },
          en: { name: "Liverpool", pron: "LIV-er-pool", desc: "Port city in northwest England (I)." },
          nl: { name: "Stad in Engeland (8)", pron: "Li-ver-pool", desc: "Havenstad in het noordwesten van Engeland (I)." }
      },
      S_9: {
          ru: { name: "Антверпен", pron: "Антверпен", desc: "Крупный портовый город на севере Бельгии (цифра 9 на врезке) на реке Шельде (g)." },
          en: { name: "Antwerp", pron: "ANT-ver-pen", desc: "Major port city in northern Belgium (number 9 in the inset map) on the River Scheldt (g)." },
          nl: { name: "Stad in België (9)", pron: "Ant-wer-pen", desc: "Grote havenstad in Vlaanderen (België) aan de rivier de Schelde (g)." }
      },
      S_10: {
          ru: { name: "Кёльн", pron: "Кёлен", desc: "Крупный город на западе Германии на реке Рейн (i - Rijn)." },
          en: { name: "Cologne", pron: "KUH-len", desc: "Major city in western Germany on the River Rhine (i - Rijn)." },
          nl: { name: "Stad in Duitsland (10)", pron: "Keu-len", desc: "Grote stad in het westen van Duitsland aan de rivier de Rijn (i)." }
      },
      S_11: {
          ru: { name: "Гамбург", pron: "Хамбюрх", desc: "Крупный портовый город на севере Германии." },
          en: { name: "Hamburg", pron: "HAM-burkh", desc: "Major port city in northern Germany." },
          nl: { name: "Stad in Duitsland (11)", pron: "Ham-burg", desc: "Grote havenstad in het noorden van Duitsland." }
      },
      S_12: {
          ru: { name: "Мюнхен", pron: "Мюнхен", desc: "Крупный город на юге Германии, к северу от Альп (m)." },
          en: { name: "Munich", pron: "MUUN-khen", desc: "Major city in southern Germany, north of the Alps (m)." },
          nl: { name: "Stad in Duitsland (12)", pron: "Mün-chen", desc: "Grote stad in het zuiden van Duitsland, vlak bij de Alpen (m)." }
      },
      S_13: {
          ru: { name: "Бордо", pron: "Бордо", desc: "Город на юго-западе Франции, недалеко от Атлантического океана (a)." },
          en: { name: "Bordeaux", pron: "bor-DOH", desc: "City in southwestern France, near the Atlantic Ocean (a)." },
          nl: { name: "Stad in Frankrijk (13)", pron: "Bor-deaux", desc: "Stad in het zuidwesten van Frankrijk, vlak bij de Atlantische Oceaan (a)." }
      },
      S_14: {
          ru: { name: "Лион", pron: "Лион", desc: "Крупный город на юго-востоке Франции на реке Роне (k - Rhône)." },
          en: { name: "Lyon", pron: "lee-ON", desc: "Major city in southeastern France on the River Rhône (k)." },
          nl: { name: "Stad in Frankrijk (14)", pron: "Ly-on", desc: "Stad in het zuidoosten van Frankrijk aan de rivier de Rhône (k)." }
      },
      S_15: {
          ru: { name: "Марсель", pron: "Марсей", desc: "Портовый город на юге Франции на берегу Средиземного моря (e)." },
          en: { name: "Marseille", pron: "mar-SAY", desc: "Port city in southern France on the Mediterranean Sea (e)." },
          nl: { name: "Stad in Frankrijk (15)", pron: "Mar-seil-le", desc: "Grote havenstad in Zuid-Frankrijk aan de Middellandse Zee (e)." }
      },
      W_a: {
          ru: { name: "Атлантический океан", pron: "Атлантише Оцеан", desc: "Океан к западу от Ирландии, Великобритании и Франции." },
          en: { name: "Atlantic Ocean", pron: "at-LAN-ti-she oh-tsee-AHN", desc: "Large ocean west of Ireland, Great Britain, and France." },
          nl: { name: "Oceaan (a)", pron: "At-lan-ti-sche O-ce-aan", desc: "De grote oceaan ten westen van Europa." }
      },
      W_b: {
          ru: { name: "Ла-Манш (Английский канал)", pron: "Хет Канал", desc: "Пролив между Англией и Францией." },
          en: { name: "The English Channel", pron: "het ka-NAHL", desc: "Strait separating southern England from northern France." },
          nl: { name: "Zeestraat (b)", pron: "Het Ka-naal", desc: "Het water tussen Engeland en Frankrijk." }
      },
      W_c: {
          ru: { name: "Северное море", pron: "Норд-зей", desc: "Море между Великобританией, Нидерландами и Германией." },
          en: { name: "North Sea", pron: "NORD-zay", desc: "Sea located between Great Britain, the Netherlands, and Germany." },
          nl: { name: "Zee (c)", pron: "Noord-zee", desc: "De zee tussen het Verenigd Koninkrijk en Nederland." }
      },
      W_d: {
          ru: { name: "Балтийское море (Восточное море)", pron: "Ост-зей", desc: "Море к северо-востоку от Германии и восточнее Дании (Oost = восток)." },
          en: { name: "Baltic Sea", pron: "OHST-zay", desc: "Sea northeast of Germany and east of Denmark (literally 'East Sea')." },
          nl: { name: "Zee (d)", pron: "Oost-zee", desc: "De zee ten noordoosten van Duitsland en ten oosten van Denemarken." }
      },
      W_e: {
          ru: { name: "Средиземное море", pron: "Миддел-ландсе Зей", desc: "Море к югу от Франции." },
          en: { name: "Mediterranean Sea", pron: "MID-del-land-se zay", desc: "Sea located south of France." },
          nl: { name: "Zee (e)", pron: "Mid-del-land-se Zee", desc: "De warme zee ten zuiden van Frankrijk." }
      },
      W_f: {
          ru: { name: "Река Темза", pron: "Теймс", desc: "Река на юге Англии, протекающая через Лондон (2)." },
          en: { name: "River Thames", pron: "tayms", desc: "River in southern England flowing through London (2)." },
          nl: { name: "Rivier in Engeland (f)", pron: "Theems", desc: "De rivier in Engeland die door Londen (2) stroomt." }
      },
      W_g: {
          ru: { name: "Река Шельда", pron: "Схелде", desc: "Река на западе Бельгии (течет через Антверпен 9) в Нидерланды. Показана на врезке!" },
          en: { name: "River Scheldt", pron: "SKHEL-de", desc: "River flowing through western Belgium (Antwerp 9) into the Netherlands. Shown in the inset!" },
          nl: { name: "Rivier in België/NL (g)", pron: "Schel-de", desc: "Rivier die langs Antwerpen (9) naar Nederland stroomt (zie inzetkaartje)." }
      },
      W_h: {
          ru: { name: "Река Маас", pron: "Маас", desc: "Река, текущая из Франции через Бельгию в Нидерланды." },
          en: { name: "River Meuse (Maas)", pron: "mahs", desc: "River flowing from France through Belgium into the Netherlands." },
          nl: { name: "Rivier (h)", pron: "Maas", desc: "Rivier die vanuit Frankrijk via België naar Nederland stroomt." }
      },
      W_i: {
          ru: { name: "Река Рейн", pron: "Рейн", desc: "Крупная река, текущая из Альп через Германию (Кёльн 10) в Нидерланды." },
          en: { name: "River Rhine", pron: "riyn", desc: "Major river flowing from the Alps through western Germany (Cologne 10) into the Netherlands." },
          nl: { name: "Rivier (i)", pron: "Rijn", desc: "Belangrijke rivier die vanuit de Alpen via Duitsland (Keulen 10) Nederland binnenstroomt." }
      },
      W_j: {
          ru: { name: "Река Сена", pron: "Сен", desc: "Река на севере Франции, протекающая через Париж (6) в Ла-Манш." },
          en: { name: "River Seine", pron: "sen", desc: "River in northern France flowing through Paris (6) into the English Channel." },
          nl: { name: "Rivier in Frankrijk (j)", pron: "Sei-ne", desc: "Rivier in Noord-Frankrijk die door Parijs (6) stroomt." }
      },
      W_k: {
          ru: { name: "Река Рона", pron: "Рон", desc: "Река на юго-востоке Франции, течет через Лион (14) в Средиземное море." },
          en: { name: "River Rhône", pron: "rohn", desc: "River in southeastern France flowing through Lyon (14) to the Mediterranean Sea." },
          nl: { name: "Rivier in Frankrijk (k)", pron: "Rhô-ne", desc: "Rivier in Zuid-Frankrijk die langs Lyon (14) naar de Middellandse Zee stroomt." }
      },
      G_H: {
          ru: { name: "Шотландия", pron: "Схотланд", desc: "Северная часть острова Великобритания." },
          en: { name: "Scotland", pron: "SKHOT-land", desc: "The northern part of Great Britain." },
          nl: { name: "Gebied in het VK (H)", pron: "Schot-land", desc: "Het noordelijke deel van het Verenigd Koninkrijk (met stad Glasgow 7)." }
      },
      G_I: {
          ru: { name: "Англия", pron: "Энгеланд", desc: "Центральная и южная часть острова Великобритания." },
          en: { name: "England", pron: "ENG-uh-land", desc: "The largest central and southern part of Great Britain." },
          nl: { name: "Gebied in het VK (I)", pron: "En-ge-land", desc: "Het grootste deel van het Verenigd Koninkrijk (met Londen en Liverpool)." }
      },
      G_J: {
          ru: { name: "Рурская область (Рурский бассейн)", pron: "Рур-хебид", desc: "Важный промышленный и городской район на западе Германии недалеко от Нидерландов." },
          en: { name: "Ruhr Area", pron: "ROOR-khe-beed", desc: "Important urban and industrial area in western Germany, near the Netherlands." },
          nl: { name: "Gebied in Duitsland (J)", pron: "Ruhr-ge-bied", desc: "Dichtbevolkt gebied met veel steden en industrie in West-Duitsland." }
      },
      G_K: {
          ru: { name: "Фландрия", pron: "Фландерен", desc: "Северная половина Бельгии, где говорят по-нидерландски (на врезке слева внизу)." },
          en: { name: "Flanders", pron: "FLAHN-de-ren", desc: "Northern half of Belgium where Dutch (Flemish) is spoken (see Belgium inset)." },
          nl: { name: "Gebied in België (K)", pron: "Vlaan-de-ren", desc: "Het noordelijke deel van België waar Nederlands wordt gesproken." }
      },
      G_L: {
          ru: { name: "Валлония", pron: "Валлоние", desc: "Южная половина Бельгии, где говорят по-французски (на врезке слева внизу)." },
          en: { name: "Wallonia", pron: "wah-LOH-nee-uh", desc: "Southern half of Belgium where French is spoken (see Belgium inset)." },
          nl: { name: "Gebied in België (L)", pron: "Wal-lo-ni-ë", desc: "Het zuidelijke deel van België waar Frans wordt gesproken." }
      },
      M_l: {
          ru: { name: "Арденны", pron: "Арденнен", desc: "Лесистая возвышенность на юго-востоке Бельгии (маленькая буква l на врезке Бельгии)." },
          en: { name: "Ardennes", pron: "ar-DEN-nen", desc: "Forested hills and low mountain range in southeastern Belgium (lowercase l in inset)." },
          nl: { name: "Gebergte in België (l)", pron: "Ar-den-nen", desc: "Heuvelachtig en bosrijk gebied in het zuidoosten van België (kleine letter l)." }
      },
      M_m: {
          ru: { name: "Альпы", pron: "Алпен", desc: "Самые высокие горы Европы (на юго-востоке Франции, в Швейцарии, Италии и Австрии)." },
          en: { name: "The Alps", pron: "AHL-pen", desc: "Highest mountain range in Europe (southeastern France, Switzerland, Italy, Austria)." },
          nl: { name: "Gebergte (m)", pron: "Al-pen", desc: "Hooggebergte in onder andere Zuidoost-Frankrijk, Zwitserland en Oostenrijk." }
      },
      M_n: {
          ru: { name: "Пиренеи", pron: "Пиренейен", desc: "Горный хребет на границе между Францией и Испанией." },
          en: { name: "Pyrenees", pron: "pee-re-NAY-en", desc: "Mountain range forming the border between southern France and Spain." },
          nl: { name: "Gebergte (n)", pron: "Py-re-nee-ën", desc: "Hooggebergte op de grens van Zuid-Frankrijk en Spanje." }
      },
      P_NI: {
          ru: { name: "Северная Ирландия", pron: "Норд-Ирланд", desc: "Северная часть острова Ирландия, входит в состав Великобритании (B)." },
          en: { name: "Northern Ireland", pron: "NORD-EER-land", desc: "Northern part of the island of Ireland, part of the United Kingdom (B)." },
          nl: { name: "Plus TOPO (NI)", pron: "Noord-Ier-land", desc: "Noordelijk deel van het eiland Ierland dat bij het Verenigd Koninkrijk (B) hoort." }
      },
      P_WA: {
          ru: { name: "Уэльс", pron: "Уэйлс", desc: "Регион на западе Великобритании." },
          en: { name: "Wales", pron: "wayls", desc: "Country/region in the west of Great Britain, part of the UK." },
          nl: { name: "Plus TOPO (WA)", pron: "Wales", desc: "Deel van het Verenigd Koninkrijk ten westen van Engeland." }
      },
      P_NM: {
          ru: { name: "Нормандия", pron: "Нормандие", desc: "Регион на северо-западе Франции на берегу Ла-Манша." },
          en: { name: "Normandy", pron: "nor-MAN-dee-uh", desc: "Region in northwestern France along the English Channel." },
          nl: { name: "Plus TOPO (NM)", pron: "Nor-man-di-ë", desc: "Streek in het noordwesten van Frankrijk aan Het Kanaal." }
      },
      P_BR: {
          ru: { name: "Бретань", pron: "Бретанье", desc: "Крупный полуостров на северо-западе Франции, выступающий в Атлантический океан." },
          en: { name: "Brittany", pron: "bre-TAHN-yuh", desc: "Large peninsula in northwestern France jutting into the Atlantic Ocean." },
          nl: { name: "Plus TOPO (BR)", pron: "Bre-tag-ne", desc: "Groot schiereiland in het noordwesten van Frankrijk." }
      },
      P_CA: {
          ru: { name: "Кале", pron: "Кале", desc: "Портовый город на севере Франции в самом узком месте пролива Ла-Манш." },
          en: { name: "Calais", pron: "ka-LAY", desc: "Port city in northern France at the closest point to England." },
          nl: { name: "Plus TOPO (CA)", pron: "Ca-lais", desc: "Havenstad in Noord-Frankrijk waar Het Kanaal het smalst is." }
      },
      P_SB: {
          ru: { name: "Страсбург", pron: "Стратсбюрх", desc: "Город на востоке Франции на границе с Германией." },
          en: { name: "Strasbourg", pron: "STRAHTS-burkh", desc: "City in eastern France on the border with Germany." },
          nl: { name: "Plus TOPO (SB)", pron: "Straats-burg", desc: "Stad in het oosten van Frankrijk aan de grens met Duitsland." }
      },
      P_FF: {
          ru: { name: "Франкфурт", pron: "Франкфурт", desc: "Крупный финансовый и транспортный центр в Германии." },
          en: { name: "Frankfurt", pron: "FRANK-furt", desc: "Major city in central-western Germany." },
          nl: { name: "Plus TOPO (FF)", pron: "Frank-furt", desc: "Belangrijke stad in het midden-westen van Duitsland." }
      }
  };

  const topoData = [
      // --- Landen (A-G) ---
      { id: "L_A", code: "A", nl: "Ierland", he: "אירלנד", pron: "אִירְלַנְד", cat: "Landen", catHe: "מדינה", lat: 53.35, lng: -8.1, desc: "מדינת אי ממערב לבריטניה. עיר הבירה שלה היא דבלין (1)." },
      { id: "L_B", code: "B", nl: "Verenigd Koninkrijk", he: "הממלכה המאוחדת (בריטניה)", pron: "פֶרְאֵיינִיחְד קוֹנִינְקְרַייק", cat: "Landen", catHe: "מדינה", lat: 54.7, lng: -2.2, desc: "מסומנת במפה בקו מקווקו המקיף את אנגליה, סקוטלנד, ויילס וצפון אירלנד. בירתה לונדון (2)." },
      { id: "L_C", code: "C", nl: "Nederland", he: "הולנד", pron: "נֵדֶרְלַנְד", cat: "Landen", catHe: "מדינה", lat: 52.25, lng: 5.45, desc: "הולנד! גובלת בים הצפוני (c), בגרמניה (D) ובבלגיה (E)." },
      { id: "L_D", code: "D", nl: "Duitsland", he: "גרמניה", pron: "דַאוּיטְסְלַנְד", cat: "Landen", catHe: "מדינה", lat: 51.1, lng: 10.5, desc: "מדינה גדולה מזרחית להולנד. בירתה ברלין (5)." },
      { id: "L_E", code: "E", nl: "België", he: "בלגיה", pron: "בֶּלְחִיֶה", cat: "Landen", catHe: "מדינה", lat: 50.65, lng: 4.65, desc: "שכנתה של הולנד מדרום. מופיעה גם במפת ההגדלה המיוחדת. בירתה בריסל (3)." },
      { id: "L_F", code: "F", nl: "Luxemburg", he: "לוקסמבורג (מדינה)", pron: "לוּקְסֶמְבּוּרְך", cat: "Landen", catHe: "מדינה", lat: 49.82, lng: 6.12, desc: "מדינה קטנה בין בלגיה, גרמניה וצרפת." },
      { id: "L_G", code: "G", nl: "Frankrijk", he: "צרפת", pron: "פְרַנְקְרַייק", cat: "Landen", catHe: "מדינה", lat: 46.6, lng: 2.4, desc: "המדינה הגדולה במערב אירופה. בירתה פריז (6 - Parijs)." },

      // --- Hoofdsteden (1-6) ---
      { id: "H_1", code: "1", nl: "Dublin", he: "דבלין (בירת אירלנד)", pron: "דַאבְּלִין", cat: "Hoofdsteden", catHe: "עיר בירה", lat: 53.35, lng: -6.26, desc: "עיר הבירה של אירלנד (A), בחוף המזרחי של האי." },
      { id: "H_2", code: "2", nl: "Londen", he: "לונדון (בירת בריטניה)", pron: "לוֹנְדֶן", cat: "Hoofdsteden", catHe: "עיר בירה", lat: 51.51, lng: -0.13, desc: "עיר הבירה של הממלכה המאוחדת (B), שוכנת על נהר התמזה (f)." },
      { id: "H_3", code: "3", nl: "Brussel", he: "בריסל (בירת בלגיה)", pron: "בְּרוּסֶל", cat: "Hoofdsteden", catHe: "עיר בירה", lat: 50.85, lng: 4.35, desc: "עיר הבירה של בלגיה (E). מופיעה גם במפת ההגדלה של בלגיה." },
      { id: "H_4", code: "4", nl: "Luxemburg", he: "לוקסמבורג (עיר הבירה)", pron: "לוּקְסֶמְבּוּרְך", cat: "Hoofdsteden", catHe: "עיר בירה", lat: 49.61, lng: 6.13, desc: "עיר הבירה של מדינת לוקסמבורג (F)." },
      { id: "H_5", code: "5", nl: "Berlijn", he: "ברלין (בירת גרמניה)", pron: "בֶּרְלַיין", cat: "Hoofdsteden", catHe: "עיר בירה", lat: 52.52, lng: 13.40, desc: "עיר הבירה של גרמניה (D), בצפון-מזרח המדינה." },
      { id: "H_6", code: "6", nl: "Parijs", he: "פריז (בירת צרפת)", pron: "פָּרַייס", cat: "Hoofdsteden", catHe: "עיר בירה", lat: 48.86, lng: 2.35, desc: "עיר הבירה של צרפת (G), על נהר הסן (j - Seine)." },

      // --- Steden (7-15) ---
      { id: "S_7", code: "7", nl: "Glasgow", he: "גלאזגו", pron: "חְלַאסְגוֹ", cat: "Steden", catHe: "עיר", lat: 55.86, lng: -4.25, desc: "עיר גדולה בסקוטלנד (H - Schotland)." },
      { id: "S_8", code: "8", nl: "Liverpool", he: "ליברפול", pron: "לִיבֶרְפּוּל", cat: "Steden", catHe: "עיר", lat: 53.41, lng: -2.99, desc: "עיר נמל בצפון-מערב אנגליה (I)." },
      { id: "S_9", code: "9", nl: "Antwerpen", he: "אנטוורפן", pron: "אַנְטְווֶרְפֶּן", cat: "Steden", catHe: "עיר", lat: 51.22, lng: 4.40, desc: "עיר נמל גדולה בצפון בלגיה (מסומנת כ-9 במפת ההגדלה של בלגיה) על נהר הסכלדה (g)." },
      { id: "S_10", code: "10", nl: "Keulen", he: "קלן", pron: "קוֹלֶן", cat: "Steden", catHe: "עיר", lat: 50.94, lng: 6.96, desc: "עיר גדולה במערב גרמניה על נהר הריין (i - Rijn)." },
      { id: "S_11", code: "11", nl: "Hamburg", he: "המבורג", pron: "הַמְבּוּרְך", cat: "Steden", catHe: "עיר", lat: 53.55, lng: 10.00, desc: "עיר נמל גדולה בצפון גרמניה." },
      { id: "S_12", code: "12", nl: "München", he: "מינכן", pron: "מִינְכֶן", cat: "Steden", catHe: "עיר", lat: 48.14, lng: 11.58, desc: "עיר גדולה בדרום גרמניה, מצפון להרי האלפים (m)." },
      { id: "S_13", code: "13", nl: "Bordeaux", he: "בורדו", pron: "בּוֹרְדוֹ", cat: "Steden", catHe: "עיר", lat: 44.84, lng: -0.58, desc: "עיר בדרום-מערב צרפת, קרובה לאוקיינוס האטלנטי (a)." },
      { id: "S_14", code: "14", nl: "Lyon", he: "ליון", pron: "לִיוֹן", cat: "Steden", catHe: "עיר", lat: 45.76, lng: 4.84, desc: "עיר מרכזית בדרום-מזרח צרפת על נהר הרון (k - Rhône)." },
      { id: "S_15", code: "15", nl: "Marseille", he: "מרסיי", pron: "מַרְסֵיי", cat: "Steden", catHe: "עיר", lat: 43.30, lng: 5.37, desc: "עיר נמל בדרום צרפת לחוף הים התיכון (e)." },

      // --- Wateren (a-k) ---
      { id: "W_a", code: "a", nl: "Atlantische Oceaan", he: "האוקיינוס האטלנטי", pron: "אַטְלַנְטִישֶׁה אוֹצֵאָן", cat: "Wateren", catHe: "אוקיינוס", lat: 47.0, lng: -6.8, desc: "האוקיינוס הגדול ממערב לאירלנד, בריטניה וצרפת." },
      { id: "W_b", code: "b", nl: "Het Kanaal", he: "תעלת למאנש", pron: "הֶט קַנָאל", cat: "Wateren", catHe: "מצר ים", lat: 50.15, lng: -1.8, desc: "מצר הים המפריד בין אנגליה לצרפת." },
      { id: "W_c", code: "c", nl: "Noordzee", he: "הים הצפוני", pron: "נוֹרְד-זֵיי", cat: "Wateren", catHe: "ים", lat: 55.0, lng: 3.2, desc: "הים שבין בריטניה, הולנד, גרמניה ודנמרק." },
      { id: "W_d", code: "d", nl: "Oostzee", he: "הים הבלטי (הים המזרחי)", pron: "אוֹסְט-זֵיי", cat: "Wateren", catHe: "ים", lat: 54.65, lng: 13.2, desc: "הים בצפון-מזרח גרמניה ומזרחית לדנמרק (Oost = מזרח)." },
      { id: "W_e", code: "e", nl: "Middellandse Zee", he: "הים התיכון", pron: "מִידֶל-לַנְדְסֶה זֵיי", cat: "Wateren", catHe: "ים", lat: 42.1, lng: 5.2, desc: "הים שמדרום לצרפת." },
      { id: "W_f", code: "f", nl: "Theems", he: "נהר התמזה", pron: "טֵיימְס", cat: "Wateren", catHe: "נהר", lat: 51.55, lng: -1.15, desc: "הנהר בדרום אנגליה שעובר דרך לונדון (2)." },
      { id: "W_g", code: "g", nl: "Schelde", he: "נהר הסכלדה", pron: "סְכֶלְדֶה", cat: "Wateren", catHe: "נהר", lat: 50.98, lng: 3.75, desc: "נהר העובר במערב בלגיה (דרך אנטוורפן 9) להולנד. מופיע במפת ההגדלה של בלגיה!" },
      { id: "W_h", code: "h", nl: "Maas", he: "נהר המאס", pron: "מָאס", cat: "Wateren", catHe: "נהר", lat: 49.45, lng: 5.15, desc: "נהר הזורם מצרפת דרך בלגיה (ולוניה) להולנד." },
      { id: "W_i", code: "i", nl: "Rijn", he: "נהר הריין", pron: "רַיין", cat: "Wateren", catHe: "נהר", lat: 50.15, lng: 7.65, desc: "נהר מרכזי הזורם מהאלפים דרך מערב גרמניה (קלן 10) לתוך הולנד." },
      { id: "W_j", code: "j", nl: "Seine", he: "נהר הסן", pron: "סֵן", cat: "Wateren", catHe: "נהר", lat: 49.25, lng: 1.35, desc: "הנהר בצפון צרפת שעובר בפריז (6) ונשפך לתעלת למאנש." },
      { id: "W_k", code: "k", nl: "Rhône", he: "נהר הרון", pron: "רוֹן", cat: "Wateren", catHe: "נהר", lat: 44.55, lng: 4.75, desc: "נהר בדרום-מזרח צרפת העובר בליון (14) ונשפך לים התיכון." },

      // --- Gebieden (H-L) ---
      { id: "G_H", code: "H", nl: "Schotland", he: "סקוטלנד", pron: "סְכוֹטְלַנְד", cat: "Gebieden", catHe: "אזור / חבל", lat: 56.9, lng: -4.2, desc: "החלק הצפוני של האי הבריטי." },
      { id: "G_I", code: "I", nl: "Engeland", he: "אנגליה", pron: "אֶנְגֶלַנְד", cat: "Gebieden", catHe: "אזור / חבל", lat: 52.55, lng: -1.4, desc: "החלק המרכזי והדרומי של האי הבריטי." },
      { id: "G_J", code: "J", nl: "Ruhrgebied", he: "חבל הרוהר", pron: "רוּר-חֶבִּיד", cat: "Gebieden", catHe: "אזור תעשייה", lat: 51.52, lng: 7.25, desc: "אזור עירוני ותעשייתי חשוב במערב גרמניה, קרוב להולנד." },
      { id: "G_K", code: "K", nl: "Vlaanderen", he: "פלנדריה", pron: "פְלַאנְדֶרֶן", cat: "Gebieden", catHe: "אזור בבלגיה", lat: 51.05, lng: 3.25, desc: "החצי הצפוני של בלגיה שבו מדברים הולנדית (מופיע במפת ההגדלה בפינה השמאלית-תחתונה)." },
      { id: "G_L", code: "L", nl: "Wallonië", he: "ולוניה", pron: "וַאלוֹנִיֶה", cat: "Gebieden", catHe: "אזור בבלגיה", lat: 50.32, lng: 4.45, desc: "החצי הדרומי של בלגיה שבו מדברים צרפתית (מופיע במפת ההגדלה בפינה השמאלית-תחתונה)." },

      // --- Gebergten (l-n) ---
      { id: "M_l", code: "l", nl: "Ardennen", he: "הרי הארדנים", pron: "אַרְדֶנֶן", cat: "Gebergten", catHe: "רכס הרים", lat: 50.02, lng: 5.45, desc: "אזור גבעות והרים מיוער בדרום-מזרח בלגיה (אות l קטנה במפת ההגדלה של בלגיה)." },
      { id: "M_m", code: "m", nl: "Alpen", he: "הרי האלפים", pron: "אַלְפֶּן", cat: "Gebergten", catHe: "רכס הרים", lat: 46.3, lng: 8.6, desc: "רכס ההרים הגבוה באירופה (בדרום-מזרח צרפת, שווייץ, איטליה ואוסטריה)." },
      { id: "M_n", code: "n", nl: "Pyreneeën", he: "הרי הפירנאים", pron: "פִּירֶנֵייאֶן", cat: "Gebergten", catHe: "רכס הרים", lat: 42.65, lng: 0.6, desc: "רכס ההרים המהווה גבול בין דרום צרפת לספרד." },

      // --- Plus TOPO ---
      { id: "P_NI", code: "NI", nl: "Noord-Ierland", he: "צפון אירלנד", pron: "נוֹרְד-אִירְלַנְד", cat: "Plus TOPO", catHe: "Plus TOPO", lat: 54.65, lng: -6.6, desc: "החלק הצפוני של האי אירלנד, שייך לממלכה המאוחדת (B)." },
      { id: "P_WA", code: "WA", nl: "Wales", he: "ויילס", pron: "וֵיילְס", cat: "Plus TOPO", catHe: "Plus TOPO", lat: 52.3, lng: -3.7, desc: "חבל ארץ במערב בריטניה, שייך לממלכה המאוחדת." },
      { id: "P_NM", code: "NM", nl: "Normandië", he: "נורמנדי", pron: "נוֹרְמַנְדִיֶה", cat: "Plus TOPO", catHe: "Plus TOPO", lat: 49.15, lng: -0.5, desc: "חבל ארץ בצפון-מערב צרפת לחוף תעלת למאנש." },
      { id: "P_BR", code: "BR", nl: "Bretagne", he: "ברטאן", pron: "בְּרֶטַאנְיֶה", cat: "Plus TOPO", catHe: "Plus TOPO", lat: 48.2, lng: -3.0, desc: "חצי אי גדול בצפון-מערב צרפת הבולט לאוקיינוס האטלנטי." },
      { id: "P_CA", code: "CA", nl: "Calais", he: "קאלה", pron: "קַאלֵה", cat: "Plus TOPO", catHe: "Plus TOPO", lat: 50.95, lng: 1.86, desc: "עיר נמל בצפון צרפת בנקודה הקרובה ביותר לאנגליה." },
      { id: "P_SB", code: "SB", nl: "Straatsburg", he: "שטרסבורג", pron: "סְטְרָאטְסְבּוּרְך", cat: "Plus TOPO", catHe: "Plus TOPO", lat: 48.57, lng: 7.75, desc: "עיר במזרח צרפת על גבול גרמניה." },
      { id: "P_FF", code: "FF", nl: "Frankfurt", he: "פרנקפורט", pron: "פְרַנְקְפוּרְט", cat: "Plus TOPO", catHe: "Plus TOPO", lat: 50.11, lng: 8.68, desc: "עיר מרכזית במערב-מרכז גרמניה." }
  ];

  const STUDY_BOUNDS = [[42.3, -10.5], [59.0, 15.0]];
  const STUDY_COUNTRIES = ['Ireland', 'United Kingdom', 'Netherlands', 'Belgium', 'Luxembourg', 'France', 'Germany'];

  // נהרות (f: Theems, g: Schelde, h: Maas, i: Rijn, j: Seine, k: Rhône) - משותף למפה הגדולה ולמפה הקטנה
  const RIVER_LINES = [
      { name: 'Theems', coords: [[51.7, -1.8], [51.6, -1.2], [51.48, -0.5], [51.50, 0.0], [51.48, 0.6]] },
      { name: 'Schelde', coords: [[50.0, 3.2], [50.45, 3.5], [50.8, 3.6], [51.05, 3.72], [51.22, 4.40], [51.42, 4.15], [51.45, 3.55]] },
      { name: 'Maas', coords: [[48.0, 5.6], [49.2, 5.4], [50.1, 4.9], [50.46, 4.86], [50.64, 5.57], [51.1, 5.8], [51.75, 5.0], [51.9, 4.1]] },
      { name: 'Rijn', coords: [[47.55, 7.6], [48.57, 7.78], [49.5, 8.4], [50.0, 8.2], [50.36, 7.6], [50.94, 6.96], [51.45, 6.7], [51.85, 6.1], [51.95, 4.1]] },
      { name: 'Seine', coords: [[47.8, 4.5], [48.3, 3.5], [48.86, 2.35], [49.44, 1.09], [49.48, 0.12]] },
      { name: 'Rhône', coords: [[46.2, 6.1], [45.8, 5.4], [45.76, 4.84], [44.9, 4.8], [43.9, 4.8], [43.35, 4.8]] }
  ];

  function drawGeographicOverlays(map) {
      // 1. קו מקווקו סביב הממלכה המאוחדת (B - Verenigd Koninkrijk)
      const ukBoundary = [
          [59.2, -4.5], [58.5, -1.2], [55.0, 0.5], [51.2, 1.9],
          [49.8, -5.5], [51.8, -5.8], [53.8, -5.2], [54.0, -6.5],
          [54.5, -8.2], [55.5, -7.0], [57.8, -7.5], [59.2, -4.5]
      ];
      L.polyline(ukBoundary, {
          color: '#475569',
          weight: 2,
          dashArray: '6, 6',
          interactive: false
      }).addTo(map);

      // 2. נהרות מדויקים (f: Theems, g: Schelde, h: Maas, i: Rijn, j: Seine, k: Rhône)
      const rivers = RIVER_LINES;
      rivers.forEach(r => {
          L.polyline(r.coords, {
              color: '#0284c7',
              weight: 3.2,
              opacity: 0.85,
              interactive: false
          }).addTo(map);
      });

      // 3. רכסי הרים (l: Ardennen, m: Alpen, n: Pyreneeën)
      // Ardennen (l)
      L.polygon([
          [50.45, 4.8], [50.4, 6.0], [49.75, 6.0], [49.8, 4.7]
      ], { color: '#78350f', fillColor: '#92400e', fillOpacity: 0.28, weight: 1.5, dashArray: '4,4', interactive: false }).addTo(map);

      // Alpen (m)
      L.polygon([
          [44.2, 5.8], [45.8, 6.2], [47.3, 8.5], [47.6, 12.8],
          [46.4, 13.5], [45.6, 9.5], [44.8, 7.2], [44.0, 6.8]
      ], { color: '#78350f', fillColor: '#92400e', fillOpacity: 0.28, weight: 1.5, dashArray: '4,4', interactive: false }).addTo(map);

      // Pyreneeën (n)
      L.polygon([
          [43.3, -1.7], [42.9, 0.8], [42.45, 3.1], [42.1, 2.8], [42.4, 0.2], [42.9, -1.8]
      ], { color: '#78350f', fillColor: '#92400e', fillOpacity: 0.28, weight: 1.5, dashArray: '4,4', interactive: false }).addTo(map);

      // 4. חבל הרוהר (J - Ruhrgebied)
      L.polygon([
          [51.72, 6.65], [51.72, 7.85], [51.32, 7.85], [51.32, 6.65]
      ], { color: '#059669', fillColor: '#10b981', fillOpacity: 0.22, weight: 1.5, dashArray: '3,3', interactive: false }).addTo(map);

      // 5. קו ההפרדה בבלגיה בין פלנדריה (K) לוולוניה (L)
      L.polyline([
          [50.75, 2.85], [50.74, 3.8], [50.72, 4.5], [50.76, 5.7]
      ], { color: '#059669', weight: 2, dashArray: '5, 5', interactive: false }).addTo(map);
  }

  window.TOPO_REGION = {
    name: 'West-Europa',
    translations: {
      he: {
        hdrSub: 'לומדה מדויקת למבחן בגיאוגרפיה והולנדית (עמוד 48 - כל 48 הפריטים)',
        zoomAll: '🌍 כל מערב אירופה',
        zoomBelgium: '🔍 הגדלת בלגיה (K, L, l, g, 3, 9)',
        zoomUk: '🔍 בריטניה ואירלנד',
        pageTitle: 'לומדת טופוגרפיה: מערב אירופה והולנדית',
        filterAll: 'הצג הכל (48 סימונים)',
        filterLanden: 'מדינות - Landen (A-G)',
        filterHoofdsteden: 'ערי בירה - Hoofdsteden (1-6)',
        filterSteden: 'ערים - Steden (7-15)',
        filterWateren: 'ימים ונהרות - Wateren (a-k)',
        filterGebieden: 'אזורים - Gebieden (H-L)',
        filterGebergten: 'רכסי הרים - Gebergten (l-n)',
        legLanden: 'A-G מדינות',
        legHoofdsteden: '1-6 ערי בירה',
        legSteden: '7-15 ערים',
        legWateren: 'a-k מים ונהרות',
        legGebieden: 'H-L אזורים',
        legGebergten: 'l-n הרים',
        sidebarListTitle: '📋 רשימת הסימונים (48)',
        sentencesHeading: '📌 משפטים והוראות מתוך דף המבחן (לחץ על הרמקול כדי לשמוע בהולנדית)',
        tablesHeading: '📚 טבלת כל 48 המקומות למבחן לפי קטגוריות',
        miniMapAria: 'מפת מערב אירופה, מקום אחד מסומן בנקודה',
      },
      ru: {
        hdrSub: 'Интерактивный тренажер по географии Западной Европы и нидерландскому языку (48 объектов)',
        zoomAll: '🌍 Вся Западная Европа',
        zoomBelgium: '🔍 Увеличить Бельгию (K, L, l, g, 3, 9)',
        zoomUk: '🔍 Британия и Ирландия',
        pageTitle: 'Топография Западной Европы и нидерландский',
        filterAll: 'Показать все (48)',
        filterLanden: 'Страны - Landen (A-G)',
        filterHoofdsteden: 'Столицы - Hoofdsteden (1-6)',
        filterSteden: 'Города - Steden (7-15)',
        filterWateren: 'Моря и реки - Wateren (a-k)',
        filterGebieden: 'Регионы - Gebieden (H-L)',
        filterGebergten: 'Горы - Gebergten (l-n)',
        legLanden: 'A-G Страны',
        legHoofdsteden: '1-6 Столицы',
        legSteden: '7-15 Города',
        legWateren: 'a-k Воды и реки',
        legGebieden: 'H-L Регионы',
        legGebergten: 'l-n Горы',
        sidebarListTitle: '📋 Список объектов (48)',
        sentencesHeading: '📌 Фразы и инструкции из теста (нажмите на динамик для прослушивания)',
        tablesHeading: '📚 Полная таблица всех 48 объектов по категориям',
        miniMapAria: 'Карта Западной Европы, одно место отмечено точкой',
      },
      en: {
        hdrSub: 'Interactive Study Guide for West-Europe Geography & Dutch (Page 48 - All 48 Items)',
        zoomAll: '🌍 All West-Europe',
        zoomBelgium: '🔍 Zoom Belgium (K, L, l, g, 3, 9)',
        zoomUk: '🔍 UK & Ireland',
        pageTitle: 'Western Europe Topography & Dutch',
        filterAll: 'Show All (48 Items)',
        filterLanden: 'Countries - Landen (A-G)',
        filterHoofdsteden: 'Capitals - Hoofdsteden (1-6)',
        filterSteden: 'Cities - Steden (7-15)',
        filterWateren: 'Waters & Rivers - Wateren (a-k)',
        filterGebieden: 'Regions - Gebieden (H-L)',
        filterGebergten: 'Mountains - Gebergten (l-n)',
        legLanden: 'A-G Countries',
        legHoofdsteden: '1-6 Capitals',
        legSteden: '7-15 Cities',
        legWateren: 'a-k Waters',
        legGebieden: 'H-L Regions',
        legGebergten: 'l-n Mountains',
        sidebarListTitle: '📋 All 48 Map Items',
        sentencesHeading: '📌 Test Sheet Instructions in Dutch (Click speaker to listen)',
        tablesHeading: '📚 Complete Table of All 48 Study Items by Category',
        miniMapAria: 'Map of Western Europe with one place marked by a dot',
      },
      nl: {
        hdrSub: 'Interactieve oefenapp voor Cito 100 TOPO West-Europa (Bladzijde 48 - Alle 48 namen)',
        zoomAll: '🌍 Heel West-Europa',
        zoomBelgium: '🔍 Inzoomen op België (K, L, l, g, 3, 9)',
        zoomUk: '🔍 VK & Ierland',
        pageTitle: 'Topo West-Europa & Nederlands',
        filterAll: 'Toon alles (48 namen)',
        filterLanden: 'Landen (A-G)',
        filterHoofdsteden: 'Hoofdsteden (1-6)',
        filterSteden: 'Steden (7-15)',
        filterWateren: 'Wateren (a-k)',
        filterGebieden: 'Gebieden (H-L)',
        filterGebergten: 'Gebergten (l-n)',
        legLanden: 'A-G Landen',
        legHoofdsteden: '1-6 Hoofdsteden',
        legSteden: '7-15 Steden',
        legWateren: 'a-k Wateren',
        legGebieden: 'H-L Gebieden',
        legGebergten: 'l-n Gebergten',
        sidebarListTitle: '📋 Alle 48 namen op de kaart',
        sentencesHeading: '📌 Zinnen op het werkblad (Klik op de luidspreker om te luisteren)',
        tablesHeading: '📚 Volledig overzicht van alle 48 namen per categorie',
        miniMapAria: 'Kaart van West-Europa met één plaats aangegeven met een stip',
      },
    },
    topoData, itemI18n, worksheetSentences, coreVocabData,
    studyBounds: STUDY_BOUNDS,
    studyCountries: STUDY_COUNTRIES,
    rivers: RIVER_LINES,
    drawGeographicOverlays,
    miniBounds: { w: -10.8, e: 15.2, s: 41.5, n: 59.2 },
    mapOptions: { minZoom: 4 },
    quickViews: [
      { label: 'zoomBelgium', center: [50.65, 4.45], zoom: 8 },
      { label: 'zoomUk', center: [54.2, -3.8], zoom: 6 }
    ],
    initialItem: 'L_C',
    reviewKey: 'topo_hard_items_v1'
  };
})();
