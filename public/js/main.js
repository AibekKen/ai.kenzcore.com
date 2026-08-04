(function () {
  'use strict';

  var DICT = {
    ru: {
      cta: 'Запросить демонстрацию',
      heroEyebrow: 'Локальный ИИ-помощник для работы с внутренними документами',
      heroH1: 'ИИ-помощник для ваших документов, который никогда не покидает вашу инфраструктуру',
      heroSub: 'Kenzcore AI отвечает на вопросы по договорам, регламентам и внутренним базам знаний. Работает на серверах внутри вашей инфраструктуры, без подключения к OpenAI, Google или любому другому внешнему облаку.',
      heroDocTitle: 'Договор оказания услуг №14/26',
      heroCaption: 'то, что сегодня оказывается в чужом облаке',
      problemEyebrow: 'Проблема',
      problemH2: 'Это уже происходит, просто без вашего контроля',
      problemP1: 'Сотрудники экономят время и делают то же, что миллионы людей во всём мире: копируют фрагменты договоров, финансовых отчётов, медицинских записей и внутренней переписки в публичные ИИ-сервисы. Для них это обычный рабочий инструмент.',
      problemP2: 'Для компании это данные, покинувшие периметр без согласования, без журнала действий и без возможности их отозвать. Ни антивирус, ни DLP-система, настроенная несколько лет назад, обычно не видят этот канал. В индустрии это уже называют «теневым ИИ»: использование публичных сервисов сотрудниками в обход политик компании.',
      solutionEyebrow: 'Как это работает',
      solutionH2: 'Локальный ИИ-помощник, который не выходит в интернет',
      resultsEyebrow: 'Что получает компания',
      resultsH2: 'Что меняется после внедрения',
      resultsSub: 'Конкретные последствия, а не абстрактное «повышение эффективности».',
      trustEyebrow: 'Почему можно доверять раньше результата',
      trustH2: 'Три вещи, которые проверяются раньше, чем нам поверят на слово',
      formEyebrow: 'Следующий шаг',
      formH2: 'Оставьте заявку на демонстрацию',
      formSub: 'Оставьте рабочие контакты. Мы свяжемся в течение одного рабочего дня и покажем, как ассистент работает с документами вашей компании.',
      labelName: 'Имя', labelCompany: 'Компания', labelEmail: 'Рабочий email', labelPhone: 'Телефон',
      submitBtn: 'Запросить демонстрацию',
      successTitle: 'Заявка принята.',
      successText: 'Мы свяжемся с вами в течение одного рабочего дня по указанному email или телефону.',
      errorText: 'Не удалось отправить заявку. Попробуйте ещё раз или напишите на kenzcorestudio@gmail.com.',
      footerLegal: 'Kenzcore studio, Казахстан',
      footerPrivacy: 'Политика конфиденциальности',
      steps: [
        { text: 'Разворачиваем ассистента на серверах внутри вашей инфраструктуры или в изолированном контуре, без подключения к OpenAI, Google и другим внешним ИИ-провайдерам.' },
        { text: 'Подключаем внутренние документы и таблицы: регламенты, договоры, политики, базы знаний, данные, чтобы сотрудники получали ответы без необходимости открывать сторонние сервисы.' },
        { text: 'Даём службе информационной безопасности доступ к коду и конфигурации для проверки и получаем канал, который проще контролировать, чем десятки личных аккаунтов ChatGPT.' }
      ],
      deliverables: [
        'Сотрудники получают быстрые ответы по договорам, регламентам и внутренним базам знаний без выхода за пределы периметра компании.',
        'Новые сотрудники находят ответы по продуктам и процессам сами, не отвлекая опытных коллег повторяющимися вопросами.',
        'Ассистент отвечает на вопросы по таблицам и данным компании: помогает разобраться в цифрах без отдельного аналитика.',
        'Служба информационной безопасности видит и контролирует, какие данные обрабатывает ассистент.',
        'Компания не зависит от иностранного облачного ИИ-провайдера и его условий доступа.',
        'Внедрение не требует содержать собственную команду разработки или ML.'
      ],
      trustItems: [
        { title: 'NDA до начала работ', text: 'Готовы подписать соглашение о неразглашении до того, как увидим хотя бы один документ вашей компании.' },
        { title: 'Открытый код и конфигурация', text: 'Ваша служба информационной безопасности может проверить, как именно работает ассистент, до и после установки.' },
        { title: 'Без иностранного облачного ИИ-провайдера', text: 'Ассистент работает в вашей инфраструктуре. Полной гарантии от любых утечек не даём, но можем показать, где проходит граница ответственности.' }
      ],
      newChat: 'Новый чат',
      searchNav: 'Поиск',
      notesNav: 'Заметки',
      workspaceNav: 'Рабочее пространство',
      todayLabel: 'Сегодня',
      yesterdayLabel: 'Вчера',
      chatsToday: ['Договор №14/26'],
      chatsYesterday: ['Регламент удалённой работы', 'Отчёт по продажам Q2', 'Политика конфиденциальности'],
      modelName: 'kenzcore-local',
      greeting: 'Чем я могу помочь вам сегодня?',
      suggestedLabel: 'Предложено',
      suggestions: [
        { title: 'Проверить пункт договора', sub: 'условия расторжения и штрафы' },
        { title: 'Найти регламент', sub: 'по отпускам и удалённой работе' },
        { title: 'Разобрать таблицу', sub: 'отчёт по продажам за квартал' }
      ],
      pageTitle: 'Kenzcore AI — локальный ИИ-ассистент для работы с внутренними документами',
      pageDescription: 'Локальный ИИ-помощник, который работает внутри инфраструктуры компании: отвечает на вопросы по договорам, регламентам и данным, без передачи документов во внешние облачные ИИ-сервисы.'
    },
    kk: {
      cta: 'Демо сұрау',
      heroEyebrow: 'Ішкі құжаттармен жұмыс істеуге арналған жергілікті ЖИ-көмекші',
      heroH1: 'Инфрақұрылымыңыздан ешқашан шықпайтын құжаттарға арналған ЖИ-көмекші',
      heroSub: 'Kenzcore AI шарттар, регламенттер және ішкі білім қорлары бойынша сұрақтарға жауап береді. Ол сіздің инфрақұрылымыңыздағы серверлерде жұмыс істейді, OpenAI, Google немесе басқа сыртқы бұлтқа қосылмайды.',
      heroDocTitle: '№14/26 қызмет көрсету шарты',
      heroCaption: 'бүгін бөтен бұлтқа түсіп жатқан нәрсе',
      problemEyebrow: 'Мәселе',
      problemH2: 'Бұл қазірдің өзінде болып жатыр, тек сіздің бақылауыңызсыз',
      problemP1: 'Қызметкерлер уақыт үнемдеу үшін бүкіл әлемдегі миллиондаған адамдар істейтінді істейді: шарттардың, қаржылық есептердің, медициналық жазбалардың және ішкі хат-хабардың үзінділерін жалпыға қолжетімді ЖИ-сервистеріне көшіріп қояды. Олар үшін бұл кәдімгі жұмыс құралы.',
      problemP2: 'Компания үшін бұл келісусіз, журналсыз және қайтарып алу мүмкіндігінсіз периметрден шыққан деректер. Бірнеше жыл бұрын бапталған антивирус пен DLP-жүйе әдетте бұл арнаны көрмейді. Индустрияда мұны «көлеңкелі ЖИ» деп атайды: қызметкерлердің компания саясатынан тыс жалпыға қолжетімді сервистерді пайдалануы.',
      solutionEyebrow: 'Бұл қалай жұмыс істейді',
      solutionH2: 'Интернетке шықпайтын жергілікті ЖИ-көмекші',
      resultsEyebrow: 'Компания алатын нәтиже',
      resultsH2: 'Енгізуден кейін не өзгереді',
      resultsSub: 'Түсініксіз «тиімділіктің артуы» емес, нақты нәтижелер.',
      trustEyebrow: 'Нәтижеге дейін неге сенуге болады',
      trustH2: 'Сөзімізге сенбес бұрын тексерілетін үш нәрсе',
      formEyebrow: 'Келесі қадам',
      formH2: 'Демо сұраңыз',
      formSub: 'Жұмыс байланыс деректерін қалдырыңыз. Бір жұмыс күні ішінде хабарласып, көмекшінің компанияңыздың құжаттарымен қалай жұмыс істейтінін көрсетеміз.',
      labelName: 'Аты-жөні', labelCompany: 'Компания', labelEmail: 'Жұмыс email-і', labelPhone: 'Телефон',
      submitBtn: 'Демо сұрау',
      successTitle: 'Өтінім қабылданды.',
      successText: 'Бір жұмыс күні ішінде көрсетілген email немесе телефон арқылы хабарласамыз.',
      errorText: 'Өтінімді жіберу мүмкін болмады. Қайталап көріңіз немесе kenzcorestudio@gmail.com мекенжайына жазыңыз.',
      footerLegal: 'Kenzcore studio, Қазақстан',
      footerPrivacy: 'Құпиялылық саясаты',
      steps: [
        { text: 'Көмекшіні сіздің инфрақұрылымыңыздағы серверлерге немесе оқшауланған контурға, OpenAI, Google және басқа сыртқы ЖИ-провайдерлерге қосылусыз орналастырамыз.' },
        { text: 'Ішкі құжаттар мен кестелерді қосамыз: регламенттер, шарттар, саясаттар, білім қорлары, деректер, осылайша қызметкерлер сыртқы сервистерді ашпай-ақ жауап алады.' },
        { text: 'Ақпараттық қауіпсіздік қызметіне кодты және конфигурацияны тексеруге қолжетімділік береміз және ChatGPT-тің ондаған жеке аккаунттарынан гөрі бақылауы оңай арнаны ұсынамыз.' }
      ],
      deliverables: [
        'Қызметкерлер шарттар, регламенттер және ішкі білім қорлары бойынша жылдам жауаптарды компания периметрінен шықпай-ақ алады.',
        'Жаңа қызметкерлер өнімдер мен процестер бойынша жауаптарды өздері табады, тәжірибелі әріптестерді қайталанатын сұрақтармен алаңдатпайды.',
        'Көмекші компания кестелері мен деректері бойынша сұрақтарға жауап береді: жеке аналитиксіз сандарды түсінуге көмектеседі.',
        'Ақпараттық қауіпсіздік қызметі көмекші қандай деректерді өңдейтінін көреді және бақылайды.',
        'Компания шетелдік бұлтты ЖИ-провайдеріне және оның қолжетімділік шарттарына тәуелді емес.',
        'Енгізу үшін өз әзірлеу немесе ML-командасын ұстаудың қажеті жоқ.'
      ],
      trustItems: [
        { title: 'Жұмыс басталғанға дейінгі NDA', text: 'Компанияңыздың бір ғана құжатын көрмей тұрып, құпиялылық туралы келісімге қол қоюға дайынбыз.' },
        { title: 'Ашық код және конфигурация', text: 'Ақпараттық қауіпсіздік қызметіңіз орнатуға дейін және кейін көмекшінің дәл қалай жұмыс істейтінін тексере алады.' },
        { title: 'Шетелдік бұлтты ЖИ-провайдерсіз', text: 'Көмекші сіздің инфрақұрылымыңызда жұмыс істейді. Кез келген ақпараттың таралуынан толық кепілдік бермейміз, бірақ жауапкершілік шекарасы қайда өтетінін нақты көрсете аламыз.' }
      ],
      newChat: 'Жаңа чат',
      searchNav: 'Іздеу',
      notesNav: 'Жазбалар',
      workspaceNav: 'Жұмыс кеңістігі',
      todayLabel: 'Бүгін',
      yesterdayLabel: 'Кеше',
      chatsToday: ['№14/26 шарты'],
      chatsYesterday: ['Қашықтан жұмыс регламенті', 'Q2 сату есебі', 'Құпиялылық саясаты'],
      modelName: 'kenzcore-local',
      greeting: 'Бүгін сізге қалай көмектесе аламын?',
      suggestedLabel: 'Ұсынылды',
      suggestions: [
        { title: 'Шарт тармағын тексеру', sub: 'бұзу шарттары мен айыппұлдар' },
        { title: 'Регламентті табу', sub: 'демалыс пен қашықтан жұмыс бойынша' },
        { title: 'Кестені талдау', sub: 'тоқсандық сату есебі' }
      ],
      pageTitle: 'Kenzcore AI — ішкі құжаттармен жұмыс істеуге арналған жергілікті ЖИ-көмекші',
      pageDescription: 'Компанияның инфрақұрылымында жұмыс істейтін жергілікті ЖИ-көмекші: шарттар, регламенттер және деректер бойынша сұрақтарға жауап береді, құжаттарды сыртқы бұлтты ЖИ-сервистерге жібермейді.'
    },
    en: {
      cta: 'Request a demo',
      heroEyebrow: 'A local AI assistant for internal documents',
      heroH1: 'An AI assistant for your documents that never leaves your infrastructure',
      heroSub: 'Kenzcore AI answers questions about contracts, policies, and internal knowledge bases. It runs on servers inside your infrastructure, with no connection to OpenAI, Google, or any other external cloud.',
      heroDocTitle: 'Service Agreement No. 14/26',
      heroCaption: 'what ends up in someone else’s cloud today',
      problemEyebrow: 'The problem',
      problemH2: 'It’s already happening, just without your oversight',
      problemP1: 'Employees save time by doing what millions of people worldwide already do: pasting fragments of contracts, financial reports, medical records, and internal correspondence into public AI services. For them, it’s just another everyday tool.',
      problemP2: 'For the company, it’s data leaving the perimeter without approval, without a log, and without any way to recall it. Antivirus software and a DLP system configured years ago usually don’t see this channel at all. The industry now calls this "shadow AI": employees using public services outside company policy.',
      solutionEyebrow: 'How it works',
      solutionH2: 'A local AI assistant that never goes online',
      resultsEyebrow: 'What the company gets',
      resultsH2: 'What changes after deployment',
      resultsSub: 'Concrete outcomes, not vague talk of “efficiency gains.”',
      trustEyebrow: 'Why you can trust us before you see results',
      trustH2: 'Three things you can verify before taking our word for it',
      formEyebrow: 'Next step',
      formH2: 'Request a demo',
      formSub: 'Leave your work contact details. We’ll reach out within one business day and show how the assistant works with your company’s documents.',
      labelName: 'Name', labelCompany: 'Company', labelEmail: 'Work email', labelPhone: 'Phone',
      submitBtn: 'Request a demo',
      successTitle: 'Request received.',
      successText: 'We’ll contact you within one business day at the email or phone number provided.',
      errorText: 'Couldn’t send your request. Please try again or email kenzcorestudio@gmail.com.',
      footerLegal: 'Kenzcore studio, Kazakhstan',
      footerPrivacy: 'Privacy Policy',
      steps: [
        { text: 'We deploy the assistant on servers inside your infrastructure or in an isolated environment, with no connection to OpenAI, Google, or any other external AI provider.' },
        { text: 'We connect internal documents and spreadsheets: policies, contracts, regulations, knowledge bases, and data, so employees get answers without opening third-party services.' },
        { text: 'We give your security team access to the code and configuration for review, and provide a channel that’s easier to control than dozens of personal ChatGPT accounts.' }
      ],
      deliverables: [
        'Employees get fast answers about contracts, policies, and internal knowledge bases without leaving the company perimeter.',
        'New hires find answers about products and processes on their own, instead of repeatedly interrupting experienced colleagues.',
        'The assistant answers questions about spreadsheets and company data, helping make sense of the numbers without a dedicated analyst.',
        'Your security team sees and controls exactly what data the assistant processes.',
        'The company isn’t dependent on a foreign cloud AI provider or its terms of access.',
        'Deployment doesn’t require maintaining an in-house development or ML team.'
      ],
      trustItems: [
        { title: 'NDA before work begins', text: 'We’re ready to sign a non-disclosure agreement before we see a single document from your company.' },
        { title: 'Open code and configuration', text: 'Your security team can review exactly how the assistant works, both before and after installation.' },
        { title: 'No foreign cloud AI provider', text: 'The assistant runs inside your infrastructure. We don’t promise a full guarantee against any leak, but we can show you exactly where the line of responsibility sits.' }
      ],
      newChat: 'New chat',
      searchNav: 'Search',
      notesNav: 'Notes',
      workspaceNav: 'Workspace',
      todayLabel: 'Today',
      yesterdayLabel: 'Yesterday',
      chatsToday: ['Contract No. 14/26'],
      chatsYesterday: ['Remote work policy', 'Q2 sales report', 'Privacy policy'],
      modelName: 'kenzcore-local',
      greeting: 'How can I help you today?',
      suggestedLabel: 'Suggested',
      suggestions: [
        { title: 'Check a contract clause', sub: 'termination terms and penalties' },
        { title: 'Find a policy', sub: 'on leave and remote work' },
        { title: 'Break down a spreadsheet', sub: 'quarterly sales report' }
      ],
      pageTitle: 'Kenzcore AI — a local AI assistant for internal documents',
      pageDescription: 'A local AI assistant that runs inside your company’s infrastructure: answers questions about contracts, policies, and data without sending documents to external cloud AI services.'
    }
  };

  var currentLang = 'ru';
  var LEAD_ENDPOINT = '/api/lead';

  // Read ad click ids / UTM params straight from the landing URL, once,
  // client-side only — no cookie, no storage, no third-party script.
  // Rides along with the lead so conversions can be attributed manually
  // in Google Ads / Yandex Direct without adding a tracking pixel.
  function captureSource() {
    var params = new URLSearchParams(window.location.search);
    var keys = ['gclid', 'yclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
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
    document.documentElement.lang = lang;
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
      var isCurrent = buttons[j].getAttribute('data-lang') === lang;
      buttons[j].setAttribute('aria-current', isCurrent ? 'true' : 'false');
    }
  }

  function initLangSwitch() {
    var buttons = document.querySelectorAll('.lang-switch button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        applyLang(this.getAttribute('data-lang'));
      });
    }
  }

  function initForm() {
    var form = document.getElementById('audit-form-el');
    var success = document.getElementById('form-success');
    var error = document.getElementById('form-error');
    var submitBtn = form ? form.querySelector('button[type="submit"]') : null;
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      error.hidden = true;
      submitBtn.disabled = true;

      var payload = {
        name: form.elements.name.value,
        company: form.elements.company.value,
        email: form.elements.email.value,
        phone: form.elements.phone.value,
        website: form.elements.website.value, // honeypot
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
        })
        .catch(function () {
          error.hidden = false;
          submitBtn.disabled = false;
        });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLangSwitch();
    initForm();
  });
})();
