/* =============================================================
   bundle.js — Todo el código en un solo archivo (sin módulos ES6)
   ============================================================= */

/* ── i18n ────────────────────────────────────────────────────── */
const translations = {
  "es-MX": {
    welcome: { title:"¡Bienvenido a MathBlocks!", subtitle:"¡Aprende matemáticas jugando!", placeholder:"Escribe tu nombre aquí...", start:"¡Vamos a jugar! 🎉" },
    menu: { greeting:"¡Hola, {name}!", ready:"¡Listo para aprender?", progress:"Progreso", chooseOp:"Elige una operación:", chooseDiff:"Selecciona la dificultad:", gameModes:"Modos de juego:",
      difficulty:{ easy:"Fácil", easyRange:"1-9", medium:"Medio", mediumRange:"10-99", hard:"Difícil", hardRange:"100-999" } },
    operations: {
      suma:           { name:"Suma",           intro:"Sumar significa juntar grupos de cosas. Si tienes 3 manzanas y te dan 2 más, ¡ahora tienes 5!" },
      resta:          { name:"Resta",          intro:"Restar significa quitar. Si tienes 5 globos y se escapan 2, ¿cuántos te quedan?" },
      multiplicacion: { name:"Multiplicación", intro:"Multiplicar es sumar el mismo número varias veces. 3 × 4 = 3+3+3+3. ¡Es una suma express!" },
      division:       { name:"División",       intro:"Dividir es repartir en partes iguales. 12 ÷ 3: a cada amigo le tocan 4." }
    },
    exercise: { check:"¡Verificar! ✔", next:"Siguiente →", placeholder:"Tu respuesta...", tipCircles:"💡 Haz clic en los círculos para contarlos", rows:"{a} filas × {b} columnas = ?", groups:"{b} grupos de ? elementos = {a} en total" },
    feedback: {
      correct:["¡Excelente, {name}! 🎉","¡Perfecto! 🌟","¡Correcto! ¡Sigue así! 🚀","¡Increíble, {name}! ✨","¡Así se hace! 💪","¡Lo lograste! 🏆"],
      wrong:["¡Casi! Inténtalo de nuevo 💪","¡No te rindas! ¡Puedes hacerlo! 🌟","Mmmm... ¡Revisa la pista! 🤔","¡Sigue intentando! 💡"],
      hintMore:"📌 El resultado es {n} más que tu respuesta", hintLess:"📌 El resultado es {n} menos que tu respuesta",
      hintAnswer:"La respuesta correcta era {correct}.", hundreds:"Centenas", tens:"Decenas", units:"Unidades"
    },
    challenge: { title:"❓ Modo Desafío", streak:"🔥 Racha:", errors:"Errores", score:"Puntuación", diff:"Mixta",
      correct:"¡Correcto! +{pts} puntos", wrong:"La respuesta era {answer}", livesLeft:"Errores restantes:",
      gameOverTitle:"¡Fin del juego!", gameOverText:"¡No te rindas, {name}!", winTitle:"¡Campeón!", winText:"¡{name}, lo lograste!",
      bestStreak:"Mejor racha:", playAgain:"¡Otra vez! 🔄" },
    wordProblems: { title:"📝 Problemas", listen:"🔁 Escuchar otra vez", resultOnly:"Solo resultado", fullOperation:"Operación completa",
      firstNum:"Primer número", operator:"Operación", secondNum:"Segundo número", result:"Resultado",
      wrongOp:"Cuando te {action}, eso es una {op}", commutative:"¡Los números están invertidos, pero el resultado es correcto! 👍",
      hintOp:"Revisa qué operación usar", hintNum:"Revisa los números del problema" },
    timer: { title:"⏱️ Contrarreloj", subtitle:"1 minuto", chooseOp:"¿Qué quieres practicar?", allOps:"Todas", start:"¡Empezar!",
      chooseTime:"¿Cuánto tiempo?", timeFast:"Rápido", timeMed:"Normal", timeLong:"Largo",
      countdown:["3","2","1","¡YA!"],
      results:{ title:"¡Tiempo!", completed:"Operaciones correctas", errors:"Errores", accuracy:"Precisión", streak:"Mejor racha", opsPerMin:"Por minuto", record:"¡Nuevo récord! 🏆", prevRecord:"Tu récord:" } },
    chain: { title:"🔗 Cadena Matemática", subtitle:"¡Cada respuesta es el inicio del siguiente!", start:"¡Empezar!", length:"Cadena: {n}",
      broken:"¡La cadena se rompió!", chainOf:"Llegaste a una cadena de {n}", best:"Tu mejor cadena: {n}", wasCorrect:"La respuesta era {answer}" },
    findError: { title:"🔍 Encuentra el Error", subtitle:"¿Es correcta esta operación?", isCorrect:"✅ Correcto", isWrong:"❌ Incorrecto",
      writeCorrect:"Escribe la respuesta correcta:", wellSpotted:"¡Bien visto! Era {verdict}", verdictCorrect:"correcta", verdictWrong:"incorrecta",
      missedError:"¡Había un error! La respuesta correcta es {answer}", falseAlarm:"¡Era correcta! No había error",
      foundButWrong:"¡Encontraste el error! Pero la respuesta correcta es {answer}" },
    completeOp: { title:"❓ Completa la Operación", subtitle:"Encuentra el número que falta", chooseOp:"Elige la operación:" },
    progress: { title:"📊 Mi Progreso", totalCorrect:"Respuestas correctas totales", greeting:"¡Sigue así, {name}!", accuracy:"precisión",
      bestStreak:"Mejor Racha (Desafío)", bestChain:"Mejor Cadena", bestTimer:"Récord Contrarreloj",
      reset:"Reiniciar progreso", resetConfirm:"¿Seguro que quieres borrar todo tu progreso?", resetDone:"✅ Progreso reiniciado",
      timeTotal:"Tiempo total de juego", minutes:"minutos" },
    levelUp: { title:"¡{n} aciertos seguidos! 🎉", suggestion:"¿Listo para el siguiente nivel?",
      nextBtn:"¡Subir a {level}! 🚀", stayBtn:"Quedarme aquí", autoMsg:"¡20 aciertos! Subiendo a nivel {level} 🚀",
      diffLabel:"Dificultad actual:" },
    common: { back:"← Volver", menu:"Menú", play:"¡Jugar!", start:"¡Empezar! 🚀", score:"Puntuación", streak:"Racha",
      errors:"Errores", correct:"Aciertos", playAgain:"¡Otra vez! 🔄", backToMenu:"Volver al menú",
      nameEmpty:"⚠️ ¡Escribe tu nombre primero!", needNumber:"⚠️ ¡Escribe un número!", needOp:"⚠️ ¡Selecciona una operación!" },
    voice: {
      suma:  { easy:"¿Cuánto es {aW} más {bW}?",    hard:"¿Cuánto es {a} más {b}?" },
      resta: { easy:"¿Cuánto es {aW} menos {bW}?",  hard:"¿Cuánto es {a} menos {b}?" },
      multi: { easy:"¿Cuánto es {aW} por {bW}?",    hard:"¿Cuánto es {a} por {b}?" },
      div:   { easy:"¿Cuánto es {aW} entre {bW}?",  hard:"¿Cuánto es {a} entre {b}?" },
      correct:"¡Excelente!", wrong:"¡Casi! {hint}", gameOver:"¡Fin del juego! Tu racha fue {n}",
      timerEnd:"¡Tiempo! Completaste {n} operaciones", chainBroke:"¡La cadena se rompió! Llegaste a {n}"
    }
  },
  "en-US": {
    welcome: { title:"Welcome to MathBlocks!", subtitle:"Learn math while playing!", placeholder:"Type your name here...", start:"Let's play! 🎉" },
    menu: { greeting:"Hi, {name}!", ready:"Ready to learn?", progress:"Progress", chooseOp:"Choose an operation:", chooseDiff:"Select difficulty:", gameModes:"Game modes:",
      difficulty:{ easy:"Easy", easyRange:"1-9", medium:"Medium", mediumRange:"10-99", hard:"Hard", hardRange:"100-999" } },
    operations: {
      suma:           { name:"Addition",       intro:"Adding means putting groups together. If you have 3 apples and get 2 more, now you have 5!" },
      resta:          { name:"Subtraction",    intro:"Subtracting means taking away. If you have 5 balloons and 2 fly away, how many are left?" },
      multiplicacion: { name:"Multiplication", intro:"Multiplying is adding the same number many times. 3 × 4 = 3+3+3+3. It's a fast addition!" },
      division:       { name:"Division",       intro:"Dividing is sharing equally. 12 ÷ 3: each friend gets 4!" }
    },
    exercise: { check:"Check! ✔", next:"Next →", placeholder:"Your answer...", tipCircles:"💡 Click the circles to count them", rows:"{a} rows × {b} columns = ?", groups:"{b} groups of ? items = {a} total" },
    feedback: {
      correct:["Excellent, {name}! 🎉","Perfect! You're a genius! 🌟","Correct! Keep it up! 🚀","Amazing, {name}! ✨","That's how it's done! 💪","You did it! 🏆"],
      wrong:["Almost! Try again 💪","Don't give up! You can do it! 🌟","Hmm... check the hint! 🤔","Keep trying! 💡"],
      hintMore:"📌 The answer is {n} more than yours", hintLess:"📌 The answer is {n} less than yours",
      hintAnswer:"The correct answer was {correct}.", hundreds:"Hundreds", tens:"Tens", units:"Units"
    },
    challenge: { title:"❓ Challenge Mode", streak:"🔥 Streak:", errors:"Errors", score:"Score", diff:"Mixed",
      correct:"Correct! +{pts} points", wrong:"The answer was {answer}", livesLeft:"Remaining lives:",
      gameOverTitle:"Game over!", gameOverText:"Don't give up, {name}!", winTitle:"Champion!", winText:"{name}, you did it!",
      bestStreak:"Best streak:", playAgain:"Play again! 🔄" },
    wordProblems: { title:"📝 Word Problems", listen:"🔁 Listen again", resultOnly:"Result only", fullOperation:"Full operation",
      firstNum:"First number", operator:"Operation", secondNum:"Second number", result:"Result",
      wrongOp:"When you {action}, that's {op}", commutative:"Numbers are swapped but the result is correct! 👍",
      hintOp:"Check which operation to use", hintNum:"Check the numbers in the problem" },
    timer: { title:"⏱️ Time Attack", subtitle:"1 minute", chooseOp:"What do you want to practice?", allOps:"All", start:"Start!",
      chooseTime:"How long?", timeFast:"Quick", timeMed:"Normal", timeLong:"Long",
      countdown:["3","2","1","GO!"],
      results:{ title:"Time's up!", completed:"Correct operations", errors:"Errors", accuracy:"Accuracy", streak:"Best streak", opsPerMin:"Per minute", record:"New record! 🏆", prevRecord:"Your record:" } },
    chain: { title:"🔗 Math Chain", subtitle:"Each answer starts the next!", start:"Start!", length:"Chain: {n}",
      broken:"The chain broke!", chainOf:"You reached a chain of {n}", best:"Your best chain: {n}", wasCorrect:"The answer was {answer}" },
    findError: { title:"🔍 Find the Error", subtitle:"Is this operation correct?", isCorrect:"✅ Correct", isWrong:"❌ Incorrect",
      writeCorrect:"Write the correct answer:", wellSpotted:"Well spotted! It was {verdict}", verdictCorrect:"correct", verdictWrong:"incorrect",
      missedError:"There was an error! The correct answer is {answer}", falseAlarm:"It was correct! No error there",
      foundButWrong:"You found the error! But the correct answer is {answer}" },
    completeOp: { title:"❓ Complete the Operation", subtitle:"Find the missing number", chooseOp:"Choose the operation:" },
    progress: { title:"📊 My Progress", totalCorrect:"Total correct answers", greeting:"Keep it up, {name}!", accuracy:"accuracy",
      bestStreak:"Best Streak (Challenge)", bestChain:"Best Chain", bestTimer:"Time Attack Record",
      reset:"Reset progress", resetConfirm:"Are you sure you want to erase all your progress?", resetDone:"✅ Progress reset",
      timeTotal:"Total play time", minutes:"minutes" },
    levelUp: { title:"{n} correct in a row! 🎉", suggestion:"Ready for the next level?",
      nextBtn:"Level up to {level}! 🚀", stayBtn:"Stay here", autoMsg:"20 correct! Moving to {level} 🚀",
      diffLabel:"Current difficulty:" },
    common: { back:"← Back", menu:"Menu", play:"Play!", start:"Start! 🚀", score:"Score", streak:"Streak",
      errors:"Errors", correct:"Correct", playAgain:"Play again! 🔄", backToMenu:"Back to menu",
      nameEmpty:"⚠️ Please type your name first!", needNumber:"⚠️ Please write a number!", needOp:"⚠️ Please select an operation!" },
    voice: {
      suma:  { easy:"How much is {aW} plus {bW}?",      hard:"How much is {a} plus {b}?" },
      resta: { easy:"How much is {aW} minus {bW}?",     hard:"How much is {a} minus {b}?" },
      multi: { easy:"How much is {aW} times {bW}?",     hard:"How much is {a} times {b}?" },
      div:   { easy:"How much is {aW} divided by {bW}?",hard:"How much is {a} divided by {b}?" },
      correct:"Excellent!", wrong:"Almost! {hint}", gameOver:"Game over! Your streak was {n}",
      timerEnd:"Time's up! You completed {n} operations", chainBroke:"The chain broke! You reached {n}"
    }
  }
};

