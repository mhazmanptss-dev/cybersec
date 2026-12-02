// progress.js — Topic Progress Tracker
// Renders topics from data.js as checkbox cards with a live progress bar.
// No localStorage — resets on page refresh (intentional, demo purpose).

(function () {
  const container = document.getElementById('progress-container');

  // ── 1. Build progress bar HTML ──────────────────────────────────────────
  const progressHTML = `
    <div class="progress-label">
      <span id="progress-text">0 / ${topics.length} topics completed</span>
      <span class="progress-pct" id="progress-pct">0%</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" id="progress-fill" style="width: 0%"></div>
    </div>
    <div id="progress-complete-banner" class="progress-complete-banner" hidden>
      🎉 All topics completed! You're ready for the quiz.
    </div>
  `;

  // ── 2. Build topic cards HTML ────────────────────────────────────────────
  const cardsHTML = topics.map(topic => `
    <label class="card topic-card" for="topic-${topic.id}">
      <div class="topic-card-inner">
        <input
          class="topic-checkbox"
          type="checkbox"
          id="topic-${topic.id}"
          data-topic-id="${topic.id}"
          aria-label="Mark ${topic.name} as completed"
        />
        <div class="topic-card-body">
          <div class="card-title">${topic.name}</div>
          <div class="card-meta">${topic.description}</div>
        </div>
        <span class="topic-done-badge badge badge-success" aria-hidden="true">✓ Done</span>
      </div>
    </label>
  `).join('');

  container.innerHTML = progressHTML + cardsHTML;

  // ── 3. Update function ───────────────────────────────────────────────────
  function updateProgress() {
    const checked = container.querySelectorAll('.topic-checkbox:checked').length;
    const total   = topics.length;
    const pct     = Math.round((checked / total) * 100);

    document.getElementById('progress-text').textContent =
      `${checked} / ${total} topics completed`;
    document.getElementById('progress-pct').textContent = `${pct}%`;

    // Animate fill width
    document.getElementById('progress-fill').style.width = `${pct}%`;

    // Show completion banner when all done
    const banner = document.getElementById('progress-complete-banner');
    banner.hidden = pct < 100;
  }

  // ── 4. Visual feedback + event listeners ────────────────────────────────
  container.querySelectorAll('.topic-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', function () {
      const card = this.closest('.topic-card');
      card.classList.toggle('topic-card--done', this.checked);
      updateProgress();
    });
  });
})();
