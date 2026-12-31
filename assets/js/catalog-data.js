const catalog = {
ru:{
  nav:["Пресеты","Плагины","Темы","Стили NovelAI","Гайд","Обо мне"],
  badge:"Для TavoAI от @floryhibi",
  title:"FloryHibi",
  sub:"Мои плагины, темы, пресеты для TavoAI.",
  cta1:"♥ Пресеты",cta2:"Плагины",cta3:"Стили NovelAI",
  s1:"пресета",s2:"плагинов",s3:"стили",
  pTitle:"Пресеты",pLead:"Готовые пресеты для TavoAI.",dl:"Скачать",dev:"В разработке",
  abTitle:"Обо мне",abText:"Привет! Меня зовут FloryHibi, я — креатор для TavoAI. Я создаю плагины, темы, пресеты, красивые плашки и прочее. Вы можете найти меня в моём Discord-канале.",
  presets:[
    {n:"PeonySet 18+ v2",img:"assets/images/peonyset.jpg",langs:[{l:"RUS",f:["downloads/presets/peonyset/peonyset-18-v2.json","downloads/presets/peonyset/peonyset-regex-naistera.zip","downloads/presets/peonyset/peonyset-regex-yandex.zip"]},{l:"ENG",f:["downloads/presets/peonyset/peonyset-en.json","downloads/presets/peonyset/peonyset-regex-en.zip"]},{l:"ZHN"}],d:"Флагманский пресет для взрослых ролевых историй: глубокие персонажи, живые диалоги, тонкая настройка сцен. В комплекте — пресет и два файла регексов (NAISTERA и Yandex).",t:["Claude","18+"]},
    {n:"Jade Immortal",img:"assets/images/jade.jpg",langs:[{l:"RUS",f:["downloads/presets/jade/jade-ru.json","downloads/presets/jade/jade-pics-ru.zip","downloads/presets/jade/jade-text-ru.zip"]},{l:"ENG",f:["downloads/presets/jade/jade-en.json","downloads/presets/jade/jade-pics-en.zip","downloads/presets/jade/jade-text-en.zip"]},{l:"ZHN",f:["downloads/presets/jade/jade-zh.json","downloads/presets/jade/jade-pics-zh.zip","downloads/presets/jade/jade-text-zh.zip"]}],d:"Пресет в духе сянься: культивация, бессмертные, древние секты и поэтичные описания мира.",t:["Фэнтези","Сянься"]},
    {n:"Fantasy Engine",img:"assets/images/fantasy.jpg",dev:true,d:"Универсальный фэнтези-движок: магические системы, квесты, механики мира и приключения.",t:["Фэнтези","Системный"]}
  ],
  plTitle:"Плагины",plLead:"Расширения, добавляющие новые механики в чат.",
  plugins:[
    {"n": "Spotlight", "d": "Карьера знаменитости внутри ролевой: музыка, песни и альбомы, концерты, кино, игры, стримы и мода. Фан-клуб, пресса After Hours, слухи, соперники, награды и репутация развиваются вместе с историей. Память с общим лимитом, включая комментарии, подбирает подробности под текущую сцену и уменьшает повторы. Есть минимальный режим и выбор песен без автоматической загрузки всего каталога; сохранённые тексты песен остаются целыми. Есть светлая и тёмная темы, три языка, резервные копии и подключение модели Tavo или собственного API. Требуется TavoAI 1.9.0 или новее. Все события, доходы и показатели относятся к вымышленному миру ролевой. Длинные текстовые поля поддерживают до 100 000 символов, показывают счётчик длины и сохраняют введённый текст в редакторе при ошибке.", "t": ["Карьера", "Живой мир"], "img": "assets/spotlight.webp", "f": "spotlight.tpg"},
    {"n": "Scene — иллюстрации", "d": "Иллюстрации для ролевой с NovelAI, NanoBanana и Tensor.Art, референсы внешности, общий гардероб из 409 нарядов, комиксы и собственные стили. В Scene 3.0.2 — матовое стекло, встроенные шрифты и четыре палитры: Mint 6573, Baby Chrome, Garden Matcha и Velvet Fade; у каждой светлый и тёмный режим. Закреплённая навигация объединяет создание, модели, одежду, Студию и галерею. Переключение оформления сохраняет черновик и положение редактора. Обновлены карточки нарядов и оформление иллюстраций в чате. Требуются TavoAI 1.9.0+, Advanced Rendering и настроенный провайдер изображений; генерация может оплачиваться отдельно. Палитра, тема и язык сохраняются после перезапуска Tavo и применяются ко всем чатам, окну Scene и карточкам иллюстраций. Scene 3.0.2: новые ответы остаются в очереди, пока плагин занят; исправлен пропуск автозапуска при задержке сохранения сообщения. При ручной генерации можно выбрать ответ для картинки, если за время подготовки появился новый. Карточки повторно проверяют сохранённый результат при задержке номера сообщения — без повторной генерации.", "t": ["Иллюстрации", "Гардероб"], "credit": "Создано @floryhibi. Благодарность múrx (@murxaibot) за описания нарядов и разрешение на их размещение.", "img": "assets/scene.webp", "f": "scene.tpg", "source": "https://t.me/murxaibot", "sourceLabel": "Telegram"},
    {"n": "Recall", "img": "assets/recall.webp", "f": "recall.tpg", "d": "Память и хроника для длинных ролевых историй: обработка чата порциями, проверка конспектов перед записью в лорбук, события, факты и отношения. Recall 2.0.0: иллюстрированный дневник с тремя палитрами Neopolitan, Sangria и Mint Pink, светлыми и тёмными темами и сохранением оформления. Новые счётчики памяти, прогресс и очередь конспектов. Поиск по событиям, фактам, цитатам, отношениям, главам и аркам, включая частичные совпадения. При обрыве ответа моделью возможен повторный сбор по частям; неудачная попытка не сохраняет неполную память и не сдвигает прогресс. Дополнительные запросы могут оплачиваться провайдером. Требуется TavoAI 1.15.0+.", "t": ["Память", "Лорбук"]},
    {"n": "ProsePolisher", "img": "assets/prosepolisher.webp", "f": "prosepolisher.tpg", "d": "Локально находит повторяющиеся обороты в ответах персонажей и показывает частоту повторений. Служебные теги, статусы, промпты картинок и HTML-оформление пропускаются. Есть автоанализ, исключения, усиленные фразы и экспорт JSON. Можно включить подсказку модели избегать найденных повторов. Требуется Advanced Rendering в TavoAI.", "t": ["Текст", "Анализ"], "credit": "Original by NemoVonNirgend; modifications by Karelian / unkarelian. TavoAI port by @floryhibi. GPL-3.0.", "source": "https://github.com/unkarelian/ProsePolisher"},
    {n:"Вкусы",img:"assets/images/facets.jpg",f:"facets.tpg",d:"Генератор досье вкусов и привычек персонажа: еда, музыка, работа, стиль жизни. Модель чата пишет досье, а плагин раскладывает его в лорбук с ключевыми словами — записи всплывают, только когда тема появляется в диалоге.",t:["Механика","Лорбук"]},
    {n:"Дома",img:"assets/images/estate.jpg",f:"estate.tpg",d:"Генератор лорбука «дом персонажа» по комнатам: кухня, спальня, сад и любые зоны. У каждой записи есть Visual-блок с тегами для генерации изображения комнаты, а срабатывают они, только когда место упоминается в чате.",t:["Мир","Лорбук"]},
    {n:"Любовная лаборатория",img:"assets/images/lovelab.jpg",f:"love-lab.tpg",d:"Маленькая лаборатория вашей связи: совместимость, динамика отношений и скрытые стороны истории. Нумерология, матрица судьбы, астрология и таро — всё в одной панели.",t:["Отношения"]},
    {n:"Наблюдатель",img:"assets/images/observer.jpg",f:"observer.tpg",d:"Сторонний мета-комментатор RP: короткие реплики с анимированным аватаром, который никогда не вмешивается в историю. Три режима — Детектив ищет противоречия, Подружка-скептик ехидничает на твоей стороне, Зритель эмоционально реагирует.",t:["Память","Комментатор"]},
    {n:"Репродуктивная система",img:"assets/images/reproductive.jpg",f:"reproductive-system.tpg",d:"Трекер цикла и беременности для ролевых: календарь, зачатие с учётом контрацепции, сроки от 4 до 100 недель, осложнения, роды и иллюстрации стадий беременности. Семейный модуль ведёт профили детей, потребности и опыт навыков по событиям РП. В версии 5.0.5 улучшено распознавание беременности из сюжета и срока в неделях или месяцах, анализ истории чата и защита установленной беременности при удалении или перегенерации сообщений. Обновлённые «Сюжетные сведения» показывают раскрытые факты, осведомлённость и отношение участников; отчёты модели не перезаписывают защищённые данные автоматически.",t:["Симуляция"]},
    {n:"Supernatural Codex",img:"assets/images/supernatural.jpg",f:"supernatural-codex.tpg",d:"Живой гримуар сверхъестественных существ: энциклопедия, профиль персонажа, способности, слабости, наследия и летопись. Сканирует карточку персонажа и автоматически распознаёт существ прямо в RP. Версия 2.2.0 улучшает кнопки разделов, читаемость стоимости способностей и отступы на мобильных. Анкету можно разбирать с помощью текущей модели чата. В версии 2.4.1 у каждого вида свой цветовой акцент на чисто чёрной основе интерфейса: красный у вампира, оранжевый у кицунэ, фиолетовый у ведьмы, циан у русалки.",t:["Лор","Фэнтези"]},
    {n:"Organizer",img:"assets/images/organizer.png",f:"organizer.tpg",d:"Файловый менеджер для библиотеки Tavo: папки любой вложенности, цветные метки, иконки, теги, избранное, связи, умные папки и поиск — без переименования и копирования оригиналов.",t:["Организация","Библиотека"]},
    {n:"Phone",img:"assets/images/phone.jpg",f:"phone.tpg",d:"Полноценный айфон внутри ролевой: переписка и звонки с персонажем, Instagram, Твиттер, Дискорд, стримы, банк с Apple Pay, магазин, музыка под сцену и игры против персонажа. Всё, что ты делаешь в телефоне, узнаёт ИИ. Теперь также с Live Activities, обновлённым Telegram и инициативой знакомых CHAR/NPC после публичных событий.",t:["Смартфон","Соцсети"]},
    {n:"Prompt Debugger",img:"assets/images/prompt-debugger.jpg",f:"prompt-debugger.tpg",d:"Показывает, сколько токенов тратит каждая генерация и из чего состоит промпт: пресет, карточка, персона, сработавшие записи лорбуков, история чата и ответ модели. Заполнение контекста, стоимость по вашим ценам, итоги за чат и кнопка «Оценить сейчас» до отправки.",t:["Токены","Отладка"]},
    {n:"Event Calendar",img:"assets/event-calendar.webp",f:"event-calendar.tpg",d:"Календарь ролевой: день, неделя и месяц, расписание персонажей, повторяющиеся события, задачи, напоминания и дневник с фото. Новое стеклянное оформление: Neapolitan, Sangria и Calla Green со светлым и тёмным режимами, встроенные шрифты без интернета. Лёгкий режим включён по умолчанию; длинные списки открываются частями, фото подгружаются при прокрутке. Подтверждённое сюжетное время сохраняется при правке ответа, даже если редактор убрал скрытую метку. Конфликтующий повтор события можно пропустить только на выбранную дату. Есть подарки по сюжету, защита сюрпризов, импорт, черновики и полная копия календаря; анализ ролевой через ИИ запускается вручную.",t:["Календарь","Расписание"]},
    {n:"Persona Atelier",img:"assets/images/persona-atelier.jpg",f:"persona-atelier.tpg",d:"Студия создания персонажей: собери персонажа или свою персону, нажимая на варианты-«таблетки» вместо пустых полей, а ИИ превратит выбор в цельную подробную анкету. Готовые архетипы, 10 коротких шагов, мудборд, редактор по разделам и экспорт прямо в Tavo или в Character Card V3.",t:["Персонажи","Персона"]},
    {n:"Scene Director",img:"assets/scene-director.webp",f:"scene-director.tpg",d:"Scene Director 3.0.0 — Director’s Cut: новая обложка, встроенные шрифты, иллюстрации и четыре палитры со светлым и тёмным режимами. Идеи с описаниями, скрытые ремарки, смена ракурса и события за кадром, избранные наборы команд и таймер сюжетных поворотов. Досье сюжетных линий, хроника-киноплёнка, пресеты атмосферы и три идеи в «Что если…?». Панель компактнее, вкладки подстраиваются под содержимое, несколько команд в ответе считаются одним дублем.",t:["Сюжет","Режиссура"]}
  ],
  thTitle:"Темы",thLead:"Готовые темы оформления для TavoAI.",
  themes:[
    {n:"9 тем",img:"assets/themes/9themes_ru.jpg",f:"downloads/themes/9themes.zip",d:"Набор из девяти нежных тем для TavoAI — от Blush Milk до Midnight Plum. Одним архивом.",t:["Темы","9 в 1"]},
    {n:"Dark Sakura",img:"assets/themes/darksakura.jpg",multi:[{l:"iOS",f:"downloads/themes/darksakura-ios.thm"},{l:"Android",f:"downloads/themes/darksakura-android.thm"}],d:"Тёмная тема с сакурой: глубокие оттенки и розовые акценты. Отдельные файлы для iOS и Android.",t:["Тёмная","Сакура"]}
  ],
  bugQ:"Something isn't working?",bugBtn:"🐛 Сообщить о баге",
  custQ:"Want something made for you?",custBtn:"♡ Custom TavoAI",
  stTitle:"Стили для NovelAI",stLead:"Готовые стилевые пресеты для генерации изображений.",styleWord:"Стиль",copy:"Скопировать",copied:"Скопировано ✓",slides:["Салют","Осень","Ночь"],
  styles:[
    {e:"💎",n:"Facets",d:"Гранёный стиль: чистые линии, блики и драгоценная детализация персонажей.",t:["Портрет"]},
    {e:"🏡",n:"Estate",d:"Усадьбы и интерьеры: уютные поместья, сады и атмосферные локации.",t:["Локации"]},
    {e:"💗",n:"Love Lab",d:"Романтичные сцены: тёплый свет, нежные эмоции, парные композиции.",t:["Романтика"]},
    {e:"👁",n:"Observer",d:"Взгляд со стороны: кинематографичные ракурсы и наблюдательные сцены.",t:["Сцена"]}
  ],
  footer:"Сделано с ♥ · FloryHibi"
},
en:{
  nav:["Presets","Plugins","Themes","NovelAI Styles","Guide","About"],
  badge:"For TavoAI by @floryhibi",
  title:"FloryHibi",
  sub:"My plugins, themes, presets for TavoAI.",
  cta1:"♥ Presets",cta2:"Plugins",cta3:"NovelAI Styles",
  s1:"presets",s2:"plugins",s3:"styles",
  pTitle:"Presets",pLead:"Ready-made presets for TavoAI.",dl:"Download",dev:"In development",
  abTitle:"About",abText:"Hi! My name is FloryHibi, I\u2019m a creator for TavoAI. I make plugins, themes, presets, pretty UI cards and more. You can find me on my Discord channel.",
  presets:[
    {n:"PeonySet 18+ v2",img:"assets/images/peonyset.jpg",langs:[{l:"RUS",f:["downloads/presets/peonyset/peonyset-18-v2.json","downloads/presets/peonyset/peonyset-regex-naistera.zip","downloads/presets/peonyset/peonyset-regex-yandex.zip"]},{l:"ENG",f:["downloads/presets/peonyset/peonyset-en.json","downloads/presets/peonyset/peonyset-regex-en.zip"]},{l:"ZHN"}],d:"Flagship preset for mature roleplay: deep characters, vivid dialogue, fine-grained scene control. Includes the preset plus two regex files (NAISTERA and Yandex).",t:["Claude","18+"]},
    {n:"Jade Immortal",img:"assets/images/jade.jpg",langs:[{l:"RUS",f:["downloads/presets/jade/jade-ru.json","downloads/presets/jade/jade-pics-ru.zip","downloads/presets/jade/jade-text-ru.zip"]},{l:"ENG",f:["downloads/presets/jade/jade-en.json","downloads/presets/jade/jade-pics-en.zip","downloads/presets/jade/jade-text-en.zip"]},{l:"ZHN",f:["downloads/presets/jade/jade-zh.json","downloads/presets/jade/jade-pics-zh.zip","downloads/presets/jade/jade-text-zh.zip"]}],d:"Xianxia-flavored preset: cultivation, immortals, ancient sects and poetic worldbuilding.",t:["Fantasy","Xianxia"]},
    {n:"Fantasy Engine",img:"assets/images/fantasy.jpg",dev:true,d:"Universal fantasy engine: magic systems, quests, world mechanics and adventures.",t:["Fantasy","Systemic"]}
  ],
  plTitle:"Plugins",plLead:"Extensions that add new mechanics to your chats.",
  plugins:[
    {"n": "Spotlight", "d": "A celebrity career inside your roleplay: music, songs and albums, concerts, film, gaming, streams and fashion. Your fan club, After Hours press, rumors, rivals, awards and reputation develop with the story. A shared memory limit, including comments, keeps details relevant to the current scene and reduces duplicates. Includes a Minimal mode and song selection without automatically loading the entire catalog; stored lyrics remain complete. Includes light and dark themes, three languages, backups and Tavo or custom API models. Requires TavoAI 1.9.0 or later. All events, revenue and statistics belong to the fictional roleplay world. Long-text fields support up to 100,000 characters, show character counts and keep your input in the editor if saving fails.", "t": ["Career", "Living world"], "img": "assets/spotlight.webp", "f": "spotlight.tpg"},
    {"n": "Scene — illustrations", "d": "Roleplay illustrations with NovelAI, NanoBanana and Tensor.Art, appearance references, a shared wardrobe of 409 outfits, comics and custom styles. Scene 3.0.2 brings frosted glass, embedded fonts and four palettes: Mint 6573, Baby Chrome, Garden Matcha and Velvet Fade, each in light and dark modes. Fixed navigation connects Create, Models, Wardrobe, Studio and Gallery. Appearance changes preserve drafts and editor scroll position. Updated outfit cards and in-chat image controls. Requires TavoAI 1.9.0+, Advanced Rendering and a configured image provider; provider charges may apply. Palette, mode and language persist across Tavo restarts and apply to all chats, the Scene panel and image cards. Scene 3.0.2 keeps new replies queued while busy and handles delayed message saves more reliably. When a new reply appears during manual prompt preparation, choose where to attach the image. Chat cards recheck saved results when message IDs arrive late, without another generation.", "t": ["Illustrations", "Wardrobe"], "credit": "Created by @floryhibi. Thanks to múrx (@murxaibot) for the outfit descriptions and permission to include them.", "img": "assets/scene.webp", "f": "scene.tpg", "source": "https://t.me/murxaibot", "sourceLabel": "Telegram"},
    {"n": "Recall", "img": "assets/recall.webp", "f": "recall.tpg", "d": "Memory and a chronicle for long roleplays: process chats in batches and review digests before saving events, facts and relationships to a lorebook. Recall 2.0.0 introduces an illustrated journal with Neopolitan, Sangria and Mint Pink palettes, light/dark modes and saved appearance preferences. New memory counters, progress and digest queue. Search events, facts, quotes, relationships, chapters and arcs, including partial matches. If a model hits its output limit, collection can retry in smaller parts; failed attempts neither save incomplete memories nor advance progress. Providers may charge for additional requests. Requires TavoAI 1.15.0+.", "t": ["Memory", "Lorebook"]},
    {"n": "ProsePolisher", "img": "assets/prosepolisher.webp", "f": "prosepolisher.tpg", "d": "Finds repeated phrases in character replies locally and shows their frequency. Service tags, status blocks, image prompts, and HTML formatting are skipped. Includes automatic analysis, exceptions, weighted phrases, and JSON export. An optional prompt hint helps the model avoid detected repetitions. Requires Advanced Rendering in TavoAI.", "t": ["Text", "Analysis"], "credit": "Original by NemoVonNirgend; modifications by Karelian / unkarelian. TavoAI port by @floryhibi. GPL-3.0.", "source": "https://github.com/unkarelian/ProsePolisher"},
    {n:"Facets",img:"assets/images/facets.jpg",f:"facets.tpg",d:"Generates a 'tastes & habits dossier' for a character, user or NPC: food, music, work, lifestyle. The chat model writes the dossier, and the plugin splits it into lorebook entries with keywords that trigger only when the topic comes up.",t:["Mechanics","Lorebook"]},
    {n:"Estate",img:"assets/images/estate.jpg",f:"estate.tpg",d:"Builds a 'character's home' lorebook room by room: kitchen, bedroom, garden and any custom areas. Each entry includes a [Visual] tag block for room image generation and triggers only when the place is mentioned.",t:["World","Lorebook"]},
    {n:"Love Lab",img:"assets/images/lovelab.jpg",f:"love-lab.tpg",d:"A little laboratory of your bond: compatibility, relationship dynamics and hidden sides of your story. Numerology, destiny matrix, astrology and tarot — all in one panel.",t:["Relations"]},
    {n:"Observer",img:"assets/images/observer.jpg",f:"observer.tpg",d:"A third-party meta-commentator for your RP: short remarks with an animated avatar that never interferes with the story. Three modes — Detective hunts contradictions, Skeptical Girlfriend snarks on your side, Spectator reacts emotionally.",t:["Memory","Commentator"]},
    {n:"Reproductive System",img:"assets/images/reproductive.jpg",f:"reproductive-system.tpg",d:"A cycle and pregnancy tracker for roleplay: a calendar, conception with contraception, 4–100 week terms, complications, childbirth and pregnancy-stage illustrations. The family module tracks child profiles, needs and skill XP from RP events. Version 5.0.5 improves pregnancy recognition from the story, gestation in weeks or months, chat-history analysis and protection of established pregnancies when messages are deleted or regenerated. Redesigned Story Information shows revealed facts, awareness and attitudes; model reports do not automatically overwrite protected data.",t:["Simulation"]},
    {n:"Supernatural Codex",img:"assets/images/supernatural.jpg",f:"supernatural-codex.tpg",d:"A living grimoire of supernatural beings: encyclopedia, character profile, abilities, weaknesses, legacies and chronicle. Scans the character card and auto-detects creatures right in the RP. Version 2.2.0 refines section buttons, ability-price readability and mobile spacing. Profiles can be parsed using the current chat model. Version 2.4.1 gives each species its own accent on a pure black interface: red for vampires, orange for kitsune, purple for witches and cyan for mermaids.",t:["Lore","Fantasy"]},
    {n:"Organizer",img:"assets/images/organizer.png",f:"organizer.tpg",d:"A file manager for your Tavo library: nested folders, colour labels, icons, tags, favourites, links, smart folders and search — without renaming or copying the originals.",t:["Organization","Library"]},
    {n:"Phone",img:"assets/images/phone.jpg",f:"phone.tpg",d:"A full iPhone inside your roleplay: texting and calls with your character, Instagram, Twitter, Discord, live streams, a bank with Apple Pay, a shop, music picked for the scene and games against your character. Everything you do on the phone, the AI knows. Now also includes Live Activities, a redesigned Telegram, and initiative from familiar CHAR/NPC contacts after public events.",t:["Smartphone","Social"]},
    {n:"Prompt Debugger",img:"assets/images/prompt-debugger.jpg",f:"prompt-debugger.tpg",d:"Shows how many tokens every generation spends and what the prompt is made of: preset, card, persona, triggered lorebook entries, chat history and the model reply. Context fill, cost at your prices, per-chat totals and an “Estimate now” button before you send.",t:["Tokens","Debugging"]},
    {n:"Event Calendar",img:"assets/event-calendar.webp",f:"event-calendar.tpg",d:"A roleplay calendar with day, week and month views, character schedules, recurring events, tasks, reminders and a photo diary. New glass styling: Neapolitan, Sangria and Calla Green, each with light and dark modes and offline fonts. Lightweight mode is on by default; long lists open in batches and photos load as you scroll. Confirmed story time survives edits to the same reply even if the editor removes its hidden timestamp. Skip a conflicting recurring event for just one date. Includes story-driven gifts, surprise protection, imports, drafts and full backups; AI roleplay analysis starts manually.",t:["Calendar","Schedule"]},
    {n:"Persona Atelier",img:"assets/images/persona-atelier.jpg",f:"persona-atelier.tpg",d:"A character design studio: build a character or your own persona by tapping pill-shaped options instead of filling empty forms, and AI turns your choices into a coherent, detailed profile. Ready archetypes, 10 short steps, a moodboard, a section-by-section editor and export straight into Tavo or as Character Card V3.",t:["Characters","Persona"]},
    {n:"Scene Director",img:"assets/scene-director.webp",f:"scene-director.tpg",d:"Scene Director 3.0.0 — Director’s Cut: a new cover, embedded fonts, illustrations and four palettes with light/dark modes. Ideas with descriptions, private notes, viewpoint changes, off-screen events, favorite command sets and a plot-twist timer. Thread dossiers, a filmstrip Chronicle, mood presets and three ideas in What If. A slimmer panel, content-sized tabs and one take per reply even with multiple commands.",t:["Story","Directing"]}
  ],
  thTitle:"Themes",thLead:"Ready-made interface themes for TavoAI.",
  themes:[
    {n:"9 Themes",img:"assets/themes/9themes_en.jpg",f:"downloads/themes/9themes.zip",d:"A set of nine gentle themes for TavoAI — from Blush Milk to Midnight Plum. All in one archive.",t:["Themes","9 in 1"]},
    {n:"Dark Sakura",img:"assets/themes/darksakura.jpg",multi:[{l:"iOS",f:"downloads/themes/darksakura-ios.thm"},{l:"Android",f:"downloads/themes/darksakura-android.thm"}],d:"A dark theme with sakura: deep tones and pink accents. Separate files for iOS and Android.",t:["Dark","Sakura"]}
  ],
  bugQ:"Something isn't working?",bugBtn:"🐛 Report a bug",
  custQ:"Want something made for you?",custBtn:"♡ Custom TavoAI",
  stTitle:"NovelAI Styles",stLead:"Ready-made style presets for image generation.",styleWord:"Style",copy:"Copy",copied:"Copied ✓",slides:["Fireworks","Autumn","Night"],
  styles:[
    {e:"💎",n:"Facets",d:"Faceted style: clean lines, highlights and jewel-like character detail.",t:["Portrait"]},
    {e:"🏡",n:"Estate",d:"Estates and interiors: cozy manors, gardens and atmospheric locations.",t:["Locations"]},
    {e:"💗",n:"Love Lab",d:"Romantic scenes: warm light, tender emotions, couple compositions.",t:["Romance"]},
    {e:"👁",n:"Observer",d:"An outside gaze: cinematic angles and observational scenes.",t:["Scene"]}
  ],
  footer:"Made with ♥ · FloryHibi"
},
zh:{
  nav:["预设","插件","主题","NovelAI 风格","指南","关于"],
  badge:"TavoAI 专用 · @floryhibi 制作",
  title:"FloryHibi",
  sub:"我的 TavoAI 插件、主题与预设。",
  cta1:"♥ 预设",cta2:"插件",cta3:"NovelAI 风格",
  s1:"个预设",s2:"个插件",s3:"风格",
  pTitle:"预设",pLead:"适用于 TavoAI 的现成预设。",dl:"下载",dev:"开发中",
  presets:[
    {n:"PeonySet 18+ v2",img:"assets/images/peonyset.jpg",langs:[{l:"RUS",f:["downloads/presets/peonyset/peonyset-18-v2.json","downloads/presets/peonyset/peonyset-regex-naistera.zip","downloads/presets/peonyset/peonyset-regex-yandex.zip"]},{l:"ENG",f:["downloads/presets/peonyset/peonyset-en.json","downloads/presets/peonyset/peonyset-regex-en.zip"]},{l:"ZHN"}],d:"成人角色扮演旗舰预设：深刻的角色、生动的对话、细腻的场景控制。内含预设文件与两个正则文件（NAISTERA 与 Yandex）。",t:["Claude","18+"]},
    {n:"Jade Immortal",img:"assets/images/jade.jpg",langs:[{l:"RUS",f:["downloads/presets/jade/jade-ru.json","downloads/presets/jade/jade-pics-ru.zip","downloads/presets/jade/jade-text-ru.zip"]},{l:"ENG",f:["downloads/presets/jade/jade-en.json","downloads/presets/jade/jade-pics-en.zip","downloads/presets/jade/jade-text-en.zip"]},{l:"ZHN",f:["downloads/presets/jade/jade-zh.json","downloads/presets/jade/jade-pics-zh.zip","downloads/presets/jade/jade-text-zh.zip"]}],d:"仙侠风格预设：修仙、长生、古老宗门与诗意的世界描写。",t:["奇幻","仙侠"]},
    {n:"Fantasy Engine",img:"assets/images/fantasy.jpg",dev:true,d:"通用奇幻引擎：魔法体系、任务、世界机制与冒险。",t:["奇幻","系统化"]}
  ],
  plTitle:"插件",plLead:"为聊天添加新机制的扩展。",
  plugins:[
    {"n": "Spotlight", "d": "在角色扮演中经营名人事业：音乐、歌曲、专辑、演唱会、电影、游戏、直播和时尚。粉丝俱乐部、After Hours 媒体、传闻、对手、奖项与声誉随故事发展。统一记忆上限涵盖评论，按当前场景选择详情并减少重复。支持最小模式和智能歌曲选择，不再自动载入完整曲库；保存的歌词保持完整。支持浅色与深色主题、三种语言、备份，以及 Tavo 模型或自定义 API。需要 TavoAI 1.9.0 或更新版本。所有事件、收入与数据均属于虚构的角色扮演世界。 长文本字段支持最多 100,000 字符，显示字符计数，保存出错时输入内容仍保留在编辑器中。", "t": ["事业", "动态世界"], "img": "assets/spotlight.webp", "f": "spotlight.tpg"},
    {"n": "Scene — 场景插图", "d": "为角色扮演生成插图，支持 NovelAI、NanoBanana 和 Tensor.Art、外貌参考图、409 套服装的共享衣橱、漫画与自定义风格。Scene 3.0.2 带来磨砂玻璃、内置字体和四套配色：Mint 6573、Baby Chrome、Garden Matcha、Velvet Fade，每套均支持浅色与深色模式。固定导航整合创作、模型、衣橱、工作室与图库。切换外观时保留草稿和编辑器滚动位置，并更新服装卡片与聊天图片控件。需要 TavoAI 1.9.0+、高级渲染及图片服务，服务商可能另行收费。 配色、主题和语言在重启 Tavo 后仍会保留，并应用于所有聊天、Scene 面板和图片卡片。 Scene 3.0.2 在忙碌时保留新回复队列，修复消息延迟保存时漏掉自动绘图的问题。手动准备提示词期间若出现新回复，可选择图片对应的消息。消息编号延迟到达时，卡片会重新检查已保存的图片，无需再次生成。", "t": ["插图", "衣橱"], "credit": "由 @floryhibi 创作。感谢 múrx (@murxaibot) 提供服装描述并授权收录。", "img": "assets/scene.webp", "f": "scene.tpg", "source": "https://t.me/murxaibot", "sourceLabel": "Telegram"},
    {"n": "Recall", "img": "assets/recall.webp", "f": "recall.tpg", "d": "适合长篇角色扮演的记忆与编年史：分批整理聊天，保存事件、事实与关系前可检查摘要。Recall 2.0.0 带来插画记忆日记：Neopolitan、Sangria、Mint Pink 三套配色，均支持浅深模式并保留外观设置。新增记忆计数、处理进度及摘要队列。可搜索事件、事实、原话、关系、章节和故事线，支持部分匹配。模型达到输出上限时可分段重试；失败不会保存不完整记忆或跳过当前进度。额外请求可能产生服务商费用。需要 TavoAI 1.15.0+。", "t": ["记忆", "世界书"]},
    {"n": "ProsePolisher", "img": "assets/prosepolisher.webp", "f": "prosepolisher.tpg", "d": "在本地查找角色回复中反复出现的词句并显示次数，跳过功能标签、状态栏、图片提示词和 HTML 格式。支持自动分析、例外词、加权短语和 JSON 导出。可选择向模型提供提示以减少已发现的重复。需要启用 TavoAI 的 Advanced Rendering。", "t": ["文本", "分析"], "credit": "Original by NemoVonNirgend; modifications by Karelian / unkarelian. TavoAI port by @floryhibi. GPL-3.0.", "source": "https://github.com/unkarelian/ProsePolisher"},
    {n:"口味",img:"assets/images/facets.jpg",f:"facets.tpg",d:"为角色、用户或 NPC 生成「口味与习惯档案」：美食、音乐、工作、生活方式。由当前聊天模型撰写档案，并拆分为带关键词的设定集条目，仅在话题出现时触发。",t:["机制","设定集"]},
    {n:"家园",img:"assets/images/estate.jpg",f:"estate.tpg",d:"按房间生成「角色之家」设定集：厨房、卧室、花园及任意区域。每条记录附带用于生成房间图片的 [Visual] 标签块，仅在提及该地点时触发。",t:["世界","设定集"]},
    {n:"恋爱实验室",img:"assets/images/lovelab.jpg",f:"love-lab.tpg",d:"探索你们羁绊的小实验室：契合度、关系动态与故事的隐藏面。数字命理、命运矩阵、占星与塔罗，尽在一个面板中。",t:["关系"]},
    {n:"观察者",img:"assets/images/observer.jpg",f:"observer.tpg",d:"RP 的第三方元评论者：带动画头像的短评，绝不干预故事。三种模式——侦探寻找矛盾、毒舌闺蜜站在你这边、观众情绪化反应。",t:["记忆","评论"]},
    {n:"繁衍系统",img:"assets/images/reproductive.jpg",f:"reproductive-system.tpg",d:"角色扮演中的周期与怀孕追踪器：日历、考虑避孕措施的受孕机制、4–100 周孕期、并发症、分娩和孕期插图。家庭模块根据 RP 事件记录孩子档案、需求与技能经验。5.0.5 版本改善从剧情识别怀孕、以周或月表达的孕期及聊天历史分析，并保护已建立的怀孕，避免删除或重新生成消息时意外清除。新版剧情信息展示已公开事实、知情程度及态度；模型报告不会自动覆盖受保护数据。",t:["模拟"]},
    {n:"Supernatural Codex",img:"assets/images/supernatural.jpg",f:"supernatural-codex.tpg",d:"超自然生物的活体魔典：百科全书、角色档案、能力、弱点、传承与编年史。可扫描角色卡并在 RP 中自动识别生物。 2.2.0 优化章节按钮、能力价格的可读性及移动端间距，并支持通过当前聊天模型解析档案。 2.4.1 在纯黑界面上为每种生物提供专属强调色：吸血鬼为红色，狐妖为橙色，女巫为紫色，人鱼为青色。",t:["设定","奇幻"]},
    {n:"Organizer",img:"assets/images/organizer.png",f:"organizer.tpg",d:"Tavo 资料库的文件管理器：任意嵌套文件夹、颜色标记、图标、标签、收藏、关联、智能文件夹和搜索——不会重命名或复制原始对象。",t:["整理","资料库"]},
    {n:"Phone",img:"assets/images/phone.jpg",f:"phone.tpg",d:"角色扮演中的完整 iPhone：与角色发消息和通话、Instagram、Twitter、Discord、直播、支持 Apple Pay 的银行、商店、按场景推荐的音乐，以及与角色对战的游戏。你在手机上做的一切，AI 都会知道。 现还支持实时活动、重新设计的 Telegram，以及熟悉的 CHAR/NPC 在公开事件后的主动联系。",t:["智能手机","社交"]},
    {n:"Prompt Debugger",img:"assets/images/prompt-debugger.jpg",f:"prompt-debugger.tpg",d:"显示每次生成消耗多少 token，以及提示词由哪些部分组成：预设、角色卡、人设、触发的世界书条目、聊天记录和模型回复。上下文占用、按您的价格计算费用、聊天累计，以及发送前的“立即估算”按钮。",t:["Token","调试"]},
    {n:"Event Calendar",img:"assets/event-calendar.webp",f:"event-calendar.tpg",d:"角色扮演日历：日、周、月视图，角色日程、重复活动、任务、提醒及照片日记。全新玻璃外观：Neapolitan、Sangria 和 Calla Green，每种均支持浅色与深色模式，字体可离线使用。默认开启轻量模式，长列表分批显示，照片随滚动加载。修改同一条回复时，即使编辑器移除隐藏时间标记，也会保留已确认的剧情时间。冲突的重复活动可仅跳过选定日期。支持剧情礼物、防剧透、导入、草稿与完整备份；AI 剧情分析需手动启动。",t:["日历","日程"]},
    {n:"Persona Atelier",img:"assets/images/persona-atelier.jpg",f:"persona-atelier.tpg",d:"角色设计工作室：点选药丸形选项来打造角色或你自己的人设，无需面对空白表单，AI 会把你的选择写成连贯、详细的档案。现成原型、10 个简短步骤、情绪板、分段编辑器，可直接在 Tavo 中创建或导出 Character Card V3。",t:["角色","人设"]},
    {n:"Scene Director",img:"assets/scene-director.webp",f:"scene-director.tpg",d:"Scene Director 3.0.0 — Director’s Cut：新封面、内置字体、插画与四套浅深配色。灵感新增说明，可添加隐藏批注、切换视角、展示镜头外事件、收藏指令组合并定时安排剧情转折。剧情线档案、胶片式编年史、氛围预设，以及「如果……」中的三个剧情方向。面板更紧凑，各页高度随内容变化，同一回复的多条指令只计为一次拍摄。",t:["剧情","导演"]}
  ],
  thTitle:"主题",thLead:"适用于 TavoAI 的现成界面主题。",
  themes:[
    {n:"9 款主题",img:"assets/themes/9themes_zh.jpg",f:"downloads/themes/9themes.zip",d:"九款温柔主题的合集——从 Blush Milk 到 Midnight Plum，一个压缩包全部带走。",t:["主题","9合1"]},
    {n:"Dark Sakura",img:"assets/themes/darksakura.jpg",multi:[{l:"iOS",f:"downloads/themes/darksakura-ios.thm"},{l:"Android",f:"downloads/themes/darksakura-android.thm"}],d:"深色樱花主题：浓郁的色调与粉色点缀。iOS 与 Android 分开下载。",t:["深色","樱花"]}
  ],
  bugQ:"Something isn't working?",bugBtn:"🐛 反馈问题",
  custQ:"Want something made for you?",custBtn:"♡ Custom TavoAI",
  stTitle:"NovelAI 风格",stLead:"用于图像生成的现成风格预设。",styleWord:"风格",copy:"复制",copied:"已复制 ✓",slides:["烟花","秋天","夜晚"],
  styles:[
    {e:"💎",n:"Facets",d:"切面风格：干净线条、高光与宝石般的角色细节。",t:["肖像"]},
    {e:"🏡",n:"Estate",d:"庄园与室内：温馨宅邸、花园与氛围场景。",t:["场景"]},
    {e:"💗",n:"Love Lab",d:"浪漫场景：温暖光线、细腻情感、双人构图。",t:["浪漫"]},
    {e:"👁",n:"Observer",d:"旁观者视角：电影感机位与观察式场景。",t:["场景"]}
  ],
  footer:"用 ♥ 制作 · FloryHibi"
}};