const numberWords = {
  "es-MX": {0:"cero",1:"uno",2:"dos",3:"tres",4:"cuatro",5:"cinco",6:"seis",7:"siete",8:"ocho",9:"nueve"},
  "en-US": {0:"zero",1:"one",2:"two",3:"three",4:"four",5:"five",6:"six",7:"seven",8:"eight",9:"nine"}
};

function t(key, params = {}) {
  const lang = window.App?.language || "es-MX";
  const keys = key.split(".");
  let val = translations[lang];
  for (const k of keys) val = val?.[k];
  if (val === undefined || val === null) return key;
  if (typeof val !== "string") return key;
  return val.replace(/\{(\w+)\}/g, (_, k) => params[k] ?? "");
}

function tRandom(key, params = {}) {
  const lang = window.App?.language || "es-MX";
  const keys = key.split(".");
  let arr = translations[lang];
  for (const k of keys) arr = arr?.[k];
  if (!Array.isArray(arr)) return key;
  const raw = arr[Math.floor(Math.random() * arr.length)];
  return raw.replace(/\{(\w+)\}/g, (_, k) => params[k] ?? "");
}

function updateAllTexts() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    const params = el.dataset.i18nParams ? JSON.parse(el.dataset.i18nParams) : {};
    el.textContent = t(key, params);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
}

function _setLanguage(lang) {
  window.App.language = lang;
  localStorage.setItem("mathblocks_lang", lang);
  document.querySelectorAll(".lang-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  updateAllTexts();
}

/* ── utils ───────────────────────────────────────────────────── */
const CONFETTI_COLORS = ["#ef4444","#f97316","#eab308","#22c55e","#3b82f6","#8b5cf6","#ec4899"];

function launchConfetti(count = 28) {
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.className = "confetti-particle";
    p.style.cssText = `left:${Math.random()*100}vw;top:-10px;background:${CONFETTI_COLORS[Math.floor(Math.random()*CONFETTI_COLORS.length)]};width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;border-radius:${Math.random()>0.5?"50%":"2px"};animation-duration:${0.8+Math.random()*1.2}s;animation-delay:${Math.random()*0.3}s;`;
    document.body.appendChild(p);
    p.addEventListener("animationend", () => p.remove());
  }
}

let _toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  document.getElementById("toast-text").textContent = msg;
  toast.classList.remove("hidden");
  requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add("show")));
  if (_toastTimer) clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.classList.add("hidden"), 400);
  }, 2500);
}

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function makeCircle(color, delay = 0, label = "") {
  const c = document.createElement("div");
  c.className = "math-circle";
  c.style.background = color;
  c.style.opacity = "0";
  c.style.animation = `popIn 0.2s ${delay}ms ease forwards`;
  if (label) c.textContent = label;
  c.addEventListener("click", () => toggleCircle(c));
  return c;
}

function toggleCircle(circle) {
  circle.classList.toggle("counted");
  circle.classList.add("highlight");
  setTimeout(() => circle.classList.remove("highlight"), 400);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function decompose(n) {
  return { hundreds: Math.floor(n / 100) * 100, tens: Math.floor((n % 100) / 10) * 10, units: n % 10 };
}

function getOpColor(op, group) {
  const map = { suma:{a:"#22c55e",b:"#3b82f6"}, resta:{a:"#f97316",b:"#ef4444"}, multiplicacion:{a:"#3b82f6",b:"#8b5cf6"}, division:{a:"#a855f7",b:"#22c55e"} };
  return (map[op] || map.suma)[group];
}

/* ── voice ───────────────────────────────────────────────────── */
const Voice = {
  enabled: true, rate: 0.88, pitch: 1.1,
  voiceMap: { "es-MX":["es-MX","es-US","es-ES","es"], "en-US":["en-US","en-GB","en"] },
  init() {
    const saved = localStorage.getItem("mathblocks_voice");
    this.enabled = saved === null ? true : saved === "true";
    this._updateBtn();
  },
  speak(text) {
    if (!this.enabled || !window.speechSynthesis) return;
    speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.voice = this._getVoice(); utter.rate = this.rate; utter.pitch = this.pitch;
    speechSynthesis.speak(utter);
    this._lastText = text;
  },
  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem("mathblocks_voice", this.enabled);
    this._updateBtn();
    if (!this.enabled) speechSynthesis.cancel();
  },
  repeat() { if (this._lastText) this.speak(this._lastText); },
  speakQuestion(op, a, b, difficulty) {
    const lang = window.App?.language || "es-MX";
    const isEasy = difficulty === "easy";
    const aW = isEasy && a <= 9 ? (numberWords[lang]?.[a] ?? a) : a;
    const bW = isEasy && b <= 9 ? (numberWords[lang]?.[b] ?? b) : b;
    const keyMap = { suma:"suma", resta:"resta", multiplicacion:"multi", division:"div" };
    const key = keyMap[op] || "suma";
    const diffKey = isEasy ? "easy" : "hard";
    const tmpl = translations[lang]?.voice?.[key]?.[diffKey] || "";
    const text = tmpl.replace("{a}",a).replace("{b}",b).replace("{aW}",aW).replace("{bW}",bW);
    this.speak(text);
  },
  _getVoice() {
    const lang = window.App?.language || "es-MX";
    const voices = speechSynthesis.getVoices();
    const preferred = this.voiceMap[lang] || ["es-MX"];
    for (const l of preferred) { const v = voices.find(v => v.lang.startsWith(l)); if (v) return v; }
    return voices[0] || null;
  },
  _updateBtn() {
    const btn = document.getElementById("btn-voice");
    if (btn) btn.textContent = this.enabled ? "🔊" : "🔇";
  }
};

function playBeep(type) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    if (type === "correct") {
      osc.frequency.setValueAtTime(523, ctx.currentTime); osc.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.3, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.3);
    } else {
      osc.frequency.setValueAtTime(220, ctx.currentTime); osc.type = "sawtooth";
      gain.gain.setValueAtTime(0.2, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.2);
    }
  } catch(e) {}
}

/* ── questions ───────────────────────────────────────────────── */
function getDifficultyRange(difficulty) {
  switch (difficulty) {
    case "easy":   return { min:1, max:9 };
    case "medium": return { min:10, max:99 };
    case "hard":   return { min:100, max:999 };
    default:       return { min:1, max:9 };
  }
}

function generateQuestion(op, difficulty) {
  const diff = difficulty || window.App?.difficulty || "easy";
  const { min, max } = getDifficultyRange(diff);
  let a, b, answer;
  switch (op) {
    case "suma":    a = randInt(min,max); b = randInt(min,max); answer = a+b; break;
    case "resta":   a = randInt(min,max); b = randInt(min,a);  answer = a-b; break;
    case "multiplicacion":
      if (diff === "easy")        { a = randInt(1,9);    b = randInt(1,9); }
      else if (diff === "medium") { a = randInt(10,99);  b = randInt(1,9); }
      else                        { a = randInt(100,999); b = randInt(1,9); }
      answer = a*b; break;
    case "division": {
      const maxDiv = diff === "easy" ? 5 : diff === "medium" ? 9 : 12;
      const divisor = randInt(2, maxDiv); const quotient = randInt(min, max);
      a = divisor * quotient; b = divisor; answer = quotient; break;
    }
    default: a=1; b=1; answer=2;
  }
  return { a, b, answer };
}

function randomOp() {
  const ops = ["suma","resta","multiplicacion","division"];
  return ops[Math.floor(Math.random() * ops.length)];
}

function generateMixedQuestion(difficulty) {
  const op = randomOp();
  return { op, ...generateQuestion(op, difficulty) };
}

function generateCompleteOpQuestion(op, difficulty) {
  const diff = difficulty || window.App?.difficulty || "easy";
  const q = generateQuestion(op, difficulty);
  const positions = diff === "easy" ? ["a","b","result"] : ["a","b","result","op"];
  const missingPos = positions[Math.floor(Math.random() * positions.length)];
  return { ...q, op, missingPos };
}

function generateFindErrorQuestion(difficulty) {
  const ops = ["suma","resta","multiplicacion","division"];
  const op = ops[Math.floor(Math.random() * ops.length)];
  const q  = generateQuestion(op, difficulty);
  const hasError = Math.random() < 0.5;
  let shownAnswer = q.answer;
  if (hasError) {
    const methods = ["offset","swap"];
    const method  = methods[Math.floor(Math.random() * methods.length)];
    if (method === "offset" || q.answer < 10) {
      const offset = randInt(1,3) * (Math.random() < 0.5 ? 1 : -1);
      shownAnswer = Math.max(0, q.answer + offset);
      if (shownAnswer === q.answer) shownAnswer = q.answer + 1;
    } else {
      const str = String(q.answer).padStart(2,"0");
      shownAnswer = parseInt(str[1] + str[0]);
      if (shownAnswer === q.answer) shownAnswer = q.answer + 1;
    }
  }
  return { a:q.a, b:q.b, op, realAnswer:q.answer, shownAnswer, hasError };
}

function generateChainLink(current, difficulty) {
  const diff = difficulty || window.App?.difficulty || "easy";
  const { max } = getDifficultyRange(diff);
  const possible = [];
  if (current < max * 1.5) {
    const { min } = getDifficultyRange(diff);
    const bMax = Math.min(max, Math.floor(max * 1.5 - current));
    if (bMax >= min) { const b = randInt(min, bMax); possible.push({ op:"suma", a:current, b, answer:current+b }); }
  }
  {
    const { min } = getDifficultyRange(diff);
    const bMax = Math.max(1, current - 1); const bMin = Math.min(min, bMax);
    if (bMax >= bMin && current > 0) { const b = randInt(bMin, bMax); possible.push({ op:"resta", a:current, b, answer:current-b }); }
  }
  if (current > 0 && current <= 50) {
    const { min } = getDifficultyRange(diff);
    const bMax = Math.min(9, Math.floor(200/current)); const bMin = Math.max(2, min);
    if (bMax >= bMin) { const b = randInt(bMin, bMax); possible.push({ op:"multiplicacion", a:current, b, answer:current*b }); }
  }
  if (current >= 4) {
    const { min } = getDifficultyRange(diff);
    const maxDiv = diff === "easy" ? 5 : 9; const divisors = [];
    for (let d = Math.max(2, min); d <= maxDiv; d++) { if (current % d === 0 && current/d >= 1) divisors.push(d); }
    if (divisors.length > 0) { const b = divisors[Math.floor(Math.random()*divisors.length)]; possible.push({ op:"division", a:current, b, answer:current/b }); }
  }
  if (possible.length === 0) return { op:"suma", a:current, b:1, answer:current+1 };
  return possible[Math.floor(Math.random() * possible.length)];
}

