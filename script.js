/* =============================================
   SCRIPT.JS — Quiz App Logic
   Order: Data → State → Helper Functions → Core Functions
   ============================================= */


/* ════════════════════════════════════════════
   SECTION 1 — QUESTIONS DATA
   An array of objects. Each object = one question.
   Array uses [] brackets.
   Object uses {} brackets with key: value pairs.
   ════════════════════════════════════════════ */

const questions = [
  /* Question 1 */
  {
    category: "Science",
    question: "What is the powerhouse of the cell?",
    options: [
      "Nucleus",       /* index 0 — wrong */
      "Mitochondria",  /* index 1 — CORRECT */
      "Ribosome",      /* index 2 — wrong */
      "Golgi body"     /* index 3 — wrong */
    ],
    answer: 1  /* index 1 = "Mitochondria" is correct */
  },

  /* Question 2 */
  {
    category: "History",
    question: "In which year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    answer: 2  /* index 2 = "1945" */
  },

  /* Question 3 */
  {
    category: "Geography",
    question: "What is the capital of Australia?",
    options: ["Sydney", "Melbourne", "Brisbane", "Canberra"],
    answer: 3  /* index 3 = "Canberra" */
  },

  /* Question 4 */
  {
    category: "Science",
    question: "How many planets are in our solar system?",
    options: ["7", "8", "9", "10"],
    answer: 1  /* index 1 = "8" */
  },

  /* Question 5 */
  {
    category: "Tech",
    question: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",       /* index 0 — CORRECT */
      "High Text Machine Language",      /* index 1 — wrong */
      "HyperTransfer Markup Language",   /* index 2 — wrong */
      "None of these"                    /* index 3 — wrong */
    ],
    answer: 0
  },

  /* Question 6 */
  {
    category: "Math",
    question: "What is the square root of 144?",
    options: ["10", "11", "12", "13"],
    answer: 2  /* index 2 = "12" */
  },

  /* Question 7 */
  {
    category: "Science",
    question: "What planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Saturn", "Mars"],
    answer: 3  /* index 3 = "Mars" */
  },

  /* Question 8 */
  {
    category: "History",
    question: "Who painted the Mona Lisa?",
    options: [
      "Vincent van Gogh",
      "Leonardo da Vinci",  /* index 1 — CORRECT */
      "Pablo Picasso",
      "Michelangelo"
    ],
    answer: 1
  },

  /* Question 9 */
  {
    category: "Tech",
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",    /* wrong */
      "Cascading Style Sheets",   /* CORRECT - index 1 */
      "Creative Style Sheets",    /* wrong */
      "Colorful Style Sheets"     /* wrong */
    ],
    answer: 1
  },

  /* Question 10 */
  {
    category: "Geography",
    question: "Which is the longest river in the world?",
    options: ["Amazon", "Yangtze", "Mississippi", "Nile"],
    answer: 3  /* index 3 = "Nile" */
  }
];


/* ════════════════════════════════════════════
   SECTION 2 — STATE VARIABLES
   These variables track what is happening RIGHT NOW.
   They change as the user plays the game.
   "let" is used because their values will change.
   "const" would be used if they never change.
   ════════════════════════════════════════════ */

let currentIndex = 0;    /* which question we are on (0 = first question) */
let score = 0;           /* how many correct answers so far */
let answered = false;    /* did user already click an option this round? */
                         /* prevents clicking multiple options */


/* ════════════════════════════════════════════
   SECTION 3 — HELPER FUNCTION
   showScreen() — switches which screen is visible
   Called by other functions — not called directly by user
   ════════════════════════════════════════════ */

function showScreen(id) {
  /* Step 1: Find ALL elements with class "screen" */
  /* querySelectorAll returns a NodeList (like an array) */
  const allScreens = document.querySelectorAll('.screen');

  /* Step 2: Loop through each screen and REMOVE "active" class */
  /* This hides ALL screens */
  allScreens.forEach(function(screen) {
    screen.classList.remove('active');
    /* classList.remove() removes a class from an element */
    /* removing "active" hides that screen (see CSS) */
  });

  /* Step 3: Find the ONE screen we want to show using its id */
  const targetScreen = document.getElementById(id);

  /* Step 4: Add "active" class to show ONLY that screen */
  targetScreen.classList.add('active');
  /* classList.add() adds a class to an element */
  /* adding "active" makes CSS show it */
}


/* ════════════════════════════════════════════
   SECTION 4 — CORE FUNCTIONS
   These are the main game logic functions.
   They run in this order:
   startQuiz → loadQuestion → checkAnswer → nextQuestion → showResult
   ════════════════════════════════════════════ */