const pluginDownloads = {
  "persona-atelier.tpg": {
    "file": "✦ Persona Atelier by @floryhibi.tpg",
    "version": "1.5.0"
  },
  "prosepolisher.tpg": {
    "file": "ProsePolisher by @floryhibi.tpg",
    "version": "1.0.0"
  },
  "supernatural-codex.tpg": {
    "file": "💮 Supernatural Codex by @floryhibi.tpg",
    "version": "2.4.1"
  },
  "facets.tpg": {
    "file": "🎨 Facets by @floryhibi.tpg",
    "version": "1.3.1"
  },
  "scene-director.tpg": {
    "file": "🎬 Scene Director by @floryhibi.tpg",
    "version": "3.0.0"
  },
  "estate.tpg": {
    "file": "🏠 Estate by @floryhibi.tpg",
    "version": "1.3.1"
  },
  "observer.tpg": {
    "file": "👁 Observer by @floryhibi.tpg",
    "version": "2.4.0"
  },
  "love-lab.tpg": {
    "file": "💘 Love Lab by @floryhibi.tpg",
    "version": "1.8.1"
  },
  "recall.tpg": {
    "file": "💾 Recall by @floryhibi.tpg",
    "version": "2.0.0"
  },
  "organizer.tpg": {
    "file": "📂 Organizer by @floryhibi.tpg",
    "version": "1.1.0"
  },
  "event-calendar.tpg": {
    "file": "📅 Event Calendar by @floryhibi.tpg",
    "version": "2.2.0"
  },
  "phone.tpg": {
    "file": "📱 Phone by @floryhibi.tpg",
    "version": "1.46.3"
  },
  "reproductive-system.tpg": {
    "file": "🤰 Reproductive System by @floryhibi.tpg",
    "version": "5.0.5"
  },
  "prompt-debugger.tpg": {
    "file": "🧪 Prompt Debugger by @floryhibi.tpg",
    "version": "1.4.1"
  },
  "scene.tpg": {
    "file": "🎬 FloryhibiScene.tpg",
    "version": "3.0.2"
  },
  "spotlight.tpg": {
    "file": "Spotlight by @floryhibi.tpg",
    "version": "3.1.0"
  }
};
