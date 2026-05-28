// Voter Eligibility Quiz Logic
const EligibilityQuiz = {
  currentQuestion: 1,
  currentLanguage: 'en',
  answers: {
    age: null,         // 'under18' or 'over18'
    citizen: null,     // 'yes' or 'no'
    registered: null,  // 'yes', 'no', 'unsure'
  },

  init() {
    this.reset();
    this.setupEventListeners();
  },

  setLanguage(lang) {
    this.currentLanguage = lang;
    this.render();
  },

  setupEventListeners() {
    // Dynamic delegation inside render
  },

  reset() {
    this.currentQuestion = 1;
    this.answers = {
      age: null,
      citizen: null,
      registered: null
    };
    this.render();
  },

  render() {
    const container = document.getElementById('eligibility-quiz-box');
    if (!container) return;

    const t = translations[this.currentLanguage];
    
    // Header Info
    document.getElementById('quiz-title').textContent = t.quizTitle;
    document.getElementById('quiz-subtitle').textContent = t.quizSubtitle;

    if (this.currentQuestion === 'result') {
      this.renderResult(container, t);
      return;
    }

    this.renderQuestion(container, t);
  },

  renderQuestion(container, t) {
    let questionText = '';
    let helpText = '';
    let optionsHtml = '';

    const currentKey = this.currentQuestion;

    // Progress Bar Indicator
    const progressPercent = ((currentKey - 1) / 3) * 100;
    const progressBar = document.getElementById('quiz-progress-bar');
    if (progressBar) {
      progressBar.style.width = `${progressPercent}%`;
    }

    if (currentKey === 1) {
      questionText = t.q1Question;
      helpText = t.q1Help;
      optionsHtml = `
        <div class="quiz-option-card ${this.answers.age === 'over18' ? 'selected' : ''}" data-value="over18">
          <div class="option-check"></div>
          <span>${t.q1Over18}</span>
        </div>
        <div class="quiz-option-card ${this.answers.age === 'under18' ? 'selected' : ''}" data-value="under18">
          <div class="option-check"></div>
          <span>${t.q1Under18}</span>
        </div>
      `;
    } else if (currentKey === 2) {
      questionText = t.q2Question;
      helpText = t.q2Help;
      optionsHtml = `
        <div class="quiz-option-card ${this.answers.citizen === 'yes' ? 'selected' : ''}" data-value="yes">
          <div class="option-check"></div>
          <span>${t.q2Yes}</span>
        </div>
        <div class="quiz-option-card ${this.answers.citizen === 'no' ? 'selected' : ''}" data-value="no">
          <div class="option-check"></div>
          <span>${t.q2No}</span>
        </div>
      `;
    } else if (currentKey === 3) {
      questionText = t.q3Question;
      helpText = t.q3Help;
      optionsHtml = `
        <div class="quiz-option-card ${this.answers.registered === 'yes' ? 'selected' : ''}" data-value="yes">
          <div class="option-check"></div>
          <span>${t.q3Yes}</span>
        </div>
        <div class="quiz-option-card ${this.answers.registered === 'no' ? 'selected' : ''}" data-value="no">
          <div class="option-check"></div>
          <span>${t.q3No}</span>
        </div>
        <div class="quiz-option-card ${this.answers.registered === 'unsure' ? 'selected' : ''}" data-value="unsure">
          <div class="option-check"></div>
          <span>${t.q3Unsure}</span>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="quiz-question-container animate-fade-in">
        <span class="quiz-step-indicator">${this.currentLanguage === 'hi' ? `प्रश्न ${currentKey} / 3` : this.currentLanguage === 'es' ? `Pregunta ${currentKey} / 3` : `Question ${currentKey} of 3`}</span>
        <h3 class="quiz-question-heading">${questionText}</h3>
        <p class="quiz-question-help">💡 ${helpText}</p>
        
        <div class="quiz-options-grid">
          ${optionsHtml}
        </div>

        <div class="quiz-footer-actions">
          ${currentKey > 1 ? `<button id="quiz-btn-prev" class="btn btn-secondary">${t.quizPrevBtn}</button>` : '<div></div>'}
          <button id="quiz-btn-next" class="btn btn-primary" ${this.isNextDisabled() ? 'disabled' : ''}>${t.quizNextBtn}</button>
        </div>
      </div>
    `;

    this.attachQuestionListeners(container);
  },

  isNextDisabled() {
    if (this.currentQuestion === 1) return this.answers.age === null;
    if (this.currentQuestion === 2) return this.answers.citizen === null;
    if (this.currentQuestion === 3) return this.answers.registered === null;
    return false;
  },

  attachQuestionListeners(container) {
    const cards = container.querySelectorAll('.quiz-option-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const val = card.getAttribute('data-value');
        
        // Save answers
        if (this.currentQuestion === 1) this.answers.age = val;
        else if (this.currentQuestion === 2) this.answers.citizen = val;
        else if (this.currentQuestion === 3) this.answers.registered = val;

        // Visual select update
        cards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');

        // Enable next button
        const nextBtn = document.getElementById('quiz-btn-next');
        if (nextBtn) nextBtn.removeAttribute('disabled');
      });
    });

    const nextBtn = document.getElementById('quiz-btn-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (this.currentQuestion < 3) {
          this.currentQuestion++;
          this.render();
        } else {
          this.currentQuestion = 'result';
          this.render();
        }
      });
    }

    const prevBtn = document.getElementById('quiz-btn-prev');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (this.currentQuestion > 1) {
          this.currentQuestion--;
          this.render();
        }
      });
    }
  },

  renderResult(container, t) {
    // Fill full progress bar
    const progressBar = document.getElementById('quiz-progress-bar');
    if (progressBar) {
      progressBar.style.width = '100%';
    }

    const isEligible = this.answers.age === 'over18' && this.answers.citizen === 'yes';
    const isRegistered = this.answers.registered === 'yes';

    let title = '';
    let desc = '';
    let actionBtnText = '';
    let resultClass = '';
    let checklistHtml = '';

    if (isEligible && isRegistered) {
      resultClass = 'elig-success';
      title = t.quizEligibleTitle;
      desc = t.quizEligibleDesc;
      actionBtnText = t.quizEligibleAction;
      checklistHtml = `
        <div class="result-checklist">
          <div class="result-check-item active">✨ Citizenship: Verified (Citizen)</div>
          <div class="result-check-item active">✨ Age Requirement: Met (18+)</div>
          <div class="result-check-item active">✨ Registration Status: Ready (Registered)</div>
        </div>
      `;
    } else if (isEligible && !isRegistered) {
      resultClass = 'elig-warning';
      title = t.quizEligibleNotRegTitle;
      desc = t.quizEligibleNotRegDesc;
      actionBtnText = t.quizEligibleNotRegAction;
      checklistHtml = `
        <div class="result-checklist">
          <div class="result-check-item active">✨ Citizenship: Verified (Citizen)</div>
          <div class="result-check-item active">✨ Age Requirement: Met (18+)</div>
          <div class="result-check-item warning">⚠️ Registration: Required (Not Registered Yet)</div>
        </div>
      `;
    } else {
      resultClass = 'elig-danger';
      title = t.quizNotEligibleTitle;
      desc = t.quizNotEligibleDesc;
      actionBtnText = t.quizNotEligibleAction;
      checklistHtml = `
        <div class="result-checklist">
          <div class="result-check-item danger">❌ Age / Citizenship criteria not met for this election.</div>
          <p style="margin-top: 0.5rem; font-size: 0.85rem; opacity: 0.85;">
            *Generally, general election voters must be citizens and 18+ by election day. Check local municipal rules as some cities allow non-citizens or younger youth to vote in local school board or council elections!
          </p>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="quiz-result-card ${resultClass} animate-scale-up">
        <h3>${title}</h3>
        <p>${desc}</p>
        
        ${checklistHtml}

        <div class="quiz-footer-actions flex-group">
          <button id="quiz-result-action-btn" class="btn btn-primary">${actionBtnText}</button>
          <button id="quiz-btn-restart" class="btn btn-secondary">${t.quizRestartBtn}</button>
        </div>
      </div>
    `;

    document.getElementById('quiz-btn-restart').addEventListener('click', () => {
      this.reset();
    });

    document.getElementById('quiz-result-action-btn').addEventListener('click', () => {
      if (isEligible && isRegistered) {
        // Go to dates
        const datesTab = document.querySelector('[data-tab="dates"]');
        if (datesTab) datesTab.click();
      } else if (isEligible && !isRegistered) {
        // Show registration section in FAQ/Rules or open Chatbot
        const chatDrawer = document.getElementById('chatbot-drawer');
        if (chatDrawer) {
          chatDrawer.classList.add('open');
        }
        CivicBot.addUserMessage("How do I register to vote?");
        CivicBot.triggerResponse('registration');
      } else {
        // Open Chatbot and ask for non-voter engagement options
        const chatDrawer = document.getElementById('chatbot-drawer');
        if (chatDrawer) {
          chatDrawer.classList.add('open');
        }
        CivicBot.addBotMessage(
          this.currentLanguage === 'hi' ? "आप चुनाव प्रचार में स्वयंसेवा करके, मतदाताओं को जागरूक करके और सोशल मीडिया पर विश्वसनीय जानकारी साझा करके एक महत्वपूर्ण भूमिका निभा सकते हैं!" :
          this.currentLanguage === 'es' ? "¡Aún puede desempeñar un papel crucial ofreciéndose como voluntario en campañas, ayudando a registrar a otros o compartiendo información confiable en las redes sociales!" :
          "You can still play a crucial role by volunteering on campaigns, raising voter awareness, and sharing trusted election resources on social media!"
        );
      }
    });
  }
};
