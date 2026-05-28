// Polling Day Simulator Logic
const PollingSimulator = {
  currentStep: 1,
  currentLanguage: 'en',
  voterName: '',

  init() {
    this.renderStep(1);
    this.setupEventListeners();
  },

  setLanguage(lang) {
    this.currentLanguage = lang;
    this.renderStep(this.currentStep);
  },

  setupEventListeners() {
    // Actions are delegated via dynamic event listeners inside renderStep
  },

  reset() {
    this.currentStep = 1;
    this.voterName = '';
    this.renderStep(1);
  },

  renderStep(step) {
    this.currentStep = step;
    const container = document.getElementById('simulator-content-box');
    const stepperNodes = document.querySelectorAll('.stepper-node');
    
    if (!container) return;

    // Update Stepper Progress UI
    stepperNodes.forEach(node => {
      const nodeStep = parseInt(node.getAttribute('data-step'));
      node.classList.remove('active', 'completed');
      if (nodeStep === step) {
        node.classList.add('active');
      } else if (nodeStep < step) {
        node.classList.add('completed');
      }
    });

    const t = translations[this.currentLanguage];
    let htmlContent = '';

    switch (step) {
      case 1:
        htmlContent = `
          <div class="sim-card animate-fade-in">
            <div class="sim-icon-container">
              <svg class="sim-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <h3>${t.simStep1Title}</h3>
            <p>${t.simStep1Desc}</p>
            <div class="sim-actions">
              <button id="sim-btn-step1" class="btn btn-primary">${t.simStep1Action}</button>
            </div>
          </div>
        `;
        container.innerHTML = htmlContent;
        
        document.getElementById('sim-btn-step1').addEventListener('click', () => {
          this.showStepSuccess(t.simStep1Success, 2);
        });
        break;

      case 2:
        htmlContent = `
          <div class="sim-card animate-fade-in">
            <div class="sim-icon-container">
              <svg class="sim-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <h3>${t.simStep2Title}</h3>
            <p>${t.simStep2Desc}</p>
            
            <div class="signature-canvas-container">
              <p style="font-size: 0.85rem; margin-bottom: 0.5rem; opacity: 0.8; text-align: left;">
                ${this.currentLanguage === 'hi' ? 'यहाँ अपना हस्ताक्षर ड्रा करें:' : this.currentLanguage === 'es' ? 'Dibuje su firma aquí:' : 'Draw your signature below:'}
              </p>
              <canvas id="signature-pad" width="350" height="120" style="border: 1px dashed rgba(255,255,255,0.2); border-radius: 8px; background: rgba(0,0,0,0.15); cursor: crosshair;"></canvas>
              <button id="clear-sig-btn" class="btn-text" style="font-size:0.75rem; margin-top: 0.25rem;">
                ${this.currentLanguage === 'hi' ? 'साफ़ करें' : this.currentLanguage === 'es' ? 'Borrar' : 'Clear'}
              </button>
            </div>

            <div class="sim-actions">
              <button id="sim-btn-step2" class="btn btn-primary">${t.simStep2Action}</button>
            </div>
          </div>
        `;
        container.innerHTML = htmlContent;
        this.initSignaturePad();

        document.getElementById('sim-btn-step2').addEventListener('click', () => {
          this.showStepSuccess(t.simStep2Success, 3);
        });
        break;

      case 3:
        htmlContent = `
          <div class="sim-card animate-fade-in">
            <div class="sim-icon-container">
              <svg class="sim-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="9" y1="9" x2="15" y2="9"></line>
                <line x1="9" y1="13" x2="15" y2="13"></line>
                <line x1="9" y1="17" x2="13" y2="17"></line>
              </svg>
            </div>
            <h3>${t.simStep3Title}</h3>
            <p>${t.simStep3Desc}</p>
            
            <div class="ballot-mock-form">
              <div class="ballot-option">
                <input type="radio" id="cand1" name="mock-candidate" value="Liberty Party" checked>
                <label for="cand1">🌻 Liberty Party (Jane Doe)</label>
              </div>
              <div class="ballot-option">
                <input type="radio" id="cand2" name="mock-candidate" value="Unity Coalition">
                <label for="cand2">🛡️ Unity Coalition (John Smith)</label>
              </div>
              <div class="ballot-option">
                <input type="radio" id="cand3" name="mock-candidate" value="Progressive Alliance">
                <label for="cand3">🚀 Progressive Alliance (Alex Mercer)</label>
              </div>
            </div>

            <div class="sim-actions flex-group">
              <button id="sim-btn-step3-paper" class="btn btn-secondary">${t.simStep3PaperBtn}</button>
              <button id="sim-btn-step3-machine" class="btn btn-primary">${t.simStep3MachineBtn}</button>
            </div>
          </div>
        `;
        container.innerHTML = htmlContent;

        const castBallot = () => {
          const selectedCand = document.querySelector('input[name="mock-candidate"]:checked').value;
          const successMsg = `${t.simStep3Success} (Voted for ${selectedCand})`;
          this.showStepSuccess(successMsg, 4);
        };

        document.getElementById('sim-btn-step3-paper').addEventListener('click', castBallot);
        document.getElementById('sim-btn-step3-machine').addEventListener('click', castBallot);
        break;

      case 4:
        htmlContent = `
          <div class="sim-card animate-fade-in">
            <div class="sim-icon-container">
              <svg class="sim-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <h3>${t.simStep4Title}</h3>
            <p>${t.simStep4Desc}</p>
            
            <div class="ink-visualizer">
              <div class="ink-hand">
                ✋
                <div class="ink-mark-spot" id="ink-spot"></div>
              </div>
            </div>

            <div class="sim-actions">
              <button id="sim-btn-step4" class="btn btn-primary">${t.simStep4Action}</button>
            </div>
          </div>
        `;
        container.innerHTML = htmlContent;

        document.getElementById('sim-btn-step4').addEventListener('click', () => {
          const spot = document.getElementById('ink-spot');
          if (spot) {
            spot.style.opacity = '1';
            spot.style.transform = 'scale(1)';
          }
          setTimeout(() => {
            this.showStepSuccess(t.simStep4Success, 5);
          }, 1200);
        });
        break;

      case 5:
        htmlContent = `
          <div class="sim-card animate-fade-in text-center">
            <div class="sticker-badge-wrapper">
              <div class="voted-sticker" id="voted-sticker-element">
                <div class="sticker-stars">⭐⭐⭐</div>
                <div class="sticker-text">I VOTED!</div>
                <div class="sticker-subtext">CivicPulse 2026</div>
                <div class="sticker-name" id="badge-voter-name">CITIZEN</div>
              </div>
            </div>
            
            <h3>${t.simStep5Title}</h3>
            <p>${t.simStep5Desc}</p>
            
            <div class="badge-customizer">
              <input type="text" id="voter-name-input" class="form-input" placeholder="${this.currentLanguage === 'hi' ? 'अपना नाम यहाँ लिखें' : this.currentLanguage === 'es' ? 'Escriba su nombre aquí' : 'Enter your name to personalize'}" value="${this.voterName}">
            </div>

            <div class="sim-actions flex-group">
              <button id="sim-btn-step5" class="btn btn-success">${t.simStep5Action}</button>
              <button id="sim-btn-reset" class="btn btn-secondary">${t.simResetBtn}</button>
            </div>
          </div>
        `;
        container.innerHTML = htmlContent;
        this.triggerConfetti();

        // Update customized name in real time
        const nameInput = document.getElementById('voter-name-input');
        const badgeName = document.getElementById('badge-voter-name');
        
        nameInput.addEventListener('input', (e) => {
          this.voterName = e.target.value.trim();
          badgeName.textContent = this.voterName ? this.voterName.toUpperCase() : (this.currentLanguage === 'hi' ? 'नागरिक' : this.currentLanguage === 'es' ? 'CIUDADANO' : 'CITIZEN');
        });

        document.getElementById('sim-btn-step5').addEventListener('click', () => {
          alert(t.simStep5Success);
          this.triggerConfetti();
        });

        document.getElementById('sim-btn-reset').addEventListener('click', () => {
          this.reset();
        });
        break;
    }
  },

  showStepSuccess(message, nextStep) {
    const container = document.getElementById('simulator-content-box');
    if (!container) return;

    container.innerHTML = `
      <div class="sim-card sim-success-screen animate-scale-up">
        <div class="success-checkmark">
          <svg viewBox="0 0 52 52">
            <circle class="checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
            <path class="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
          </svg>
        </div>
        <p class="success-message">${message}</p>
      </div>
    `;

    setTimeout(() => {
      this.renderStep(nextStep);
    }, 1800);
  },

  initSignaturePad() {
    const canvas = document.getElementById('signature-pad');
    const clearBtn = document.getElementById('clear-sig-btn');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';

    let drawing = false;

    const getMousePos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    };

    const startDraw = (e) => {
      drawing = true;
      const pos = getMousePos(e);
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      e.preventDefault();
    };

    const draw = (e) => {
      if (!drawing) return;
      const pos = getMousePos(e);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      e.preventDefault();
    };

    const stopDraw = () => {
      drawing = false;
    };

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    window.addEventListener('mouseup', stopDraw);

    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', draw, { passive: false });
    window.addEventListener('touchend', stopDraw);

    clearBtn.addEventListener('click', () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    });
  },

  triggerConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#f43f5e', '#3b82f6', '#10b981', '#eab308', '#a855f7', '#06b6d4'];
    const particles = [];

    class Particle {
      constructor() {
        this.x = canvas.width / 2;
        this.y = canvas.height * 0.8;
        this.size = Math.random() * 8 + 5;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.speedX = Math.random() * 12 - 6;
        this.speedY = -(Math.random() * 15 + 10);
        this.gravity = 0.5;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
      }

      update() {
        this.speedY += this.gravity;
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
      }
    }

    for (let i = 0; i < 150; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      particles.forEach(p => {
        p.update();
        p.draw();
        if (p.y < canvas.height && p.x > 0 && p.x < canvas.width) {
          alive = true;
        }
      });

      if (alive) {
        requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    animate();
  }
};