/* ── progress ────────────────────────────────────────────────── */
const DEFAULT_PROGRESS = {
  suma:{correct:0,errors:0}, resta:{correct:0,errors:0}, multiplicacion:{correct:0,errors:0}, division:{correct:0,errors:0},
  bestStreak:0, wordProblems:{correct:0,errors:0}, timedChallenge:{bestScore:0,bestAccuracy:0,totalPlayed:0},
  bestChain:0, findError:{correct:0,errors:0}, completeOp:{correct:0,errors:0}, totalPlayTimeSeconds:0, dailyActivity:[]
};

function loadProgress() {
  try {
    const saved = localStorage.getItem("mathblocks_progress");
    if (!saved) return { ...DEFAULT_PROGRESS };
    return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
  } catch { return { ...DEFAULT_PROGRESS }; }
}

function saveProgress(data) {
  try { localStorage.setItem("mathblocks_progress", JSON.stringify(data)); } catch(e) {}
}

function recordResult(op, isCorrect) {
  const progress = loadProgress();
  if (!progress[op]) progress[op] = { correct:0, errors:0 };
  progress[op][isCorrect ? "correct" : "errors"]++;
  const today = new Date().toISOString().slice(0,10);
  const activity = progress.dailyActivity || [];
  const idx = activity.findIndex(d => d.date === today);
  if (idx >= 0) activity[idx].exercises++; else activity.push({ date:today, exercises:1 });
  progress.dailyActivity = activity.slice(-7);
  saveProgress(progress);
  if (isCorrect) {
    window.App.sessionCorrect = (window.App.sessionCorrect || 0) + 1;
    checkLevelUpMilestone();
  }
}

function applyDifficulty(diff) {
  window.App.difficulty = diff;
  document.querySelectorAll(".diff-btn").forEach(b => b.classList.toggle("active", b.dataset.diff === diff));
}

function checkLevelUpMilestone() {
  const sc = window.App.sessionCorrect;
  const diff = window.App.difficulty;
  if (diff === "hard") return;
  if (sc >= 20) {
    window.App.sessionCorrect = 0;
    const next = diff === "easy" ? "medium" : "hard";
    applyDifficulty(next);
    launchConfetti();
    showToast(t("levelUp.autoMsg", { level: t("menu.difficulty." + next) }));
  } else if (sc === 10) {
    showLevelUpModal();
  }
}

function showLevelUpModal() {
  const modal = document.getElementById("level-up-modal");
  if (!modal) return;
  const next = window.App.difficulty === "easy" ? "medium" : "hard";
  const el = document.getElementById("lu-next-label");
  if (el) el.textContent = t("menu.difficulty." + next);
  document.getElementById("lu-title").textContent = t("levelUp.title", { n: 10 });
  document.getElementById("lu-suggestion").textContent = t("levelUp.suggestion");
  document.getElementById("lu-next-btn").textContent = t("levelUp.nextBtn", { level: t("menu.difficulty." + next) });
  document.getElementById("lu-stay-btn").textContent = t("levelUp.stayBtn");
  modal.classList.remove("hidden");
}

window.levelUpAccept = function() {
  const next = window.App.difficulty === "easy" ? "medium" : "hard";
  applyDifficulty(next);
  window.App.sessionCorrect = 0;
  document.getElementById("level-up-modal")?.classList.add("hidden");
  launchConfetti();
};

window.levelUpDecline = function() {
  window.App.sessionCorrect = 0;
  document.getElementById("level-up-modal")?.classList.add("hidden");
};

function recordBestStreak(streak) {
  const p = loadProgress();
  if (streak > (p.bestStreak || 0)) { p.bestStreak = streak; saveProgress(p); }
}

function recordBestChain(length) {
  const p = loadProgress();
  if (length > (p.bestChain || 0)) { p.bestChain = length; saveProgress(p); }
}

function recordTimedResult({ score, accuracy }) {
  const p = loadProgress();
  const tc = p.timedChallenge || { bestScore:0, bestAccuracy:0, totalPlayed:0 };
  if (score > tc.bestScore) tc.bestScore = score;
  if (accuracy > tc.bestAccuracy) tc.bestAccuracy = accuracy;
  tc.totalPlayed++; p.timedChallenge = tc; saveProgress(p);
}

function renderProgressScreen() {
  const prog = loadProgress();
  const name = window.App?.playerName || "Campeón";
  const el_pn = document.getElementById("prog-name"); if(el_pn) el_pn.textContent = name;
  const totalCorrect = (prog.suma?.correct||0)+(prog.resta?.correct||0)+(prog.multiplicacion?.correct||0)+(prog.division?.correct||0)+(prog.wordProblems?.correct||0)+(prog.findError?.correct||0)+(prog.completeOp?.correct||0);
  const el_tc = document.getElementById("prog-total-correct"); if(el_tc) el_tc.textContent = totalCorrect;
  const mins = Math.floor((prog.totalPlayTimeSeconds||0)/60);
  const el_t = document.getElementById("prog-time"); if(el_t) el_t.textContent = `${mins} ${t("progress.minutes")}`;
  const el_bs = document.getElementById("prog-best-streak"); if(el_bs) el_bs.textContent = prog.bestStreak||0;
  const el_bc = document.getElementById("prog-best-chain"); if(el_bc) el_bc.textContent = prog.bestChain||0;
  const el_bt = document.getElementById("prog-best-timer"); if(el_bt) el_bt.textContent = prog.timedChallenge?.bestScore||0;
  const ops = [
    {key:"suma",c:"suma-c",e:"suma-e",bar:"suma-bar",pct:"suma-pct"},
    {key:"resta",c:"resta-c",e:"resta-e",bar:"resta-bar",pct:"resta-pct"},
    {key:"multiplicacion",c:"multi-c",e:"multi-e",bar:"multi-bar",pct:"multi-pct"},
    {key:"division",c:"divi-c",e:"divi-e",bar:"divi-bar",pct:"divi-pct"}
  ];
  for (const op of ops) {
    const data = prog[op.key]||{correct:0,errors:0};
    const total = data.correct + data.errors;
    const pct = total > 0 ? Math.round((data.correct/total)*100) : 0;
    const c=document.getElementById(`prog-${op.c}`); if(c) c.textContent=data.correct;
    const e=document.getElementById(`prog-${op.e}`); if(e) e.textContent=data.errors;
    const b=document.getElementById(`prog-${op.bar}`); if(b) b.style.width=pct+"%";
    const p=document.getElementById(`prog-${op.pct}`); if(p) p.textContent=pct;
  }
  renderDailyChart(prog.dailyActivity||[]);
}

function renderDailyChart(activity) {
  const container = document.getElementById("daily-chart");
  if (!container) return;
  container.innerHTML = "";
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate()-i);
    const key = d.toISOString().slice(0,10);
    const found = activity.find(a => a.date === key);
    days.push({ date:key, exercises:found?.exercises||0, label:d.toLocaleDateString(undefined,{weekday:"short"}) });
  }
  const maxEx = Math.max(...days.map(d=>d.exercises), 1);
  days.forEach(day => {
    const col = document.createElement("div"); col.className = "chart-col";
    const bar = document.createElement("div"); bar.className = "chart-bar";
    const pct = Math.round((day.exercises/maxEx)*100);
    bar.style.height = `${Math.max(pct, day.exercises>0?4:0)}%`;
    bar.style.background = "#7c3aed"; bar.title = `${day.exercises} ejercicios`;
    const lbl = document.createElement("div"); lbl.className = "chart-label"; lbl.textContent = day.label;
    col.appendChild(bar); col.appendChild(lbl); container.appendChild(col);
  });
}

function resetProgress() {
  if (confirm(t("progress.resetConfirm"))) {
    saveProgress({ ...DEFAULT_PROGRESS }); renderProgressScreen(); showToast(t("progress.resetDone"));
  }
}

/* ── visualization ───────────────────────────────────────────── */
function renderVisualization(el, question, op, difficulty, visualization) {
  el.innerHTML = "";
  el.style.flexDirection = ""; el.style.flexWrap = ""; el.style.gap = ""; el.style.alignItems = "";
  const { a, b, answer } = question;
  switch (visualization) {
    case "blocks":
      if (op === "multiplicacion") renderMultiGrid(el, a, b);
      else if (op === "division" && difficulty === "easy") renderDivisionGrid(el, a, b, answer);
      else renderCircles(el, a, b, op);
      break;
    case "decomp": renderDecomp(el, a, b, op); break;
    case "numbers": renderNumbers(el, a, b, op); break;
  }
}

function renderCircles(el, a, b, op) {
  el.style.flexDirection="row"; el.style.flexWrap="wrap"; el.style.gap="12px"; el.style.alignItems="center";
  const colA=getOpColor(op,"a"); const colB=getOpColor(op,"b");
  const gA=document.createElement("div"); gA.className="circle-group";
  for(let i=0;i<a;i++) gA.appendChild(makeCircle(colA,i*40,i+1));
  const opEl=document.createElement("div"); opEl.className="vis-operator";
  const symbols={suma:"+",resta:"−",multiplicacion:"×",division:"÷"};
  opEl.textContent=symbols[op]||"+";
  const gB=document.createElement("div"); gB.className="circle-group";
  if(op==="resta") { for(let i=0;i<b;i++){const c=makeCircle(colB,(a+i)*40);c.textContent="✕";gB.appendChild(c);} }
  else { for(let i=0;i<b;i++) gB.appendChild(makeCircle(colB,(a+i)*40,i+1)); }
  el.appendChild(gA); el.appendChild(opEl); el.appendChild(gB);
  const tip=document.createElement("div");
  tip.style.cssText="width:100%;text-align:center;font-size:0.75rem;color:#9ca3af;font-weight:700;margin-top:4px;";
  tip.textContent=t("exercise.tipCircles"); el.appendChild(tip);
}

function renderMultiGrid(el, a, b) {
  el.style.flexDirection="column"; el.style.gap="6px"; el.style.alignItems="center";
  for(let row=0;row<a;row++){
    const rowEl=document.createElement("div"); rowEl.className="circle-group"; rowEl.style.gap="6px";
    for(let col=0;col<b;col++) rowEl.appendChild(makeCircle("#3b82f6",(row*b+col)*40));
    el.appendChild(rowEl);
  }
  const label=document.createElement("div");
  label.style.cssText="font-size:0.75rem;color:#9ca3af;font-weight:700;margin-top:6px;";
  label.textContent=t("exercise.rows",{a,b}); el.appendChild(label);
}

function renderDivisionGrid(el, a, b, quotient) {
  el.style.flexDirection="column"; el.style.gap="8px"; el.style.alignItems="center";
  const colors=["#a855f7","#22c55e","#f97316","#3b82f6","#ef4444","#eab308"];
  for(let group=0;group<b;group++){
    const wrapper=document.createElement("div"); wrapper.style.cssText="display:flex;align-items:center;gap:8px;";
    const badge=document.createElement("div");
    badge.style.cssText=`width:28px;height:28px;border-radius:50%;background:${colors[group%colors.length]};display:flex;align-items:center;justify-content:center;font-family:'Fredoka One',cursive;font-size:0.9rem;color:white;flex-shrink:0;box-shadow:0 2px 0 rgba(0,0,0,0.2);`;
    badge.textContent=group+1;
    const rowEl=document.createElement("div"); rowEl.className="circle-group"; rowEl.style.gap="5px";
    for(let i=0;i<quotient;i++) rowEl.appendChild(makeCircle(colors[group%colors.length],(group*quotient+i)*40));
    wrapper.appendChild(badge); wrapper.appendChild(rowEl); el.appendChild(wrapper);
  }
  const label=document.createElement("div");
  label.style.cssText="font-size:0.75rem;color:#9ca3af;font-weight:700;margin-top:4px;";
  label.textContent=t("exercise.groups",{a,b}); el.appendChild(label);
}

