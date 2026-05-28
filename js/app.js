// Master Orchestrator - CivicPulse AI
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});

const App = {
  currentLanguage: 'en',
  activeTab: 'home',
  theme: 'dark',
  electionDate: new Date('Nov 3, 2026 07:00:00').getTime(),
  activeReminders: {},

  init() {
    this.loadSettings();
    this.setupNavigation();
    this.setupTheme();
    this.setupLanguage();
    this.setupCountdown();
    this.setupNotifications();
    this.setupFAQ();
    this.setupChatDrawer();
    
    // Initialize sub-modules
    CivicBot.init();
    PollingSimulator.init();
    EligibilityQuiz.init();

    // Trigger full translations initial run
    this.translateDOM();
  },

  loadSettings() {
    // Theme
    const savedTheme = localStorage.getItem('civicpulse_theme');
    if (savedTheme) {
      this.theme = savedTheme;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      this.theme = 'light';
    }

    // Language
    const savedLang = localStorage.getItem('civicpulse_lang');
    if (savedLang) {
      this.currentLanguage = savedLang;
    }

    // Reminders
    const savedReminders = localStorage.getItem('civicpulse_reminders');
    if (savedReminders) {
      this.activeReminders = JSON.parse(savedReminders);
    }
  },

  setupNavigation() {
    const tabLinks = document.querySelectorAll('.nav-link');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetTab = link.getAttribute('data-tab');
        
        tabLinks.forEach(lnk => lnk.classList.remove('active'));
        tabPanels.forEach(pnl => pnl.classList.remove('active'));

        link.classList.add('active');
        const activePanel = document.getElementById(`panel-${targetTab}`);
        if (activePanel) activePanel.classList.add('active');

        this.activeTab = targetTab;
        
        // Custom resets or initializations when switching tabs
        if (targetTab === 'simulator') {
          PollingSimulator.renderStep(PollingSimulator.currentStep);
        } else if (targetTab === 'eligibility') {
          EligibilityQuiz.render();
        }
      });
    });

    // Custom homepage button hooks
    document.querySelectorAll('.home-cta-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-target');
        const tabLink = document.querySelector(`.nav-link[data-tab="${targetTab}"]`);
        if (tabLink) tabLink.click();
      });
    });
  },

  setupTheme() {
    const themeToggle = document.getElementById('theme-toggle-btn');
    if (!themeToggle) return;

    // Apply initial theme to documentElement
    document.documentElement.setAttribute('data-theme', this.theme);
    this.updateThemeIcon();

    themeToggle.addEventListener('click', () => {
      this.theme = this.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', this.theme);
      localStorage.setItem('civicpulse_theme', this.theme);
      this.updateThemeIcon();
    });
  },

  updateThemeIcon() {
    const themeIcon = document.querySelector('#theme-toggle-btn .toggle-icon');
    if (!themeIcon) return;
    if (this.theme === 'dark') {
      themeIcon.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      `;
    } else {
      themeIcon.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      `;
    }
  },

  setupLanguage() {
    const langSelect = document.getElementById('lang-select-dropdown');
    if (!langSelect) return;

    langSelect.value = this.currentLanguage;

    langSelect.addEventListener('change', (e) => {
      this.currentLanguage = e.target.value;
      localStorage.setItem('civicpulse_lang', this.currentLanguage);
      
      // Update submodules
      CivicBot.setLanguage(this.currentLanguage);
      PollingSimulator.setLanguage(this.currentLanguage);
      EligibilityQuiz.setLanguage(this.currentLanguage);

      // Translate core App DOM
      this.translateDOM();
      
      // Re-populate FAQs and timelines
      this.setupFAQ();
      this.renderTimeline();
    });
  },

  translateDOM() {
    const t = translations[this.currentLanguage];
    if (!t) return;

    // Headings
    document.querySelectorAll('[data-t]').forEach(element => {
      const translationKey = element.getAttribute('data-t');
      if (t[translationKey]) {
        element.textContent = t[translationKey];
      }
    });

    // Placeholders
    document.querySelectorAll('[data-t-placeholder]').forEach(element => {
      const translationKey = element.getAttribute('data-t-placeholder');
      if (t[translationKey]) {
        element.setAttribute('placeholder', t[translationKey]);
      }
    });

    // Custom updates for countdown clock headings
    document.getElementById('ticker-lbl-days').textContent = t.days;
    document.getElementById('ticker-lbl-hours').textContent = t.hours;
    document.getElementById('ticker-lbl-mins').textContent = t.minutes;
    document.getElementById('ticker-lbl-secs').textContent = t.seconds;
  },

  setupCountdown() {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = this.electionDate - now;

      if (difference < 0) {
        document.getElementById('ticker-days').textContent = '00';
        document.getElementById('ticker-hours').textContent = '00';
        document.getElementById('ticker-mins').textContent = '00';
        document.getElementById('ticker-secs').textContent = '00';
        return;
      }

      const daysVal = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hoursVal = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minsVal = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const secsVal = Math.floor((difference % (1000 * 60)) / 1000);

      document.getElementById('ticker-days').textContent = String(daysVal).padStart(2, '0');
      document.getElementById('ticker-hours').textContent = String(hoursVal).padStart(2, '0');
      document.getElementById('ticker-mins').textContent = String(minsVal).padStart(2, '0');
      document.getElementById('ticker-secs').textContent = String(secsVal).padStart(2, '0');
    };

    updateCountdown();
    setInterval(updateCountdown, 1000);
  },

  setupNotifications() {
    this.renderTimeline();
  },

  renderTimeline() {
    const container = document.getElementById('timeline-vertical');
    if (!container) return;

    const t = translations[this.currentLanguage];
    
    // Timeline steps configurations
    const timelineData = [
      { id: 'voter_reg', key: 'dateVoterReg', descKey: 'dateVoterRegDesc', date: 'October 15, 2026' },
      { id: 'mail_in', key: 'dateMailIn', descKey: 'dateMailInDesc', date: 'October 25, 2026' },
      { id: 'early_vote', key: 'dateEarlyVoting', descKey: 'dateEarlyVotingDesc', date: 'Oct 26 - Nov 1, 2026' },
      { id: 'election_day', key: 'dateElectionDay', descKey: 'dateElectionDayDesc', date: 'November 3, 2026' }
    ];

    container.innerHTML = '';

    timelineData.forEach(event => {
      const isSet = this.activeReminders[event.id] === true;
      const card = document.createElement('div');
      card.className = 'timeline-card animate-fade-in';
      card.innerHTML = `
        <div class="timeline-dot ${isSet ? 'pulsing' : ''}"></div>
        <div class="timeline-meta">
          <span class="timeline-date">${event.date}</span>
          <button class="btn-reminder ${isSet ? 'active' : ''}" data-id="${event.id}">
            <svg class="bell-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            <span class="reminder-text-node">${isSet ? t.reminderSet : t.reminderUnset}</span>
          </button>
        </div>
        <div class="timeline-body">
          <h4>${t[event.key]}</h4>
          <p>${t[event.descKey]}</p>
        </div>
      `;

      container.appendChild(card);

      // Event listener for reminder toggle
      card.querySelector('.btn-reminder').addEventListener('click', (e) => {
        const btn = e.currentTarget;
        const id = btn.getAttribute('data-id');
        const active = !this.activeReminders[id];
        
        this.activeReminders[id] = active;
        localStorage.setItem('civicpulse_reminders', JSON.stringify(this.activeReminders));

        // Re-render timeline to update indicators
        this.renderTimeline();

        if (active) {
          // Trigger browser notification request & in-app mockup notify card
          this.triggerInAppNotification(t[event.key]);
        }
      });
    });
  },

  triggerInAppNotification(eventName) {
    const notifyCenter = document.getElementById('in-app-notification-center');
    if (!notifyCenter) return;

    const t = translations[this.currentLanguage];
    const alertBox = document.createElement('div');
    alertBox.className = 'alert-notification animate-slide-in-right';
    alertBox.innerHTML = `
      <div class="alert-header">
        <svg class="alert-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
        </svg>
        <strong>${t.notificationAlertTitle}</strong>
      </div>
      <div class="alert-body">
        <p>${t.notificationAlertDesc.replace('[EVENT]', eventName)}</p>
      </div>
    `;

    notifyCenter.appendChild(alertBox);

    // Auto-remove after 4 seconds
    setTimeout(() => {
      alertBox.classList.add('fade-out');
      setTimeout(() => alertBox.remove(), 500);
    }, 4000);

    // Try sending dynamic HTML5 push notification if permitted
    if ('Notification' in window) {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          new Notification("CivicPulse Reminder", {
            body: t.notificationAlertDesc.replace('[EVENT]', eventName),
            icon: 'favicon.ico'
          });
        }
      });
    }
  },

  setupFAQ() {
    const faqData = {
      en: [
        {
          cat: 'rules',
          q: "What are the basic voter registration eligibility requirements?",
          a: "You must be a citizen of the country, meet residency requirements in your specific polling county, and be at least 18 years of age by or on Election Day. Additionally, you must not be currently serving a felony sentence where voting rights are revoked."
        },
        {
          cat: 'voter_id',
          q: "What types of voter identification cards are accepted at voting booths?",
          a: "Most states accept a government issued Driver's license, Passport, Military identification ID, or State Citizen voter card. Some jurisdictions allow non-photo IDs such as official bank letters, utility bills, or municipal registrations."
        },
        {
          cat: 'procedures',
          q: "What should I do if my name is not listed on the official voter rolls?",
          a: "Ask the precinct election judge for a 'provisional ballot'. This allows you to vote, and your ballot will be securely kept and verified by election officials afterward once they confirm your legal registration status."
        },
        {
          cat: 'rules',
          q: "Can I vote early before Election Day?",
          a: "Yes! Many jurisdictions offer early voting booths starting 1-2 weeks before the official election date. Early voting centers allow you to vote in person on weekends and outside standard office hours. Check our timeline tab for details."
        },
        {
          cat: 'procedures',
          q: "How do mail-in ballots get validated?",
          a: "Election clerks scan the ballot barcode, inspect the secure security sleeve, and perform signature audits against the register voter signature on your registration card to ensure compliance and validity."
        }
      ],
      es: [
        {
          cat: 'rules',
          q: "¿Cuáles son los requisitos básicos de elegibilidad para registrarse?",
          a: "Debe ser ciudadano del país, cumplir con los requisitos de residencia en su condado de votación y tener al menos 18 años el día de la elección o antes. Además, no debe estar cumpliendo una condena por delitos graves que revoquen los derechos de voto."
        },
        {
          cat: 'voter_id',
          q: "¿Qué tipos de identificación se aceptan en las casillas electorales?",
          a: "La mayoría de las regiones aceptan una licencia de conducir, pasaporte, identificación militar o una tarjeta estatal de elector. Algunas jurisdicciones aceptan identificaciones sin foto, como cartas oficiales, facturas o registros municipales."
        },
        {
          cat: 'procedures',
          q: "¿Qué hago si mi nombre no aparece en el padrón electoral?",
          a: "Solicite una 'boleta provisional' al juez de casilla. Esto le permite votar, y su boleta será verificada y contada una vez que los oficiales electorales confirmen su estado legal de registro."
        },
        {
          cat: 'rules',
          q: "¿Puedo votar por adelantado antes del día de la elección?",
          a: "¡Sí! Muchas jurisdicciones ofrecen votación anticipada a partir de 1 o 2 semanas antes de la fecha de la elección. Los centros de votación anticipada le permiten votar fines de semana y fuera del horario de oficina estándar."
        },
        {
          cat: 'procedures',
          q: "¿Cómo se validan las boletas de voto por correo?",
          a: "Los secretarios electorales escanean el código de barras, inspeccionan el sobre de seguridad y auditan las firmas contra la firma oficial del votante registrada en su padrón."
        }
      ],
      hi: [
        {
          cat: 'rules',
          q: "मतदाता पंजीकरण के लिए बुनियादी पात्रता आवश्यकताएं क्या हैं?",
          a: "आपको देश का नागरिक होना चाहिए, अपने मतदान क्षेत्र में निवास की आवश्यकताओं को पूरा करना चाहिए, और मतदान दिवस या उससे पहले कम से कम 18 वर्ष की आयु का होना चाहिए। इसके अतिरिक्त, वर्तमान में सजा नहीं काट रहे होने चाहिए जिसमें मतदान अधिकार निलंबित हों।"
        },
        {
          cat: 'voter_id',
          q: "मतदान केंद्रों पर किस प्रकार के पहचान पत्र (ID) स्वीकार किए जाते हैं?",
          a: "अधिकांश राज्य सरकार द्वारा जारी ड्राइविंग लाइसेंस, पासपोर्ट, सैन्य पहचान पत्र या राज्य मतदाता कार्ड स्वीकार करते हैं। कुछ राज्यों में बिना फोटो वाले आईडी जैसे बैंक पत्र, उपयोगिता बिल या नगर पालिका पंजीकरण की अनुमति होती है।"
        },
        {
          cat: 'procedures',
          q: "यदि मेरा नाम मतदाता सूची में नहीं है तो मुझे क्या करना चाहिए?",
          a: "मतदान अधिकारी से 'अनंतिम मतपत्र' (provisional ballot) के लिए कहें। यह आपको मतदान करने की अनुमति देता है, और बाद में जब अधिकारी आपके पंजीकरण की पुष्टि कर लेंगे, तब आपका वोट गिना जाएगा।"
        },
        {
          cat: 'rules',
          q: "क्या मैं मतदान के दिन से पहले वोट डाल सकता हूँ?",
          a: "हाँ! कई निर्वाचन क्षेत्रों में मुख्य मतदान तिथि से 1-2 सप्ताह पहले ही मतदान केंद्र खोल दिए जाते हैं। पूर्व मतदान केंद्र सप्ताहांत पर भी खुले रहते हैं। विवरण के लिए हमारे टाइमलाइन टैब को देखें।"
        },
        {
          cat: 'procedures',
          q: "डाक मतपत्रों का सत्यापन कैसे किया जाता है?",
          a: "चुनाव अधिकारी मतपत्र के बारकोड को स्कैन करते हैं, सुरक्षा लिफाफे का निरीक्षण करते हैं, और आपकी कानूनी वैधता सुनिश्चित करने के लिए पंजीकृत हस्ताक्षर से मिलान करते हैं।"
        }
      ]
    };

    const faqContainer = document.getElementById('faq-accordion-box');
    const searchInput = document.getElementById('faq-search-input');
    const categoryFilters = document.querySelectorAll('.faq-filter-chip');

    if (!faqContainer || !searchInput) return;

    let activeCategory = 'all';
    let searchQuery = '';

    const renderFAQs = () => {
      faqContainer.innerHTML = '';
      const list = faqData[this.currentLanguage] || faqData['en'];

      const filteredList = list.filter(item => {
        const matchesCategory = activeCategory === 'all' || item.cat === activeCategory;
        const matchesSearch = item.q.toLowerCase().includes(searchQuery) || item.a.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
      });

      if (filteredList.length === 0) {
        faqContainer.innerHTML = `
          <div style="text-align: center; padding: 2rem; opacity: 0.7;">
            ${this.currentLanguage === 'hi' ? 'कोई परिणाम नहीं मिला। कृपया कुछ और खोजें।' : this.currentLanguage === 'es' ? 'No se encontraron resultados. Busque algo diferente.' : 'No results found. Try a different query.'}
          </div>
        `;
        return;
      }

      filteredList.forEach((item, index) => {
        const faqCard = document.createElement('div');
        faqCard.className = 'faq-accordion-card';
        faqCard.innerHTML = `
          <button class="faq-accordion-trigger" aria-expanded="false" id="faq-trigger-${index}">
            <span class="faq-q-text">${item.q}</span>
            <svg class="faq-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
          <div class="faq-accordion-content" id="faq-content-${index}">
            <div class="faq-accordion-inner">
              <p>${item.a}</p>
            </div>
          </div>
        `;

        faqContainer.appendChild(faqCard);

        const trigger = faqCard.querySelector('.faq-accordion-trigger');
        const content = faqCard.querySelector('.faq-accordion-content');

        trigger.addEventListener('click', () => {
          const isOpen = trigger.getAttribute('aria-expanded') === 'true';
          
          // Close all first for premium single expander feel
          document.querySelectorAll('.faq-accordion-trigger').forEach(trig => {
            trig.setAttribute('aria-expanded', 'false');
            trig.nextElementSibling.style.maxHeight = null;
          });

          if (!isOpen) {
            trigger.setAttribute('aria-expanded', 'true');
            content.style.maxHeight = content.scrollHeight + 'px';
          }
        });
      });
    };

    // Search events
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase();
      renderFAQs();
    });

    // Category Filter Chips
    categoryFilters.forEach(chip => {
      chip.addEventListener('click', () => {
        categoryFilters.forEach(chp => chp.classList.remove('active'));
        chip.classList.add('active');
        activeCategory = chip.getAttribute('data-cat');
        renderFAQs();
      });
    });

    // Initial render
    renderFAQs();
  },

  setupChatDrawer() {
    const toggleBtn = document.getElementById('chatbot-toggle-fab');
    const closeBtn = document.getElementById('chatbot-close-btn');
    const drawer = document.getElementById('chatbot-drawer');

    if (!toggleBtn || !drawer || !closeBtn) return;

    toggleBtn.addEventListener('click', () => {
      drawer.classList.toggle('open');
      if (drawer.classList.contains('open')) {
        CivicBot.scrollToBottom();
      }
    });

    closeBtn.addEventListener('click', () => {
      drawer.classList.remove('open');
    });

    // Open chat directly if help button clicked anywhere in app
    document.querySelectorAll('.btn-open-chatbot').forEach(btn => {
      btn.addEventListener('click', () => {
        drawer.classList.add('open');
        CivicBot.scrollToBottom();
      });
    });
  }
};
