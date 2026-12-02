// resources.js — Resource Library feature
// Depends on: data.js (globals: resources, topics)

(function () {
  // ── Badge class lookup ──────────────────────────────────────
  const badgeClass = {
    PDF:   'badge-pdf',
    Video: 'badge-video',
    Link:  'badge-link'
  };

  // ── Type icon lookup ────────────────────────────────────────
  const typeIcon = {
    PDF:   '📄',
    Video: '▶',
    Link:  '🔗'
  };

  // ── State ───────────────────────────────────────────────────
  let activeFilter = 'All';

  // ── DOM refs ─────────────────────────────────────────────────
  const container = document.getElementById('resources-container');

  // ── Count resources per topic ────────────────────────────────
  function countByTopic(topicName) {
    if (topicName === 'All') return resources.length;
    return resources.filter(r => r.topic === topicName).length;
  }

  // ── Build filter bar ─────────────────────────────────────────
  function buildFilterBar() {
    const bar = document.createElement('div');
    bar.className = 'resource-filter-bar';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Filter resources by topic');

    const filters = ['All', ...topics.map(t => t.name)];

    filters.forEach(label => {
      const btn = document.createElement('button');
      btn.className = 'resource-filter-btn' + (label === 'All' ? ' active' : '');
      btn.dataset.filter = label;
      btn.addEventListener('click', () => setFilter(label));

      const count = countByTopic(label);
      btn.innerHTML =
        escapeHtml(label) +
        ' <span class="resource-filter-count">' + count + '</span>';

      bar.appendChild(btn);
    });

    return bar;
  }

  // ── Build resource cards ─────────────────────────────────────
  function buildCards() {
    const grid = document.createElement('div');
    grid.id = 'resource-grid';
    grid.className = 'resource-grid';

    resources.forEach(r => {
      const card = document.createElement('a');
      card.className = 'card resource-card';
      card.href = r.url;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
      card.dataset.topic = r.topic;
      card.setAttribute('aria-label', r.title + ' — ' + r.type);

      card.innerHTML =
        '<div class="resource-card-header">' +
          '<span class="badge ' + (badgeClass[r.type] || 'badge-link') + '">' +
            typeIcon[r.type] + ' ' + r.type +
          '</span>' +
        '</div>' +
        '<div class="card-title resource-card-title">' + escapeHtml(r.title) + '</div>' +
        '<div class="card-meta">' + escapeHtml(r.topic) + '</div>';

      grid.appendChild(card);
    });

    return grid;
  }

  // ── Filter logic ─────────────────────────────────────────────
  function setFilter(filter) {
    activeFilter = filter;

    // Update button active states
    container.querySelectorAll('.resource-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });

    // Show / hide cards
    const cards = container.querySelectorAll('.resource-card');
    let visible = 0;
    cards.forEach(card => {
      const match = filter === 'All' || card.dataset.topic === filter;
      card.style.display = match ? '' : 'none';
      if (match) visible++;
    });

    // Show empty state if nothing matches
    let empty = container.querySelector('.resource-empty');
    if (visible === 0) {
      if (!empty) {
        empty = document.createElement('p');
        empty.className = 'card-meta resource-empty';
        empty.textContent = 'No resources for this topic yet.';
        container.querySelector('#resource-grid').appendChild(empty);
      }
      empty.hidden = false;
    } else if (empty) {
      empty.hidden = true;
    }
  }

  // ── Utility ──────────────────────────────────────────────────
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ── Init ─────────────────────────────────────────────────────
  function init() {
    container.innerHTML = '';
    container.appendChild(buildFilterBar());
    container.appendChild(buildCards());
  }

  init();
})();
