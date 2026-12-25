/* =========================================================
   GTO Poker Academy TH — Interactive Logic
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initPositionsTable();
  initPreflopMatrix();
  initMathCalculators();
  initStreetTabs();
  initPostflopTextures();
  initTurnRunoutLab();
  initRiverBlockerLab();
  initHandWalkthrough();
  initGtoTrainer();
});

// ---------------------------------------------------------
// Helper: Render a Playing Card HTML
// ---------------------------------------------------------
function createCardHTML(rank, suitClass, suitSym, sizeClass = '', streetBadge = '') {
  const newCls = streetBadge ? ' is-new-card' : '';
  const dataAttr = streetBadge ? ` data-street="${streetBadge}"` : '';
  return `<div class="playing-card ${suitClass} ${sizeClass}${newCls}"${dataAttr}><span>${rank}</span><i>${suitSym}</i></div>`;
}

// ---------------------------------------------------------
// 0. Mobile Navigation
// ---------------------------------------------------------
function initMobileNav() {
  const btn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('navLinks');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

// ---------------------------------------------------------
// 1. Interactive 6-Max Positions Table
// ---------------------------------------------------------
function initPositionsTable() {
  const seats = document.querySelectorAll('.seat');
  const detailEl = document.getElementById('positionDetail');

  function renderPosition(posKey) {
    const data = POSITION_DATA[posKey];
    if (!data) return;

    seats.forEach(s => s.classList.toggle('active', s.dataset.pos === posKey));

    detailEl.innerHTML = `
      <div class="pos-header">
        <div>
          <span class="pill pill-emerald">${data.tag}</span>
          <h3 style="margin-top:8px;">${data.name}</h3>
        </div>
      </div>
      <p class="card-desc" style="margin-bottom:14px;">${data.desc}</p>
      <div class="pos-meta-grid">
        <div class="pos-meta-box">
          <span>ความกว้าง Range (RFI / Defend)</span>
          <strong class="emerald mono">${data.rfi}</strong>
        </div>
        <div class="pos-meta-box">
          <span>ความได้เปรียบด้านตำแหน่ง</span>
          <strong class="gold">${data.advantage}</strong>
        </div>
      </div>
      <h4 style="font-size:0.94rem; color:#fff; margin-bottom:6px;">เคล็ดลับ GTO สำหรับตำแหน่ง ${posKey}</h4>
      <ul class="pos-tips">
        ${data.tips.map(t => `<li>${t}</li>`).join('')}
      </ul>
    `;
  }

  seats.forEach(seat => {
    seat.addEventListener('click', () => renderPosition(seat.dataset.pos));
  });

  // Default to BTN
  renderPosition('BTN');
}

// ---------------------------------------------------------
// 2. Interactive 13x13 GTO Preflop Matrix
// ---------------------------------------------------------
function initPreflopMatrix() {
  const matrixEl = document.getElementById('preflopMatrix');
  const tabBtns = document.querySelectorAll('#rangeTabs .tab-btn');
  const titleEl = document.getElementById('rangeTitle');
  const subEl = document.getElementById('rangeSubtitle');
  const summaryBarsEl = document.getElementById('rangeSummaryBars');

  let currentRangeKey = 'UTG';
  let selectedHand = 'AKs';

  function getHandCode(row, col) {
    const r1 = RANKS[row];
    const r2 = RANKS[col];
    if (row === col) return `${r1}${r2}`;
    if (row < col) return `${r1}${r2}s`;
    return `${r2}${r1}o`;
  }

  function getCombos(hand) {
    if (hand.length === 2) return 6; // Pair
    return hand.endsWith('s') ? 4 : 12; // Suited=4, Offsuit=12
  }

  function getCellGradient(raisePct, callPct) {
    const rEnd = raisePct;
    const cEnd = raisePct + callPct;
    return `linear-gradient(90deg, #ef4444 0%, #dc2626 ${rEnd}%, #10b981 ${rEnd}%, #059669 ${cEnd}%, #1e293b ${cEnd}%, #1e293b 100%)`;
  }

  function inspectHand(hand) {
    selectedHand = hand;
    const meta = RANGE_META[currentRangeKey];
    const [r, c] = meta.hands[hand] || [0, 0];
    const f = Math.max(0, 100 - r - c);

    // Highlight selected cell
    matrixEl.querySelectorAll('.matrix-cell').forEach(cell => {
      cell.classList.toggle('selected', cell.dataset.hand === hand);
    });

    const isPair = hand.length === 2;
    const isSuited = hand.endsWith('s');
    const combos = getCombos(hand);
    const typeText = isPair ? 'Pocket Pair • 6 Combos' : isSuited ? 'Suited • 4 Combos' : 'Offsuit • 12 Combos';

    document.getElementById('inspHand').textContent = hand;
    document.getElementById('inspType').textContent = typeText;

    // Render sample mini cards
    const r1 = hand[0];
    const r2 = hand[1];
    const cardsEl = document.getElementById('inspCards');
    if (isSuited) {
      cardsEl.innerHTML = createCardHTML(r1, 'spade', '♠', 'tiny') + createCardHTML(r2, 'spade', '♠', 'tiny');
    } else if (isPair) {
      cardsEl.innerHTML = createCardHTML(r1, 'spade', '♠', 'tiny') + createCardHTML(r2, 'heart', '♥', 'tiny');
    } else {
      cardsEl.innerHTML = createCardHTML(r1, 'spade', '♠', 'tiny') + createCardHTML(r2, 'diamond', '♦', 'tiny');
    }

    // Frequency breakdown
    document.getElementById('inspFreqs').innerHTML = `
      <div class="freq-item">
        <span class="freq-item-left"><i class="dot raise"></i> ${meta.raiseLabel}</span>
        <strong class="mono ${r > 0 ? 'crimson' : 'muted'}">${r}%</strong>
      </div>
      <div class="freq-item">
        <span class="freq-item-left"><i class="dot call"></i> ${meta.callLabel}</span>
        <strong class="mono ${c > 0 ? 'emerald' : 'muted'}">${c}%</strong>
      </div>
      <div class="freq-item">
        <span class="freq-item-left"><i class="dot fold"></i> Fold (หมอบ)</span>
        <strong class="mono muted">${f}%</strong>
      </div>
    `;

    // GTO explanation
    document.getElementById('inspReason').textContent = getHandExplanation(hand, currentRangeKey, r, c, f);
  }

  function renderMatrix(rangeKey) {
    currentRangeKey = rangeKey;
    const meta = RANGE_META[rangeKey];
    titleEl.textContent = meta.title;
    subEl.textContent = meta.subtitle;

    matrixEl.innerHTML = '';

    let totalRaiseCombos = 0;
    let totalCallCombos = 0;
    const TOTAL_COMBOS = 1326;

    for (let row = 0; row < 13; row++) {
      for (let col = 0; col < 13; col++) {
        const hand = getHandCode(row, col);
        const [r, c] = meta.hands[hand] || [0, 0];
        const combos = getCombos(hand);

        totalRaiseCombos += combos * (r / 100);
        totalCallCombos += combos * (c / 100);

        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'matrix-cell' + (r === 0 && c === 0 ? ' is-fold' : '');
        cell.dataset.hand = hand;
        cell.style.background = getCellGradient(r, c);
        cell.innerHTML = `<span class="matrix-cell-label">${hand}</span>`;

        cell.addEventListener('click', () => inspectHand(hand));
        cell.addEventListener('mouseenter', () => inspectHand(hand));

        matrixEl.appendChild(cell);
      }
    }

    const raisePct = (totalRaiseCombos / TOTAL_COMBOS) * 100;
    const callPct = (totalCallCombos / TOTAL_COMBOS) * 100;
    const foldPct = Math.max(0, 100 - raisePct - callPct);

    summaryBarsEl.innerHTML = `
      <div class="sum-row">
        <div class="sum-row-head">
          <span>${meta.raiseLabel}</span>
          <strong class="mono crimson">${raisePct.toFixed(1)}% <small class="muted">(${Math.round(totalRaiseCombos)} combos)</small></strong>
        </div>
        <div class="sum-track"><div class="sum-fill raise" style="width:${raisePct}%"></div></div>
      </div>
      ${callPct > 0.1 ? `
      <div class="sum-row">
        <div class="sum-row-head">
          <span>${meta.callLabel}</span>
          <strong class="mono emerald">${callPct.toFixed(1)}% <small class="muted">(${Math.round(totalCallCombos)} combos)</small></strong>
        </div>
        <div class="sum-track"><div class="sum-fill call" style="width:${callPct}%"></div></div>
      </div>` : ''}
      <div class="sum-row">
        <div class="sum-row-head">
          <span>Fold</span>
          <strong class="mono muted">${foldPct.toFixed(1)}%</strong>
        </div>
        <div class="sum-track"><div class="sum-fill fold" style="width:${foldPct}%"></div></div>
      </div>
    `;

    inspectHand(selectedHand);
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMatrix(btn.dataset.range);
    });
  });

  renderMatrix('UTG');
}

// ---------------------------------------------------------
// 3. Interactive GTO Math (MDF, Alpha, Bluff Ratio & Pot Odds)
// ---------------------------------------------------------
function initMathCalculators() {
  const slider = document.getElementById('betSizeSlider');
  const presetChips = document.querySelectorAll('.chip-btn');

  function updateMdfUI(betPct) {
    const b = betPct / 100; // bet as fraction of pot (pot = 1)
    const mdf = (1 / (1 + b)) * 100;
    const alpha = (b / (1 + b)) * 100;
    const potOdds = (b / (1 + 2 * b)) * 100;

    // On River, optimal Bluff % in betting range = Pot Odds %
    const bluffPct = potOdds;
    const valuePct = 100 - bluffPct;
    const ratio = valuePct / bluffPct;

    document.getElementById('betSizeBadge').textContent = `${betPct}% Pot`;
    document.getElementById('betSizeValueText').textContent = `${betPct}% ของ Pot`;

    document.getElementById('mdfVal').textContent = `${mdf.toFixed(1)}%`;
    document.getElementById('alphaVal').textContent = `${alpha.toFixed(1)}%`;
    document.getElementById('potOddsVal').textContent = `${potOdds.toFixed(1)}%`;

    const barDef = document.getElementById('mdfBarDefend');
    const barFold = document.getElementById('mdfBarFold');
    barDef.style.width = `${mdf}%`;
    barDef.textContent = `Defend ${mdf.toFixed(1)}%`;
    barFold.style.width = `${alpha}%`;
    barFold.textContent = `Fold ${alpha.toFixed(1)}%`;

    const barVal = document.getElementById('vbBarValue');
    const barBluff = document.getElementById('vbBarBluff');
    barVal.style.width = `${valuePct}%`;
    barVal.textContent = `Value ${valuePct.toFixed(1)}%`;
    barBluff.style.width = `${bluffPct}%`;
    barBluff.textContent = `Bluff ${bluffPct.toFixed(1)}%`;

    document.getElementById('ratioText').textContent = `${ratio.toFixed(1)} : 1`;

    document.getElementById('mathExplainText').innerHTML =
      `เมื่อ Bet <strong>${betPct}% Pot</strong> บน River คู่แข่งต้องการ Equity <strong>${potOdds.toFixed(1)}%</strong> เพื่อ Call เท่าทุน ` +
      `ดังนั้นใน Range การ Bet ของคุณควรมี <strong>Value ${valuePct.toFixed(1)}%</strong> และ <strong>Bluff ${bluffPct.toFixed(1)}%</strong> ` +
      `ส่วนฝั่งตั้งรับต้องป้องกันอย่างน้อย <strong>${mdf.toFixed(1)}%</strong> เพื่อไม่ให้ถูก Bluff ทำกำไรอัตโนมัติ`;

    presetChips.forEach(c => {
      c.classList.toggle('active', Number(c.dataset.size) === Number(betPct));
    });
  }

  slider.addEventListener('input', (e) => updateMdfUI(Number(e.target.value)));
  presetChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const val = Number(chip.dataset.size);
      slider.value = val;
      updateMdfUI(val);
    });
  });

  updateMdfUI(75);

  // Pot Odds & Draws Calculator
  const potInput = document.getElementById('potInput');
  const callInput = document.getElementById('callInput');
  const drawsListEl = document.getElementById('drawsList');

  const COMMON_DRAWS = [
    { name: 'Combo Draw (Flush + OESD)', outs: '15 Outs', equity: 54.1 },
    { name: 'Flush Draw (รอสี)', outs: '9 Outs', equity: 35.0 },
    { name: 'Open-Ended Straight Draw (รอเรียง 2 หัว)', outs: '8 Outs', equity: 31.5 },
    { name: 'Two Overcards (ไพ่สูง 2 ใบ)', outs: '6 Outs', equity: 24.1 },
    { name: 'Gutshot Straight Draw (รอเรียงไส้ใน)', outs: '4 Outs', equity: 16.5 }
  ];

  function updatePotOddsCalc() {
    const pot = Math.max(1, parseFloat(potInput.value) || 1);
    const call = Math.max(1, parseFloat(callInput.value) || 1);
    const finalPot = pot + call; // Pot already includes villain bet? Standard: pot before call + villain bet = pot; user pays call -> total = pot + call?
    // Let's clarify: "ขนาด Pot ปัจจุบัน" = Pot รวมที่คู่แข่ง Bet มาแล้ว -> Equity needed = call / (pot + call)
    const eqNeed = (call / (pot + call)) * 100;
    const ratio = pot / call;

    document.getElementById('calcEquityNeed').textContent = `${eqNeed.toFixed(1)}%`;
    document.getElementById('calcRatio').textContent = `${ratio.toFixed(1)} : 1`;

    drawsListEl.innerHTML = COMMON_DRAWS.map(d => {
      const isProfitable = d.equity >= eqNeed;
      return `
        <div class="draw-row">
          <div class="draw-info">
            <strong>${d.name}</strong>
            <span>${d.outs} • Equity ~${d.equity}% (Flop→River)</span>
          </div>
          <div class="draw-verdict">
            <span class="verdict-pill ${isProfitable ? 'verdict-call' : 'verdict-fold'}">
              ${isProfitable ? '✓ คุ้ม Call (+EV)' : '✕ เสียเปรียบ (-EV)'}
            </span>
          </div>
        </div>
      `;
    }).join('');
  }

  potInput.addEventListener('input', updatePotOddsCalc);
  callInput.addEventListener('input', updatePotOddsCalc);
  updatePotOddsCalc();
}

// ---------------------------------------------------------
// 4. Postflop Street Switcher (Flop / Turn / River)
// ---------------------------------------------------------
function initStreetTabs() {
  const tabs = document.querySelectorAll('#streetTabs .street-tab');
  const panels = document.querySelectorAll('.street-panel');
  if (!tabs.length) return;

  function activateStreet(street) {
    tabs.forEach(tab => {
      const isActive = tab.dataset.street === street;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });
    panels.forEach(panel => {
      panel.classList.toggle('active', panel.id === `panel-${street}`);
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => activateStreet(tab.dataset.street));
  });
}

// ---------------------------------------------------------
// 4A. Flop Board Texture Explorer
// ---------------------------------------------------------
function initPostflopTextures() {
  const tabs = document.querySelectorAll('#textureTabs .texture-btn');
  const viewer = document.getElementById('textureViewer');
  if (!viewer) return;

  function renderTexture(key) {
    const data = TEXTURE_DATA[key];
    if (!data) return;

    tabs.forEach(t => t.classList.toggle('active', t.dataset.texture === key));

    const cardsHtml = data.cards.map(c => createCardHTML(c.r, c.s, c.sym)).join('');

    viewer.innerHTML = `
      <div class="tex-grid">
        <div class="tex-board-display">
          <span class="muted small-text">ตัวอย่างหน้าไพ่ Flop (BTN vs BB)</span>
          <div class="tex-cards-row">${cardsHtml}</div>
          <div class="tex-strategy-badge">${data.strategyBadge}</div>
        </div>
        <div>
          <h3 style="font-size:1.3rem; margin-bottom:8px;">${data.name}</h3>
          <p class="card-desc" style="margin-bottom:14px;">${data.summary}</p>
          <div class="adv-meters">
            <div class="adv-meter-row">
              <label>
                <span>BTN Range Advantage</span>
                <strong class="mono emerald">${data.btnRangeAdv}%</strong>
              </label>
              <div class="adv-track">
                <div class="adv-fill" style="width:${data.btnRangeAdv}%; background: linear-gradient(90deg, #10b981, #34d399);"></div>
              </div>
            </div>
            <div class="adv-meter-row">
              <label>
                <span>BTN Nut Advantage</span>
                <strong class="mono gold">${data.btnNutAdv}%</strong>
              </label>
              <div class="adv-track">
                <div class="adv-fill" style="width:${data.btnNutAdv}%; background: linear-gradient(90deg, #f59e0b, #fbbf24);"></div>
              </div>
            </div>
          </div>
          <ul class="pos-tips">
            ${data.details.map(d => `<li>${d}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  }

  tabs.forEach(btn => {
    btn.addEventListener('click', () => renderTexture(btn.dataset.texture));
  });

  renderTexture('dry_high');
}

// ---------------------------------------------------------
// 4B. Turn Runout Analyzer Lab
// ---------------------------------------------------------
function initTurnRunoutLab() {
  const tabs = document.querySelectorAll('#turnRunoutTabs .texture-btn');
  const viewer = document.getElementById('turnRunoutViewer');
  if (!viewer || typeof TURN_RUNOUT_DATA === 'undefined') return;

  function renderTurn(key) {
    const data = TURN_RUNOUT_DATA[key];
    if (!data) return;

    tabs.forEach(t => t.classList.toggle('active', t.dataset.turn === key));

    const flopHtml = TURN_BASE_FLOP.map(c => createCardHTML(c.r, c.s, c.sym)).join('');
    const turnHtml = createCardHTML(data.card.r, data.card.s, data.card.sym, '', 'TURN');

    const mixHtml = data.mix.map(seg =>
      `<div class="seg ${seg.cls}" style="width:${seg.pct}%">${seg.pct >= 16 ? `${seg.label} (${seg.pct}%)` : `${seg.pct}%`}</div>`
    ).join('');

    viewer.innerHTML = `
      <div class="tex-grid">
        <div class="tex-board-display">
          <span class="muted small-text">Flop J♠ 8♦ 4♣ + ใบ Turn (BTN vs BB)</span>
          <div class="tex-cards-row">${flopHtml}${turnHtml}</div>
          <div class="tex-strategy-badge">${data.badge}</div>
          <div style="width:100%;">
            <div class="solver-bar-label" style="margin-bottom:6px;">
              <span>ความถี่ GTO ของ BTN บน Turn นี้</span>
              <span class="mono muted">100%</span>
            </div>
            <div class="stacked-bar">${mixHtml}</div>
          </div>
        </div>
        <div>
          <h3 style="font-size:1.3rem; margin-bottom:8px;">${data.label}</h3>
          <p class="card-desc" style="margin-bottom:14px;">${data.summary}</p>
          <div class="adv-meters" style="margin: 12px 0 14px;">
            <div class="adv-meter-row">
              <label>
                <span>BTN Advantage (ฝั่งบุก) vs BB Advantage (ฝั่งรับ)</span>
                <strong class="mono ${data.btnAdv >= 55 ? 'emerald' : 'gold'}">BTN ${data.btnAdv}% • BB ${data.bbAdv}%</strong>
              </label>
              <div class="adv-track">
                <div class="adv-fill" style="width:${data.btnAdv}%; background: linear-gradient(90deg, #10b981, #34d399);"></div>
              </div>
            </div>
          </div>
          <div class="lab-buckets-grid">
            <div class="bucket-box val">
              <strong class="emerald">Bet Value</strong>
              <p>${data.valueHands}</p>
            </div>
            <div class="bucket-box chk">
              <strong class="blue">Check Back</strong>
              <p>${data.checkHands}</p>
            </div>
            <div class="bucket-box blf">
              <strong class="crimson">Semi-Bluff</strong>
              <p>${data.bluffHands}</p>
            </div>
          </div>
          <p class="math-explain" style="margin-top:10px;">${data.keyTakeaway}</p>
        </div>
      </div>
    `;
  }

  tabs.forEach(btn => {
    btn.addEventListener('click', () => renderTurn(btn.dataset.turn));
  });

  renderTurn('brick');
}

// ---------------------------------------------------------
// 4C. River Decision & Blocker Lab
// ---------------------------------------------------------
function initRiverBlockerLab() {
  const tabs = document.querySelectorAll('#riverSpotTabs .texture-btn');
  const viewer = document.getElementById('riverSpotViewer');
  if (!viewer || typeof RIVER_SPOTS_DATA === 'undefined') return;

  function renderRiver(key) {
    const data = RIVER_SPOTS_DATA[key];
    if (!data) return;

    tabs.forEach(t => t.classList.toggle('active', t.dataset.river === key));

    const boardHtml = data.board.map((c, idx) =>
      createCardHTML(c.r, c.s, c.sym, 'small', idx === 4 ? 'RIVER' : '')
    ).join('');
    const heroHtml = data.heroCards.map(c => createCardHTML(c.r, c.s, c.sym, 'tiny')).join('');

    const mixHtml = data.mix.map(seg =>
      `<div class="seg ${seg.cls}" style="width:${seg.pct}%">${seg.pct >= 14 ? `${seg.label} (${seg.pct}%)` : `${seg.pct}%`}</div>`
    ).join('');

    viewer.innerHTML = `
      <div class="tex-grid">
        <div class="tex-board-display">
          <span class="muted small-text">${data.position}</span>
          <div class="tex-cards-row">${boardHtml}</div>
          <div class="lab-hero-strip">
            <span class="hero-tag">HERO HAND</span>
            <div class="mini-cards-pair">${heroHtml}</div>
          </div>
          <div class="tex-strategy-badge">${data.badge}</div>
          <div style="width:100%;">
            <div class="solver-bar-label" style="margin-bottom:6px;">
              <span>GTO River Action Mix</span>
              <span class="mono muted">${data.tag}</span>
            </div>
            <div class="stacked-bar">${mixHtml}</div>
          </div>
        </div>
        <div>
          <h3 style="font-size:1.3rem; margin-bottom:8px;">${data.label}</h3>
          <p class="card-desc" style="margin-bottom:14px;">${data.summary}</p>
          <div class="lab-buckets-grid two-col">
            <div class="bucket-box val">
              <strong class="emerald">✓ จุดเด่น / Positive Blocker</strong>
              <p>${data.blockerGood}</p>
            </div>
            <div class="bucket-box blf">
              <strong class="gold">★ จุดที่ต้องระวัง / เปรียบเทียบ</strong>
              <p>${data.blockerAvoid}</p>
            </div>
          </div>
          <p class="math-explain" style="margin-top:10px;">${data.mathNote}</p>
        </div>
      </div>
    `;
  }

  tabs.forEach(btn => {
    btn.addEventListener('click', () => renderRiver(btn.dataset.river));
  });

  renderRiver('block_bet');
}

// ---------------------------------------------------------
// 4D. Full Hand Walkthrough (Flop -> Turn -> River)
// ---------------------------------------------------------
function initHandWalkthrough() {
  const stepBtns = document.querySelectorAll('#walkthroughStepper .step-pill');
  const viewer = document.getElementById('walkthroughViewer');
  if (!viewer || typeof HAND_WALKTHROUGH === 'undefined') return;

  let currentStep = 0;

  function renderStep(stepIdx) {
    currentStep = stepIdx;
    const step = HAND_WALKTHROUGH[stepIdx];
    if (!step) return;

    stepBtns.forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.step) === stepIdx);
    });

    const boardHtml = step.board.map((c, i) => {
      let badge = '';
      if (stepIdx === 1 && i === 3) badge = 'TURN';
      if (stepIdx === 2 && i === 4) badge = 'RIVER';
      return createCardHTML(c.r, c.s, c.sym, 'small', badge);
    }).join('');

    const heroHtml = step.heroCards.map(c => createCardHTML(c.r, c.s, c.sym, 'tiny')).join('');

    viewer.innerHTML = `
      <div class="walkthrough-grid">
        <div class="tex-board-display">
          <div class="wt-metrics">
            <div class="wt-metric">
              <span>POT</span>
              <strong class="mono gold">${step.pot}</strong>
            </div>
            <div class="wt-metric">
              <span>EFF STACK</span>
              <strong class="mono">${step.stack}</strong>
            </div>
            <div class="wt-metric">
              <span>SPR</span>
              <strong class="mono emerald">${step.spr}</strong>
            </div>
          </div>
          <div class="tex-cards-row">${boardHtml}</div>
          <div class="lab-hero-strip">
            <span class="hero-tag">HERO (BTN)</span>
            <div class="mini-cards-pair">${heroHtml}</div>
          </div>
        </div>
        <div>
          <span class="pill pill-gold mono" style="margin-bottom:8px;">${step.street}</span>
          <h4 style="font-size:1.2rem; margin-bottom:12px;">${step.subtitle}</h4>
          <div class="wt-action-line">
            <span class="wt-chip villain">Villain: ${step.villainAction}</span>
            <span class="wt-chip hero">Hero: ${step.heroAction}</span>
          </div>
          <ul class="pos-tips" style="margin-top:8px;">
            <li><strong>ภาพรวม Range:</strong> ${step.rangeNote}</li>
            <li><strong>เหตุผลของแผนนี้:</strong> ${step.whyAction}</li>
          </ul>
          <div class="wt-nav-row">
            ${stepIdx > 0 ? `<button type="button" class="btn btn-secondary btn-sm" id="wtPrevBtn">← ถนนก่อนหน้า</button>` : ''}
            ${stepIdx < HAND_WALKTHROUGH.length - 1
              ? `<button type="button" class="btn btn-primary btn-sm" id="wtNextBtn">ไปถนนถัดไป (${HAND_WALKTHROUGH[stepIdx + 1].street}) →</button>`
              : `<button type="button" class="btn btn-secondary btn-sm" id="wtRestartBtn">ดูใหม่ตั้งแต่ Flop ↻</button>`
            }
          </div>
        </div>
      </div>
    `;

    const prevBtn = document.getElementById('wtPrevBtn');
    const nextBtn = document.getElementById('wtNextBtn');
    const restartBtn = document.getElementById('wtRestartBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => renderStep(stepIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => renderStep(stepIdx + 1));
    if (restartBtn) restartBtn.addEventListener('click', () => renderStep(0));
  }

  stepBtns.forEach(btn => {
    btn.addEventListener('click', () => renderStep(Number(btn.dataset.step)));
  });

  renderStep(0);
}

// ---------------------------------------------------------
// 5. Interactive GTO Decision Trainer (with Street Filters)
// ---------------------------------------------------------
function initGtoTrainer() {
  let activeFilter = 'all';
  let filteredScenarios = [...TRAINER_SCENARIOS];
  let idx = 0;
  let score = 0;
  let streak = 0;

  const filterBtns = document.querySelectorAll('#trainerFilters .filter-chip');
  const qIndexEl = document.getElementById('qIndex');
  const qTotalEl = document.getElementById('qTotal');
  const qCatEl = document.getElementById('qCategory');
  const scoreEl = document.getElementById('scoreVal');
  const streakEl = document.getElementById('streakBadge');

  const vPosEl = document.getElementById('qVillainPos');
  const vStackEl = document.getElementById('qVillainStack');
  const vActionEl = document.getElementById('qVillainAction');
  const potEl = document.getElementById('qPot');
  const boardEl = document.getElementById('qBoard');
  const heroCardsEl = document.getElementById('qHeroCards');
  const heroPosEl = document.getElementById('qHeroPos');
  const heroStackEl = document.getElementById('qHeroStack');

  const titleEl = document.getElementById('qTitle');
  const descEl = document.getElementById('qDesc');
  const actionsEl = document.getElementById('qActions');
  const feedbackEl = document.getElementById('qFeedback');
  const fbIconEl = document.getElementById('fbIcon');
  const fbTitleEl = document.getElementById('fbTitle');
  const fbFreqsEl = document.getElementById('fbFreqs');
  const fbExpEl = document.getElementById('fbExplanation');
  const nextBtn = document.getElementById('nextQuestionBtn');

  function applyFilter(filterKey) {
    activeFilter = filterKey;
    filteredScenarios = filterKey === 'all'
      ? [...TRAINER_SCENARIOS]
      : TRAINER_SCENARIOS.filter(s => s.street === filterKey);

    idx = 0;
    score = 0;
    streak = 0;
    scoreEl.textContent = '0';
    streakEl.textContent = '🔥 Streak: 0';
    qTotalEl.textContent = filteredScenarios.length;

    filterBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filterKey);
    });

    loadScenario(0);
  }

  function loadScenario(i) {
    const s = filteredScenarios[i];
    if (!s) return;

    qIndexEl.textContent = i + 1;
    qTotalEl.textContent = filteredScenarios.length;
    qCatEl.textContent = s.category;
    vPosEl.textContent = s.villainPos;
    vStackEl.textContent = s.villainStack;
    vActionEl.textContent = s.villainAction;
    potEl.textContent = s.pot;
    heroPosEl.textContent = s.heroPos;
    heroStackEl.textContent = s.heroStack;

    if (s.board.length === 0) {
      boardEl.innerHTML = `<div class="preflop-tag">รอบ PREFLOP — ยังไม่เปิดไพ่กองกลาง</div>`;
    } else {
      boardEl.innerHTML = s.board.map((c, cardIdx) => {
        let badge = '';
        if (s.board.length === 4 && cardIdx === 3) badge = 'TURN';
        if (s.board.length === 5 && cardIdx === 4) badge = 'RIVER';
        return createCardHTML(c.r, c.s, c.sym, '', badge);
      }).join('');
    }

    heroCardsEl.innerHTML = s.heroCards.map(c => createCardHTML(c.r, c.s, c.sym, 'small')).join('');

    titleEl.textContent = s.title;
    descEl.textContent = s.desc;

    feedbackEl.classList.add('hidden');
    feedbackEl.classList.remove('correct', 'wrong');

    actionsEl.innerHTML = '';
    s.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `action-btn ${opt.style}`;
      btn.textContent = opt.label;
      btn.dataset.id = opt.id;
      btn.addEventListener('click', () => handleAnswer(opt.id, s));
      actionsEl.appendChild(btn);
    });

    nextBtn.textContent = (i === filteredScenarios.length - 1) ? 'เริ่มฝึกใหม่อีกครั้ง ↻' : 'สถานการณ์ถัดไป →';
  }

  function handleAnswer(chosenId, scenario) {
    const isCorrect = chosenId === scenario.correctId;
    const buttons = actionsEl.querySelectorAll('.action-btn');

    buttons.forEach(b => {
      b.disabled = true;
      if (b.dataset.id === scenario.correctId) {
        b.classList.add('is-correct');
      } else if (b.dataset.id === chosenId && !isCorrect) {
        b.classList.add('is-wrong');
      }
    });

    if (isCorrect) {
      score++;
      streak++;
      fbIconEl.textContent = '✓';
      fbTitleEl.textContent = 'ยอดเยี่ยม! ตัดสินใจตรงตามหลัก GTO';
      feedbackEl.classList.add('correct');
    } else {
      streak = 0;
      fbIconEl.textContent = '✕';
      fbTitleEl.textContent = 'ยังไม่ตรงตามหลัก GTO — ลองดูเหตุผลด้านล่าง';
      feedbackEl.classList.add('wrong');
    }

    scoreEl.textContent = score;
    streakEl.textContent = `🔥 Streak: ${streak}`;
    fbFreqsEl.textContent = scenario.freqs;
    fbExpEl.textContent = scenario.explanation;
    feedbackEl.classList.remove('hidden');
  }

  nextBtn.addEventListener('click', () => {
    if (idx === filteredScenarios.length - 1) {
      idx = 0;
      score = 0;
      streak = 0;
      scoreEl.textContent = '0';
      streakEl.textContent = '🔥 Streak: 0';
    } else {
      idx++;
    }
    loadScenario(idx);
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  // Update counts on filter buttons dynamically
  const counts = {
    all: TRAINER_SCENARIOS.length,
    preflop: TRAINER_SCENARIOS.filter(s => s.street === 'preflop').length,
    flop: TRAINER_SCENARIOS.filter(s => s.street === 'flop').length,
    turn: TRAINER_SCENARIOS.filter(s => s.street === 'turn').length,
    river: TRAINER_SCENARIOS.filter(s => s.street === 'river').length
  };
  const labels = {
    all: 'ทั้งหมด',
    preflop: 'Preflop',
    flop: 'Flop',
    turn: 'Turn',
    river: 'River'
  };
  filterBtns.forEach(btn => {
    const key = btn.dataset.filter;
    if (labels[key]) {
      btn.textContent = `${labels[key]} (${counts[key]})`;
    }
  });

  applyFilter('all');
}
