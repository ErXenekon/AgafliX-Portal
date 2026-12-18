// ============================================================
//  AgafliX Portal — Agalar Ekibi Sayfası
// ============================================================

function initAgalarPage() {
  if (typeof AGAFLIX_AGALAR === 'undefined') return;
  const grid = document.getElementById('agalar-members-grid');
  if (!grid) return;

  const countEl = document.getElementById('agalar-member-count');
  if (countEl) countEl.textContent = AGAFLIX_AGALAR.length;

  grid.innerHTML = AGAFLIX_AGALAR.map((m, i) => `
    <article class="agalar-card" style="--member-accent:${m.accent};animation-delay:${i * 55}ms" data-member-id="${m.id}">
      <div class="agalar-card-banner">
        <div class="agalar-avatar-wrap">
          <img src="${encodeURI(m.img)}" alt="${m.name}" loading="lazy" decoding="async" />
        </div>
        <span class="agalar-nick-pill">${m.nick}</span>
      </div>
      <div class="agalar-card-body">
        <h3>${m.name}</h3>
        <ul class="agalar-traits-list">
          ${m.traits.map(t => `<li>${t}</li>`).join('')}
        </ul>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.agalar-card').forEach(card => {
    card.addEventListener('click', () => openAgalarModal(card.dataset.memberId));
  });
}

function openAgalarModal(memberId) {
  const member = AGAFLIX_AGALAR.find(m => m.id === memberId);
  if (!member) return;

  const overlay = document.getElementById('popup-overlay');
  const popup = document.getElementById('event-popup');
  if (!overlay || !popup) return;

  // Wrapped ödüllerini eşleştir (varsa)
  let awardsHTML = '';
  if (typeof AGAFLIX_WRAPPED_2026 !== 'undefined') {
    const finale = AGAFLIX_WRAPPED_2026.slides?.find(s => s.id === 'finale');
    const row = finale?.leaderboard?.find(l => l.name.toLowerCase().includes(member.name.toLowerCase()));
    if (row && row.awards?.length) {
      awardsHTML = `
        <div class="agalar-modal-awards">
          <span class="agalar-modal-label">🏆 2026 WRAPPED ÖDÜLLERİ (${row.count})</span>
          <div class="agalar-modal-tags">
            ${row.awards.map(a => `<span>🏅 ${a}</span>`).join('')}
          </div>
        </div>
      `;
    }
  }

  popup.innerHTML = `
    <button class="popup-close" id="agalar-popup-close" aria-label="Kapat">✕</button>
    <div class="agalar-modal-head" style="--member-accent:${member.accent}">
      <img src="${encodeURI(member.img)}" alt="${member.name}" class="agalar-modal-img" />
      <div>
        <span class="agalar-nick-pill">${member.nick}</span>
        <h3>${member.name}</h3>
      </div>
    </div>
    <ul class="agalar-traits-list modal-list">
      ${member.traits.map(t => `<li>${t}</li>`).join('')}
    </ul>
    ${awardsHTML}
  `;

  overlay.classList.add('visible');
  popup.classList.add('visible');

  const close = () => {
    overlay.classList.remove('visible');
    popup.classList.remove('visible');
  };
  document.getElementById('agalar-popup-close')?.addEventListener('click', close);
  overlay.onclick = close;
}