function renderDecomp(el, a, b, op) {
  el.style.flexDirection="column"; el.style.gap="8px"; el.style.alignItems="center";
  const dA=decompose(a); const dB=decompose(b);
  const sym={suma:"+",resta:"−",multiplicacion:"×",division:"÷"}[op]||"+";
  const area=document.createElement("div"); area.className="decomp-area";
  area.appendChild(buildDecompRow(dA));
  const opEl=document.createElement("div"); opEl.className="decomp-op"; opEl.textContent=sym; area.appendChild(opEl);
  area.appendChild(buildDecompRow(dB,true));
  const eqEl=document.createElement("div"); eqEl.className="decomp-op"; eqEl.textContent="= ?"; area.appendChild(eqEl);
  el.appendChild(area);
}

function buildDecompRow(decomposed, isB=false) {
  const row=document.createElement("div"); row.className="decomp-row";
  const colors={hundreds:"#6366f1",tens:"#3b82f6",units:isB?"#f97316":"#22c55e"};
  const labels={hundreds:t("feedback.hundreds"),tens:t("feedback.tens"),units:t("feedback.units")};
  if(decomposed.hundreds){addDecompBlock(row,decomposed.hundreds,colors.hundreds,labels.hundreds);row.appendChild(makeDecompOp("+"));}
  if(decomposed.tens){addDecompBlock(row,decomposed.tens,colors.tens,labels.tens);row.appendChild(makeDecompOp("+"));}
  addDecompBlock(row,decomposed.units,colors.units,labels.units);
  return row;
}

function addDecompBlock(parent, val, color, label) {
  const wrap=document.createElement("div"); wrap.style.textAlign="center";
  const block=document.createElement("div"); block.className="decomp-block"; block.style.background=color; block.textContent=val;
  const lbl=document.createElement("div"); lbl.className="decomp-label"; lbl.textContent=label;
  wrap.appendChild(block); wrap.appendChild(lbl); parent.appendChild(wrap);
}

function makeDecompOp(sym) { const el=document.createElement("div"); el.className="decomp-op"; el.textContent=sym; return el; }

function renderNumbers(el, a, b, op) {
  el.style.flexDirection="row"; el.style.gap="16px"; el.style.alignItems="center";
  const syms={suma:"+",resta:"−",multiplicacion:"×",division:"÷"};
  const cols={suma:"#22c55e",resta:"#f97316",multiplicacion:"#3b82f6",division:"#a855f7"};
  const makeNum=(val,color)=>{const d=document.createElement("div");d.style.cssText=`font-family:'Fredoka One',cursive;font-size:3rem;color:${color};line-height:1;`;d.textContent=val;return d;};
  el.appendChild(makeNum(a,cols[op]||"#22c55e")); el.appendChild(makeNum(syms[op]||"+","#9ca3af"));
  el.appendChild(makeNum(b,"#6366f1")); el.appendChild(makeNum("=","#9ca3af")); el.appendChild(makeNum("?","#f59e0b"));
}

function animateIntroSumaResta(el, countA, countB, op, colorA, colorB) {
  el.style.flexDirection="row"; el.style.flexWrap="wrap"; el.style.gap="8px"; el.style.alignItems="center";
  const gA=document.createElement("div"); gA.className="circle-group";
  const gB=document.createElement("div"); gB.className="circle-group";
  for(let i=0;i<countA;i++) gA.appendChild(makeCircle(colorA,200+i*80,i+1));
  for(let i=0;i<countB;i++) gB.appendChild(makeCircle(colorB,200+countA*80+i*80,i+1));
  const opEl=document.createElement("div"); opEl.className="vis-operator"; opEl.textContent=op;
  const eqEl=document.createElement("div"); eqEl.className="vis-operator"; eqEl.textContent="=";
  const resEl=document.createElement("div"); resEl.style.cssText="font-family:'Fredoka One',cursive;font-size:2rem;color:#f59e0b;";
  const res=op==="+"?countA+countB:countA-countB;
  setTimeout(()=>resEl.textContent=res,1200);
  el.append(gA,opEl,gB,eqEl,resEl);
}

function animateIntroMulti(el, a, b) {
  el.style.flexDirection="column"; el.style.gap="6px"; el.style.alignItems="center";
  for(let row=0;row<b;row++){const rowEl=document.createElement("div");rowEl.className="circle-group";for(let col=0;col<a;col++) rowEl.appendChild(makeCircle("#3b82f6",(row*a+col)*60,col+1));el.appendChild(rowEl);}
  const lbl=document.createElement("div"); lbl.style.cssText="font-family:'Fredoka One',cursive;font-size:1.2rem;color:#6b7280;margin-top:4px;"; lbl.textContent=`${a} × ${b} = ${a*b}`; el.appendChild(lbl);
}

function animateIntroDivision(el, total, divisor) {
  el.style.flexDirection="column"; el.style.gap="8px"; el.style.alignItems="center";
  const colors=["#22c55e","#3b82f6","#f97316"]; const per=total/divisor;
  for(let g=0;g<divisor;g++){const row=document.createElement("div");row.className="circle-group";for(let i=0;i<per;i++) row.appendChild(makeCircle(colors[g%3],(g*per+i)*60,i+1));el.appendChild(row);}
  const lbl=document.createElement("div"); lbl.style.cssText="font-family:'Fredoka One',cursive;font-size:1.2rem;color:#6b7280;margin-top:4px;"; lbl.textContent=`${total} ÷ ${divisor} = ${per}`; el.appendChild(lbl);
}

/* ── exercise ────────────────────────────────────────────────── */
const INTRO_CONFIG = {
  suma:           { emoji:"➕", colorA:"#22c55e", colorB:"#3b82f6", introA:3, introB:2, introOp:"+" },
  resta:          { emoji:"➖", colorA:"#f97316", colorB:"#ef4444", introA:5, introB:2, introOp:"−" },
  multiplicacion: { emoji:"✖️" },
  division:       { emoji:"➗" }
};

function getVisRules(op, diff) {
  const show = { blocks:true, decomp:true, numbers:true };
  if (op === "suma" && diff === "easy") { show.decomp = show.numbers = false; }
  else if ((op === "suma" || op === "resta") && diff !== "easy") { show.blocks = false; }
  else if (op === "multiplicacion") { show.decomp = false; if(diff !== "easy") show.blocks = false; }
  return show;
}

function applyVisRules() {
  const op=window.App.currentOp; const diff=window.App.difficulty;
  const show=getVisRules(op,diff);
  document.querySelector("[data-vis='blocks']")?.classList.toggle("hidden",!show.blocks);
  document.querySelector("[data-vis='decomp']")?.classList.toggle("hidden",!show.decomp);
  document.querySelector("[data-vis='numbers']")?.classList.toggle("hidden",!show.numbers);
  const activeBtn=document.querySelector(".vis-btn.active");
  const activeVis=activeBtn?.dataset.vis;
  if(!show[activeVis]){
    const fallback=Object.keys(show).find(k=>show[k]);
    window.App.visualization=fallback;
    document.querySelectorAll(".vis-btn").forEach(b=>b.classList.remove("active"));
    document.querySelector(`[data-vis="${fallback}"]`)?.classList.add("active");
  }
}

function startOperation(op) {
  window.App.currentOp=op; window.App.session={correct:0,errors:0,streak:0}; window.App.answered=false; window.App.sessionCorrect=0;
  // Sync diff-btn active state on intro screen
  document.querySelectorAll(".diff-btn").forEach(b=>b.classList.toggle("active",b.dataset.diff===window.App.difficulty));
  const cfg=INTRO_CONFIG[op];
  document.getElementById("intro-emoji").textContent=cfg?.emoji||"➕";
  document.getElementById("intro-title").textContent=t(`operations.${op}.name`);
  document.getElementById("intro-text").textContent=t(`operations.${op}.intro`);
  const animEl=document.getElementById("intro-animation"); animEl.innerHTML=""; animEl.style.flexDirection="";
  if(op==="suma"||op==="resta") animateIntroSumaResta(animEl,cfg.introA,cfg.introB,cfg.introOp,cfg.colorA,cfg.colorB);
  else if(op==="multiplicacion") animateIntroMulti(animEl,3,4);
  else animateIntroDivision(animEl,12,3);
  window.showScreen("screen-intro");
}

function startExercise() {
  const op=window.App.currentOp; const diff=window.App.difficulty;
  const header=document.querySelector("#screen-exercise .exercise-header");
  if(header) header.className=`exercise-header px-6 py-4 flex items-center justify-between header-${op}`;
  document.getElementById("op-label").textContent=`${INTRO_CONFIG[op]?.emoji||""} ${t(`operations.${op}.name`)}`;
  window.App.session={correct:0,errors:0,streak:0}; window.App.visualization="blocks";
  updateSessionScore();
  document.querySelectorAll(".vis-btn").forEach(b=>b.classList.remove("active"));
  document.querySelector("[data-vis='blocks']")?.classList.add("active");
  applyVisRules();
  window.showScreen("screen-exercise");
  nextQuestion();
}

function nextQuestion() {
  window.App.answered=false; window.App.question=generateQuestion(window.App.currentOp);
  document.getElementById("btn-next")?.classList.add("hidden");
  const feedback=document.getElementById("feedback-box");
  if(feedback) feedback.className="feedback-box hidden w-full max-w-sm text-center rounded-2xl p-4";
  const input=document.getElementById("answer-input");
  if(input){input.value="";input.className="answer-input";input.focus();}
  const hintEl=document.getElementById("hint-text"); if(hintEl) hintEl.textContent="";
  renderProblem(); renderVis();
  Voice.speakQuestion(window.App.currentOp,window.App.question.a,window.App.question.b,window.App.difficulty);
}

function renderProblem() {
  const{a,b}=window.App.question;
  const syms={suma:"+",resta:"−",multiplicacion:"×",division:"÷"};
  document.getElementById("problem-text").textContent=`${a}  ${syms[window.App.currentOp]}  ${b}  =  ?`;
}

function renderVis() {
  const el=document.getElementById("visual-area"); if(!el) return;
  renderVisualization(el,window.App.question,window.App.currentOp,window.App.difficulty,window.App.visualization);
}

function setVisualization(vis, btn) {
  if(btn.classList.contains("hidden")) return;
  window.App.visualization=vis;
  document.querySelectorAll(".vis-btn").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active"); renderVis();
}

function checkAnswer() {
  if(window.App.answered) return;
  const input=document.getElementById("answer-input");
  const val=parseInt(input.value,10);
  if(isNaN(val)){showToast(t("common.needNumber"));input.focus();return;}
  window.App.answered=true;
  val===window.App.question.answer ? handleCorrect(input) : handleWrong(input,val);
}

function handleCorrect(input) {
  document.getElementById("btn-next")?.classList.remove("hidden");
  window.App.session.correct++; window.App.session.streak++;
  recordResult(window.App.currentOp,true);
  input.className="answer-input correct";
  const msg=tRandom("feedback.correct",{name:window.App.playerName||"campeón"});
  showExFeedback(true,"🎉",msg,""); updateSessionScore(); launchConfetti();
}

function handleWrong(input, userAns) {
  document.getElementById("btn-next")?.classList.remove("hidden");
  window.App.session.errors++; window.App.session.streak=0;
  recordResult(window.App.currentOp,false);
  input.className="answer-input wrong";
  const hint=generateHint(userAns,window.App.question.answer);
  showExFeedback(false,"😅",tRandom("feedback.wrong"),hint); updateSessionScore();
}

function generateHint(userAns, correct) {
  if(correct<10){
    const diff=correct-userAns;
    if(diff>0) return t("feedback.hintMore",{n:Math.abs(diff)});
    if(diff<0) return t("feedback.hintLess",{n:Math.abs(diff)});
    return "";
  }
  const uStr=String(Math.abs(userAns)).padStart(3,"0"); const cStr=String(correct).padStart(3,"0");
  const labels=[t("feedback.hundreds"),t("feedback.tens"),t("feedback.units")];
  const parts=labels.map((lbl,i)=>uStr[i]!==cStr[i]?`<span class="hint-digit hint-wrong">${lbl} ✗</span>`:`<span class="hint-digit hint-ok">${lbl} ✓</span>`);
  return `${t("feedback.hintAnswer",{correct})} ${parts.join(" ")}`;
}