/* --------------------------------------------------
   FUNCTION 1: startQuiz()
   Called when: user clicks "Start Quiz" button
   Job: reset everything and begin the quiz
   -------------------------------------------------- */
function startQuiz() {
  /* Reset state variables back to starting values */
  currentIndex = 0;     /* go back to first question */
  score = 0;            /* reset score to 0 */
  answered = false;     /* not answered yet */

  /* Switch from start screen to question screen */
  showScreen('question-screen');

  /* Load and display the first question */
  loadQuestion();
}


/* --------------------------------------------------
   FUNCTION 2: loadQuestion()
   Called when: quiz starts, or user clicks Next
   Job: display current question and its options
   -------------------------------------------------- */
function loadQuestion() {
  /* Reset answered flag for this new question */
  answered = false;

  /* Get the current question object from the array */
  /* currentIndex is 0 for Q1, 1 for Q2, etc. */
  const q = questions[currentIndex];

  /* How many questions total */
  const total = questions.length; /* = 10 */


  /* -- UPDATE PROGRESS BAR -- */
  /* Calculate percentage: e.g. on Q3 = (2/10)*100 = 20% */
  const percentage = (currentIndex / total) * 100;

  /* Find the progress bar element and set its width */
  document.getElementById('progress-bar').style.width = percentage + '%';
  /* .style.width changes the CSS width property directly */
  /* e.g. element's style becomes: width: 20% */


  /* -- UPDATE PROGRESS TEXT -- */
  /* Shows "Question 3 of 10" */
  document.getElementById('progress-label').textContent
    = 'Question ' + (currentIndex + 1) + ' of ' + total;
  /* currentIndex+1 because index starts at 0, but we show 1 */
  /* textContent = changes the visible text inside the element */


  /* -- UPDATE LIVE SCORE -- */
  document.getElementById('live-score').textContent = score;


  /* -- UPDATE CATEGORY TAG -- */
  /* Shows "SCIENCE" or "HISTORY" etc. */
  document.getElementById('category-tag').textContent = q.category;


  /* -- UPDATE QUESTION TEXT -- */
  document.getElementById('question-text').textContent = q.question;


  /* -- BUILD OPTION BUTTONS -- */
  /* Get the container div where buttons go */
  const grid = document.getElementById('options-grid');

  /* Clear any old buttons from previous question */
  grid.innerHTML = '';
  /* innerHTML = '' empties the element completely */

  /* Loop through the 4 options and create a button for each */
  q.options.forEach(function(optionText, index) {
    /* forEach loops the array, giving us each item and its index */
    /* optionText = "Mitochondria", index = 1 (for example) */

    /* Create a brand new <button> element in memory */
    const btn = document.createElement('button');
    /* createElement('button') creates: <button></button> */

    /* Add the CSS class to style it */
    btn.className = 'option-btn';
    /* Now it looks like: <button class="option-btn"></button> */

    /* Set the button text to the option */
    btn.textContent = optionText;
    /* Now: <button class="option-btn">Mitochondria</button> */

    /* When clicked, call checkAnswer() with this button's index */
    btn.onclick = function() {
      checkAnswer(index);
    };
    /* index is 0, 1, 2, or 3 — tells us which option was clicked */

    /* Finally, add the button to the grid div on the page */
    grid.appendChild(btn);
    /* appendChild adds the new element as the last child */
  });


  /* -- HIDE NEXT BUTTON -- */
  /* Next button should be hidden until user answers */
  document.getElementById('next-btn').style.display = 'none';
}


/* --------------------------------------------------
   FUNCTION 3: checkAnswer(selectedIndex)
   Called when: user clicks one of the 4 option buttons
   Parameter: selectedIndex = which button was clicked (0,1,2,3)
   Job: check if correct, show green/red, update score
   -------------------------------------------------- */
