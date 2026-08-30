(function () {
  'use strict';

  var DICT = {
    ru: {
      cta: 'Запросить демонстрацию',
      skipLink: 'Перейти к форме заявки',
      footerLegal: 'Kenzcore studio, Казахстан',
      footerPrivacy: 'Политика конфиденциальности',
      pageTitle: 'Kenzcore AI — корпоративный AI внутри вашей инфраструктуры',
      pageDescription: 'Kenzcore AI — корпоративный AI, который разворачивается внутри инфраструктуры компании и отвечает на вопросы по внутренним документам, регламентам, договорам и базе знаний без передачи данных во внешние AI-сервисы.',

      hero: {
        eyebrow: 'Корпоративный AI · локальная LLM · закрытый контур',
        h1: 'Корпоративный AI внутри вашей инфраструктуры',
        sub: 'Отвечает на вопросы по внутренним документам, регламентам, договорам и базе знаний компании — без необходимости передавать данные во внешние AI-сервисы.',
        secondary: 'Как защищены данные',
        note: '30 минут · Без обязательств · NDA по запросу',
        audience: 'Для банков и финансов, страховых компаний, телекома, промышленности, крупного и государственного бизнеса.',
        chat: {
          model: 'Локальная LLM · корпоративный контур',
          status: 'локальная модель',
          docsLabel: 'Документы',
          doc1: 'Договор №14/26',
          doc2: 'Регламент компании',
          doc3: 'Политика конфиденциальности',
          q: 'Какие условия расторжения договора №14/26?',
          a: 'Расторжение — за 30 календарных дней с письменным уведомлением. Штраф за досрочное расторжение — 15% от суммы оставшихся платежей.',
          sourcesLabel: 'Источники',
          source1: 'Договор №14/26 · п. 7.2',
          source2: 'Приложение 3 · штрафы',
          caption: 'Ответы формируются по вашим документам, внутри вашего периметра'
        }
      },

      problem: {
        eyebrow: 'Проблема · Shadow AI',
        h2: 'Ваши сотрудники уже используют AI. Контролируете ли вы, какие данные они туда отправляют?',
        p1: 'ChatGPT, Claude, Gemini и другие внешние сервисы стали повседневным рабочим инструментом. Компания при этом не видит, какие внутренние документы и данные сотрудники отправляют в чужую инфраструктуру.',
        schema: {
          employee: 'Сотрудник',
          publicAi: 'Публичный AI',
          corpData: 'Корпоративные данные',
          local: 'Локальная LLM',
          riskLabel: 'Сейчас',
          safeLabel: 'С локальной LLM',
          riskNote: 'Данные покидают периметр компании без контроля и журнала.',
          safeNote: 'Запрос и данные остаются внутри инфраструктуры компании.'
        },
        close: 'Вместо запрета AI дайте сотрудникам корпоративный AI внутри вашего периметра.'
      },

      solution: {
        eyebrow: 'Решение',
        h2: 'Kenzcore AI — AI для работы с корпоративными знаниями',
        p1: 'Единый корпоративный AI-интерфейс на базе локальных языковых моделей (LLM), подключённый к внутренним документам и базе знаний компании.',
        items: [
          'Поиск по внутренним документам компании',
          'Ответы на вопросы по корпоративной базе знаний',
          'Анализ документов: договоров, регламентов, отчётов',
          'Работа с договорами и внутренними регламентами',
          'Поиск информации в большом объёме документов',
          'Ответы с указанием источников — какие документы использованы',
          'Единый корпоративный AI-интерфейс для сотрудников'
        ]
      },

      how: {
        eyebrow: 'Как это работает',
        h2: 'Запрос остаётся внутри контура компании',
        nodes: [
          { t: 'Сотрудник', s: 'задаёт вопрос в корпоративном интерфейсе' },
          { t: 'Локальная LLM', s: 'находит релевантные фрагменты и формирует запрос к модели' },
          { t: 'Открытая AI-модель', s: 'работает в инфраструктуре компании' },
          { t: 'Внутренние документы и база знаний', s: 'регламенты, договоры, политики, отчёты' }
        ],
        figureLabel: 'ПЕРИМЕТР КОМПАНИИ',
        callout: 'Данные компании не требуется отправлять в публичные AI-сервисы.'
      },

      security: {
        eyebrow: 'Безопасность данных',
        h2: 'Ваши данные остаются внутри вашей инфраструктуры',
        sub: 'Локальная LLM разворачивается в вашем контуре. Запрос сотрудника, документы и ответ модели не покидают инфраструктуру компании.',
        n1: 'Сотрудник',
        n2: 'Локальная LLM',
        n3: 'AI-модель',
        n4: 'Корпоративные документы',
        perimeter: 'Инфраструктура компании',
        extLabel: 'Внешние AI-сервисы',
        extBadge: 'Передача данных не требуется',
        caption: 'Полной гарантии от любых утечек не даёт ни одно решение. Мы показываем, где именно проходит граница ответственности, и даём вашей службе ИБ проверить код и конфигурацию.'
      },

      demo: {
        eyebrow: 'Интерфейс продукта',
        h2: 'Посмотрите, как Kenzcore AI работает с корпоративными документами',
        playText: 'Демо-видео · 30–60 секунд',
        steps: [
          'Загружаются корпоративные документы',
          'Пользователь задаёт вопрос',
          'AI анализирует информацию',
          'AI формирует ответ',
          'Показываются источники ответа'
        ],
        note: 'Хотите увидеть Kenzcore AI на своих документах? Обсудим пилот на демонстрации.',
        ui: {
          chatTitle: 'AI-ассистент',
          userMsg: 'Какие условия расторжения договора?',
          aiMsg: 'Договор расторгается за 30 дней с письменным уведомлением. Досрочное расторжение — штраф 15%.',
          sourcesLabel: 'Источники',
          src1: 'Договор №14/26',
          src2: 'Регламент компании',
          searchTitle: 'Поиск по документам',
          searchQuery: 'условия расторжения',
          resultsLabel: 'Найдено',
          res1: 'Договор №14/26',
          res2: 'Регламент компании',
          res3: 'Политика конфиденциальности'
        }
      },

      adv: {
        eyebrow: 'Преимущества',
        h2: 'Что это даёт компании',
        items: [
          { t: 'Контроль данных', d: 'Компания контролирует инфраструктуру, в которой работает AI, и доступ к корпоративной информации.' },
          { t: 'Корпоративная база знаний', d: 'AI работает с внутренними документами и знаниями компании, а не с публичными данными из интернета.' },
          { t: 'Развёртывание в вашем контуре', d: 'Предусмотрено развёртывание внутри инфраструктуры компании или в изолированном контуре.' },
          { t: 'Ответы с источниками', d: 'Пользователь может проверить, на основании каких документов сформирован ответ.' },
          { t: 'Проверяемость для ИБ', d: 'Служба информационной безопасности может изучить код и конфигурацию до и после внедрения.' },
          { t: 'Меньше зависимости от внешнего облака', d: 'Компания не привязана к условиям доступа и тарифам иностранного облачного AI-провайдера.' }
        ]
      },

      ind: {
        eyebrow: 'Для кого',
        h2: 'Отрасли с большим объёмом внутренних документов и требованиями к данным',
        items: [
          { t: 'Банки и финансы', d: 'Поиск по внутренним регламентам, инструкциям и продуктовым условиям.' },
          { t: 'Государственные организации', d: 'Работа с нормативными документами и внутренними процедурами в закрытом контуре.' },
          { t: 'Телеком', d: 'Быстрый доступ к процедурам поддержки, тарифам и внутренней документации.' },
          { t: 'Промышленность', d: 'Поиск по технической документации, стандартам и внутренним инструкциям.' },
          { t: 'Юридические компании', d: 'Анализ договоров и поиск информации по большому массиву документов.' },
          { t: 'Крупный бизнес', d: 'Единый AI-помощник для сотрудников по внутренним политикам и базе знаний.' }
        ]
      },

      eco: {
        eyebrow: 'Экономический эффект',
        h2: 'Где Kenzcore AI экономит время и ресурсы',
        items: [
          'Меньше времени на поиск информации во внутренних документах',
          'Быстрее onboarding новых сотрудников',
          'Меньше нагрузки на внутреннюю поддержку и экспертов',
          'Быстрый доступ к корпоративной базе знаний',
          'Меньше потребность в использовании публичных AI-сервисов'
        ],
        note: 'Конкретные показатели зависят от процессов компании и оцениваются на пилоте.'
      },

      tech: {
        eyebrow: 'Для IT и информационной безопасности',
        h2: 'Технические параметры согласуются под вашу инфраструктуру',
        p1: 'Что установлено уже сейчас: ассистент разворачивается внутри инфраструктуры компании или в изолированном контуре; код и конфигурацию может проверить ваша служба информационной безопасности.',
        p2: 'На технической консультации разбираем:',
        items: [
          'Способ развёртывания', 'Требования к серверу', 'Поддерживаемые LLM', 'GPU / CPU',
          'Хранение данных', 'Авторизация', 'Роли и права доступа', 'API',
          'Логирование', 'Интеграции', 'Закрытый контур'
        ],
        cta: 'Уточнить технические требования'
      },

      scn: {
        eyebrow: 'Сценарии использования',
        h2: 'С чего обычно начинают',
        items: [
          { t: 'Корпоративная база знаний', d: 'Единая точка ответов по внутренним политикам, процессам и продуктам компании.' },
          { t: 'Поиск по договорам', d: 'Быстрый поиск условий, сроков и обязательств в массиве договоров.' },
          { t: 'Работа с внутренними регламентами', d: 'Ответы по регламентам и инструкциям со ссылкой на исходный документ.' },
          { t: 'AI-помощник для сотрудников', d: 'Замена части повторяющихся вопросов к коллегам и внутренней поддержке.' }
        ]
      },

      blog: {
        eyebrow: 'Материалы',
        h2: 'Разбираем частые вопросы про AI и конфиденциальные данные',
        more: 'Подробнее →',
        items: [
          { t: 'Можно ли отправлять договоры и конфиденциальные документы в ChatGPT?', d: 'Что происходит с текстом договора после отправки в публичный AI и какие есть безопасные альтернативы.' },
          { t: 'Закрытый AI-чат для компании: что это и как развернуть', d: 'Приватный корпоративный чат на локальной LLM: как он работает внутри периметра и с чего начать.' },
          { t: 'Shadow AI: сотрудники используют ChatGPT в обход политик — что делать', d: 'Как компании теряют контроль над данными через личные AI-аккаунты и как вернуть управляемость.' },
          { t: 'Отправка корпоративных данных в ChatGPT: юридические риски', d: 'Персональные данные, коммерческая тайна и NDA, трансграничная передача и условия сервисов — и как снизить риск.' }
        ]
      },

      faq: {
        eyebrow: 'Вопросы перед заявкой',
        h2: 'Частые вопросы',
        items: [
          { q: 'Где разворачивается Kenzcore AI?', a: 'Внутри инфраструктуры компании: на ваших серверах, в частном облаке или в изолированном контуре. Конкретный способ развёртывания согласуется под вашу инфраструктуру.' },
          { q: 'Передаются ли данные во внешние AI-сервисы?', a: 'Продукт рассчитан на работу без передачи корпоративных документов в публичные AI-сервисы. Точную границу обработки данных в вашем сценарии разбираем на технической консультации.' },
          { q: 'Можно ли использовать Kenzcore AI в закрытом контуре?', a: 'Да, предусмотрено развёртывание в изолированном контуре. Конкретные условия зависят от вашей инфраструктуры и требований ИБ.' },
          { q: 'Какие документы можно загружать?', a: 'Внутренние текстовые документы и таблицы: регламенты, договоры, политики, инструкции, отчёты, материалы базы знаний. Состав документов для пилота определяем вместе с вами.' },
          { q: 'Какие AI-модели используются?', a: 'Открытые (open-weight) языковые модели — например, семейства Qwen или Llama — запускаемые в инфраструктуре компании через локальный рантайм (например, Ollama). Kenzcore AI — это бренд и работа по развёртыванию и настройке таких моделей под ваши документы, а не отдельная собственная модель. Конкретную модель и рантайм подбираем под задачи, требования к качеству и доступные вычислительные ресурсы.' },
          { q: 'Можно ли подключить корпоративную базу знаний?', a: 'Да, подключение внутренней базы знаний и документов — основной сценарий работы Kenzcore AI.' },
          { q: 'Как осуществляется контроль доступа?', a: 'Ассистент разворачивается внутри периметра компании и работает в рамках её инфраструктуры доступа. Модель разграничения доступа под ваш сценарий прорабатывается при проектировании внедрения.' },
          { q: 'Можно ли провести пилот?', a: 'Да. Обычно начинают с пилота на ограниченном наборе документов и одном-двух сценариях, чтобы оценить результат на реальных данных.' },
          { q: 'Сколько времени занимает внедрение?', a: 'Сроки зависят от инфраструктуры, объёма документов и требований ИБ. Ориентир по вашему случаю даём после короткой технической консультации.' },
          { q: 'Какие требования к инфраструктуре?', a: 'Требования к серверу, GPU/CPU и хранению данных зависят от выбранной модели и нагрузки. Конкретные параметры разбираем на технической консультации.' },
          { q: 'Можно ли подписать NDA?', a: 'Да. Готовы подписать соглашение о неразглашении до передачи любых документов и деталей о вашей инфраструктуре.' },
          { q: 'Есть ли API?', a: 'Возможности интеграции, включая программный доступ, зависят от сценария внедрения. Обсуждаем на технической консультации.' }
        ]
      },

      ctaBand: {
        h2: 'Запросите демонстрацию Kenzcore AI',
        sub: 'Покажем, как Kenzcore AI работает с корпоративными документами, и обсудим пилот на ваших данных.'
      },

      form: {
        eyebrow: 'Заявка на демонстрацию',
        h2: 'Оставьте номер телефона',
        sub: 'Перезвоним в течение рабочего дня, покажем продукт и обсудим пилот на ваших данных.',
        labelName: 'Имя', labelCompany: 'Компания', labelEmail: 'Рабочий email',
        labelPhone: 'Телефон *', labelTask: 'Комментарий или задача',
        submitBtn: 'Запросить демонстрацию',
        or: 'или',
        waButton: 'Написать в WhatsApp',
        waText: 'Здравствуйте! Хочу запросить демонстрацию Kenzcore AI — корпоративный AI / локальная LLM внутри инфраструктуры компании.',
        privacy: 'Используем номер только для связи по вашему запросу.',
        errorText: 'Не удалось отправить заявку. Попробуйте ещё раз или напишите на kenzcorestudio@gmail.com.',
        phoneError: 'Введите номер телефона полностью',
        successTitle: 'Заявка отправлена.',
        successText: 'Перезвоним по указанному номеру в течение рабочего дня.'
      }
    },

    kk: {
      cta: 'Демонстрация сұрау',
      skipLink: 'Өтінім формасына өту',
      footerLegal: 'Kenzcore studio, Қазақстан',
      footerPrivacy: 'Құпиялылық саясаты',
      pageTitle: 'Kenzcore AI — инфрақұрылымыңыздың ішіндегі корпоративтік AI',
      pageDescription: 'Kenzcore AI — компания инфрақұрылымының ішінде орналастырылатын және деректерді сыртқы AI-сервистерге бермей, ішкі құжаттар, регламенттер, шарттар мен білім қоры бойынша сұрақтарға жауап беретін корпоративтік AI.',

      hero: {
        eyebrow: 'Корпоративтік AI · жергілікті LLM · жабық контур',
        h1: 'Инфрақұрылымыңыздың ішіндегі корпоративтік AI',
        sub: 'Компанияның ішкі құжаттары, регламенттері, шарттары мен білім қоры бойынша сұрақтарға жауап береді — деректерді сыртқы AI-сервистерге беру қажеттілігінсіз.',
        secondary: 'Деректер қалай қорғалған',
        note: '30 минут · Міндеттемесіз · Сұраныс бойынша NDA',
        audience: 'Банктер мен қаржы, сақтандыру компаниялары, телеком, өнеркәсіп, ірі және мемлекеттік бизнес үшін.',
        chat: {
          model: 'Жергілікті LLM · корпоративтік контур',
          status: 'жергілікті модель',
          docsLabel: 'Құжаттар',
          doc1: '№14/26 шарт',
          doc2: 'Компания регламенті',
          doc3: 'Құпиялылық саясаты',
          q: '№14/26 шартты бұзу шарттары қандай?',
          a: 'Бұзу — жазбаша хабарламамен 30 күнтізбелік күн ішінде. Мерзімінен бұрын бұзғаны үшін айыппұл — қалған төлемдер сомасының 15%.',
          sourcesLabel: 'Дереккөздер',
          source1: '№14/26 шарт · 7.2-т.',
          source2: '3-қосымша · айыппұлдар',
          caption: 'Жауаптар сіздің құжаттарыңыз бойынша, сіздің периметріңіздің ішінде қалыптасады'
        }
      },

      problem: {
        eyebrow: 'Мәселе · Shadow AI',
        h2: 'Қызметкерлеріңіз AI-ды қазірдің өзінде пайдаланады. Оларға қандай деректер жіберілетінін бақылайсыз ба?',
        p1: 'ChatGPT, Claude, Gemini және басқа сыртқы сервистер күнделікті жұмыс құралына айналды. Бұл ретте компания қызметкерлер қандай ішкі құжаттар мен деректерді бөтен инфрақұрылымға жіберетінін көрмейді.',
        schema: {
          employee: 'Қызметкер',
          publicAi: 'Жалпыға қолжетімді AI',
          corpData: 'Корпоративтік деректер',
          local: 'Жергілікті LLM',
          riskLabel: 'Қазір',
          safeLabel: 'Жергілікті LLM-мен',
          riskNote: 'Деректер бақылаусыз және журналсыз компания периметрінен шығады.',
          safeNote: 'Сұраныс пен деректер компания инфрақұрылымының ішінде қалады.'
        },
        close: 'AI-ға тыйым салудың орнына қызметкерлерге периметріңіздің ішінде корпоративтік AI беріңіз.'
      },

      solution: {
        eyebrow: 'Шешім',
        h2: 'Kenzcore AI — корпоративтік біліммен жұмыс істеуге арналған AI',
        p1: 'Компанияның ішкі құжаттары мен білім қорына қосылған, жергілікті тілдік модельдер (LLM) негізіндегі бірыңғай корпоративтік AI-интерфейс.',
        items: [
          'Компанияның ішкі құжаттары бойынша іздеу',
          'Корпоративтік білім қоры бойынша сұрақтарға жауап',
          'Құжаттарды талдау: шарттар, регламенттер, есептер',
          'Шарттармен және ішкі регламенттермен жұмыс',
          'Үлкен көлемдегі құжаттардан ақпарат іздеу',
          'Дереккөздерді көрсете отырып жауап — қандай құжаттар пайдаланылды',
          'Қызметкерлерге арналған бірыңғай корпоративтік AI-интерфейс'
        ]
      },

      how: {
        eyebrow: 'Бұл қалай жұмыс істейді',
        h2: 'Сұраныс компания контурының ішінде қалады',
        nodes: [
          { t: 'Қызметкер', s: 'корпоративтік интерфейсте сұрақ қояды' },
          { t: 'Жергілікті LLM', s: 'релевантты үзінділерді тауып, модельге сұраныс құрайды' },
          { t: 'Ашық AI-модель', s: 'компания инфрақұрылымында жұмыс істейді' },
          { t: 'Ішкі құжаттар мен білім қоры', s: 'регламенттер, шарттар, саясаттар, есептер' }
        ],
        figureLabel: 'КОМПАНИЯ ПЕРИМЕТРІ',
        callout: 'Компания деректерін жалпыға қолжетімді AI-сервистерге жіберудің қажеті жоқ.'
      },

      security: {
        eyebrow: 'Деректер қауіпсіздігі',
        h2: 'Деректеріңіз инфрақұрылымыңыздың ішінде қалады',
        sub: 'Жергілікті LLM сіздің контурыңызда орналастырылады. Қызметкердің сұранысы, құжаттар және модель жауабы компания инфрақұрылымынан шықпайды.',
        n1: 'Қызметкер',
        n2: 'Жергілікті LLM',
        n3: 'AI-модель',
        n4: 'Корпоративтік құжаттар',
        perimeter: 'Компания инфрақұрылымы',
        extLabel: 'Сыртқы AI-сервистер',
        extBadge: 'Деректер беру қажет емес',
        caption: 'Кез келген ақпарат таралуынан толық кепілдікті бірде-бір шешім бермейді. Біз жауапкершілік шекарасы дәл қайда өтетінін көрсетеміз және ИҚ қызметіңізге кодты мен конфигурацияны тексеруге мүмкіндік береміз.'
      },

      demo: {
        eyebrow: 'Өнім интерфейсі',
        h2: 'Kenzcore AI корпоративтік құжаттармен қалай жұмыс істейтінін қараңыз',
        playText: 'Демо-бейне · 30–60 секунд',
        steps: [
          'Корпоративтік құжаттар жүктеледі',
          'Пайдаланушы сұрақ қояды',
          'AI ақпаратты талдайды',
          'AI жауап қалыптастырады',
          'Жауаптың дереккөздері көрсетіледі'
        ],
        note: 'Kenzcore AI-ды өз құжаттарыңызда көргіңіз келе ме? Демонстрацияда пилотты талқылаймыз.',
        ui: {
          chatTitle: 'AI-ассистент',
          userMsg: 'Шартты бұзу шарттары қандай?',
          aiMsg: 'Шарт жазбаша хабарламамен 30 күн ішінде бұзылады. Мерзімінен бұрын бұзу — 15% айыппұл.',
          sourcesLabel: 'Дереккөздер',
          src1: '№14/26 шарт',
          src2: 'Компания регламенті',
          searchTitle: 'Құжаттар бойынша іздеу',
          searchQuery: 'бұзу шарттары',
          resultsLabel: 'Табылды',
          res1: '№14/26 шарт',
          res2: 'Компания регламенті',
          res3: 'Құпиялылық саясаты'
        }
      },

      adv: {
        eyebrow: 'Артықшылықтары',
        h2: 'Бұл компанияға не береді',
        items: [
          { t: 'Деректерді бақылау', d: 'Компания AI жұмыс істейтін инфрақұрылымды және корпоративтік ақпаратқа қолжетімділікті бақылайды.' },
          { t: 'Корпоративтік білім қоры', d: 'AI интернеттегі жалпыға қолжетімді деректермен емес, компанияның ішкі құжаттарымен және білімімен жұмыс істейді.' },
          { t: 'Сіздің контурыңызда орналастыру', d: 'Компания инфрақұрылымының ішінде немесе оқшауланған контурда орналастыру көзделген.' },
          { t: 'Дереккөздері бар жауаптар', d: 'Пайдаланушы жауап қандай құжаттар негізінде қалыптасқанын тексере алады.' },
          { t: 'ИҚ үшін тексерілу мүмкіндігі', d: 'Ақпараттық қауіпсіздік қызметі енгізуге дейін және кейін кодты және конфигурацияны зерттей алады.' },
          { t: 'Сыртқы бұлтқа тәуелділік аз', d: 'Компания шетелдік бұлтты AI-провайдердің қолжетімділік шарттары мен тарифтеріне байланысты емес.' }
        ]
      },

      ind: {
        eyebrow: 'Кімге арналған',
        h2: 'Ішкі құжаттардың үлкен көлемі және деректерге қойылатын талаптары бар салалар',
        items: [
          { t: 'Банктер мен қаржы', d: 'Ішкі регламенттер, нұсқаулықтар және өнім шарттары бойынша іздеу.' },
          { t: 'Мемлекеттік ұйымдар', d: 'Нормативтік құжаттармен және ішкі рәсімдермен жабық контурда жұмыс.' },
          { t: 'Телеком', d: 'Қолдау рәсімдеріне, тарифтерге және ішкі құжаттамаға жылдам қол жеткізу.' },
          { t: 'Өнеркәсіп', d: 'Техникалық құжаттама, стандарттар және ішкі нұсқаулықтар бойынша іздеу.' },
          { t: 'Заң компаниялары', d: 'Шарттарды талдау және үлкен құжат массиві бойынша ақпарат іздеу.' },
          { t: 'Ірі бизнес', d: 'Ішкі саясаттар мен білім қоры бойынша қызметкерлерге арналған бірыңғай AI-көмекші.' }
        ]
      },

      eco: {
        eyebrow: 'Экономикалық әсер',
        h2: 'Kenzcore AI уақыт пен ресурсты қайдан үнемдейді',
        items: [
          'Ішкі құжаттардан ақпарат іздеуге аз уақыт',
          'Жаңа қызметкерлердің onboarding-і жылдамырақ',
          'Ішкі қолдау мен сарапшыларға жүктеме аз',
          'Корпоративтік білім қорына жылдам қол жеткізу',
          'Жалпыға қолжетімді AI-сервистерді пайдалану қажеттілігі аз'
        ],
        note: 'Нақты көрсеткіштер компания процестеріне байланысты және пилотта бағаланады.'
      },

      tech: {
        eyebrow: 'IT және ақпараттық қауіпсіздік үшін',
        h2: 'Техникалық параметрлер сіздің инфрақұрылымыңызға сәйкес келісіледі',
        p1: 'Қазірдің өзінде белгілі: көмекші компания инфрақұрылымының ішінде немесе оқшауланған контурда орналастырылады; кодты және конфигурацияны ақпараттық қауіпсіздік қызметіңіз тексере алады.',
        p2: 'Техникалық консультацияда талқылаймыз:',
        items: [
          'Орналастыру тәсілі', 'Серверге қойылатын талаптар', 'Қолдау көрсетілетін LLM', 'GPU / CPU',
          'Деректерді сақтау', 'Авторизация', 'Рөлдер мен қатынас құқықтары', 'API',
          'Логтау', 'Интеграциялар', 'Жабық контур'
        ],
        cta: 'Техникалық талаптарды нақтылау'
      },

      scn: {
        eyebrow: 'Пайдалану сценарийлері',
        h2: 'Әдетте неден бастайды',
        items: [
          { t: 'Корпоративтік білім қоры', d: 'Компанияның ішкі саясаттары, процестері мен өнімдері бойынша жауаптардың бірыңғай нүктесі.' },
          { t: 'Шарттар бойынша іздеу', d: 'Шарттар массивіндегі шарттарды, мерзімдерді және міндеттемелерді жылдам іздеу.' },
          { t: 'Ішкі регламенттермен жұмыс', d: 'Бастапқы құжатқа сілтемемен регламенттер мен нұсқаулықтар бойынша жауаптар.' },
          { t: 'Қызметкерлерге арналған AI-көмекші', d: 'Әріптестер мен ішкі қолдауға қайталанатын сұрақтардың бір бөлігін алмастыру.' }
        ]
      },

      blog: {
        eyebrow: 'Материалдар',
        h2: 'AI мен құпия деректер туралы жиі қойылатын сұрақтарды талдаймыз',
        more: 'Толығырақ →',
        items: [
          { t: 'Шарттар мен құпия құжаттарды ChatGPT-ге жіберуге бола ма?', d: 'Шарт мәтіні жалпыға қолжетімді AI-ға жіберілгеннен кейін не болады және қандай қауіпсіз баламалар бар.' },
          { t: 'Компанияға арналған жабық AI-чат: бұл не және қалай орналастыру керек', d: 'Жергілікті LLM негізіндегі жеке корпоративтік чат: ол периметр ішінде қалай жұмыс істейді және неден бастау керек.' },
          { t: 'Shadow AI: қызметкерлер ChatGPT-ті саясаттан тыс пайдаланады — не істеу керек', d: 'Компаниялар жеке AI-аккаунттар арқылы деректерді бақылауды қалай жоғалтады және басқаруды қалай қайтаруға болады.' },
          { t: 'Корпоративтік деректерді ChatGPT-ге жіберу: құқықтық тәуекелдер', d: 'Дербес деректер, коммерциялық құпия және NDA, трансшекаралық беру мен сервис шарттары — және тәуекелді қалай азайтуға болады.' }
        ]
      },

      faq: {
        eyebrow: 'Өтінім алдындағы сұрақтар',
        h2: 'Жиі қойылатын сұрақтар',
        items: [
          { q: 'Kenzcore AI қайда орналастырылады?', a: 'Компания инфрақұрылымының ішінде: сіздің серверлеріңізде, жеке бұлтта немесе оқшауланған контурда. Нақты орналастыру тәсілі сіздің инфрақұрылымыңызға сәйкес келісіледі.' },
          { q: 'Деректер сыртқы AI-сервистерге беріле ме?', a: 'Өнім корпоративтік құжаттарды жалпыға қолжетімді AI-сервистерге бермей жұмыс істеуге есептелген. Сіздің сценарийіңіздегі деректерді өңдеудің нақты шекарасын техникалық консультацияда талқылаймыз.' },
          { q: 'Kenzcore AI-ды жабық контурда пайдалануға бола ма?', a: 'Иә, оқшауланған контурда орналастыру көзделген. Нақты шарттар сіздің инфрақұрылымыңыз бен ИҚ талаптарына байланысты.' },
          { q: 'Қандай құжаттарды жүктеуге болады?', a: 'Ішкі мәтіндік құжаттар мен кестелер: регламенттер, шарттар, саясаттар, нұсқаулықтар, есептер, білім қоры материалдары. Пилотқа арналған құжаттар құрамын сізбен бірге анықтаймыз.' },
          { q: 'Қандай AI-модельдер пайдаланылады?', a: 'Ашық (open-weight) тілдік модельдер — мысалы, Qwen немесе Llama тобы — компания инфрақұрылымында жергілікті рантайм арқылы (мысалы, Ollama) іске қосылады. Kenzcore AI — бұл осындай модельдерді сіздің құжаттарыңызға баптау және орналастыру бойынша бренд пен жұмыс, жеке меншік модель емес. Нақты модель мен рантаймды міндеттерге, сапа талаптарына және қолжетімді есептеу ресурстарына қарай таңдаймыз.' },
          { q: 'Корпоративтік білім қорын қосуға бола ма?', a: 'Иә, ішкі білім қоры мен құжаттарды қосу — Kenzcore AI жұмысының негізгі сценарийі.' },
          { q: 'Қатынасты бақылау қалай жүзеге асырылады?', a: 'Көмекші компания периметрінің ішінде орналастырылады және оның қатынас инфрақұрылымы аясында жұмыс істейді. Сіздің сценарийіңізге арналған қатынасты бөлу моделі енгізуді жобалау кезінде пысықталады.' },
          { q: 'Пилот жүргізуге бола ма?', a: 'Иә. Әдетте нәтижені нақты деректерде бағалау үшін шектеулі құжаттар жинағында және бір-екі сценарийде пилоттан бастайды.' },
          { q: 'Енгізу қанша уақыт алады?', a: 'Мерзімдер инфрақұрылымға, құжаттар көлеміне және ИҚ талаптарына байланысты. Сіздің жағдайыңыз бойынша бағдарды қысқа техникалық консультациядан кейін береміз.' },
          { q: 'Инфрақұрылымға қандай талаптар қойылады?', a: 'Серверге, GPU/CPU-ға және деректерді сақтауға қойылатын талаптар таңдалған модельге және жүктемеге байланысты. Нақты параметрлерді техникалық консультацияда талқылаймыз.' },
          { q: 'NDA-ға қол қоюға бола ма?', a: 'Иә. Кез келген құжаттар мен инфрақұрылымыңыз туралы мәліметтерді бермес бұрын құпиялылық туралы келісімге қол қоюға дайынбыз.' },
          { q: 'API бар ма?', a: 'Бағдарламалық қатынасты қоса алғанда, интеграция мүмкіндіктері енгізу сценарийіне байланысты. Техникалық консультацияда талқылаймыз.' }
        ]
      },

      ctaBand: {
        h2: 'Kenzcore AI демонстрациясын сұраңыз',
        sub: 'Kenzcore AI корпоративтік құжаттармен қалай жұмыс істейтінін көрсетеміз және сіздің деректеріңіздегі пилотты талқылаймыз.'
      },

      form: {
        eyebrow: 'Демонстрацияға өтінім',
        h2: 'Телефон нөміріңізді қалдырыңыз',
        sub: 'Бір жұмыс күні ішінде қоңырау шаламыз, өнімді көрсетеміз және сіздің деректеріңіздегі пилотты талқылаймыз.',
        labelName: 'Аты-жөні', labelCompany: 'Компания', labelEmail: 'Жұмыс email-і',
        labelPhone: 'Телефон *', labelTask: 'Пікір немесе міндет',
        submitBtn: 'Демонстрация сұрау',
        or: 'немесе',
        waButton: 'WhatsApp-қа жазу',
        waText: 'Сәлеметсіз бе! Kenzcore AI демонстрациясын сұрағым келеді — компания инфрақұрылымындағы корпоративтік AI / жергілікті LLM.',
        privacy: 'Нөмірді тек сұранысыңыз бойынша байланысу үшін пайдаланамыз.',
        errorText: 'Өтінімді жіберу мүмкін болмады. Қайталап көріңіз немесе kenzcorestudio@gmail.com мекенжайына жазыңыз.',
        phoneError: 'Телефон нөмірін толық енгізіңіз',
        successTitle: 'Өтінім жіберілді.',
        successText: 'Көрсетілген нөмірге бір жұмыс күні ішінде қоңырау шаламыз.'
      }
    },

    en: {
      cta: 'Request a demo',
      skipLink: 'Skip to the request form',
      footerLegal: 'Kenzcore studio, Kazakhstan',
      footerPrivacy: 'Privacy Policy',
      pageTitle: 'Kenzcore AI — enterprise AI inside your own infrastructure',
      pageDescription: 'Kenzcore AI is an enterprise AI deployed inside your company infrastructure that answers questions about internal documents, policies, contracts, and the knowledge base without sending data to external AI services.',

      hero: {
        eyebrow: 'Enterprise AI · local LLM · isolated environment',
        h1: 'Enterprise AI inside your own infrastructure',
        sub: 'Answers questions about your internal documents, policies, contracts, and knowledge base — without sending data to external AI services.',
        secondary: 'How data stays protected',
        note: '30 minutes · No commitment · NDA on request',
        audience: 'For banking and finance, insurance, telecom, industry, large enterprises, and the public sector.',
        chat: {
          model: 'Local LLM · corporate environment',
          status: 'local model',
          docsLabel: 'Documents',
          doc1: 'Contract No. 14/26',
          doc2: 'Company policy',
          doc3: 'Privacy policy',
          q: 'What are the termination terms for contract No. 14/26?',
          a: 'Termination requires 30 calendar days of written notice. The early termination penalty is 15% of the remaining payment amount.',
          sourcesLabel: 'Sources',
          source1: 'Contract No. 14/26 · cl. 7.2',
          source2: 'Annex 3 · penalties',
          caption: 'Answers are built from your documents, inside your perimeter'
        }
      },

      problem: {
        eyebrow: 'The problem · Shadow AI',
        h2: 'Your employees already use AI. Do you control what data they send into it?',
        p1: 'ChatGPT, Claude, Gemini, and other external services have become everyday work tools. Meanwhile, the company has no visibility into which internal documents and data employees send into someone else’s infrastructure.',
        schema: {
          employee: 'Employee',
          publicAi: 'Public AI',
          corpData: 'Corporate data',
          local: 'Local LLM',
          riskLabel: 'Today',
          safeLabel: 'With a local LLM',
          riskNote: 'Data leaves the company perimeter with no control and no log.',
          safeNote: 'The request and the data stay inside the company infrastructure.'
        },
        close: 'Instead of banning AI, give employees an enterprise AI inside your perimeter.'
      },

      solution: {
        eyebrow: 'The solution',
        h2: 'Kenzcore AI — AI for working with corporate knowledge',
        p1: 'A single enterprise AI interface built on local language models (LLMs), connected to your company’s internal documents and knowledge base.',
        items: [
          'Search across the company’s internal documents',
          'Answers to questions from the corporate knowledge base',
          'Document analysis: contracts, policies, reports',
          'Working with contracts and internal policies',
          'Finding information across large volumes of documents',
          'Answers with source references — which documents were used',
          'A single enterprise AI interface for employees'
        ]
      },

      how: {
        eyebrow: 'How it works',
        h2: 'The request stays inside the company perimeter',
        nodes: [
          { t: 'Employee', s: 'asks a question in the corporate interface' },
          { t: 'Local LLM', s: 'finds relevant fragments and builds a request to the model' },
          { t: 'Open AI model', s: 'runs inside the company infrastructure' },
          { t: 'Internal documents and knowledge base', s: 'policies, contracts, procedures, reports' }
        ],
        figureLabel: 'COMPANY PERIMETER',
        callout: 'There is no need to send company data to public AI services.'
      },

      security: {
        eyebrow: 'Data security',
        h2: 'Your data stays inside your own infrastructure',
        sub: 'The local LLM is deployed in your environment. The employee’s request, the documents, and the model’s answer do not leave the company infrastructure.',
        n1: 'Employee',
        n2: 'Local LLM',
        n3: 'AI model',
        n4: 'Corporate documents',
        perimeter: 'Company infrastructure',
        extLabel: 'External AI services',
        extBadge: 'No data transfer required',
        caption: 'No solution can promise a full guarantee against any leak. We show exactly where the line of responsibility sits and let your security team review the code and configuration.'
      },

      demo: {
        eyebrow: 'Product interface',
        h2: 'See how Kenzcore AI works with corporate documents',
        playText: 'Demo video · 30–60 seconds',
        steps: [
          'Corporate documents are loaded',
          'A user asks a question',
          'The AI analyzes the information',
          'The AI produces an answer',
          'The answer sources are shown'
        ],
        note: 'Want to see Kenzcore AI on your own documents? We’ll discuss a pilot during the demo.',
        ui: {
          chatTitle: 'AI assistant',
          userMsg: 'What are the contract termination terms?',
          aiMsg: 'The contract is terminated with 30 days of written notice. Early termination carries a 15% penalty.',
          sourcesLabel: 'Sources',
          src1: 'Contract No. 14/26',
          src2: 'Company policy',
          searchTitle: 'Document search',
          searchQuery: 'termination terms',
          resultsLabel: 'Found',
          res1: 'Contract No. 14/26',
          res2: 'Company policy',
          res3: 'Privacy policy'
        }
      },

      adv: {
        eyebrow: 'Advantages',
        h2: 'What it gives the company',
        items: [
          { t: 'Data control', d: 'The company controls the infrastructure the AI runs on and access to corporate information.' },
          { t: 'Corporate knowledge base', d: 'The AI works with the company’s internal documents and knowledge, not with public data from the internet.' },
          { t: 'Deployment in your environment', d: 'Deployment inside the company infrastructure or in an isolated environment is supported.' },
          { t: 'Answers with sources', d: 'Users can check which documents an answer was based on.' },
          { t: 'Reviewable for security teams', d: 'Your information security team can review the code and configuration before and after deployment.' },
          { t: 'Less dependence on external cloud', d: 'The company is not tied to the access terms and pricing of a foreign cloud AI provider.' }
        ]
      },

      ind: {
        eyebrow: 'Who it is for',
        h2: 'Industries with large volumes of internal documents and data requirements',
        items: [
          { t: 'Banking and finance', d: 'Search across internal policies, instructions, and product terms.' },
          { t: 'Government organizations', d: 'Working with regulatory documents and internal procedures in an isolated environment.' },
          { t: 'Telecom', d: 'Fast access to support procedures, tariffs, and internal documentation.' },
          { t: 'Industry', d: 'Search across technical documentation, standards, and internal instructions.' },
          { t: 'Law firms', d: 'Contract analysis and finding information across a large body of documents.' },
          { t: 'Large enterprises', d: 'A single AI assistant for employees covering internal policies and the knowledge base.' }
        ]
      },

      eco: {
        eyebrow: 'Economic effect',
        h2: 'Where Kenzcore AI saves time and resources',
        items: [
          'Less time spent searching for information in internal documents',
          'Faster onboarding of new employees',
          'Less load on internal support and subject-matter experts',
          'Fast access to the corporate knowledge base',
          'Reduced need to use public AI services'
        ],
        note: 'Specific numbers depend on the company’s processes and are assessed during a pilot.'
      },

      tech: {
        eyebrow: 'For IT and information security',
        h2: 'Technical parameters are agreed to fit your infrastructure',
        p1: 'What is established already: the assistant is deployed inside the company infrastructure or in an isolated environment; your information security team can review the code and configuration.',
        p2: 'On a technical call we go through:',
        items: [
          'Deployment method', 'Server requirements', 'Supported LLMs', 'GPU / CPU',
          'Data storage', 'Authentication', 'Roles and access rights', 'API',
          'Logging', 'Integrations', 'Isolated environment'
        ],
        cta: 'Clarify technical requirements'
      },

      scn: {
        eyebrow: 'Use case scenarios',
        h2: 'Where companies usually start',
        items: [
          { t: 'Corporate knowledge base', d: 'A single point of answers about internal policies, processes, and products.' },
          { t: 'Contract search', d: 'Fast lookup of terms, deadlines, and obligations across a body of contracts.' },
          { t: 'Working with internal policies', d: 'Answers about policies and instructions with a link to the source document.' },
          { t: 'AI assistant for employees', d: 'Replacing part of the repetitive questions to colleagues and internal support.' }
        ]
      },

      blog: {
        eyebrow: 'Resources',
        h2: 'Answering common questions about AI and confidential data',
        more: 'Read more →',
        items: [
          { t: 'Can you send contracts and confidential documents to ChatGPT?', d: 'What happens to contract text after it is sent to a public AI, and what the safe alternatives are.' },
          { t: 'A private AI chat for your company: what it is and how to deploy it', d: 'A private corporate chat on a local LLM: how it works inside the perimeter and where to start.' },
          { t: 'Shadow AI: employees use ChatGPT outside policy — what to do', d: 'How companies lose control of data through personal AI accounts and how to regain governance.' },
          { t: 'Sending corporate data to ChatGPT: the legal risks', d: 'Personal data, trade secrets and NDAs, cross-border transfer and provider terms — and how to reduce the risk.' }
        ]
      },

      faq: {
        eyebrow: 'Questions before you apply',
        h2: 'Frequently asked questions',
        items: [
          { q: 'Where is Kenzcore AI deployed?', a: 'Inside the company infrastructure: on your servers, in a private cloud, or in an isolated environment. The exact deployment method is agreed to fit your infrastructure.' },
          { q: 'Is data sent to external AI services?', a: 'The product is designed to work without sending corporate documents to public AI services. We go through the exact data-processing boundary for your scenario on a technical call.' },
          { q: 'Can Kenzcore AI be used in an isolated environment?', a: 'Yes, deployment in an isolated environment is supported. The specific conditions depend on your infrastructure and security requirements.' },
          { q: 'What documents can be uploaded?', a: 'Internal text documents and spreadsheets: policies, contracts, procedures, instructions, reports, knowledge base materials. We define the document set for the pilot together with you.' },
          { q: 'Which AI models are used?', a: 'Open-weight language models — for example the Qwen or Llama families — run inside the company infrastructure via a local runtime (such as Ollama). Kenzcore AI is the brand and the work of deploying and tuning such models for your documents, not a separate proprietary model. We choose the specific model and runtime based on the tasks, quality requirements, and available compute resources.' },
          { q: 'Can the corporate knowledge base be connected?', a: 'Yes, connecting the internal knowledge base and documents is the core scenario for Kenzcore AI.' },
          { q: 'How is access control handled?', a: 'The assistant is deployed inside the company perimeter and operates within its access infrastructure. The access model for your scenario is worked out during deployment design.' },
          { q: 'Can we run a pilot?', a: 'Yes. Companies usually start with a pilot on a limited set of documents and one or two scenarios to assess the result on real data.' },
          { q: 'How long does deployment take?', a: 'Timelines depend on the infrastructure, document volume, and security requirements. We give an estimate for your case after a short technical call.' },
          { q: 'What are the infrastructure requirements?', a: 'Server, GPU/CPU, and storage requirements depend on the chosen model and load. We go through the specific parameters on a technical call.' },
          { q: 'Can we sign an NDA?', a: 'Yes. We are ready to sign a non-disclosure agreement before any documents or details about your infrastructure are shared.' },
          { q: 'Is there an API?', a: 'Integration options, including programmatic access, depend on the deployment scenario. We discuss this on a technical call.' }
        ]
      },

      ctaBand: {
        h2: 'Request a Kenzcore AI demo',
        sub: 'We’ll show how Kenzcore AI works with corporate documents and discuss a pilot on your data.'
      },

      form: {
        eyebrow: 'Demo request',
        h2: 'Leave your phone number',
        sub: 'We’ll call you back within one business day, walk you through the product, and discuss a pilot on your data.',
        labelName: 'Name', labelCompany: 'Company', labelEmail: 'Work email',
        labelPhone: 'Phone *', labelTask: 'Comment or task',
        submitBtn: 'Request a demo',
        or: 'or',
        waButton: 'Message on WhatsApp',
        waText: 'Hello! I’d like to request a Kenzcore AI demo — enterprise AI / local LLM inside the company infrastructure.',
        privacy: 'We use your number only to contact you about your request.',
        errorText: 'Couldn’t send your request. Please try again or email kenzcorestudio@gmail.com.',
        phoneError: 'Please enter the full phone number',
        successTitle: 'Request sent.',
        successText: 'We’ll call you back at the number provided within one business day.'
      }
    }
  };

  var currentLang = 'ru';
  var LEAD_ENDPOINT = '/api/lead';
  var WA_NUMBER = '77713856909'; // +7 771 385 69 09 (WhatsApp, international format, no +)

  function updateWaLink(lang) {
    var a = document.getElementById('wa-link');
    if (!a) return;
    var dict = DICT[lang] || DICT.ru;
    var text = (dict.form && dict.form.waText) || '';
    a.href = 'https://wa.me/' + WA_NUMBER + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  /* ---------- Analytics: framework-agnostic, no hard dependency ---------- */
  // Pushes named events into GTM's dataLayer, and forwards to gtag / Yandex
  // Metrica if those are present. Nothing loads a tracker by itself, so the
  // page stays cookie-free until GA/Metrica/GTM is actually wired in.
  function track(name, params) {
    var data = params || {};
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({ event: name }, data));
    } catch (e) {}
    try {
      if (typeof window.gtag === 'function') window.gtag('event', name, data);
    } catch (e) {}
    try {
      if (typeof window.ym === 'function' && window.KENZCORE_YM_ID) {
        window.ym(window.KENZCORE_YM_ID, 'reachGoal', name, data);
      }
    } catch (e) {}
  }

  // Read ad click ids / UTM params straight from the landing URL, once,
  // client-side only. Rides along with the lead for manual attribution.
  function captureSource() {
    var params = new URLSearchParams(window.location.search);
    var keys = ['gclid', 'yclid', 'fbclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    var parts = [];
    for (var i = 0; i < keys.length; i++) {
      var v = params.get(keys[i]);
      if (v) parts.push(keys[i] + '=' + v);
    }
    return parts.join('; ');
  }
  var leadSource = captureSource();

  function resolve(dict, path) {
    var parts = path.split('.');
    var val = dict;
    for (var i = 0; i < parts.length; i++) {
      if (val == null) return '';
      val = val[parts[i]];
    }
    return val == null ? '' : val;
  }

  function applyLang(lang) {
    var dict = DICT[lang] || DICT.ru;
    currentLang = DICT[lang] ? lang : 'ru';
    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.pageDescription);

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      var text = resolve(dict, key);
      if (text !== '') nodes[i].textContent = text;
    }

    var buttons = document.querySelectorAll('.lang-switch button');
    for (var j = 0; j < buttons.length; j++) {
      var isCurrent = buttons[j].getAttribute('data-lang') === currentLang;
      buttons[j].setAttribute('aria-current', isCurrent ? 'true' : 'false');
    }

    updateWaLink(currentLang);
  }

  function initLangSwitch() {
    var buttons = document.querySelectorAll('.lang-switch button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        applyLang(this.getAttribute('data-lang'));
      });
    }
    // Honor ?lang= for ad landing URLs, else browser preference.
    var urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang && DICT[urlLang]) {
      applyLang(urlLang);
    } else {
      var nav = (navigator.language || 'ru').slice(0, 2);
      if (nav === 'kk' || nav === 'en') applyLang(nav);
    }
  }

  function initTracking() {
    document.addEventListener('click', function (e) {
      var el = e.target.closest ? e.target.closest('[data-track]') : null;
      if (!el) return;
      var name = el.getAttribute('data-track');
      track(name, { location: el.getAttribute('data-loc') || 'unknown' });
    });

    // Scroll depth
    var fired = {};
    function onScroll() {
      var doc = document.documentElement;
      var scrolled = (doc.scrollTop + window.innerHeight) / doc.scrollHeight;
      if (scrolled >= 0.5 && !fired.s50) { fired.s50 = true; track('scroll_50'); }
      if (scrolled >= 0.9 && !fired.s90) { fired.s90 = true; track('scroll_90'); }
      if (fired.s50 && fired.s90) window.removeEventListener('scroll', onScroll);
    }
    window.addEventListener('scroll', onScroll, { passive: true });

    // FAQ open
    var faqItems = document.querySelectorAll('.faq-item');
    for (var i = 0; i < faqItems.length; i++) {
      faqItems[i].addEventListener('toggle', function () {
        if (this.open) {
          var s = this.querySelector('summary');
          track('faq_open', { question: s ? s.textContent : '' });
        }
      });
    }
  }

  function initDemoVideo() {
    var box = document.getElementById('demo-video');
    var btn = document.getElementById('demo-video-play');
    if (!box || !btn) return;

    btn.addEventListener('click', function () {
      track('video_start');
      var url = window.KENZCORE_DEMO_VIDEO_URL;
      if (url) {
        var v = document.createElement('video');
        v.src = url;
        v.controls = true;
        v.autoplay = true;
        v.playsInline = true;
        v.addEventListener('timeupdate', function () {
          if (v.duration && v.currentTime / v.duration >= 0.95 && !v._done) {
            v._done = true;
            track('video_complete');
          }
        });
        box.classList.add('has-media');
        box.innerHTML = '';
        box.appendChild(v);
      } else {
        var form = document.getElementById('lead');
        if (form) form.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Kazakhstan / Russia phone helper: keeps a "+7 " prefix and light spacing.
  function phoneDigits(v) { return (String(v).match(/\d/g) || []).join(''); }

  // Pull out just the 10-digit local part, stripping a leading +7 / 7 / 8 country
  // code. The "+7" prefix is parsed textually (not by digit count) so that
  // backspacing a full number shortens it instead of re-growing.
  function localPart(v) {
    v = String(v);
    var m = v.match(/^\s*(?:\+7|7(?=[\s().-])|8(?=[\s().-]))[\s().-]*(.*)$/);
    var d = m ? phoneDigits(m[1]) : phoneDigits(v);
    if (d.length === 11 && (d.charAt(0) === '7' || d.charAt(0) === '8')) d = d.slice(1);
    else if (d.charAt(0) === '8') d = d.slice(1); // trunk prefix typed out of habit
    return d.slice(0, 10);
  }

  function formatPhone(v) {
    var d = localPart(v);
    var out = '+7';
    if (d.length) out += ' ' + d.slice(0, 3);
    if (d.length > 3) out += ' ' + d.slice(3, 6);
    if (d.length > 6) out += ' ' + d.slice(6, 8);
    if (d.length > 8) out += ' ' + d.slice(8, 10);
    return out;
  }

  function initPhone() {
    var el = document.getElementById('f-phone');
    if (!el) return;
    var prev = el.value;
    el.addEventListener('focus', function () {
      if (!el.value) el.value = '+7 ';
      prev = el.value;
    });
    el.addEventListener('input', function (e) {
      el.setCustomValidity('');
      var formatted = formatPhone(el.value);
      // Backspace that only removed a formatting space reformats back to the
      // previous value — drop one digit so deletion still makes progress.
      if (e && e.inputType === 'deleteContentBackward' && formatted === prev) {
        formatted = formatPhone(localPart(el.value).slice(0, -1));
      }
      el.value = formatted;
      prev = formatted;
    });
    el.addEventListener('blur', function () {
      if (!localPart(el.value)) el.value = '';
      prev = el.value;
    });
  }

  function initForm() {
    var form = document.getElementById('audit-form-el');
    var success = document.getElementById('form-success');
    var error = document.getElementById('form-error');
    var submitBtn = form ? form.querySelector('button[type="submit"]') : null;
    if (!form) return;

    var started = false;
    form.addEventListener('focusin', function () {
      if (!started) { started = true; track('form_start'); }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var phoneEl = form.elements.phone;
      if (phoneEl) {
        var full = localPart(phoneEl.value).length === 10;
        phoneEl.setCustomValidity(full ? '' : ((DICT[currentLang].form && DICT[currentLang].form.phoneError) || 'Введите номер телефона полностью'));
      }
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      error.hidden = true;
      submitBtn.disabled = true;

      function fieldValue(name) {
        var el = form.elements[name];
        return el ? el.value : '';
      }
      var payload = {
        name: fieldValue('name'),
        company: fieldValue('company'),
        email: fieldValue('email'),
        phone: fieldValue('phone'),
        task: fieldValue('task'),
        website: fieldValue('website'), // honeypot
        lang: currentLang,
        source: leadSource
      };

      fetch(LEAD_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          if (!res.ok) throw new Error('request failed');
          form.hidden = true;
          success.hidden = false;
          track('form_submit', { lang: currentLang });
          success.scrollIntoView({ behavior: 'smooth', block: 'center' });
        })
        .catch(function () {
          error.hidden = false;
          submitBtn.disabled = false;
        });
    });
  }

  function initReveal() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    function revealAll() { nodes.forEach(function (n) { n.classList.add('is-visible'); }); }

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { revealAll(); return; }

    // Anything already in (or near) the viewport reveals immediately.
    function revealInView() {
      var h = window.innerHeight || document.documentElement.clientHeight;
      nodes = nodes.filter(function (n) {
        var top = n.getBoundingClientRect().top;
        if (top < h + 120) { n.classList.add('is-visible'); return false; }
        return true;
      });
      if (!nodes.length) window.removeEventListener('scroll', revealInView);
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    nodes.forEach(function (n) { io.observe(n); });

    revealInView();
    window.addEventListener('scroll', revealInView, { passive: true });
    window.addEventListener('resize', revealInView, { passive: true });
    // Safety net: never leave content hidden if IO/scroll never fires.
    setTimeout(revealAll, 1400);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLangSwitch();
    updateWaLink(currentLang); // default RU path never calls applyLang
    initTracking();
    initDemoVideo();
    initPhone();
    initForm();
    initReveal();
  });
})();
