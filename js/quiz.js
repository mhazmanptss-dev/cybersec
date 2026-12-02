// quiz.js — Quiz MCQ feature
// Depends on: quizData (global) from data.js

(function () {
  'use strict';

  // ── State ──────────────────────────────────────────────
  let userAnswers = new Array(quizData.length).fill(undefined);
  let submitted = false;
  let timerInterval = null;
  let secondsLeft = 10 * 60; // 10 minutes

  // ── Entry point ────────────────────────────────────────
  function initQuiz() {
    const container = document.getElementById('quiz-container');
    if (!container) return;
    renderQuiz(container);
  }

  // ── Render all questions ───────────────────────────────
  function renderQuiz(container) {
    container.innerHTML = '';
    secondsLeft = 10 * 60;
    submitted = false;
    userAnswers = new Array(quizData.length).fill(undefined);
    if (timerInterval) clearInterval(timerInterval);

    // Timer bar
    container.appendChild(buildTimerBar());
    startTimer();

    // Question cards
    quizData.forEach(function (q, idx) {
      container.appendChild(buildQuestionCard(q, idx));
    });

    // Warning banner (hidden by default)
    const warning = document.createElement('p');
    warning.id = 'quiz-warning';
    warning.className = 'quiz-warning';
    warning.textContent = '⚠️ Please answer all questions before submitting.';
    warning.hidden = true;
    container.appendChild(warning);

    // Submit button
    const submitBtn = document.createElement('button');
    submitBtn.id = 'quiz-submit';
    submitBtn.className = 'btn btn-primary';
    submitBtn.textContent = 'Submit Quiz';
    submitBtn.addEventListener('click', handleSubmit);
    container.appendChild(submitBtn);

    // Result panel (hidden until submitted)
    container.appendChild(buildResultPanel());
  }

  // ── Build timer bar ────────────────────────────────────
  function buildTimerBar() {
    const wrapper = document.createElement('div');
    wrapper.className = 'quiz-timer-bar';

    const icon = document.createElement('span');
    icon.className = 'quiz-timer-icon';
    icon.textContent = '⏱';

    const label = document.createElement('span');
    label.textContent = 'Time Remaining: ';

    const display = document.createElement('span');
    display.id = 'quiz-timer-display';
    display.className = 'quiz-timer-display';
    display.textContent = '10:00';

    wrapper.appendChild(icon);
    wrapper.appendChild(label);
    wrapper.appendChild(display);
    return wrapper;
  }

  // ── Start countdown timer ──────────────────────────────
  function startTimer() {
    function tick() {
      const display = document.getElementById('quiz-timer-display');
      if (!display || submitted) {
        clearInterval(timerInterval);
        return;
      }
      secondsLeft--;
      const mins = Math.floor(secondsLeft / 60);
      const secs = secondsLeft % 60;
      display.textContent = mins + ':' + String(secs).padStart(2, '0');

      // Warning colour when < 2 minutes
      const bar = display.closest('.quiz-timer-bar');
      if (bar) {
        bar.classList.toggle('quiz-timer-warning', secondsLeft <= 120);
        bar.classList.toggle('quiz-timer-danger', secondsLeft <= 30);
      }

      if (secondsLeft <= 0) {
        clearInterval(timerInterval);
        display.textContent = '0:00';
        handleSubmit(true); // auto-submit on timeout
      }
    }
    timerInterval = setInterval(tick, 1000);
  }

  // ── Build a single question card ──────────────────────
  function buildQuestionCard(q, idx) {
    const card = document.createElement('div');
    card.className = 'card quiz-card';
    card.dataset.qindex = idx;

    // Question header
    const header = document.createElement('p');
    header.className = 'quiz-question-text';
    header.innerHTML =
      '<span class="quiz-q-num">Q' + (idx + 1) + '</span> ' +
      escapeHtml(q.question);
    card.appendChild(header);

    // Options list
    const optionsList = document.createElement('ul');
    optionsList.className = 'quiz-options';
    q.options.forEach(function (optText, optIdx) {
      const li = document.createElement('li');
      li.className = 'quiz-option';
      li.dataset.optindex = optIdx;

      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'q' + idx;
      radio.id = 'q' + idx + '_opt' + optIdx;
      radio.value = optIdx;
      radio.addEventListener('change', function () {
        userAnswers[idx] = optIdx;
        // Highlight selected state within this card
        optionsList.querySelectorAll('.quiz-option').forEach(function (el) {
          el.classList.remove('quiz-option--selected');
        });
        li.classList.add('quiz-option--selected');
      });

      const label = document.createElement('label');
      label.htmlFor = radio.id;
      label.textContent = optText;

      li.appendChild(radio);
      li.appendChild(label);
      optionsList.appendChild(li);
    });

    card.appendChild(optionsList);
    return card;
  }

  // ── Build result panel (hidden initially) ─────────────
  function buildResultPanel() {
    const panel = document.createElement('div');
    panel.id = 'quiz-result';
    panel.className = 'quiz-result';
    panel.hidden = true;

    const scoreEl = document.createElement('p');
    scoreEl.id = 'quiz-result-score';
    scoreEl.className = 'quiz-result-score';

    const msgEl = document.createElement('p');
    msgEl.id = 'quiz-result-msg';
    msgEl.className = 'quiz-result-msg';

    const tryAgainBtn = document.createElement('button');
    tryAgainBtn.className = 'btn btn-outline';
    tryAgainBtn.textContent = '🔄 Try Again';
    tryAgainBtn.addEventListener('click', handleReset);

    panel.appendChild(scoreEl);
    panel.appendChild(msgEl);
    panel.appendChild(tryAgainBtn);
    return panel;
  }

  // ── Handle submit ──────────────────────────────────────
  function handleSubmit(isTimeout) {
    if (submitted) return;

    // Check for unanswered questions (skip check if auto-submit on timeout)
    if (isTimeout !== true) {
      const unanswered = userAnswers.some(function (a) { return a === undefined; });
      const warning = document.getElementById('quiz-warning');
      if (unanswered) {
        warning.hidden = false;
        warning.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      warning.hidden = true;
    }

    submitted = true;
    if (timerInterval) clearInterval(timerInterval);

    // Disable all radios
    document.querySelectorAll('#quiz-container input[type="radio"]').forEach(function (r) {
      r.disabled = true;
    });

    // Highlight correct / incorrect on each card, add explanation
    let score = 0;
    document.querySelectorAll('.quiz-card').forEach(function (card) {
      const idx = parseInt(card.dataset.qindex, 10);
      const correctIdx = quizData[idx].answer;
      const chosenIdx = userAnswers[idx];

      if (chosenIdx === correctIdx) score++;

      card.querySelectorAll('.quiz-option').forEach(function (li) {
        const optIdx = parseInt(li.dataset.optindex, 10);
        if (optIdx === correctIdx) {
          li.classList.add('quiz-option--correct');
        } else if (optIdx === chosenIdx && chosenIdx !== correctIdx) {
          li.classList.add('quiz-option--wrong');
        }
      });

      // Append explanation if exists
      if (quizData[idx].explanation) {
        const exp = document.createElement('div');
        exp.className = 'quiz-explanation';
        exp.innerHTML = '<span class="quiz-explanation-label">💡 Explanation:</span> ' +
          escapeHtml(quizData[idx].explanation);
        card.appendChild(exp);
      }
    });

    // Show result panel
    showResult(score);

    // Hide submit button
    document.getElementById('quiz-submit').hidden = true;
  }

  // ── Show result panel ──────────────────────────────────
  function showResult(score) {
    const total = quizData.length;
    let msg;
    if (score >= 9) {
      msg = '🏆 Outstanding! Perfect score!';
    } else if (score >= 8) {
      msg = '🎉 Excellent work!';
    } else if (score >= 6) {
      msg = '👍 Good Job!';
    } else if (score >= 4) {
      msg = '📖 Keep Studying!';
    } else {
      msg = '💪 Don\'t give up — review and try again!';
    }

    document.getElementById('quiz-result-score').textContent = 'Score: ' + score + ' / ' + total;
    document.getElementById('quiz-result-msg').textContent = msg;

    // Add a grade bar
    const pct = Math.round((score / total) * 100);
    const existing = document.getElementById('quiz-result-bar');
    if (!existing) {
      const barWrapper = document.createElement('div');
      barWrapper.className = 'progress-track quiz-result-bar-track';
      const fill = document.createElement('div');
      fill.id = 'quiz-result-bar';
      fill.className = 'progress-fill';
      fill.style.width = '0%';
      barWrapper.appendChild(fill);

      const panel = document.getElementById('quiz-result');
      panel.insertBefore(barWrapper, panel.children[1]);

      // Animate fill after small delay
      setTimeout(function () { fill.style.width = pct + '%'; }, 50);
    }

    const panel = document.getElementById('quiz-result');
    panel.hidden = false;
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // ── Handle reset ───────────────────────────────────────
  function handleReset() {
    if (timerInterval) clearInterval(timerInterval);
    renderQuiz(document.getElementById('quiz-container'));
  }

  // ── Utility ────────────────────────────────────────────
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ── Init on DOMContentLoaded ───────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initQuiz);
  } else {
    initQuiz();
  }
})();