function showExFeedback(ok, emoji, text, hint) {
  const box=document.getElementById("feedback-box"); if(!box) return;
  box.className=`feedback-box ${ok?"correct-fb":"wrong-fb"} w-full max-w-sm text-center rounded-2xl p-4`;
  document.getElementById("feedback-emoji").textContent=emoji;
  document.getElementById("feedback-text").textContent=text;
  document.getElementById("feedback-hint").innerHTML=hint;
  const hintText=hint?hint.replace(/<[^>]*>/g,"").replace(/[✓✗]/g,"").trim():"";
  Voice.speak([text, hintText].filter(Boolean).join(". "));
}

function updateSessionScore() {
  document.getElementById("score-correct").textContent=window.App.session.correct;
  document.getElementById("score-errors").textContent=window.App.session.errors;
  const sd=document.getElementById("streak-display");
  if(window.App.session.streak>=3){sd?.classList.remove("hidden");document.getElementById("streak-count").textContent=window.App.session.streak;}
  else sd?.classList.add("hidden");
}

/* ── challenge ───────────────────────────────────────────────── */
function startChallenge() {
  window.App.challenge={errors:0,maxErrors:6,streak:0,bestStreak:0,totalScore:0,active:true};
  window.App.answered=false; window.App.sessionCorrect=0;
  document.getElementById("game-over-modal")?.classList.add("hidden");
  document.getElementById("ch-streak").textContent="0";
  document.getElementById("ch-errors").textContent="0";
  document.getElementById("ch-score").textContent="0";
  document.getElementById("ch-feedback").className="feedback-box hidden w-full max-w-sm text-center rounded-2xl p-4";
  window.showScreen("screen-challenge"); drawHangman(0); nextChallengeQuestion();
}

function restartChallenge() { startChallenge(); }

function nextChallengeQuestion() {
  window.App.answered=false;
  document.getElementById("ch-btn-next")?.classList.add("hidden");
  const{op,a,b,answer}=generateMixedQuestion(window.App.difficulty);
  window.App.currentOp=op; window.App.question={a,b,answer};
  const syms={suma:"+",resta:"−",multiplicacion:"×",division:"÷"};
  document.getElementById("ch-problem").textContent=`${a}  ${syms[op]}  ${b}  =  ?`;
  const input=document.getElementById("ch-answer-input");
  if(input){input.value="";input.className="answer-input";input.focus();}
  document.getElementById("ch-feedback").className="feedback-box hidden w-full max-w-sm text-center rounded-2xl p-4";
  updateLivesDisplay(); Voice.speakQuestion(op,a,b,window.App.difficulty);
}

function checkChallengeAnswer() {
  if(window.App.answered) return;
  const input=document.getElementById("ch-answer-input");
  const val=parseInt(input.value,10);
  if(isNaN(val)){showToast(t("common.needNumber"));input.focus();return;}
  window.App.answered=true;
  val===window.App.question.answer ? onChallengeCorrect(input) : onChallengeWrong(input);
}

function onChallengeCorrect(input) {
  const ch=window.App.challenge; ch.streak++; const pts=10+ch.streak*2; ch.totalScore+=pts;
  if(ch.streak>ch.bestStreak) ch.bestStreak=ch.streak;
  recordResult(window.App.currentOp,true);
  input.className="answer-input correct";
  document.getElementById("ch-streak").textContent=ch.streak;
  document.getElementById("ch-score").textContent=ch.totalScore;
  showChFeedback(true,"🎉",t("challenge.correct",{pts})); launchConfetti(); playBeep("correct");
  document.getElementById("ch-btn-next")?.classList.remove("hidden");
}

function onChallengeWrong(input) {
  const ch=window.App.challenge; ch.errors++; ch.streak=0;
  recordResult(window.App.currentOp,false);
  input.className="answer-input wrong";
  document.getElementById("ch-errors").textContent=ch.errors;
  document.getElementById("ch-streak").textContent="0";
  drawHangman(ch.errors); updateLivesDisplay(); playBeep("wrong");
  const answer=window.App.question.answer;
  showChFeedback(false,"😅",t("challenge.wrong",{answer})); Voice.speak(t("challenge.wrong",{answer}));
  if(ch.errors>=ch.maxErrors){
    ch.active=false; recordBestStreak(ch.bestStreak);
    setTimeout(()=>showGameOver(false),1200);
  } else {
    document.getElementById("ch-btn-next")?.classList.remove("hidden");
  }
}

function showChFeedback(ok,emoji,text){
  const box=document.getElementById("ch-feedback"); if(!box) return;
  document.getElementById("ch-feedback-emoji").textContent=emoji;
  document.getElementById("ch-feedback-text").textContent=text;
  box.className=`feedback-box ${ok?"correct-fb":"wrong-fb"} w-full max-w-sm text-center rounded-2xl p-4`;
  Voice.speak(text);
}

function updateLivesDisplay(){
  const el=document.getElementById("ch-lives-display"); if(!el) return;
  const remaining=window.App.challenge.maxErrors-window.App.challenge.errors;
  el.innerHTML=Array.from({length:window.App.challenge.maxErrors},(_,i)=>`<span>${i<remaining?"💚":"🖤"}</span>`).join("");
}

function showGameOver(isWin){
  const modal=document.getElementById("game-over-modal"); if(!modal) return;
  const name=window.App.playerName||"campeón";
  document.getElementById("go-emoji").textContent=isWin?"🏆":"😔";
  document.getElementById("go-title").textContent=isWin?t("challenge.winTitle"):t("challenge.gameOverTitle");
  document.getElementById("go-text").textContent=isWin?t("challenge.winText",{name}):t("challenge.gameOverText",{name});
  document.getElementById("go-streak").textContent=window.App.challenge.bestStreak;
  modal.classList.remove("hidden"); Voice.speak(t("voice.gameOver",{n:window.App.challenge.bestStreak}));
}