function checkAnswer(selectedIndex) {

  /* GUARD: if already answered, do nothing and exit */
  /* This prevents clicking another option after answering */
  if (answered) {
    return; /* "return" exits the function immediately */
  }

  /* Mark as answered so guard above works next time */
  answered = true;

  /* Get the current question */
  const q = questions[currentIndex];

  /* Get ALL option buttons on the page */
  const allButtons = document.querySelectorAll('.option-btn');
  /* Returns: [btn0, btn1, btn2, btn3] */

  /* Loop through all buttons and disable them */
  allButtons.forEach(function(btn, i) {
    /* Disable every button — user cannot click anymore */
    btn.disabled = true;
    /* disabled = true prevents clicking and changes cursor */

    /* If this button is the CORRECT answer → turn it green */
    if (i === q.answer) {
      btn.classList.add('correct');
      /* Adds class "correct" → CSS makes it green */
    }

    /* If this button was SELECTED by user AND it's WRONG */
    if (i === selectedIndex && i !== q.answer) {
      btn.classList.add('wrong');
      /* Adds class "wrong" → CSS makes it red */
    }
  });

  /* If user selected the correct answer → increase score */
  if (selectedIndex === q.answer) {
    score++;
    /* score++ is shorthand for: score = score + 1 */
  }

  /* Update the live score display */
  document.getElementById('live-score').textContent = score;

  /* Show the Next button so user can proceed */
  const nextBtn = document.getElementById('next-btn');
  nextBtn.style.display = 'block';
  /* style.display = 'block' makes it visible */

  /* Change button text based on whether this is the last question */
  if (currentIndex === questions.length - 1) {
    /* Last question (index 9 = length 10 minus 1) */
    nextBtn.textContent = 'See Results 🎯';
  } else {
    nextBtn.textContent = 'Next Question →';
  }
}


/* --------------------------------------------------
   FUNCTION 4: nextQuestion()
   Called when: user clicks "Next Question" button
   Job: move to next question OR show results if done
   -------------------------------------------------- */
function nextQuestion() {
  /* Move to the next question */
  currentIndex++;
  /* currentIndex++ is shorthand for: currentIndex = currentIndex + 1 */

  /* Check if there are more questions */
  if (currentIndex < questions.length) {
    /* There are more questions — load the next one */
    loadQuestion();
  } else {
    /* No more questions — show the final result screen */
    showResult();
  }
}


/* --------------------------------------------------
   FUNCTION 5: showResult()
   Called when: user finishes all questions
   Job: calculate stats and display result screen
   -------------------------------------------------- */
function showResult() {
  /* Switch to the result screen */
  showScreen('result-screen');

  /* Calculate stats */
  const total   = questions.length;       /* 10 */
  const wrong   = total - score;          /* e.g. 10 - 8 = 2 */
  const percent = Math.round((score / total) * 100);
  /* Math.round() rounds 83.33 to 83 */
  /* (score/total)*100 converts fraction to percentage */

  /* -- UPDATE SCORE DISPLAY -- */
  /* Shows "8/10" */
  document.getElementById('score-display').textContent
    = score + '/' + total;

  /* Shows "80% correct" */
  document.getElementById('score-pct').textContent
    = percent + '% correct';

  /* Shows correct count in green stat box */
  document.getElementById('correct-count').textContent = score;

  /* Shows wrong count in red stat box */
  document.getElementById('wrong-count').textContent = wrong;

  /* Shows percentage in third stat box */
  document.getElementById('pct-count').textContent = percent + '%';


  /* -- DYNAMIC FEEDBACK based on score -- */
  /* Show different emoji, title, message based on how well they did */

  let emoji, title, subtitle;
  /* "let" because we'll assign them below */

  if (percent === 100) {
    /* Perfect score */
    emoji    = '🏆';
    title    = 'Perfect score!';
    subtitle = 'You aced every question!';

  } else if (percent >= 80) {
    /* 80% or more */
    emoji    = '🎉';
    title    = 'Excellent!';
    subtitle = 'You really know your stuff!';

  } else if (percent >= 60) {
    /* 60% or more */
    emoji    = '😊';
    title    = 'Good job!';
    subtitle = "A bit more practice and you'll be a pro.";

  } else if (percent >= 40) {
    /* 40% or more */
    emoji    = '🤔';
    title    = 'Not bad!';
    subtitle = 'Keep studying and try again.';

  } else {
    /* Below 40% */
    emoji    = '😅';
    title    = 'Better luck next time!';
    subtitle = "Don't give up — try again!";
  }

  /* Put the feedback into the HTML elements */
  document.getElementById('result-emoji').textContent    = emoji;
  document.getElementById('result-title').textContent    = title;
  document.getElementById('result-subtitle').textContent = subtitle;
}


/* --------------------------------------------------
   FUNCTION 6: restartQuiz()
   Called when: user clicks "Play Again" button
   Job: just call startQuiz() — it already resets everything
   -------------------------------------------------- */
function restartQuiz() {
  startQuiz();
  /* startQuiz() already resets currentIndex, score, and answered */
  /* So no extra code needed here */
}


/* --------------------------------------------------
   FUNCTION 7: showStart()
   Called when: user clicks "Back to Home" button
   Job: go back to the start screen
   -------------------------------------------------- */
function showStart() {
  showScreen('start-screen');
}