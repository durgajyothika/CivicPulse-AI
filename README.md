# CivicPulse AI 🗳️
### Demystifying Elections & Voting for Common Citizens and First-Time Voters

**CivicPulse AI** is a premium, lightweight, highly interactive, and visually stunning single-page web portal designed to make the voting process accessible, engaging, and clear for first-time voters and everyday citizens. Built with pure modern web technologies (HTML5, CSS3, ES6+ JavaScript) and zero external build frameworks, it loads instantly, remains lightning fast, and works seamlessly across all devices.

---

## 🌟 Key Features

1. **🤖 CivicBot Chatbot Assistant**:
   - A floating, drawer-based chatbot that acts as a voting concierge.
   - Includes real-time keyword parsing to match questions regarding voter ID, registration, mail-in rules, and timelines.
   - Animated typing indicator delays and quick-reply chips for guided workflows.
   - Completely localized answers in **English**, **Spanish**, and **Hindi**.

2. **✅ Voter Eligibility Checker**:
   - A step-by-step progress-bar guided questionnaire (Residency, Age, Citizenship, Registration).
   - Dynamic validation logic returning customized next-action items (e.g. launching registration helpers, or detailing community involvement).

3. **🎮 Polling Day Interactive Simulator**:
   - A gamified, step-by-step digital journey that walks the user through exactly what happens at a physical polling station on Election Day:
     1. **Arrival & ID Check**: Explains photo ID requirements.
     2. **Verification & Sign-In**: An interactive signature board pad where users can sign their mock registration.
     3. **Casting Ballot**: Choosing between a paper ballot or electronic voting machine interface.
     4. **Indelible Ink**: A click-to-ink index finger animation simulating double-voting prevention.
     5. **Celebration**: Custom customized "I Voted!" badge generator backed by a beautiful multi-colored HTML5 Canvas particle confetti launcher.

4. **📅 Key Dates & Push Notification Alerts**:
   - An animated vertical timeline tracking milestones like Registration Deadlines, Mail-in Requests, and Election Day.
   - "Set Reminder" bells that request actual HTML5 browser notification permissions and trigger beautiful, glassmorphic in-app sliding warning alerts.

5. **🔍 Rules & FAQ Hub**:
   - An accordion-based, searchable repository of critical rules categorized under "Election Rules", "Voter ID Laws", and "Procedures".
   - Filters dynamically as you type keywords.

6. **🎨 High-Fidelity Responsive Design**:
   - Sleek **Dark Mode (Default)** glassmorphism palette and an elegant **Light Mode** slate layout, toggleable instantly via header button.
   - Fluid media query scaling for mobile-responsive viewports.
   - Multi-language selectors in the header that instantly translate headings, paragraphs, timelines, lists, and chat branches without a page reload.

---

## 📁 Project Structure

Here is the clean, organized folder structure of the generated files:

```text
Promptwars/
├── index.html            # Main semantic layout containing all tab panels & drawer sections
├── css/
│   └── styles.css        # Premium style systems, colors, animations, & theme layouts
├── js/
│   ├── app.js            # Central driver orchestrating tabs, theme saving, timeline, & FAQs
│   ├── chatbot.js        # CivicBot message pipelines, intent matching, & reply generation
│   ├── simulator.js      # Voting stepper logic, signature pads, & canvas confetti
│   ├── eligibility.js    # Voter quiz checker state machine wizard
│   └── translations.js   # Multi-language dictionary (English, Spanish, Hindi)
└── README.md             # This comprehensive onboarding documentation
```

---

## 🚀 Quick Start Guide

Since CivicPulse AI is built using pure, modern Vanilla browser technologies, **no compilation or npm install steps are required**!

### Option A: Standard Direct Preview
1. Simply navigate to the project directory: `c:\Users\Jyothika\Documents\Promptwars`
2. Double-click `index.html` to open the app directly inside any modern web browser (Chrome, Edge, Firefox, Safari).

### Option B: Local Hosting (Recommended for Push Notifications)
To test advanced features like native desktop push notifications, launch a simple local development server:

**Using Python:**
```powershell
python -m http.server 8000
```
Open your browser and navigate to: `http://localhost:8000`

**Using Node / npx:**
```powershell
npx http-server -p 8000
```
Open your browser and navigate to: `http://localhost:8000`

---

## 📝 Localization Framework

All texts inside CivicPulse AI are managed via `js/translations.js`. If you wish to expand localization or adjust translations:
1. Open [js/translations.js](file:///c:/Users/Jyothika/Documents/Promptwars/js/translations.js).
2. The file contains separate keys for `en` (English), `es` (Spanish), and `hi` (Hindi).
3. Modifying a key immediately reflects on the live site when that language is toggled in the header.

Enjoy exploring **CivicPulse AI** and helping make the democratic process simple, understandable, and inspiring for all! 🗳️✨