function drawHangman(step){
  const canvas=document.getElementById("hangman-canvas"); if(!canvas) return;
  const ctx=canvas.getContext("2d"); ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle="#374151"; ctx.lineWidth=4; ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(10,190);ctx.lineTo(150,190);ctx.stroke();
  ctx.beginPath();ctx.moveTo(40,190);ctx.lineTo(40,20);ctx.stroke();
  ctx.beginPath();ctx.moveTo(40,20);ctx.lineTo(110,20);ctx.stroke();
  if(step>=1){ctx.beginPath();ctx.moveTo(110,20);ctx.lineTo(110,45);ctx.stroke();}
  if(step>=2){ctx.fillStyle="#ef4444";roundRect(ctx,90,45,40,40,8);ctx.fill();ctx.strokeStyle="#b91c1c";ctx.lineWidth=2;roundRect(ctx,90,45,40,40,8);ctx.stroke();ctx.fillStyle="white";ctx.beginPath();ctx.arc(103,62,5,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(117,62,5,0,Math.PI*2);ctx.fill();ctx.fillStyle="#1f2937";ctx.beginPath();ctx.arc(104,63,2.5,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(118,63,2.5,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#374151";ctx.lineWidth=4;}
  if(step>=3){ctx.fillStyle="#3b82f6";roundRect(ctx,95,85,30,45,6);ctx.fill();ctx.strokeStyle="#1d4ed8";ctx.lineWidth=2;roundRect(ctx,95,85,30,45,6);ctx.stroke();ctx.strokeStyle="#374151";ctx.lineWidth=4;}
  if(step>=4){ctx.beginPath();ctx.moveTo(95,95);ctx.lineTo(70,115);ctx.stroke();ctx.fillStyle="#fef3c7";ctx.beginPath();ctx.arc(67,117,6,0,Math.PI*2);ctx.fill();}
  if(step>=5){ctx.beginPath();ctx.moveTo(125,95);ctx.lineTo(148,115);ctx.stroke();ctx.fillStyle="#fef3c7";ctx.beginPath();ctx.arc(151,117,6,0,Math.PI*2);ctx.fill();}
  if(step>=6){ctx.strokeStyle="#374151";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(105,130);ctx.lineTo(85,165);ctx.stroke();ctx.beginPath();ctx.moveTo(115,130);ctx.lineTo(135,165);ctx.stroke();ctx.fillStyle="#1f2937";ctx.beginPath();ctx.ellipse(82,168,10,5,-0.3,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(138,168,10,5,0.3,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#374151";ctx.lineWidth=2;ctx.beginPath();ctx.arc(110,76,6,0,Math.PI);ctx.stroke();}
}

/* ── word-problems ───────────────────────────────────────────── */
const WP_TEMPLATES = {
  "es-MX": {
    suma:["  {name} tiene {a} {item} y le dan {b} más. ¿Cuántas {item} tiene ahora?","En una canasta hay {a} {item} y se agregan {b} más. ¿Cuántas hay en total?","{name} tiene {a} {item} rojas y {b} {item} azules. ¿Cuántas {item} tiene en total?","En el salón hay {a} niños y llegan {b} más. ¿Cuántos niños hay ahora?"],
    resta:["{name} tiene {a} {item} y regala {b}. ¿Cuántas le quedan?","Hay {a} {item} en un árbol y se caen {b}. ¿Cuántas quedan?","{name} tiene {a} estampas y pierde {b}. ¿Cuántas estampas tiene ahora?","De {a} globos se revientan {b}. ¿Cuántos quedan?"],
    multiplicacion:["{name} tiene {a} bolsas con {b} {item} cada una. ¿Cuántas {item} tiene en total?","Hay {a} filas de sillas y cada fila tiene {b} sillas. ¿Cuántas sillas hay?","Cada {item} cuesta {b} pesos y {name} compra {a}. ¿Cuánto paga?"],
    division:["{name} tiene {a} {item} y las quiere repartir entre {b} amigos. ¿Cuántas le tocan a cada uno?","Hay {a} {item} y se quieren poner {b} en cada bolsa. ¿Cuántas bolsas se necesitan?","Si {a} niños se dividen en equipos de {b}, ¿cuántos equipos se forman?"]
  },
  "en-US": {
    suma:["{name} has {a} {item} and gets {b} more. How many {item} does {name} have now?","There are {a} {item} in a basket and {b} more are added. How many are there in total?","{name} has {a} red {item} and {b} blue {item}. How many {item} in total?","There are {a} kids in class and {b} more arrive. How many kids are there now?"],
    resta:["{name} has {a} {item} and gives away {b}. How many are left?","There are {a} {item} on a tree and {b} fall off. How many are left?","{name} has {a} stickers and loses {b}. How many stickers does {name} have now?","Out of {a} balloons, {b} pop. How many are left?"],
    multiplicacion:["{name} has {a} bags with {b} {item} each. How many {item} in total?","There are {a} rows of chairs with {b} chairs each. How many chairs are there?","Each {item} costs {b} dollars and {name} buys {a}. How much does {name} pay?"],
    division:["{name} has {a} {item} and wants to share equally among {b} friends. How many does each get?","There are {a} {item} to put {b} in each bag. How many bags are needed?","If {a} kids split into groups of {b}, how many groups are there?"]
  }
};
const WP_ITEMS={"es-MX":["manzanas","naranjas","galletas","caramelos","lápices","libros","pelotas","estampas"],"en-US":["apples","oranges","cookies","candies","pencils","books","balls","stickers"]};
const WP_NAMES={"es-MX":["Jorge","María","Carlos","Sofía","Diego","Valentina"],"en-US":["James","Emma","Lucas","Sophia","Ethan","Olivia"]};

let wpState={op:"suma",a:0,b:0,answer:0,template:"",mode:"full"};

function startWordProblems(){
  window.App.sessionCorrect=0;
  document.getElementById("wp-mode-result")?.classList.remove("active");
  document.getElementById("wp-mode-full")?.classList.add("active");
  wpState.mode="full"; showFullOpInputs(true);
  window.showScreen("screen-word-problems"); nextWordProblem();
}

function nextWordProblem(){
  const ops=["suma","resta","multiplicacion","division"];
  const op=ops[Math.floor(Math.random()*ops.length)];
  const q=generateQuestion(op,window.App.difficulty);
  wpState.op=op; wpState.a=q.a; wpState.b=q.b; wpState.answer=q.answer;
  const lang=window.App?.language||"es-MX";
  const pool=WP_TEMPLATES[lang]?.[op]||WP_TEMPLATES["es-MX"][op];
  const tmpl=pool[Math.floor(Math.random()*pool.length)];
  const items=WP_ITEMS[lang]; const names=WP_NAMES[lang];
  const namePl=window.App?.playerName||names[0];
  const name=Math.random()<0.4?namePl:names[Math.floor(Math.random()*names.length)];
  const item=items[Math.floor(Math.random()*items.length)];
  const sentence=tmpl.replace(/{name}/g,name).replace(/{a}/g,q.a).replace(/{b}/g,q.b).replace(/{item}/g,item);
  wpState.template=sentence;
  document.getElementById("wp-problem-text").textContent=sentence;
  document.getElementById("wp-answer-input").value="";
  document.getElementById("wp-answer-input").className="answer-input";
  document.getElementById("wp-feedback").className="feedback-box hidden w-full max-w-sm text-center rounded-2xl p-4";
  document.getElementById("wp-btn-next")?.classList.add("hidden");
  ["wp-input-a","wp-input-b","wp-input-result"].forEach(id=>{const el=document.getElementById(id);if(el){el.value="";el.className="answer-input";}});
  const selOp=document.getElementById("wp-select-op"); if(selOp) selOp.value="";
  Voice.speak(sentence);
}

function wpListenAgain(){ Voice.speak(wpState.template); }
function setWpMode(mode,btn){ wpState.mode=mode; document.querySelectorAll(".wp-mode-btn").forEach(b=>b.classList.remove("active")); btn.classList.add("active"); showFullOpInputs(mode==="full"); }
function showFullOpInputs(show){ const el=document.getElementById("wp-full-op-area"); if(el) el.classList.toggle("hidden",!show); const simple=document.getElementById("wp-simple-area"); if(simple) simple.classList.toggle("hidden",show); }

function checkWordProblem(){ wpState.mode==="result"?checkSimpleMode():checkFullMode(); }

function checkSimpleMode(){
  const input=document.getElementById("wp-answer-input");
  const val=parseInt(input.value,10);
  if(isNaN(val)){showToast(t("common.needNumber"));return;}
  const ok=val===wpState.answer;
  input.className=`answer-input ${ok?"correct":"wrong"}`;
  recordResult(wpState.op,ok);
  document.getElementById("wp-btn-next")?.classList.remove("hidden");
  if(ok){launchConfetti();playBeep("correct");showWpFeedback(true,"🎉",tRandom("feedback.correct",{name:window.App.playerName||""}),"");}
  else{playBeep("wrong");showWpFeedback(false,"😅",tRandom("feedback.wrong"),`✏️ ${t("feedback.hintAnswer",{correct:wpState.answer})}`);}
}

function checkFullMode(){
  const inputA=document.getElementById("wp-input-a"); const selOp=document.getElementById("wp-select-op");
  const inputB=document.getElementById("wp-input-b"); const inputRes=document.getElementById("wp-input-result");
  const userA=parseInt(inputA?.value,10); const userOp=selOp?.value;
  const userB=parseInt(inputB?.value,10); const userRes=parseInt(inputRes?.value,10);
  if([userA,userB,userRes].some(isNaN)||!userOp){showToast(t("common.needNumber"));return;}
  const isCommutative=wpState.op==="suma"||wpState.op==="multiplicacion";
  const numsOk=(userA===wpState.a&&userB===wpState.b)||(isCommutative&&userA===wpState.b&&userB===wpState.a);
  if(!numsOk){inputA.className="answer-input wrong";inputB.className="answer-input wrong";}
  else{inputA.className="answer-input correct";inputB.className="answer-input correct";}
  if(userOp!==wpState.op) selOp.style.borderColor="#ef4444"; else selOp.style.borderColor="#22c55e";
  if(userRes!==wpState.answer) inputRes.className="answer-input wrong"; else inputRes.className="answer-input correct";
  const ok=numsOk&&userOp===wpState.op&&userRes===wpState.answer;
  recordResult(wpState.op,ok);
  document.getElementById("wp-btn-next")?.classList.remove("hidden");
  if(ok){launchConfetti();playBeep("correct");showWpFeedback(true,"🎉",tRandom("feedback.correct",{name:window.App.playerName||""}),"");}
  else{playBeep("wrong");showWpFeedback(false,"😅",tRandom("feedback.wrong"),t("feedback.hintAnswer",{correct:wpState.answer}));}
}

function showWpFeedback(ok,emoji,text,hint){
  const box=document.getElementById("wp-feedback"); if(!box) return;
  box.className=`feedback-box ${ok?"correct-fb":"wrong-fb"} w-full max-w-sm text-center rounded-2xl p-4`;
  document.getElementById("wp-feedback-emoji").textContent=emoji;
  document.getElementById("wp-feedback-text").textContent=text;
  document.getElementById("wp-feedback-hint").innerHTML=hint;
  const hintText=hint?hint.replace(/<[^>]*>/g,"").trim():"";
  Voice.speak([text, hintText].filter(Boolean).join(". "));
}

/* ── timed-mode ──────────────────────────────────────────────── */
let DURATION=60; // default 1 minute (changeable via setTimedDuration)
let tmState={op:null,timeLeft:DURATION,timerInterval:null,correct:0,errors:0,streak:0,bestStreak:0,startTs:0};

function setTimedDuration(secs,btn){
  DURATION=secs;
  document.querySelectorAll(".tm-time-btn").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
}

function startTimedMode(){
  window.App.sessionCorrect=0;
  document.getElementById("timed-setup").classList.remove("hidden");
  document.getElementById("timed-game").classList.add("hidden");
  document.getElementById("timed-results").classList.add("hidden");
  window.showScreen("screen-timed");
}

function beginTimedGame(){
  tmState={op:document.getElementById("tm-op-select")?.value||null,timeLeft:DURATION,timerInterval:null,correct:0,errors:0,streak:0,bestStreak:0,startTs:Date.now()};
  document.getElementById("timed-setup").classList.add("hidden");
  document.getElementById("timed-results").classList.add("hidden");
  document.getElementById("timed-game").classList.remove("hidden");
  runCountdown(()=>{tmState.timerInterval=setInterval(tick,1000);nextTimedQuestion();});
}

function runCountdown(cb){
  const overlay=document.getElementById("tm-countdown-overlay"); const num=document.getElementById("tm-countdown-num");
  if(!overlay||!num){cb();return;}
  const arr=translations[window.App?.language||"es-MX"]?.timer?.countdown;
  const labels=Array.isArray(arr)?arr:["3","2","1","¡YA!"];
  overlay.classList.remove("hidden"); let i=0; Voice.speak(labels.slice(0,3).join(", "));
  const iv=setInterval(()=>{
    num.textContent=labels[i]; num.classList.remove("countdown-pop"); void num.offsetWidth; num.classList.add("countdown-pop");
    i++; if(i>=labels.length){clearInterval(iv);overlay.classList.add("hidden");cb();}
  },800);
}

function tick(){ tmState.timeLeft--; updateTimerDisplay(); if(tmState.timeLeft<=0) endTimedGame(); }

function updateTimerDisplay(){
  const el=document.getElementById("tm-timer"); if(el) el.textContent=formatTime(tmState.timeLeft);
  const pct=tmState.timeLeft/DURATION;
  const bar=document.getElementById("tm-progress-ring");
  if(bar){const r=54;const circ=2*Math.PI*r;bar.style.strokeDasharray=circ;bar.style.strokeDashoffset=circ*(1-pct);bar.style.stroke=pct>0.33?"#22c55e":pct>0.1?"#f59e0b":"#ef4444";}
  document.getElementById("tm-score").textContent=tmState.correct;
  document.getElementById("tm-streak").textContent=tmState.bestStreak;
}

function nextTimedQuestion(){
  const op=tmState.op&&tmState.op!=="all"?tmState.op:randomOp();
  window.App.currentOp=op; window.App.question=generateQuestion(op,window.App.difficulty);
  const syms={suma:"+",resta:"−",multiplicacion:"×",division:"÷"};
  document.getElementById("tm-problem").textContent=`${window.App.question.a}  ${syms[op]}  ${window.App.question.b}  =  ?`;
  const input=document.getElementById("tm-input"); if(input){input.value="";input.className="answer-input";input.focus();}
  const fb=document.getElementById("tm-feedback"); if(fb) fb.classList.add("hidden");
  Voice.speakQuestion(op,window.App.question.a,window.App.question.b,window.App.difficulty);
}

function checkTimedAnswer(){
  const input=document.getElementById("tm-input"); const val=parseInt(input?.value,10); if(isNaN(val)) return;
  const ok=val===window.App.question.answer;
  if(ok){tmState.correct++;tmState.streak++;if(tmState.streak>tmState.bestStreak)tmState.bestStreak=tmState.streak;recordResult(window.App.currentOp,true);input.className="answer-input correct";playBeep("correct");setTimeout(nextTimedQuestion,300);}
  else{tmState.errors++;tmState.streak=0;recordResult(window.App.currentOp,false);input.className="answer-input wrong";playBeep("wrong");const fb=document.getElementById("tm-feedback");if(fb){fb.textContent=`= ${window.App.question.answer}`;fb.classList.remove("hidden");}setTimeout(nextTimedQuestion,800);}
  updateTimerDisplay();
}

function endTimedGame(){
  clearInterval(tmState.timerInterval);
  const total=tmState.correct+tmState.errors; const accuracy=total>0?Math.round((tmState.correct/total)*100):0;
  const opsPerMin=Math.round(tmState.correct/(DURATION/60)*10)/10;
  const prev=loadProgress().timedChallenge||{bestScore:0};
  const isRecord=tmState.correct>prev.bestScore;
  recordTimedResult({score:tmState.correct,accuracy});
  document.getElementById("timed-game").classList.add("hidden");
  document.getElementById("timed-results").classList.remove("hidden");
  document.getElementById("tm-res-correct").textContent=tmState.correct;
  document.getElementById("tm-res-errors").textContent=tmState.errors;
  document.getElementById("tm-res-accuracy").textContent=accuracy+"%";
  document.getElementById("tm-res-streak").textContent=tmState.bestStreak;
  document.getElementById("tm-res-opspm").textContent=opsPerMin;
  const recEl=document.getElementById("tm-res-record");
  if(recEl){recEl.textContent=isRecord?t("timer.results.record"):`${t("timer.results.prevRecord")} ${prev.bestScore}`;recEl.className=isRecord?"record-badge new-record":"record-badge";}
  if(isRecord) launchConfetti(40);
  Voice.speak(t("voice.timerEnd",{n:tmState.correct}));
}

function restartTimedMode(){ startTimedMode(); }

/* ── chain-mode ──────────────────────────────────────────────── */
let chainState={current:0,length:0,links:[],active:false};

function startChainMode(){
  window.App.sessionCorrect=0;
  const{min,max}=getDifficultyRange(window.App?.difficulty||"easy");
  chainState={current:Math.floor(Math.random()*(max-min+1))+min,length:0,links:[],active:true};
  document.getElementById("chain-track").innerHTML="";
  document.getElementById("chain-feedback").className="feedback-box hidden w-full max-w-sm text-center rounded-2xl p-4";
  document.getElementById("chain-length").textContent=t("chain.length",{n:0});
  document.getElementById("chain-game-over").classList.add("hidden");
  document.getElementById("chain-input-area").classList.remove("hidden");
  window.showScreen("screen-chain"); renderChainStart(); nextChainLink();
}

function renderChainStart(){
  const track=document.getElementById("chain-track"); if(!track) return;
  const badge=document.createElement("div"); badge.className="chain-start-badge"; badge.textContent=chainState.current; track.appendChild(badge);
}

function nextChainLink(){
  document.getElementById("chain-btn-next")?.classList.add("hidden");
  const link=generateChainLink(chainState.current,window.App.difficulty); chainState._pending=link;
  const syms={suma:"+",resta:"−",multiplicacion:"×",division:"÷"};
  document.getElementById("chain-problem").textContent=`${link.a}  ${syms[link.op]}  ${link.b}  =  ?`;
  const input=document.getElementById("chain-input"); if(input){input.value="";input.className="answer-input";input.focus();}
  document.getElementById("chain-feedback").className="feedback-box hidden w-full max-w-sm text-center rounded-2xl p-4";
  Voice.speakQuestion(link.op,link.a,link.b,window.App.difficulty);
}

function checkChainAnswer(){
  const input=document.getElementById("chain-input"); const val=parseInt(input?.value,10);
  if(isNaN(val)){showToast(t("common.needNumber"));return;}
  const link=chainState._pending; const ok=val===link.answer;
  if(ok){
    chainState.length++; chainState.current=link.answer; chainState.links.push(link);
    input.className="answer-input correct"; addChainLink(link);
    document.getElementById("chain-length").textContent=t("chain.length",{n:chainState.length});
    showChainFeedback(true,"🔗","+1"); launchConfetti(15); playBeep("correct");
    recordResult(window.App.currentOp||"suma",true);
    document.getElementById("chain-btn-next")?.classList.remove("hidden");
  } else {
    chainState.active=false; recordBestChain(chainState.length);
    input.className="answer-input wrong"; playBeep("wrong");
    showChainFeedback(false,"💥",t("chain.wasCorrect",{answer:link.answer})); breakChain();
    setTimeout(()=>showChainGameOver(),1200);
  }
}

function addChainLink(link){
  const track=document.getElementById("chain-track"); if(!track) return;
  const syms={suma:"+",resta:"−",multiplicacion:"×",division:"÷"};
  const colors={suma:"#22c55e",resta:"#f97316",multiplicacion:"#3b82f6",division:"#a855f7"};
  const linkEl=document.createElement("div"); linkEl.className="chain-link";
  linkEl.innerHTML=`<span class="chain-arrow">→</span><span class="chain-op-badge" style="background:${colors[link.op]}">${syms[link.op]}${link.b}</span><span class="chain-result">${link.answer}</span>`;
  track.appendChild(linkEl); track.scrollLeft=track.scrollWidth;
}

function breakChain(){
  const track=document.getElementById("chain-track"); if(!track) return;
  const broken=document.createElement("div"); broken.className="chain-broken"; broken.textContent="💥";
  track.appendChild(broken); track.scrollLeft=track.scrollWidth;
}

function showChainGameOver(){
  document.getElementById("chain-input-area").classList.add("hidden");
  const go=document.getElementById("chain-game-over"); if(!go) return;
  go.classList.remove("hidden");
  const prog=loadProgress(); const best=prog.bestChain||0;
  document.getElementById("chain-go-length").textContent=t("chain.chainOf",{n:chainState.length});
  document.getElementById("chain-go-best").textContent=t("chain.best",{n:best});
  Voice.speak(t("voice.chainBroke",{n:chainState.length}));
}

function showChainFeedback(ok,emoji,text){
  const box=document.getElementById("chain-feedback"); if(!box) return;
  box.className=`feedback-box ${ok?"correct-fb":"wrong-fb"} w-full max-w-sm text-center rounded-2xl p-4`;
  document.getElementById("chain-feedback-emoji").textContent=emoji;
  document.getElementById("chain-feedback-text").textContent=text;
  Voice.speak(text);
}

function restartChainMode(){ startChainMode(); }

/* ── find-error ──────────────────────────────────────────────── */
let feState={correct:0,errors:0,question:null};

function startFindError(){
  window.App.sessionCorrect=0;
  feState={correct:0,errors:0,question:null};
  document.getElementById("fe-score-correct").textContent="0";
  document.getElementById("fe-score-errors").textContent="0";
  document.getElementById("fe-correction-area").classList.add("hidden");
  document.getElementById("fe-feedback").className="feedback-box hidden w-full max-w-sm text-center rounded-2xl p-4";
  document.getElementById("fe-btn-next")?.classList.add("hidden");
  window.showScreen("screen-find-error"); nextFindError();
}

function nextFindError(){
  feState.question=generateFindErrorQuestion(window.App.difficulty);
  const q=feState.question; const syms={suma:"+",resta:"−",multiplicacion:"×",division:"÷"};
  document.getElementById("fe-operation").textContent=`${q.a}  ${syms[q.op]}  ${q.b}  =  ${q.shownAnswer}`;
  document.getElementById("fe-correction-area").classList.add("hidden");
  document.getElementById("fe-correction-input").value="";
  document.getElementById("fe-correction-input").className="answer-input";
  document.getElementById("fe-feedback").className="feedback-box hidden w-full max-w-sm text-center rounded-2xl p-4";
  document.getElementById("fe-btn-next")?.classList.add("hidden");
  document.getElementById("fe-btn-correct")?.removeAttribute("disabled");
  document.getElementById("fe-btn-wrong")?.removeAttribute("disabled");
  Voice.speak(`${q.a} ${syms[q.op]} ${q.b} = ${q.shownAnswer}. ${t("findError.subtitle")}`);
}

function feAnswerCorrect(){
  const q=feState.question; if(!q) return; disableFeButtons();
  if(!q.hasError){feState.correct++;recordResult("findError",true);showFeFeedback(true,"✅",t("findError.wellSpotted",{verdict:t("findError.verdictCorrect")}));launchConfetti();playBeep("correct");}
  else{feState.errors++;recordResult("findError",false);showFeFeedback(false,"❌",t("findError.missedError",{answer:q.realAnswer}));playBeep("wrong");}
  updateFeScore(); document.getElementById("fe-btn-next")?.classList.remove("hidden");
}

function feAnswerWrong(){
  const q=feState.question; if(!q) return; disableFeButtons();
  if(q.hasError){document.getElementById("fe-correction-area").classList.remove("hidden");document.getElementById("fe-correction-input").focus();showFeFeedback(null,"🔍",t("findError.writeCorrect"));}
  else{feState.errors++;recordResult("findError",false);showFeFeedback(false,"❌",t("findError.falseAlarm"));playBeep("wrong");updateFeScore();document.getElementById("fe-btn-next")?.classList.remove("hidden");}
}

function checkFeCorrection(){
  const input=document.getElementById("fe-correction-input"); const val=parseInt(input.value,10); const q=feState.question;
  if(isNaN(val)){showToast(t("common.needNumber"));return;}
  if(val===q.realAnswer){feState.correct++;recordResult("findError",true);showFeFeedback(true,"🎉",t("findError.wellSpotted",{verdict:t("findError.verdictWrong")}));launchConfetti();playBeep("correct");input.className="answer-input correct";}
  else{feState.errors++;recordResult("findError",false);showFeFeedback(false,"😅",t("findError.foundButWrong",{answer:q.realAnswer}));playBeep("wrong");input.className="answer-input wrong";}
  updateFeScore(); document.getElementById("fe-btn-next")?.classList.remove("hidden");
}

function showFeFeedback(ok,emoji,text){
  const box=document.getElementById("fe-feedback"); if(!box) return;
  box.className=ok===null?"feedback-box w-full max-w-sm text-center rounded-2xl p-4":`feedback-box ${ok?"correct-fb":"wrong-fb"} w-full max-w-sm text-center rounded-2xl p-4`;
  document.getElementById("fe-feedback-emoji").textContent=emoji;
  document.getElementById("fe-feedback-text").textContent=text;
  if(ok!==null) Voice.speak(text);
}

function updateFeScore(){
  document.getElementById("fe-score-correct").textContent=feState.correct;
  document.getElementById("fe-score-errors").textContent=feState.errors;
}

function disableFeButtons(){
  document.getElementById("fe-btn-correct")?.setAttribute("disabled","true");
  document.getElementById("fe-btn-wrong")?.setAttribute("disabled","true");
}

/* ── complete-op ─────────────────────────────────────────────── */
const CO_SYMS={suma:"+",resta:"−",multiplicacion:"×",division:"÷"};
let coState={op:"suma",question:null,correct:0,errors:0};

function startCompleteOp(op){
  window.App.sessionCorrect=0;
  coState={op:op||"suma",question:null,correct:0,errors:0};
  document.getElementById("co-score-correct").textContent="0";
  document.getElementById("co-score-errors").textContent="0";
  document.getElementById("co-feedback").className="feedback-box hidden w-full max-w-sm text-center rounded-2xl p-4";
  document.getElementById("co-btn-next")?.classList.add("hidden");
  window.showScreen("screen-complete-op"); nextCompleteOp();
}

function nextCompleteOp(){
  const q=generateCompleteOpQuestion(coState.op,window.App.difficulty); coState.question=q;
  renderCompleteOpProblem(q);
  document.getElementById("co-feedback").className="feedback-box hidden w-full max-w-sm text-center rounded-2xl p-4";
  document.getElementById("co-btn-next")?.classList.add("hidden");
  document.getElementById("co-number-input").value="";
  document.getElementById("co-number-input").className="answer-input";
  document.querySelectorAll(".co-op-btn").forEach(b=>b.classList.remove("active"));
  speakCompleteOp(q);
}

function renderCompleteOpProblem(q){
  const{a,b,answer,op,missingPos}=q; const sym=CO_SYMS[op];
  const container=document.getElementById("co-problem-display"); if(!container) return;
  container.innerHTML="";
  const makeFixed=(val,color="#1f2937")=>{const el=document.createElement("span");el.className="co-number co-fixed";el.style.color=color;el.textContent=val;return el;};
  const makeMissing=()=>{const el=document.createElement("span");el.className="co-number missing";el.textContent="?";return el;};
  const makeOp=(s)=>{const el=document.createElement("span");el.className="co-op-sym";el.textContent=s;return el;};
  const colors={suma:"#22c55e",resta:"#f97316",multiplicacion:"#3b82f6",division:"#a855f7"};
  const col=colors[op]||"#22c55e";
  if(missingPos==="a"){container.appendChild(makeMissing());container.appendChild(makeOp(sym));container.appendChild(makeFixed(b,"#6366f1"));container.appendChild(makeOp("="));container.appendChild(makeFixed(answer,col));}
  else if(missingPos==="b"){container.appendChild(makeFixed(a,col));container.appendChild(makeOp(sym));container.appendChild(makeMissing());container.appendChild(makeOp("="));container.appendChild(makeFixed(answer,"#6366f1"));}
  else if(missingPos==="result"){container.appendChild(makeFixed(a,col));container.appendChild(makeOp(sym));container.appendChild(makeFixed(b,"#6366f1"));container.appendChild(makeOp("="));container.appendChild(makeMissing());}
  else if(missingPos==="op"){container.appendChild(makeFixed(a,col));container.appendChild(makeMissing());container.appendChild(makeFixed(b,"#6366f1"));container.appendChild(makeOp("="));container.appendChild(makeFixed(answer,"#1f2937"));}
  const numInput=document.getElementById("co-number-input-area"); const opInput=document.getElementById("co-op-input-area");
  if(missingPos==="op"){numInput?.classList.add("hidden");opInput?.classList.remove("hidden");}
  else{numInput?.classList.remove("hidden");opInput?.classList.add("hidden");document.getElementById("co-number-input")?.focus();}
}

function selectCoOp(op,btn){
  document.querySelectorAll(".co-op-btn").forEach(b=>b.classList.remove("active")); btn.classList.add("active"); coState._selectedOp=op;
}

function checkCompleteOp(){
  const q=coState.question; if(!q) return;
  const{a,b,answer,op,missingPos}=q; let userAnswer,correct;
  if(missingPos==="op"){const selected=coState._selectedOp;if(!selected){showToast(t("common.needOp"));return;}userAnswer=selected;correct=op;}
  else{const input=document.getElementById("co-number-input");const val=parseInt(input?.value,10);if(isNaN(val)){showToast(t("common.needNumber"));return;}userAnswer=val;if(missingPos==="a")correct=a;else if(missingPos==="b")correct=b;else correct=answer;}
  const ok=userAnswer===correct;
  if(ok){coState.correct++;recordResult("completeOp",true);if(missingPos!=="op")document.getElementById("co-number-input").className="answer-input correct";showCoFeedback(true,"🎉",t("feedback.correct.0",{name:window.App.playerName||""}),"");launchConfetti();playBeep("correct");}
  else{coState.errors++;recordResult("completeOp",false);if(missingPos!=="op")document.getElementById("co-number-input").className="answer-input wrong";showCoFeedback(false,"😅",t("feedback.wrong.0"),t("feedback.hintAnswer",{correct:String(correct)}));playBeep("wrong");}
  document.getElementById("co-score-correct").textContent=coState.correct;
  document.getElementById("co-score-errors").textContent=coState.errors;
  document.getElementById("co-btn-next")?.classList.remove("hidden");
}

function showCoFeedback(ok,emoji,text,hint){
  const box=document.getElementById("co-feedback"); if(!box) return;
  box.className=`feedback-box ${ok?"correct-fb":"wrong-fb"} w-full max-w-sm text-center rounded-2xl p-4`;
  document.getElementById("co-feedback-emoji").textContent=emoji;
  document.getElementById("co-feedback-text").textContent=text;
  document.getElementById("co-feedback-hint").innerHTML=hint;
  const hintText=hint?hint.replace(/<[^>]*>/g,"").trim():"";
  Voice.speak([text, hintText].filter(Boolean).join(". "));
}

function speakCompleteOp(q){
  const lang=window.App?.language||"es-MX"; const pos=q.missingPos; const sym=CO_SYMS[q.op]; let text="";
  if(pos==="result") text=lang==="es-MX"?`¿Cuánto es ${q.a} ${sym} ${q.b}?`:`How much is ${q.a} ${sym} ${q.b}?`;
  else if(pos==="a") text=lang==="es-MX"?`¿Qué número más ${q.b} es igual a ${q.answer}?`:`What number plus ${q.b} equals ${q.answer}?`;
  else if(pos==="b") text=lang==="es-MX"?`${q.a} ¿${sym} qué número es igual a ${q.answer}?`:`${q.a} ${sym} what number equals ${q.answer}?`;
  else text=lang==="es-MX"?`${q.a} ¿qué operación? ${q.b} es igual a ${q.answer}`:`${q.a} what operation ${q.b} equals ${q.answer}?`;
  Voice.speak(text);
}

/* ── app (estado global + navegación + init) ─────────────────── */
window.App = {
  playerName:"", difficulty:"easy", currentOp:"suma",
  question:{a:0,b:0,answer:0}, visualization:"blocks",
  language:"es-MX", session:{correct:0,errors:0,streak:0},
  challenge:{errors:0,maxErrors:6,streak:0,bestStreak:0,totalScore:0,active:false},
  answered:false, sessionCorrect:0
};

window._i18n      = { translations };
window._progress  = { loadProgress };

window.showScreen = function(id){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  const target=document.getElementById(id);
  if(target){target.classList.add("active");if(typeof lucide!=="undefined") lucide.createIcons();}
  requestAnimationFrame(function(){
    // For menu/welcome/progress/intro screens go to top; for exercise screens scroll to <main>
    const noScrollIds = ["screen-menu","screen-welcome","screen-progress","screen-intro"];
    if(noScrollIds.includes(id)){
      window.scrollTo(0,0);
    } else {
      const main = target?.querySelector("main");
      if(main) main.scrollIntoView({behavior:"smooth", block:"start"});
      else window.scrollTo(0,0);
    }
  });
};

window.goToMenu = function(){ updateMenuStats(); window.showScreen("screen-menu"); };
window.showProgress = function(){ renderProgressScreen(); window.showScreen("screen-progress"); };

window.startApp = function(){
  const input=document.getElementById("input-name"); const name=input?.value.trim();
  if(!name){input?.classList.add("wrong");setTimeout(()=>input?.classList.remove("wrong"),600);showToast(t("common.nameEmpty"));return;}
  window.App.playerName=name; localStorage.setItem("mathblocks_name",name);
  const greetEl=document.getElementById("menu-greeting");
  if(greetEl) greetEl.textContent=t("menu.greeting",{name});
  document.getElementById("prog-name").textContent=name;
  document.getElementById("avatar-block").textContent=name.charAt(0).toUpperCase();
  updateMenuStats(); window.showScreen("screen-menu");
};

document.addEventListener("DOMContentLoaded",()=>{
  const input=document.getElementById("input-name");
  if(input) input.addEventListener("keydown",e=>{if(e.key==="Enter") window.startApp();});
});

window.setDifficulty = function(diff,btn){
  window.App.difficulty=diff;
  document.querySelectorAll(".diff-btn").forEach(b=>b.classList.remove("active")); btn.classList.add("active");
};

function updateMenuStats(){
  const prog=loadProgress();
  const greetEl=document.getElementById("menu-greeting");
  if(greetEl && window.App.playerName) greetEl.textContent=t("menu.greeting",{name:window.App.playerName});
  const map={suma:"stats-suma",resta:"stats-resta",multiplicacion:"stats-multi",division:"stats-divi"};
  for(const[op,id] of Object.entries(map)){
    const d=prog[op]||{correct:0,errors:0}; const el=document.getElementById(id);
    if(el) el.textContent=`${d.correct} ${t("common.correct")} / ${d.errors} ${t("common.errors")}`;
  }
}

window.setLanguage  = function(lang,btn){ _setLanguage(lang); updateMenuStats(); };
window.toggleVoice  = function(){ Voice.toggle(); };
window.voiceRepeat  = function(){ Voice.repeat(); };

window.startOperation     = startOperation;
window.startExercise      = startExercise;
window.nextQuestion       = nextQuestion;
window.checkAnswer        = checkAnswer;
window.setVisualization   = setVisualization;
window.handleKeyDown      = e=>{ if(e.key==="Enter") checkAnswer(); };

window.startChallenge       = startChallenge;
window.restartChallenge     = restartChallenge;
window.checkChallengeAnswer = checkChallengeAnswer;
window.handleChallengeKey   = e=>{ if(e.key==="Enter") checkChallengeAnswer(); };

window.startWordProblems  = startWordProblems;
window.nextWordProblem    = nextWordProblem;
window.checkWordProblem   = checkWordProblem;
window.setWpMode          = setWpMode;
window.wpListenAgain      = wpListenAgain;
window.wpHandleKey        = e=>{ if(e.key==="Enter") checkWordProblem(); };

window.startTimedMode     = startTimedMode;
window.beginTimedGame     = beginTimedGame;
window.setTimedDuration   = setTimedDuration;
window.checkTimedAnswer   = checkTimedAnswer;
window.restartTimedMode   = restartTimedMode;
window.tmHandleKey        = e=>{ if(e.key==="Enter") checkTimedAnswer(); };

window.startChainMode     = startChainMode;
window.checkChainAnswer   = checkChainAnswer;
window.restartChainMode   = restartChainMode;
window.chainHandleKey     = e=>{ if(e.key==="Enter") checkChainAnswer(); };

window.startFindError     = startFindError;
window.nextFindError      = nextFindError;
window.feAnswerCorrect    = feAnswerCorrect;
window.feAnswerWrong      = feAnswerWrong;
window.checkFeCorrection  = checkFeCorrection;
window.feHandleKey        = e=>{ if(e.key==="Enter") checkFeCorrection(); };

window.startCompleteOp   = startCompleteOp;
window.nextCompleteOp    = nextCompleteOp;
window.selectCoOp        = selectCoOp;
window.checkCompleteOp   = checkCompleteOp;
window.coHandleKey       = e=>{ if(e.key==="Enter") checkCompleteOp(); };

window.resetProgress = resetProgress;
window.showToast     = showToast;
window.drawHangman   = drawHangman;

// ── Modal de dificultad ───────────────────────────────────────
(function(){
  let _pendingCallback = null;

  const EMOJI_MAP = {
    suma:"➕", resta:"➖", multiplicacion:"✖️", division:"➗",
    challenge:"🎯", wordProblems:"📝", timed:"⏱️", chain:"🔗",
    findError:"🔍", completeOp:"❓"
  };

  window.showDiffModal = function(emoji, title, callback) {
    _pendingCallback = callback;
    const modal = document.getElementById("diff-modal");
    document.getElementById("diff-modal-emoji").textContent = emoji || "🎮";
    document.getElementById("diff-modal-title").textContent = title || "";
    // Hide animation/text by default (game modes)
    document.getElementById("diff-modal-anim").classList.add("hidden");
    document.getElementById("diff-modal-text").classList.add("hidden");
    // Sync active button to current difficulty
    modal.querySelectorAll(".diff-modal-opt").forEach(b =>
      b.classList.toggle("active", b.dataset.diff === window.App.difficulty)
    );
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden"; // prevent body scroll while modal is open
  };

  window.diffModalSelect = function(diff, _btn) {
    window.App.difficulty = diff;
    document.querySelectorAll(".diff-modal-opt,.diff-btn").forEach(b =>
      b.classList.toggle("active", b.dataset.diff === diff)
    );
  };

  window.diffModalCancel = function() {
    _pendingCallback = null;
    document.getElementById("diff-modal").classList.add("hidden");
    document.body.style.overflow = "";
  };

  window.diffModalStart = function() {
    const cb = _pendingCallback;
    _pendingCallback = null;
    document.getElementById("diff-modal").classList.add("hidden");
    document.body.style.overflow = "";
    if (cb) cb();
  };

  // Wrap all game starters to show diff modal first
  const _startCh    = startChallenge;
  const _startWp    = startWordProblems;
  const _startTm    = startTimedMode;
  const _startChn   = startChainMode;
  const _startFe    = startFindError;
  const _startCo    = startCompleteOp;

  window.startOperation = function(op) {
    // Set up App state (same as _startOp minus screen navigation)
    window.App.currentOp = op;
    window.App.session = {correct:0, errors:0, streak:0};
    window.App.answered = false;
    window.App.sessionCorrect = 0;
    const cfg = INTRO_CONFIG[op];
    const modal = document.getElementById("diff-modal");
    // Populate modal header
    document.getElementById("diff-modal-emoji").textContent = cfg?.emoji || "➕";
    document.getElementById("diff-modal-title").textContent = t(`operations.${op}.name`);
    // Show description
    const textEl = document.getElementById("diff-modal-text");
    textEl.textContent = t(`operations.${op}.intro`);
    textEl.classList.remove("hidden");
    // Show and populate animation
    const animEl = document.getElementById("diff-modal-anim");
    animEl.innerHTML = ""; animEl.style.flexDirection = "";
    animEl.classList.remove("hidden");
    if (op==="suma"||op==="resta") animateIntroSumaResta(animEl, cfg.introA, cfg.introB, cfg.introOp, cfg.colorA, cfg.colorB);
    else if (op==="multiplicacion") animateIntroMulti(animEl, 3, 4);
    else animateIntroDivision(animEl, 12, 3);
    // Sync diff buttons + show modal
    modal.querySelectorAll(".diff-modal-opt").forEach(b =>
      b.classList.toggle("active", b.dataset.diff === window.App.difficulty)
    );
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden"; // prevent body scroll while modal is open
    _pendingCallback = () => startExercise();
  };
  window.startChallenge = function() {
    window.showDiffModal(EMOJI_MAP.challenge, t("challenge.title"), () => _startCh());
  };
  window.startWordProblems = function() {
    window.showDiffModal(EMOJI_MAP.wordProblems, t("wordProblems.title"), () => _startWp());
  };
  window.startTimedMode = function() {
    window.showDiffModal(EMOJI_MAP.timed, t("timer.title"), () => _startTm());
  };
  window.startChainMode = function() {
    window.showDiffModal(EMOJI_MAP.chain, t("chain.title"), () => _startChn());
  };
  window.startFindError = function() {
    window.showDiffModal(EMOJI_MAP.findError, t("findError.title"), () => _startFe());
  };
  window.startCompleteOp = function(op) {
    window.showDiffModal(EMOJI_MAP.completeOp, t("completeOp.title"), () => _startCo(op));
  };
})();

function init(){
  const savedName=localStorage.getItem("mathblocks_name");
  if(savedName){const input=document.getElementById("input-name");if(input) input.value=savedName;}
  const savedLang=localStorage.getItem("mathblocks_lang")||"es-MX";
  window.App.language=savedLang;
  document.querySelectorAll(".lang-btn").forEach(b=>b.classList.toggle("active",b.dataset.lang===savedLang));
  Voice.init(); updateAllTexts();
  if(typeof lucide!=="undefined") lucide.createIcons();
  window.showScreen("screen-welcome"); updateMenuStats();
}

document.addEventListener("DOMContentLoaded", init);
