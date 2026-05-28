const translations = {
  en: {
    appTitle: "CivicPulse AI",
    appSubtitle: "Demystifying Elections & Voting",
    navHome: "Voter Hub",
    navEligibility: "Check Eligibility",
    navSimulator: "Polling Simulator",
    navTimeline: "Key Dates",
    navFAQ: "Rules & FAQ",
    heroHeading: "Your Vote is Your Power.",
    heroSubtitle: "Welcome to CivicPulse! Our interactive platform is designed to make voter registration, eligibility criteria, polling rules, and election day steps crystal clear and easy to navigate.",
    ctaStartQuiz: "Am I Eligible? Take Quiz",
    ctaStartSim: "Try Polling Simulator",
    
    // Countdown Card
    countdownTitle: "General Election Countdown",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    countdownTarget: "November 3, 2026",
    
    // Quick Checklist Card
    checklistTitle: "Voter Readiness Checklist",
    checklistDesc: "Follow these critical steps to ensure your voice is heard in the upcoming elections.",
    stepCheckReg: "Verify your voter registration status",
    stepCheckRegDesc: "Check if you are active on the voter rolls in your constituency.",
    stepKnowID: "Understand required ID rules",
    stepKnowIDDesc: "Find out what forms of photo identification are accepted.",
    stepFindPoll: "Locate your nearest polling station",
    stepFindPollDesc: "Identify where your assigned booth is and its operating hours.",
    stepCastVote: "Create your voting day plan",
    stepCastVoteDesc: "Decide whether you will vote early, mail-in, or vote in person on Election Day.",
    
    // Eligibility Quiz
    quizTitle: "Voter Eligibility Checker",
    quizSubtitle: "Answer a few simple questions to determine your eligibility to register and vote.",
    quizStartBtn: "Start Checker",
    quizNextBtn: "Next Question",
    quizPrevBtn: "Back",
    quizRestartBtn: "Restart Checker",
    
    q1Question: "How old will you be on or before Election Day?",
    q1Help: "Age requirements apply globally. For most elections, you must be 18 by Election Day.",
    q1Under18: "Under 18 years old",
    q1Over18: "18 years old or older",
    
    q2Question: "Are you a legal citizen of the country?",
    q2Help: "Voting in general elections is limited to citizens. Non-citizen residents typically cannot vote.",
    q2Yes: "Yes, I am a citizen",
    q2No: "No, I am not a citizen",
    
    q3Question: "Are you registered to vote at your current address?",
    q3Help: "You must be registered in the constituency where you currently reside to cast your ballot.",
    q3Yes: "Yes, I am registered",
    q3No: "No, I am not registered yet",
    q3Unsure: "I am not sure / Check required",
    
    quizEligibleTitle: "You are Eligible & Ready!",
    quizEligibleDesc: "Fantastic! You satisfy the core eligibility criteria for voting. Since you are already registered, you are fully cleared to vote.",
    quizEligibleAction: "Verify Polling Station & Save Dates",
    
    quizEligibleNotRegTitle: "Eligible, but Needs Registration!",
    quizEligibleNotRegDesc: "You meet the age and citizenship requirements, but you need to register to vote! Registration is fast and can often be done online.",
    quizEligibleNotRegAction: "Launch Registration Guide",
    
    quizNotEligibleTitle: "Currently Ineligible to Vote",
    quizNotEligibleDesc: "Based on your responses, you do not meet the core eligibility criteria for this general election (e.g. citizen status or age requirement). Stay engaged by encouraging others!",
    quizNotEligibleAction: "Explore Non-Voter Engagement",
    
    // Polling Simulator
    simTitle: "Polling Day Interactive Simulator",
    simSubtitle: "Experience the step-by-step process of casting a ballot at an official polling station before Election Day.",
    simStartBtn: "Launch Polling Journey",
    simStep1Title: "Step 1: Arrival & ID Verification",
    simStep1Desc: "When you arrive, present an accepted form of identification (like a Driver's License or Election Card) to the booth official. They will confirm your identity on the voter registers.",
    simStep1Action: "Present ID to Poll Official",
    simStep1Success: "Identity verified successfully! Please move forward to the register sign-in.",
    
    simStep2Title: "Step 2: Sign-In & Verification",
    simStep2Desc: "Next, the poll clerk will verify your address and full name. You will then sign the poll book or electronic ledger to record that you have presented yourself.",
    simStep2Action: "Sign the Voter Ledger",
    simStep2Success: "Signature recorded. You have been cleared to receive your ballot card.",
    
    simStep3Title: "Step 3: Casting Your Ballot",
    simStep3Desc: "Enter the private voting booth. You can mark a paper ballot using a pen, or use a DRE Electronic voting machine. Carefully read options and select your candidates.",
    simStep3PaperBtn: "Mark Paper Ballot",
    simStep3MachineBtn: "Use Electronic Voting Machine",
    simStep3Success: "Selection made! Slide your ballot securely into the ballot box or press the submit button.",
    
    simStep4Title: "Step 4: Indelible Ink Application",
    simStep4Desc: "To prevent multiple voting, the booth official will apply a small drop of indelible violet ink onto your left index fingernail. This ink lasts for weeks!",
    simStep4Action: "Extend Index Finger for Ink",
    simStep4Success: "Ink applied securely. You are now officially recorded as a participant!",
    
    simStep5Title: "Step 5: Celebrate & Share!",
    simStep5Desc: "Congratulations! You have successfully cast your ballot. Collect your physical 'I Voted!' sticker and walk out proud.",
    simStep5Action: "Claim Virtual 'I Voted!' Badge",
    simStep5Success: "Well done! Share this badge to inspire your community.",
    simResetBtn: "Try Simulation Again",
    
    // Key Dates / Timeline
    datesTitle: "Election Dates & Reminders",
    datesSubtitle: "Never miss a deadline. Track core milestones and toggle reminders directly into your notification feed.",
    reminderSet: "Reminder Active",
    reminderUnset: "Set Reminder",
    dateVoterReg: "Voter Registration Deadline",
    dateVoterRegDesc: "Last day to register online, by mail, or in-person for the general elections.",
    dateMailIn: "Mail-In Ballot Request Deadline",
    dateMailInDesc: "Last day to formally request an absentee or mail-in ballot from your election office.",
    dateEarlyVoting: "Early In-Person Voting Period",
    dateEarlyVotingDesc: "Avoid long queues on Election Day by voting early at designated regional locations.",
    dateElectionDay: "National Election Day",
    dateElectionDayDesc: "The main day to vote in person. Polls are open from 7:00 AM to 8:00 PM.",
    
    // FAQ Section
    faqTitle: "Rules & Frequently Asked Questions",
    faqSubtitle: "Have questions? Filter topics or search below to quickly find election regulations and guidelines.",
    faqSearchPlaceholder: "Search FAQs (e.g. Voter ID, Mail-in, Registration)...",
    faqCategoryAll: "All Topics",
    faqCategoryRules: "Election Rules",
    faqCategoryVoterID: "Voter ID Laws",
    faqCategoryProcedures: "Procedures",
    
    // Chatbot Translations
    chatWelcome: "Hello! I am **CivicBot**, your interactive voting assistant. Ask me anything about registration, deadlines, eligibility rules, or how the polling process works! Click a quick reply below or type your question.",
    chatPlaceholder: "Type your question here...",
    chatSendBtn: "Send",
    chatQuickReply1: "How do I register to vote?",
    chatQuickReply2: "What ID do I need?",
    chatQuickReply3: "How does mail-in voting work?",
    chatQuickReply4: "Am I eligible to vote?",
    chatQuickReply5: "What is the Polling Simulator?",
    
    // Chat Bot Responses
    chatAnswerRegistration: "To register to vote, you must fill out a voter registration application. In many regions, you can do this **online**, **by mail**, or **in person** at your local election office or DMV. Registration typically requires a government-issued ID and proof of residence. Make sure to complete this before the registration deadline (typically 15-30 days before Election Day)!",
    chatAnswerID: "Voter identification laws vary. Generally, you will need a government-issued photo ID such as a **Driver's License**, **Passport**, **Military ID**, or a specific **State Voter Identification Card**. Some areas accept non-photo IDs like utility bills or bank statements. Visit our **Rules & FAQ** tab above for localized rules!",
    chatAnswerMailIn: "Mail-in (or absentee) voting allows you to cast your ballot without going to a polling station. You must **request** a mail-in ballot before the deadline. Once received, complete your ballot in private, sign the envelope securely (matching your signature on file), and mail it back or drop it off at an official ballot drop box before polls close.",
    chatAnswerEligibility: "Generally, you are eligible to vote in national elections if you are a **citizen of the country**, will be at least **18 years old on or before Election Day**, and meet your state's **residency requirements**. Take our interactive **Check Eligibility** quiz above to get an instant personalized evaluation!",
    chatAnswerSimulator: "Our **Polling Simulator** is an interactive module that takes you on a digital walkthrough of a physical polling booth on Election Day. You will experience presenting ID, signing in, casting a paper or electronic ballot, and getting the indelible ink mark. Try the tab above!",
    chatFallback: "I'm not completely sure about that specific detail, but I can help! Try searching for terms like 'Voter ID', 'Registration', or 'Mail-in' in the **Rules & FAQ** section, or click one of the quick replies below to get instant guidance.",
    
    // Simulated notification alert
    notificationAlertTitle: "CivicPulse Reminder Scheduled!",
    notificationAlertDesc: "Your notification for '[EVENT]' has been scheduled. We will alert you before the deadline!"
  },
  es: {
    appTitle: "CivicPulse AI",
    appSubtitle: "Desmitificando las Elecciones y el Voto",
    navHome: "Centro de Votantes",
    navEligibility: "Verificar Elegibilidad",
    navSimulator: "Simulador de Votación",
    navTimeline: "Fechas Clave",
    navFAQ: "Reglas y Preguntas Frecuentes",
    heroHeading: "Tu Voto es tu Poder.",
    heroSubtitle: "¡Bienvenido a CivicPulse! Nuestra plataforma interactiva está diseñada para hacer que el registro de votantes, los criterios de elegibilidad, las reglas y los pasos del día de la elección sean claros y fáciles de seguir.",
    ctaStartQuiz: "¿Soy Elegible? Hacer Cuestionario",
    ctaStartSim: "Probar Simulador de Votación",
    
    // Countdown Card
    countdownTitle: "Cuenta Regresiva para la Elección General",
    days: "Días",
    hours: "Horas",
    minutes: "Minutos",
    seconds: "Segundos",
    countdownTarget: "3 de Noviembre de 2026",
    
    // Quick Checklist Card
    checklistTitle: "Lista de Preparación del Votante",
    checklistDesc: "Siga estos pasos críticos para asegurarse de que su voz sea escuchada en las próximas elecciones.",
    stepCheckReg: "Verifique su estado de registro de votante",
    stepCheckRegDesc: "Compruebe si está activo en el padrón electoral de su distrito.",
    stepKnowID: "Comprenda las reglas de identificación requeridas",
    stepKnowIDDesc: "Descubra qué formas de identificación con foto son aceptadas.",
    stepFindPoll: "Localice su centro de votación más cercano",
    stepFindPollDesc: "Identifique dónde se encuentra su mesa asignada y sus horas de operación.",
    stepCastVote: "Cree su plan para el día de la votación",
    stepCastVoteDesc: "Decida si votará por correo, por adelantado o en persona el día de la elección.",
    
    // Eligibility Quiz
    quizTitle: "Verificador de Elegibilidad del Votante",
    quizSubtitle: "Responda unas preguntas sencillas para determinar su elegibilidad para registrarse y votar.",
    quizStartBtn: "Iniciar Verificador",
    quizNextBtn: "Siguiente Pregunta",
    quizPrevBtn: "Atrás",
    quizRestartBtn: "Reiniciar Verificador",
    
    q1Question: "¿Qué edad tendrá el día de la elección o antes?",
    q1Help: "Los requisitos de edad se aplican a nivel mundial. Para la mayoría de las elecciones, debe tener 18 años para el día de la elección.",
    q1Under18: "Menor de 18 años",
    q1Over18: "18 años o más",
    
    q2Question: "¿Es usted ciudadano legal del país?",
    q2Help: "El voto en las elecciones generales está limitado a los ciudadanos. Los residentes no ciudadanos normalmente no pueden votar.",
    q2Yes: "Sí, soy ciudadano",
    q2No: "No, no soy ciudadano",
    
    q3Question: "¿Está registrado para votar en su dirección actual?",
    q3Help: "Debe estar registrado en el distrito donde reside actualmente para poder emitir su voto.",
    q3Yes: "Sí, estoy registrado",
    q3No: "No, no estoy registrado todavía",
    q3Unsure: "No estoy seguro / Requiere verificación",
    
    quizEligibleTitle: "¡Es Elegible y está Listo!",
    quizEligibleDesc: "¡Fantástico! Cumple con los criterios principales de elegibilidad para votar. Como ya está registrado, está completamente habilitado para votar.",
    quizEligibleAction: "Verificar Centro de Votación y Guardar Fechas",
    
    quizEligibleNotRegTitle: "¡Elegible, pero Necesita Registrarse!",
    quizEligibleNotRegDesc: "Cumple con los requisitos de edad y ciudadanía, ¡pero necesita registrarse para votar! El registro es rápido y a menudo se puede hacer en línea.",
    quizEligibleNotRegAction: "Iniciar Guía de Registro",
    
    quizNotEligibleTitle: "Actualmente no Elegible para Votar",
    quizNotEligibleDesc: "Según sus respuestas, no cumple con los criterios de elegibilidad principales para esta elección general (por ejemplo, estado de ciudadanía o requisito de edad). ¡Participe animando a otros!",
    quizNotEligibleAction: "Explorar Participación de No Votantes",
    
    // Polling Simulator
    simTitle: "Simulador Interactivo del Día de la Votación",
    simSubtitle: "Experimente el proceso paso a paso de emitir un voto en un centro de votación oficial antes del día de la elección.",
    simStartBtn: "Iniciar Viaje de Votación",
    simStep1Title: "Paso 1: Llegada y Verificación de ID",
    simStep1Desc: "Al llegar, presente una identificación aceptada (como una Licencia de Conducir o Credencial de Elector) al oficial de casilla. Ellos confirmarán su identidad en los registros.",
    simStep1Action: "Presentar ID al Oficial de Casilla",
    simStep1Success: "¡Identidad verificada con éxito! Continúe hacia el registro de firma.",
    
    simStep2Title: "Paso 2: Registro y Firma",
    simStep2Desc: "A continuación, el secretario de casilla verificará su dirección y nombre completo. Luego firmará el padrón electoral o registro electrónico para constatar su asistencia.",
    simStep2Action: "Firmar el Padrón Electoral",
    simStep2Success: "Firma registrada. Ha sido autorizado para recibir su boleta de votación.",
    
    simStep3Title: "Paso 3: Emitir su Voto",
    simStep3Desc: "Ingrese a la cabina secreta de votación. Puede marcar una boleta de papel con bolígrafo o usar una máquina de votación electrónica. Lea las opciones y elija sus candidatos.",
    simStep3PaperBtn: "Marcar Boleta de Papel",
    simStep3MachineBtn: "Usar Máquina de Votación Electrónica",
    simStep3Success: "¡Selección realizada! Deposite su boleta de manera segura en la urna o presione el botón de enviar.",
    
    simStep4Title: "Paso 4: Aplicación de Tinta Indeleble",
    simStep4Desc: "Para evitar el voto múltiple, el oficial de casilla aplicará una pequeña gota de tinta violeta indeleble en la uña de su dedo índice izquierdo. ¡Esta tinta dura semanas!",
    simStep4Action: "Extender el Dedo Índice para Tinta",
    simStep4Success: "Tinta aplicada con seguridad. ¡Ya está oficialmente registrado como participante!",
    
    simStep5Title: "Paso 5: ¡Celebrar y Compartir!",
    simStep5Desc: "¡Felicitaciones! Ha emitido con éxito su voto. Recoja su calcomanía física de '¡Yo Voté!' y salga orgulloso.",
    simStep5Action: "Reclamar Insignia Virtual de '¡Yo Voté!'",
    simStep5Success: "¡Bien hecho! Comparta esta insignia para inspirar a su comunidad.",
    simResetBtn: "Probar Simulación Nuevamente",
    
    // Key Dates / Timeline
    datesTitle: "Fechas Electorales y Recordatorios",
    datesSubtitle: "Nunca pierda una fecha límite. Siga los hitos principales y active recordatorios directamente en su feed de notificaciones.",
    reminderSet: "Recordatorio Activo",
    reminderUnset: "Crear Recordatorio",
    dateVoterReg: "Fecha Límite de Registro de Votantes",
    dateVoterRegDesc: "Último día para registrarse en línea, por correo o en persona para las elecciones generales.",
    dateMailIn: "Límite para Solicitar Voto por Correo",
    dateMailInDesc: "Último día para solicitar formalmente una boleta de voto ausente o por correo a su oficina electoral.",
    dateEarlyVoting: "Período de Votación Anticipada en Persona",
    dateEarlyVotingDesc: "Evite largas filas el día de la elección votando antes en ubicaciones regionales designadas.",
    dateElectionDay: "Día de la Elección Nacional",
    dateElectionDayDesc: "El día principal para votar en persona. Las urnas están abiertas de 7:00 AM a 8:00 PM.",
    
    // FAQ Section
    faqTitle: "Reglas y Preguntas Frecuentes",
    faqSubtitle: "¿Tiene preguntas? Filtre temas o busque a continuación para encontrar rápidamente regulaciones y pautas electorales.",
    faqSearchPlaceholder: "Buscar preguntas frecuentes (ej. Identificación, Correo, Registro)...",
    faqCategoryAll: "Todos los Temas",
    faqCategoryRules: "Reglas Electorales",
    faqCategoryVoterID: "Leyes de Identificación",
    faqCategoryProcedures: "Procedimientos",
    
    // Chatbot Translations
    chatWelcome: "¡Hola! Soy **CivicBot**, su asistente de votación interactivo. ¡Pregúnteme lo que quiera sobre registro, límites de fecha, reglas de elegibilidad o cómo funciona la votación! Haga clic en una respuesta rápida o escriba su pregunta.",
    chatPlaceholder: "Escriba su pregunta aquí...",
    chatSendBtn: "Enviar",
    chatQuickReply1: "¿Cómo me registro para votar?",
    chatQuickReply2: "¿Qué identificación necesito?",
    chatQuickReply3: "¿Cómo funciona el voto por correo?",
    chatQuickReply4: "¿Soy elegible para votar?",
    chatQuickReply5: "¿Qué es el Simulador de Votación?",
    
    // Chat Bot Responses
    chatAnswerRegistration: "Para registrarse para votar, debe completar una solicitud de registro de votante. En muchas regiones, puede hacerlo **en línea**, **por correo** o **en persona** en su oficina electoral local o el departamento de vehículos motorizados (DMV). El registro suele requerir una identificación emitida por el gobierno y prueba de residencia. ¡Complete esto antes de la fecha límite (usualmente 15-30 días antes del día de la elección)!",
    chatAnswerID: "Las leyes de identificación de votantes varían. Generalmente, necesitará una identificación con foto emitida por el gobierno, como una **Licencia de Conducir**, **Pasaporte**, **Identificación Militar** o una **Tarjeta de Identificación de Votante Estatal** específica. Algunas áreas aceptan identificaciones sin foto, como facturas de servicios públicos. ¡Visite nuestra pestaña de **Reglas y Preguntas Frecuentes** para conocer las reglas locales!",
    chatAnswerMailIn: "El voto por correo (o ausente) le permite emitir su voto sin ir a una casilla electoral. Debe **solicitar** una boleta por correo antes de la fecha límite. Una vez recibida, llene su boleta en privado, firme el sobre de manera segura (haciendo que su firma coincida con la registrada) y envíela por correo o deposítela en un buzón oficial antes del cierre de casillas.",
    chatAnswerEligibility: "Por lo general, es elegible para votar en elecciones nacionales si es **ciudadano del país**, tendrá al menos **18 años el día de la elección o antes** y cumple con los **requisitos de residencia** de su estado. ¡Haga nuestro cuestionario interactivo **Verificar Elegibilidad** arriba para obtener una evaluación personalizada instantánea!",
    chatAnswerSimulator: "Nuestro **Simulador de Votación** es un módulo interactivo que le ofrece un recorrido digital por una casilla electoral física en el Día de la Elección. Experimentará la presentación de su ID, el registro de firma, el llenado de boletas de papel o electrónicas, y la marca de tinta indeleble. ¡Pruebe la pestaña de arriba!",
    chatFallback: "No estoy completamente seguro de ese detalle específico, ¡pero puedo ayudarle! Intente buscar palabras clave como 'Identificación', 'Registro' o 'Correo' en la sección **Reglas y Preguntas Frecuentes**, o haga clic en una respuesta rápida abajo para guía instantánea.",
    
    // Simulated notification alert
    notificationAlertTitle: "¡Recordatorio Programado en CivicPulse!",
    notificationAlertDesc: "Su notificación para '[EVENT]' ha sido programada. ¡Le avisaremos antes de la fecha límite!"
  },
  hi: {
    appTitle: "CivicPulse AI",
    appSubtitle: "चुनाव और मतदान प्रक्रिया को आसान बनाना",
    navHome: "मतदाता हब",
    navEligibility: "पात्रता जांचें",
    navSimulator: "मतदान सिम्युलेटर",
    navTimeline: "महत्वपूर्ण तिथियां",
    navFAQ: "नियम और अक्सर पूछे जाने वाले प्रश्न",
    heroHeading: "आपका वोट, आपकी ताकत।",
    heroSubtitle: "CivicPulse में आपका स्वागत है! हमारा इंटरैक्टिव प्लेटफ़ॉर्म मतदाता पंजीकरण, पात्रता मानदंड, मतदान नियमों और मतदान के दिन के चरणों को समझने में आसान बनाने के लिए बनाया गया है।",
    ctaStartQuiz: "क्या मैं पात्र हूँ? प्रश्नोत्तरी खेलें",
    ctaStartSim: "मतदान सिम्युलेटर का प्रयास करें",
    
    // Countdown Card
    countdownTitle: "आम चुनाव की उलटी गिनती",
    days: "दिन",
    hours: "घंटे",
    minutes: "मिनट",
    seconds: "सेकंड",
    countdownTarget: "3 नवंबर, 2026",
    
    // Quick Checklist Card
    checklistTitle: "मतदाता तैयारी चेकलिस्ट",
    checklistDesc: "आगामी चुनावों में आपकी आवाज़ बुलंद हो, यह सुनिश्चित करने के लिए इन महत्वपूर्ण चरणों का पालन करें।",
    stepCheckReg: "अपने मतदाता पंजीकरण की स्थिति सत्यापित करें",
    stepCheckRegDesc: "जांचें कि क्या आप अपने निर्वाचन क्षेत्र की मतदाता सूची में सक्रिय हैं।",
    stepKnowID: "आवश्यक पहचान पत्र (ID) नियमों को समझें",
    stepKnowIDDesc: "पता लगाएं कि फोटो पहचान पत्र के कौन से रूप स्वीकार किए जाते हैं।",
    stepFindPoll: "अपने निकटतम मतदान केंद्र का पता लगाएं",
    stepFindPollDesc: "पहचानें कि आपका आवंटित मतदान केंद्र कहाँ है और उसके खुलने का समय क्या है।",
    stepCastVote: "मतदान दिवस की योजना बनाएं",
    stepCastVoteDesc: "तय करें कि आप डाक द्वारा मतदान करेंगे, समय से पहले करेंगे या मतदान के दिन स्वयं केंद्र जाएंगे।",
    
    // Eligibility Quiz
    quizTitle: "मतदाता पात्रता परीक्षक",
    quizSubtitle: "पंजीकरण करने और मतदान करने के लिए अपनी पात्रता निर्धारित करने हेतु कुछ सरल प्रश्नों के उत्तर दें।",
    quizStartBtn: "पात्रता परीक्षण शुरू करें",
    quizNextBtn: "अगला प्रश्न",
    quizPrevBtn: "पीछे",
    quizRestartBtn: "परीक्षण पुनः शुरू करें",
    
    q1Question: "मतदान के दिन या उससे पहले आपकी आयु कितनी होगी?",
    q1Help: "आयु की आवश्यकताएं सार्वभौमिक रूप से लागू होती हैं। अधिकांश चुनावों के लिए, मतदान के दिन तक आपकी आयु 18 वर्ष होनी चाहिए।",
    q1Under18: "18 वर्ष से कम",
    q1Over18: "18 वर्ष या उससे अधिक",
    
    q2Question: "क्या आप इस देश के कानूनी नागरिक हैं?",
    q2Help: "आम चुनावों में मतदान केवल नागरिकों तक ही सीमित है। गैर-नागरिक निवासी आमतौर पर मतदान नहीं कर सकते।",
    q2Yes: "हाँ, मैं नागरिक हूँ",
    q2No: "नहीं, मैं नागरिक नहीं हूँ",
    
    q3Question: "क्या आप अपने वर्तमान पते पर मतदाता के रूप में पंजीकृत हैं?",
    q3Help: "अपना वोट डालने के लिए आपको उसी निर्वाचन क्षेत्र में पंजीकृत होना चाहिए जहाँ आप वर्तमान में रहते हैं।",
    q3Yes: "हाँ, मैं पंजीकृत हूँ",
    q3No: "नहीं, मैं अभी पंजीकृत नहीं हूँ",
    q3Unsure: "मुझे यकीन नहीं है / जांच की आवश्यकता है",
    
    quizEligibleTitle: "आप पात्र और तैयार हैं!",
    quizEligibleDesc: "शानदार! आप मतदान के लिए सभी मुख्य पात्रता मानदंडों को पूरा करते हैं। चूंकि आप पहले से ही पंजीकृत हैं, आप मतदान के लिए पूरी तरह से तैयार हैं।",
    quizEligibleAction: "मतदान केंद्र सत्यापित करें और तिथियां सहेजें",
    
    quizEligibleNotRegTitle: "पात्र हैं, लेकिन पंजीकरण की आवश्यकता है!",
    quizEligibleNotRegDesc: "आप आयु और नागरिकता की आवश्यकताओं को पूरा करते हैं, लेकिन आपको मतदान करने के लिए पंजीकरण करना होगा! पंजीकरण तेज़ है और अक्सर ऑनलाइन किया जा सकता है।",
    quizEligibleNotRegAction: "पंजीकरण मार्गदर्शिका खोलें",
    
    quizNotEligibleTitle: "वर्तमान में मतदान के लिए अपात्र",
    quizNotEligibleDesc: "आपके उत्तरों के आधार पर, आप इस आम चुनाव के लिए मुख्य पात्रता मानदंडों को पूरा नहीं करते हैं (जैसे नागरिकता की स्थिति या आयु की आवश्यकता)। दूसरों को मतदान के लिए प्रोत्साहित करके जुड़े रहें!",
    quizNotEligibleAction: "गैर-मतदाता सहभागिता के तरीके खोजें",
    
    // Polling Simulator
    simTitle: "मतदान दिवस इंटरैक्टिव सिम्युलेटर",
    simSubtitle: "मतदान के दिन से पहले एक आधिकारिक मतदान केंद्र पर वोट डालने की चरण-दर-चरण प्रक्रिया का अनुभव करें।",
    simStartBtn: "मतदान यात्रा शुरू करें",
    simStep1Title: "चरण 1: आगमन और पहचान सत्यापन",
    simStep1Desc: "जब आप पहुंचें, तो मतदान अधिकारी को एक स्वीकृत पहचान पत्र (जैसे मतदाता पहचान पत्र या ड्राइविंग लाइसेंस) प्रस्तुत करें। वे मतदाता सूची में आपकी पहचान की पुष्टि करेंगे।",
    simStep1Action: "अधिकारी को पहचान पत्र दिखाएं",
    simStep1Success: "पहचान सफलतापूर्वक सत्यापित की गई! कृपया हस्ताक्षर रजिस्टर की ओर बढ़ें।",
    
    simStep2Title: "चरण 2: रजिस्टर में हस्ताक्षर",
    simStep2Desc: "इसके बाद, मतदान लिपिक आपके पते और पूरे नाम की पुष्टि करेगा। आप अपनी उपस्थिति दर्ज करने के लिए मतदाता बही या इलेक्ट्रॉनिक रजिस्टर पर हस्ताक्षर करेंगे।",
    simStep2Action: "मतदाता बही पर हस्ताक्षर करें",
    simStep2Success: "हस्ताक्षर दर्ज कर लिए गए हैं। आपको मतपत्र प्राप्त करने की अनुमति दे दी गई है।",
    
    simStep3Title: "चरण 3: अपना वोट डालना",
    simStep3Desc: "निजी मतदान कक्ष में प्रवेश करें। आप पेन का उपयोग करके मतपत्र पर निशान लगा सकते हैं, या इलेक्ट्रॉनिक वोटिंग मशीन (EVM) का उपयोग कर सकते हैं। विकल्पों को ध्यान से पढ़ें और अपने उम्मीदवार का चयन करें।",
    simStep3PaperBtn: "कागज के मतपत्र पर निशान लगाएं",
    simStep3MachineBtn: "इलेक्ट्रॉनिक वोटिंग मशीन (EVM) का प्रयोग करें",
    simStep3Success: "चयन हो गया! अपने मतपत्र को सुरक्षित रूप से मतपेटी में डालें या ईवीएम का बटन दबाएं।",
    
    simStep4Title: "चरण 4: अमिट स्याही लगाना",
    simStep4Desc: "दोहरे मतदान को रोकने के लिए, मतदान अधिकारी आपकी बाईं तर्जनी के नाखून पर अमिट बैंगनी स्याही की एक छोटी बूंद लगाएगा। यह स्याही हफ्तों तक रहती है!",
    simStep4Action: "स्याही के लिए तर्जनी उंगली आगे बढ़ाएं",
    simStep4Success: "स्याही सफलतापूर्वक लगा दी गई है। अब आप आधिकारिक तौर पर मतदान प्रक्रिया में दर्ज हो चुके हैं!",
    
    simStep5Title: "चरण 5: जश्न मनाएं और साझा करें!",
    simStep5Desc: "बधाई हो! आपने सफलतापूर्वक अपना वोट डाल दिया है। अपना 'मैंने वोट दिया!' का वर्चुअल स्टिकर लें और गर्व से बाहर निकलें।",
    simStep5Action: "वर्चुअल 'मैंने वोट दिया!' बैज प्राप्त करें",
    simStep5Success: "बहुत बढ़िया! अपने समुदाय को प्रेरित करने के लिए इस बैज को साझा करें।",
    simResetBtn: "सिम्युलेशन पुनः खेलें",
    
    // Key Dates / Timeline
    datesTitle: "चुनाव की तिथियां और अनुस्मारक",
    datesSubtitle: "कोई भी समय सीमा न चूकें। महत्वपूर्ण पड़ावों को ट्रैक करें और सीधे अपने नोटिफिकेशन फ़ीड में रिमाइंडर सेट करें।",
    reminderSet: "अनुस्मारक सक्रिय",
    reminderUnset: "अनुस्मारक सेट करें",
    dateVoterReg: "मतदाता पंजीकरण की अंतिम तिथि",
    dateVoterRegDesc: "आम चुनाव के लिए ऑनलाइन, डाक द्वारा या व्यक्तिगत रूप से पंजीकरण करने का अंतिम दिन।",
    dateMailIn: "डाक मतपत्र अनुरोध की अंतिम तिथि",
    dateMailInDesc: "अपने चुनाव कार्यालय से अनुपस्थित (absentee) या डाक मतपत्र का औपचारिक रूप से अनुरोध करने का अंतिम दिन।",
    dateEarlyVoting: "पूर्व मतदान (Early Voting) अवधि",
    dateEarlyVotingDesc: "निर्दिष्ट क्षेत्रीय केंद्रों पर पहले ही वोट देकर मतदान के दिन लंबी लाइनों से बचें।",
    dateElectionDay: "राष्ट्रीय मतदान दिवस",
    dateElectionDayDesc: "व्यक्तिगत रूप से मतदान करने का मुख्य दिन। मतदान केंद्र सुबह 7:00 बजे से रात 8:00 बजे तक खुले रहेंगे।",
    
    // FAQ Section
    faqTitle: "नियम और अक्सर पूछे जाने वाले प्रश्न",
    faqSubtitle: "कोई प्रश्न है? चुनाव नियमों और दिशानिर्देशों को तुरंत खोजने के लिए नीचे दिए गए विषयों को फ़िल्टर करें या खोजें।",
    faqSearchPlaceholder: "अक्सर पूछे जाने वाले प्रश्न खोजें (जैसे पहचान पत्र, पंजीकरण, डाक मतपत्र)...",
    faqCategoryAll: "सभी विषय",
    faqCategoryRules: "चुनाव नियम",
    faqCategoryVoterID: "पहचान पत्र नियम",
    faqCategoryProcedures: "प्रक्रियाएं",
    
    // Chatbot Translations
    chatWelcome: "नमस्ते! मैं **CivicBot** हूँ, आपका इंटरैक्टिव वोटिंग सहायक। मुझसे पंजीकरण, समय सीमा, पात्रता नियमों या मतदान केंद्र की प्रक्रिया के बारे में कुछ भी पूछें! नीचे दिए गए किसी त्वरित प्रश्न पर क्लिक करें या अपना प्रश्न टाइप करें।",
    chatPlaceholder: "अपना प्रश्न यहाँ लिखें...",
    chatSendBtn: "भेजें",
    chatQuickReply1: "मैं वोट देने के लिए पंजीकरण कैसे करूँ?",
    chatQuickReply2: "मुझे कौन से पहचान पत्र (ID) की आवश्यकता है?",
    chatQuickReply3: "डाक द्वारा मतदान कैसे काम करता है?",
    chatQuickReply4: "क्या मैं वोट देने के लिए पात्र हूँ?",
    chatQuickReply5: "मतदान सिम्युलेटर क्या है?",
    
    // Chat Bot Responses
    chatAnswerRegistration: "मतदान के लिए पंजीकरण करने हेतु आपको एक मतदाता पंजीकरण आवेदन पत्र भरना होगा। कई क्षेत्रों में, आप इसे **ऑनलाइन**, **डाक द्वारा**, या अपने स्थानीय चुनाव कार्यालय या DMV पर **व्यक्तिगत रूप से** कर सकते हैं। पंजीकरण के लिए आमतौर पर सरकार द्वारा जारी पहचान पत्र और पते के प्रमाण की आवश्यकता होती है। सुनिश्चित करें कि आप इसे पंजीकरण की अंतिम तिथि (आमतौर पर मतदान के दिन से 15-30 दिन पहले) से पहले पूरा कर लें!",
    chatAnswerID: "मतदाता पहचान पत्र नियम अलग-अलग होते हैं। आम तौर पर, आपको सरकार द्वारा जारी फोटो पहचान पत्र की आवश्यकता होगी जैसे **ड्राइविंग लाइसेंस**, **पासपोर्ट**, **सैन्य पहचान पत्र**, या एक विशिष्ट **राज्य मतदाता पहचान पत्र**। कुछ क्षेत्रों में बिना फोटो वाले आईडी जैसे उपयोगिता बिल या बैंक विवरण भी स्वीकार किए जाते हैं। स्थानीय नियमों के लिए ऊपर दिए गए **नियम और अक्सर पूछे जाने वाले प्रश्न** टैब पर जाएं!",
    chatAnswerMailIn: "डाक द्वारा मतदान (या अनुपस्थित मतदान) आपको मतदान केंद्र पर जाए बिना अपना वोट डालने की अनुमति देता है। आपको समय सीमा से पहले डाक मतपत्र का **अनुरोध** करना होगा। प्राप्त होने पर, अपना मतपत्र निजी तौर पर भरें, लिफाफे पर सुरक्षित रूप से हस्ताक्षर करें (जो फ़ाइल में आपके हस्ताक्षर से मेल खाता हो), और मतदान केंद्र बंद होने से पहले इसे डाक से भेजें या आधिकारिक मतपेटी में डाल दें।",
    chatAnswerEligibility: "आम तौर पर, आप राष्ट्रीय चुनावों में मतदान करने के लिए पात्र हैं यदि आप **इस देश के नागरिक हैं**, मतदान के दिन या उससे पहले कम से कम **18 वर्ष के हो जाएंगे**, और अपने राज्य की **निवास आवश्यकताओं** को पूरा करते हैं। तत्काल व्यक्तिगत मूल्यांकन प्राप्त करने के लिए ऊपर दी गई हमारी **पात्रता जांचें** प्रश्नोत्तरी खेलें!",
    chatAnswerSimulator: "हमारा **मतदान सिम्युलेटर** एक इंटरैक्टिव मॉड्यूल है जो आपको मतदान के दिन एक भौतिक मतदान केंद्र के डिजिटल अनुभव पर ले जाता है। आप पहचान पत्र प्रस्तुत करने, हस्ताक्षर करने, कागज या इलेक्ट्रॉनिक मतपत्र भरने और अमिट स्याही प्राप्त करने का अनुभव करेंगे। ऊपर दिए गए टैब को आज़माएं!",
    chatFallback: "मैं उस विशिष्ट विवरण के बारे में पूरी तरह आश्वस्त नहीं हूँ, लेकिन मैं मदद कर सकता हूँ! **नियम और अक्सर पूछे जाने वाले प्रश्न** अनुभाग में 'पहचान पत्र', 'पंजीकरण', या 'डाक मतदान' जैसे शब्दों को खोजने का प्रयास करें, या त्वरित मार्गदर्शन प्राप्त करने के लिए नीचे दिए गए त्वरित प्रश्नों में से किसी एक पर क्लिक करें।",
    
    // Simulated notification alert
    notificationAlertTitle: "CivicPulse अनुस्मारक निर्धारित किया गया!",
    notificationAlertDesc: "[EVENT] के लिए आपका अनुस्मारक सेट कर दिया गया है। हम आपको समय सीमा से पहले सचेत करेंगे!"
  }
};
