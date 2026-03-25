# MathBlocks — Documentación técnica y funcional

## Índice
1. [Descripción general](#1-descripción-general)
2. [Estructura de archivos](#2-estructura-de-archivos)
3. [Pantallas y flujo de navegación](#3-pantallas-y-flujo-de-navegación)
4. [Estado global (App)](#4-estado-global-app)
5. [Sistema de almacenamiento (localStorage)](#5-sistema-de-almacenamiento-localstorage)
6. [Generación de preguntas](#6-generación-de-preguntas)
7. [Modos de visualización](#7-modos-de-visualización)
8. [Sistema de feedback y pistas](#8-sistema-de-feedback-y-pistas)
9. [Modo Desafío (Ahorcado)](#9-modo-desafío-ahorcado)
10. [Sistema de progreso](#10-sistema-de-progreso)
11. [Mensajes de la aplicación](#11-mensajes-de-la-aplicación)
12. [Funciones principales (referencia)](#12-funciones-principales-referencia)
13. [Paleta de colores y estética](#13-paleta-de-colores-y-estética)
14. [Dependencias externas](#14-dependencias-externas)

---

## 1. Descripción general

**MathBlocks** es una aplicación web educativa de matemáticas para niños, inspirada en la estética de la serie animada *Numberblocks*. Funciona completamente en el navegador sin servidor ni instalación — basta con abrir `index.html`.

**Objetivo pedagógico:** ayudar a niños a practicar las cuatro operaciones básicas (suma, resta, multiplicación y división) mediante representaciones visuales interactivas adaptadas a su nivel, con retroalimentación positiva inmediata.

**Características principales:**
- Registro de nombre personalizado
- 4 operaciones × 3 niveles de dificultad
- Múltiples modos de visualización adaptados por operación y nivel
- Modo Desafío tipo ahorcado con personaje Numberblock dibujado en Canvas
- Historial de progreso persistente entre sesiones

---

## 2. Estructura de archivos

```
sumasyrestas/
├── index.html        — Estructura HTML de las 6 pantallas
├── style.css         — Estilos (Tailwind CDN + estilos propios Numberblocks)
├── script.js         — Toda la lógica de la aplicación (vanilla JS)
└── DOCUMENTACION.md  — Este archivo
```

No requiere compilación, bundler ni servidor. Todas las dependencias se cargan desde CDN.

---

## 3. Pantallas y flujo de navegación

La aplicación es un **SPA** (Single Page Application) de pantalla única. Cada "pantalla" es un `<div>` con clase `.screen` que se muestra u oculta con la clase `.active`. La función `showScreen(id)` gestiona la navegación.

```
[Bienvenida] → [Menú principal]
                    ├── [Introducción a operación] → [Ejercicio]
                    ├── [Modo Desafío]
                    └── [Progreso]
```

### Pantalla 1 — Bienvenida (`screen-welcome`)
- Input para ingresar el nombre del niño
- Bloques animados con rebote (estilo Numberblocks)
- Bloques flotantes decorativos en el fondo (+ − × ÷ ?)
- Al confirmar, el nombre se guarda en `localStorage` y se pasa al menú

### Pantalla 2 — Menú principal (`screen-menu`)
- Muestra el nombre del jugador y su inicial en el avatar
- Selector de dificultad (3 opciones)
- 4 botones de operaciones con mini-estadísticas de progreso acumulado
- Botón de Modo Desafío
- Botón de acceso al progreso

### Pantalla 3 — Introducción a la operación (`screen-intro`)
- Emoji y título de la operación
- Animación explicativa con bloques/círculos
- Texto pedagógico de la operación
- Botones: volver al menú o iniciar el ejercicio

### Pantalla 4 — Ejercicio (`screen-exercise`)
- Header coloreado según operación activa
- Enunciado del problema (arriba)
- Selector de modo de visualización (botones variables según op/dificultad)
- Área de visualización interactiva
- Input numérico de respuesta
- Botón "¡Verificar!" siempre visible; botón "Siguiente →" oculto hasta verificar
- Bloque de feedback (acierto/error + pista)

### Pantalla 5 — Modo Desafío (`screen-challenge`)
- Header púrpura con racha, errores y puntuación
- Canvas con el personaje Numberblock (ahorcado en 6 etapas)
- Indicador de vidas restantes (💚/🖤)
- Input de respuesta y botón de verificar
- Modal de fin de juego al completar las 6 etapas

### Pantalla 6 — Progreso (`screen-progress`)
- Total de respuestas correctas
- Tarjetas por operación: aciertos, errores, barra de precisión y porcentaje
- Mejor racha del Modo Desafío
- Botón para reiniciar el progreso (con confirmación)

---

## 4. Estado global (App)

Todo el estado en tiempo de ejecución vive en el objeto `App` de `script.js`:

```js
const App = {
  playerName: '',          // Nombre ingresado por el niño
  difficulty: 'easy',      // 'easy' | 'medium' | 'hard'
  currentOp: 'suma',       // 'suma' | 'resta' | 'multiplicacion' | 'division'
  question: {              // Pregunta activa
    a: 0,                  //   primer operando
    b: 0,                  //   segundo operando
    answer: 0              //   respuesta correcta
  },
  visualization: 'blocks', // 'blocks' | 'decomp' | 'numbers'
  session: {               // Contadores de la sesión actual (se reinician al cambiar de operación)
    correct: 0,
    errors: 0,
    streak: 0              // Racha consecutiva de aciertos (se muestra desde 3)
  },
  challenge: {             // Estado exclusivo del Modo Desafío
    errors: 0,
    maxErrors: 6,          // El juego termina al llegar a 6 errores
    streak: 0,
    bestStreak: 0,
    totalScore: 0,
    active: false
  },
  answered: false          // Evita doble verificación por clic rápido o Enter
};
```

---

## 5. Sistema de almacenamiento (localStorage)

Se utilizan dos claves en `localStorage`:

### `mathblocks_name`
Cadena de texto con el nombre del jugador. Se recupera al cargar la app para prellenar el input.

### `mathblocks_progress`
Objeto JSON con el progreso histórico acumulado (persiste entre sesiones):

```json
{
  "suma":          { "correct": 15, "errors": 2 },
  "resta":         { "correct": 8,  "errors": 5 },
  "multiplicacion":{ "correct": 3,  "errors": 1 },
  "division":      { "correct": 6,  "errors": 0 },
  "bestStreak":    7
}
```

**Funciones de acceso:**

| Función | Descripción |
|---|---|
| `loadProgress()` | Lee y parsea el objeto desde localStorage. Devuelve defaults si no existe o hay error. |
| `saveProgress(data)` | Serializa y guarda el objeto completo. |
| `getProgress()` | Alias de `loadProgress()`. |
| `recordResult(op, isCorrect)` | Incrementa `correct` o `errors` para la operación indicada y guarda. |
| `recordBestStreak(streak)` | Actualiza `bestStreak` solo si el nuevo valor es mayor. |

---

## 6. Generación de preguntas

### Rangos por dificultad

| Nivel | Clave | Rango base |
|---|---|---|
| 🌱 Fácil | `easy` | 1 – 9 |
| 🚀 Medio | `medium` | 10 – 99 |
| 🏆 Difícil | `hard` | 100 – 999 |

### Lógica por operación

**Suma** (`generateQuestion('suma')`)
- `a` y `b` aleatorios en el rango. Resultado: `a + b`.

**Resta** (`generateQuestion('resta')`)
- `a` aleatorio en el rango; `b` aleatorio entre `min` y `a`.
- Garantiza resultado `>= 0` (nunca resultado negativo).

**Multiplicación** (`generateQuestion('multiplicacion')`)
- Fácil/Medio: ambos factores en el rango.
- Difícil: `a` entre 10–50, `b` entre 2–12 (para mantener números manejables).

**División** (`generateQuestion('division')`)
- Se genera primero el divisor y el cociente; el dividendo se calcula como `divisor × cociente`.
- **Siempre exacta, sin residuo.**
- Rango del divisor: fácil 2–5 / medio 2–9 / difícil 2–12.

**Modo Desafío** (`generateChallengeQuestion()`)
- Elige una operación aleatoria entre las cuatro y llama a `generateQuestion`.
- Usa la dificultad actualmente configurada en `App.difficulty`.

---

## 7. Modos de visualización

### Disponibilidad por operación y dificultad

| Operación | Dificultad | 🟦 Bloques | 🧩 Descomposición | 🔢 Solo Números |
|---|---|:---:|:---:|:---:|
| Suma | Fácil | ✅ | — | — |
| Suma | Medio / Difícil | — | ✅ | ✅ |
| Resta | Fácil | ✅ | ✅ | ✅ |
| Resta | Medio / Difícil | — | ✅ | ✅ |
| Multiplicación | Fácil | ✅ | — | ✅ |
| Multiplicación | Medio / Difícil | — | — | ✅ |
| División | Todos | ✅ | ✅ | ✅ |

La función `updateVisButtons()` aplica estas reglas ocultando/mostrando los botones. Si la vista activa queda oculta, cambia automáticamente a la primera disponible.

### Descripción de cada modo

#### 🟦 Bloques / Círculos interactivos
Función: `renderBlocksVisualization(el, a, b)`

- **Suma fácil y resta fácil:** dos grupos de círculos de colores distintos separados por el operador. El niño puede hacer clic en cada círculo para marcarlo como "contado" (se opaca y reduce).
- **Resta:** el grupo B muestra círculos con ✕ indicando "los que se quitan".

#### 🟦 Cuadrícula de multiplicación (fácil)
Función: `renderMultiGridVisualization(el, a, b)`

- Muestra `a` filas de `b` círculos azules, con animación escalonada (entrada con `popIn`).
- Etiqueta: `"a filas × b columnas = ?"`.

#### 🟦 Cuadrícula de división (fácil)
Función: `renderDivisionGridVisualization(el, a, b, quotient)`

- Muestra `b` grupos (filas), cada uno con `quotient` círculos del mismo color.
- Cada grupo tiene un indicador numerado de color a la izquierda.
- Etiqueta: `"b grupos de ? elementos = a en total"`.
- El niño debe inferir cuántos elementos hay en cada grupo.

#### 🧩 Descomposición por valor posicional
Función: `renderDecompVisualization(el, a, b)`

- Descompone ambos números en centenas (índigo), decenas (azul) y unidades (verde/naranja).
- Muestra la operación como: `[bloque centenas + bloque decenas + bloque unidades] OP [...] = ?`
- Útil para suma/resta en niveles medio y difícil.

#### 🔢 Solo Números
Función: `renderNumbersVisualization(el, a, b)`

- Muestra `a OP b = ?` en tipografía grande y colorida.
- Sin apoyo visual de conteo; útil cuando el niño ya domina la operación.

---

## 8. Sistema de feedback y pistas

### Al verificar respuesta

El botón **"Siguiente →"** permanece **oculto** hasta que el niño presiona **"¡Verificar!"** (o Enter). Esto evita saltar preguntas sin intentarlas.

### Respuesta correcta
- El input se pinta de verde (`.correct`).
- Se lanza confetti (28 partículas de colores aleatorios con animación CSS).
- Se muestra un mensaje positivo aleatorio (ver sección 11).
- Se incrementan `session.correct` y `session.streak`.
- Si la racha llega a 3 o más, aparece el badge 🔥 en el header.

### Respuesta incorrecta
- El input se pinta de rojo y tiembla (animación `shake`).
- Se muestra un mensaje de aliento aleatorio (ver sección 11).
- Se genera una **pista inteligente** con `generateHint(userAns, correct)`:

#### Lógica de pistas

**Si la respuesta correcta es menor a 10 (un dígito):**
- Indica la diferencia: *"El resultado es N más/menos que tu respuesta"*.

**Si es de 2 o más dígitos:**
- Compara dígito a dígito (centenas, decenas, unidades) mostrando:
  - 🟢 `Centenas ✓` — ese dígito es correcto
  - 🔴 `Centenas ✗` — ese dígito está mal
- Siempre muestra también la respuesta correcta.

---

## 9. Modo Desafío (Ahorcado)

### Mecánica de juego
- Las preguntas son de **operación aleatoria** y **dificultad actualmente configurada**.
- El jugador tiene **6 vidas** (6 errores antes de que el juego termine).
- No hay ayudas visuales de bloques; solo el enunciado numérico.
- Después de cada respuesta (correcta o incorrecta), la siguiente pregunta aparece automáticamente tras **1.2 s** (acierto) o **1.5 s** (error).

### Sistema de puntuación
- Cada acierto suma: `10 + (racha_actual × 2)` puntos.
- Ejemplo: primer acierto = 12 pts, segundo consecutivo = 14 pts, etc.
- La racha se reinicia a 0 en cada error.

### Dibujo del personaje
Función: `drawHangman(step)` — dibuja en un `<canvas>` de 160×200 px.

El personaje es un **Numberblock** (cuadrado rojo con ojos) que se construye en 6 etapas:

| Paso | Elemento dibujado |
|---|---|
| 0 | Estructura (base, palo vertical, palo horizontal) — siempre visible |
| 1 | Cuerda |
| 2 | Cabeza cuadrada roja con ojos blancos |
| 3 | Cuerpo rectangular azul |
| 4 | Brazo izquierdo con manita |
| 5 | Brazo derecho con manita |
| 6 | Piernas, pies y boca triste |

### Fin de juego
Al llegar al error 6, se muestra el modal `game-over-modal` con:
- Emoji 😔
- Mensaje personalizado con el nombre del jugador
- Mejor racha de la partida
- Botones: volver al menú o jugar de nuevo

La mejor racha se persiste en `localStorage` solo si supera la registrada anteriormente.

---

## 10. Sistema de progreso

### Pantalla de progreso
Muestra datos históricos acumulados en `localStorage`:

- **Total de aciertos** (suma de todas las operaciones)
- **Por operación:** aciertos, errores, barra de precisión, porcentaje
- **Mejor racha** del Modo Desafío

### Cálculo de precisión
```
precisión = (correct / (correct + errors)) × 100
```
Si no hay respuestas registradas, muestra 0%.

### Mini-estadísticas en el menú
Cada botón de operación en el menú muestra `"N aciertos / M errores"` actualizadas en tiempo real al volver al menú (`updateMenuStats()`).

### Reinicio de progreso
El botón 🗑️ en la pantalla de progreso llama a `resetProgress()`, que muestra un `confirm()` nativo del navegador. Si el usuario acepta, sobreescribe el localStorage con los valores por defecto y actualiza la UI.

---

## 11. Mensajes de la aplicación

### Validación
| Situación | Mensaje |
|---|---|
| Nombre vacío al iniciar | `⚠️ ¡Escribe tu nombre primero!` |
| Input vacío al verificar | `⚠️ ¡Escribe un número!` |

### Mensajes de acierto (aleatorios)
Los mensajes incluyen el nombre del jugador cuando aplica:
1. `¡Excelente, [nombre]! 🎉`
2. `¡Perfecto! ¡Eres un genio! 🌟`
3. `¡Correcto! ¡Sigue así! 🚀`
4. `¡Increíble, [nombre]! ✨`
5. `¡Así se hace! 💪`
6. `¡Lo lograste! 🏆`

### Mensajes de error (aleatorios)
1. `¡Casi! Inténtalo de nuevo 💪`
2. `¡No te rindas! ¡Puedes hacerlo! 🌟`
3. `Mmmm... ¡Revisa la pista! 🤔`
4. `¡Sigue intentando! 💡`

### Modo Desafío — acierto
`¡Correcto! +N puntos` (donde N es la puntuación ganada en esa respuesta)

### Modo Desafío — error
`La respuesta era N` (muestra la respuesta correcta directamente)

### Fin del Modo Desafío
- Emoji: 😔
- Título: `¡Fin del juego!`
- Texto: `¡No te rindas, [nombre]!`

### Textos explicativos de la introducción

| Operación | Texto |
|---|---|
| Suma | *"Sumar significa juntar grupos de cosas. Si tienes 3 manzanas y te dan 2 más, ¡ahora tienes 5! Los números se unen para hacerse más grandes."* |
| Resta | *"Restar significa quitar. Si tienes 5 globos y se escapan 2, ¿cuántos te quedan? ¡Los números se hacen más pequeños!"* |
| Multiplicación | *"Multiplicar es sumar el mismo número varias veces. 3 × 4 significa: suma el 3 cuatro veces (3+3+3+3). ¡Es una suma express!"* |
| División | *"Dividir es repartir en partes iguales. Si tienes 12 caramelos y los quieres repartir entre 3 amigos, ¡a cada uno le tocan 4!"* |

---

## 12. Funciones principales (referencia)

### Navegación
| Función | Descripción |
|---|---|
| `showScreen(id)` | Activa la pantalla con el `id` dado, oculta el resto. Re-inicializa iconos Lucide. |
| `goToMenu()` | Actualiza mini-stats y va al menú. |
| `showProgress()` | Renderiza datos y va a la pantalla de progreso. |

### Bienvenida
| Función | Descripción |
|---|---|
| `startApp()` | Valida el nombre, lo guarda en localStorage y navega al menú. |

### Menú
| Función | Descripción |
|---|---|
| `setDifficulty(diff, btn)` | Actualiza `App.difficulty` y resalta el botón activo. |
| `updateMenuStats()` | Lee el progreso y actualiza los textos en los 4 botones de operación. |

### Preguntas
| Función | Descripción |
|---|---|
| `getDifficultyRange()` | Devuelve `{min, max}` según `App.difficulty`. |
| `randInt(min, max)` | Número entero aleatorio inclusivo. |
| `generateQuestion(op)` | Genera `{a, b, answer}` para la operación dada. |
| `generateChallengeQuestion()` | Operación aleatoria → llama `generateQuestion`. |

### Ejercicio
| Función | Descripción |
|---|---|
| `startOperation(op)` | Configura la operación, muestra la pantalla de intro. |
| `startExercise()` | Configura el header, llama `updateVisButtons()`, inicia `nextQuestion()`. |
| `nextQuestion()` | Genera nueva pregunta, limpia UI, oculta botón "Siguiente". |
| `renderProblem()` | Escribe el enunciado `a OP b = ?` en pantalla. |
| `updateVisButtons()` | Muestra/oculta los 3 botones de visualización según op+dificultad. |
| `setVisualization(vis, btn)` | Cambia el modo y llama `renderVisualization()`. |
| `renderVisualization()` | Dispatcher: llama al renderer correcto según modo y operación. |
| `renderBlocksVisualization(el, a, b)` | Círculos interactivos para suma/resta fácil. |
| `renderMultiGridVisualization(el, a, b)` | Cuadrícula filas×columnas para multiplicación fácil. |
| `renderDivisionGridVisualization(el, a, b, q)` | Grupos de filas para división fácil. |
| `renderDecompVisualization(el, a, b)` | Bloques de centenas/decenas/unidades. |
| `renderNumbersVisualization(el, a, b)` | Números grandes en color. |
| `toggleCircle(circle)` | Alterna el estado "contado" de un círculo al hacer clic. |

### Verificación
| Función | Descripción |
|---|---|
| `checkAnswer()` | Parsea el input, compara con `App.question.answer`, llama `handleCorrect` o `handleWrong`. |
| `handleCorrect(input)` | Muestra feedback verde, confetti, actualiza contadores, muestra "Siguiente". |
| `handleWrong(input, userAns)` | Muestra feedback rojo, genera pista, actualiza contadores, muestra "Siguiente". |
| `generateHint(userAns, correct)` | Devuelve HTML con la pista dígito a dígito. |
| `showFeedback(isCorrect, emoji, text, hint)` | Actualiza el bloque de feedback en pantalla. |
| `updateSessionScore()` | Refresca los contadores del header del ejercicio. |

### Modo Desafío
| Función | Descripción |
|---|---|
| `startChallenge()` | Reinicia estado, dibuja el gallinero vacío, lanza primera pregunta. |
| `nextChallengeQuestion()` | Genera nueva pregunta y limpia la UI del desafío. |
| `checkChallengeAnswer()` | Verifica respuesta del desafío. |
| `handleChallengeCorrect(input)` | Suma puntos, incrementa racha, pasa a la siguiente. |
| `handleChallengeWrong(input)` | Incrementa errores, redibuja personaje, verifica game over. |
| `drawHangman(step)` | Dibuja el personaje Numberblock en canvas (0–6 etapas). |
| `updateLivesDisplay()` | Actualiza los emojis 💚/🖤 de vidas restantes. |
| `showGameOver(isWin)` | Muestra el modal final con el resultado. |

### Progreso
| Función | Descripción |
|---|---|
| `renderProgressScreen()` | Lee localStorage y actualiza todos los elementos de la pantalla de progreso. |
| `resetProgress()` | Pide confirmación y borra el historial. |

### Utilidades
| Función | Descripción |
|---|---|
| `launchConfetti()` | Crea 28 partículas CSS animadas en posiciones y colores aleatorios. |
| `showToast(msg)` | Muestra un mensaje temporal flotante en la parte inferior de la pantalla. |
| `init()` | Función de arranque: recupera nombre guardado, inicializa Lucide, muestra bienvenida. |

---

## 13. Paleta de colores y estética

### Paleta Numberblocks
| Número | Color | Hex |
|---|---|---|
| 1 | Rojo | `#ef4444` |
| 2 | Naranja | `#f97316` |
| 3 | Amarillo | `#eab308` |
| 4 | Verde | `#22c55e` |
| 5 | Azul | `#3b82f6` |
| 6 | Púrpura | `#8b5cf6` |
| 7 | Rosa | `#ec4899` |
| 8 | Teal | `#14b8a6` |

### Colores por operación
| Operación | Color principal | Uso |
|---|---|---|
| Suma | Verde `#22c55e` | Header, botón de menú, círculos grupo A |
| Resta | Naranja `#f97316` | Header, botón de menú, círculos grupo A |
| Multiplicación | Azul `#3b82f6` | Header, botón de menú, círculos cuadrícula |
| División | Púrpura `#a855f7` | Header, botón de menú, círculos grupo 1 |
| Desafío | Índigo `#4f46e5` | Header del modo desafío |

### Tipografía
- **Fredoka One** — títulos, botones, números grandes, bloques (`.title-font`)
- **Nunito** — texto corrido, etiquetas, descripciones

---

## 14. Dependencias externas

Todas se cargan desde CDN; no se necesita instalación local.

| Librería | URL | Uso |
|---|---|---|
| Tailwind CSS | `https://cdn.tailwindcss.com` | Clases utilitarias de layout y espaciado |
| Lucide Icons | `https://unpkg.com/lucide@latest/dist/umd/lucide.min.js` | Iconos (flecha, gráfico, papelera) |
| Google Fonts | `https://fonts.googleapis.com` | Fredoka One + Nunito |

> La aplicación funciona sin conexión a internet únicamente si las fuentes y librerías ya están cacheadas por el navegador.
