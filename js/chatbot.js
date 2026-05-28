// CivicBot Chatbot Logic
const CivicBot = {
  chatContainer: null,
  inputField: null,
  sendBtn: null,
  chipsContainer: null,
  chatWindow: null,
  currentLanguage: 'en',

  init() {
    this.chatContainer = document.getElementById('chat-messages');
    this.inputField = document.getElementById('chat-input');
    this.sendBtn = document.getElementById('chat-send-btn');
    this.chipsContainer = document.getElementById('chat-quick-chips');
    this.chatWindow = document.getElementById('chatbot-drawer');

    if (!this.chatContainer || !this.inputField || !this.sendBtn || !this.chipsContainer) return;

    // Event listeners
    this.sendBtn.addEventListener('click', () => this.handleUserSend());
    this.inputField.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.handleUserSend();
    });

    // Populate welcome and quick chips
    this.resetChat();
  },

  setLanguage(lang) {
    this.currentLanguage = lang;
    this.resetChat();
  },

  resetChat() {
    // Clear chats
    this.chatContainer.innerHTML = '';
    
    // Add Welcome message
    const welcomeText = translations[this.currentLanguage].chatWelcome;
    this.addBotMessage(welcomeText);

    // Populate quick reply chips
    this.renderQuickChips();
  },

  renderQuickChips() {
    this.chipsContainer.innerHTML = '';
    const t = translations[this.currentLanguage];
    
    const chipQuestions = [
      { text: t.chatQuickReply1, category: 'registration' },
      { text: t.chatQuickReply2, category: 'id' },
      { text: t.chatQuickReply3, category: 'mail_in' },
      { text: t.chatQuickReply4, category: 'eligibility' },
      { text: t.chatQuickReply5, category: 'simulator' }
    ];

    chipQuestions.forEach(chip => {
      const btn = document.createElement('button');
      btn.className = 'quick-chip';
      btn.textContent = chip.text;
      btn.addEventListener('click', () => {
        this.addUserMessage(chip.text);
        this.triggerResponse(chip.category);
      });
      this.chipsContainer.appendChild(btn);
    });
  },

  addUserMessage(text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-message user-message';
    msgDiv.textContent = text;
    this.chatContainer.appendChild(msgDiv);
    this.scrollToBottom();
  },

  addBotMessage(htmlContent) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-message bot-message';
    
    // Simple markdown-to-html conversion for **bold** text
    const processedHtml = htmlContent.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    msgDiv.innerHTML = processedHtml;
    
    this.chatContainer.appendChild(msgDiv);
    this.scrollToBottom();
  },

  showTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'chat-message bot-message typing-indicator-msg';
    indicator.id = 'typing-indicator';
    indicator.innerHTML = `
      <div class="typing-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    `;
    this.chatContainer.appendChild(indicator);
    this.scrollToBottom();
  },

  hideTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
      indicator.remove();
    }
  },

  scrollToBottom() {
    this.chatContainer.scrollTop = this.chatContainer.scrollHeight;
  },

  handleUserSend() {
    const text = this.inputField.value.trim();
    if (!text) return;

    this.addUserMessage(text);
    this.inputField.value = '';

    // Analyze intent from user text
    const intent = this.analyzeIntent(text);
    this.triggerResponse(intent);
  },

  analyzeIntent(text) {
    const query = text.toLowerCase();
    
    // Keyword matchers for Registration
    const regKeywords = [
      'register', 'registration', 'how to register', 'sign up', 'voter card', 'apply',
      'registrar', 'registro', 'inscribirse', 'inscripción', 'padrón', 'cómo registrarme',
      'पंजीकरण', 'रजिस्टर', 'पंजीकृत', 'पंजीकरण कैसे'
    ];
    
    // Keyword matchers for Identification
    const idKeywords = [
      'id', 'identity', 'license', 'passport', 'voter id', 'document', 'photo id', 'rules',
      'identificacion', 'identificación', 'licencia', 'pasaporte', 'credencial', 'documento',
      'पहचान', 'आईडी', 'लाइसेंस', 'पासपोर्ट', 'पहचान पत्र'
    ];

    // Keyword matchers for Mail-in voting
    const mailKeywords = [
      'mail', 'mail-in', 'absentee', 'post', 'envelope', 'drop box', 'postal',
      'correo', 'voto por correo', 'ausente', 'sobre', 'buzon', 'buzón',
      'डाक', 'डाक मतपत्र', 'एब्सेंटी', 'पोस्टल'
    ];

    // Keyword matchers for Eligibility
    const eligKeywords = [
      'eligible', 'eligibility', 'can i vote', 'age', 'citizen', '18', 'qualify',
      'elegible', 'elegibilidad', 'puedo votar', 'edad', 'ciudadano', 'requisito',
      'पात्र', 'पात्रता', 'आयु', 'उम्र', 'नागरिक', 'अधिकार'
    ];

    // Keyword matchers for Polling Station / Simulator
    const simKeywords = [
      'simulator', 'simulation', 'booth', 'station', 'ink', 'ballot', 'machine', 'poll',
      'simulador', 'simulación', 'casilla', 'boleta', 'tinta', 'urna', 'máquina',
      'सिम्युलेटर', 'सिम्युलेशन', 'स्याही', 'मतदान केंद्र', 'ईवीएम', 'मतपत्र'
    ];

    if (regKeywords.some(kw => query.includes(kw))) return 'registration';
    if (idKeywords.some(kw => query.includes(kw))) return 'id';
    if (mailKeywords.some(kw => query.includes(kw))) return 'mail_in';
    if (eligKeywords.some(kw => query.includes(kw))) return 'eligibility';
    if (simKeywords.some(kw => query.includes(kw))) return 'simulator';

    return 'fallback';
  },

  triggerResponse(category) {
    this.showTypingIndicator();
    
    const t = translations[this.currentLanguage];
    let responseText = '';

    switch (category) {
      case 'registration':
        responseText = t.chatAnswerRegistration;
        break;
      case 'id':
        responseText = t.chatAnswerID;
        break;
      case 'mail_in':
        responseText = t.chatAnswerMailIn;
        break;
      case 'eligibility':
        responseText = t.chatAnswerEligibility;
        break;
      case 'simulator':
        responseText = t.chatAnswerSimulator;
        break;
      default:
        responseText = t.chatFallback;
    }

    // Delay response to simulate dynamic writing
    setTimeout(() => {
      this.hideTypingIndicator();
      this.addBotMessage(responseText);
    }, 900);
  }
};
