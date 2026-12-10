
(function initEcfWalletCalculator() {
  const mount = document.getElementById('ecf-wallet-calculator-root');
  if (!mount) return;

  let siteConfig = {};
  let factors = {};
  let wallet = { currentBalance: 0 };
  let selectedModule = 'MOD_BUNDLE';

  mount.innerHTML = `
    <div style="max-width:920px;margin:2rem auto;padding:28px;background:#ffffff;border:1px solid #d1fae5;border-radius:16px;box-shadow:0 10px 25px rgba(0,0,0,0.06);font-family:inherit;">
      <!-- Prepaid Wallet Bar -->
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;padding:18px;background:#064e3b;color:#ffffff;border-radius:12px;margin-bottom:20px;">
        <div>
          <div style="font-size:12px;letter-spacing:0.06em;text-transform:uppercase;color:#6ee7b7;" id="ecf-rate-label">ECF Prepaid Service Wallet (1 PC = ₹10)</div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:8px;">
            <input id="ecf-wallet-id" type="text" placeholder="WhatsApp / Email ID" style="padding:8px 12px;border-radius:8px;border:none;color:#111827;font-size:14px;width:210px;" />
            <strong id="ecf-wallet-bal" style="font-size:17px;">Balance: 0 PC</strong>
            <span id="ecf-low-badge" style="display:none;padding:3px 10px;background:#f59e0b;color:#111827;border-radius:999px;font-size:12px;font-weight:700;">Low Balance</span>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" data-pack="PACK_STARTER" class="ecf-topup-btn" style="padding:8px 12px;background:#10b981;color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer;font-size:13px;">+500 PC (₹5k)</button>
          <button type="button" data-pack="PACK_GROWTH" class="ecf-topup-btn" style="padding:8px 12px;background:#10b981;color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer;font-size:13px;">+2,625 PC (₹25k)</button>
          <button type="button" data-pack="PACK_POA" class="ecf-topup-btn" style="padding:8px 12px;background:#f59e0b;color:#111827;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-size:13px;">+27,500 PC (₹2.5L)</button>
        </div>
      </div>

      <!-- Asset Inputs -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-bottom:18px;">
        <input id="ecf-name" type="text" placeholder="Contact Name *" style="padding:11px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;" />
        <input id="ecf-org" type="text" placeholder="Organisation / Facility" style="padding:11px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;" />
        <input id="ecf-whatsapp" type="text" placeholder="Mobile / WhatsApp *" style="padding:11px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;" />
        <select id="ecf-category" style="padding:11px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;"></select>
        <input id="ecf-capacity" type="number" value="100" min="1" placeholder="Capacity (kW / MWh / EVs)" style="padding:11px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;" />
        <input id="ecf-startyear" type="number" value="2022" min="2019" max="2026" placeholder="Start Year" style="padding:11px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;" />
      </div>

      <!-- Live Calculation Summary -->
      <div style="padding:16px;background:#ecfdf5;border-radius:12px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;">
        <div>
          <span style="font-size:14px;color:#374151;">Estimated Mitigation: </span>
          <strong id="ecf-cum-tco2" style="font-size:20px;color:#065f46;">552 tCO₂e</strong>
          <span id="ecf-ann-tco2" style="font-size:13px;color:#4b5563;margin-left:6px;">(110.4 tCO₂e/yr)</span>
        </div>
        <div>
          <span style="font-size:14px;color:#374151;">Selected Service Cost: </span>
          <strong id="ecf-mod-cost" style="font-size:20px;color:#047857;">1,576 PC (₹15,760)</strong>
        </div>
      </div>

      <!-- 4 Service Modules -->
      <div id="ecf-modules-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;margin-bottom:18px;"></div>

      <!-- Action Buttons -->
      <div style="display:flex;flex-wrap:wrap;gap:12px;">
        <button type="button" id="ecf-submit-paid" style="flex:1;min-width:240px;padding:13px 20px;background:#047857;color:#fff;border:none;border-radius:10px;font-weight:700;font-size:15px;cursor:pointer;">Deduct Credits & Submit Action</button>
        <button type="button" id="ecf-submit-free" style="padding:13px 20px;background:#fff;color:#065f46;border:1px solid #047857;border-radius:10px;font-weight:600;font-size:14px;cursor:pointer;">Save Free Estimate Only</button>
      </div>
      <div id="ecf-status-box" style="display:none;margin-top:14px;padding:12px;background:#f3f4f6;border-radius:8px;font-size:14px;color:#111827;"></div>
    </div>
  `;

  const el = (id) => document.getElementById(id);

  function recalculate() {
    const cat = el('ecf-category').value || 'solar_grid';
    const cap = Number(el('ecf-capacity').value) || 0;
    const yr = Math.max(2019, Math.min(2026, Number(el('ecf-startyear').value) || 2022));
    const years = 2026 - yr + 1;
    const f = factors[cat] || { ceaFactor: 0.736, yieldPerUnit: 1.5 };
    const cea = Number(f.ceaFactor || 3.2);
    const ann = Number((cap * f.yieldPerUnit * cea).toFixed(2));
    const cum = Number((ann * years).toFixed(2));
    const pcInr = Number(siteConfig.PC_Value_INR || 10);

    el('ecf-cum-tco2').textContent = `${cum.toLocaleString()} tCO₂e`;
    el('ecf-ann-tco2').textContent = `(${ann} tCO₂e/yr × ${years} yrs)`;

    const defs = [
      { key: 'MOD_ALIGN', title: '1. Basic: Alignment & Bundling', desc: 'Methodology mapping, baseline check & cohort pooling', pc: Math.ceil(Number(siteConfig.Mod_Align_Floor_PC || 100) + cum * Number(siteConfig.Mod_Align_Rate_PC_Per_Ton || 0.05)) },
      { key: 'MOD_POA', title: '2. Medium: PoA + CPA Filing', desc: 'CPA design document drafting & registry inclusion pool', pc: Math.ceil(Number(siteConfig.Mod_PoA_Floor_PC || 600) + cum * Number(siteConfig.Mod_PoA_Rate_PC_Per_Ton || 0.25)) },
      { key: 'MOD_CERT', title: '3. Verification & Certification', desc: 'VVB desk audit coordination & credit issuance handling', pc: Math.ceil(Number(siteConfig.Mod_Cert_Floor_PC || 800) + cum * Number(siteConfig.Mod_Cert_Rate_PC_Per_Ton || 0.25)) },
      { key: 'MOD_BUNDLE', title: '4. Premium: All-Together Bundle', desc: 'Complete end-to-end Alignment + PoA + VVB Certification', pc: Math.ceil(Number(siteConfig.Mod_Bundle_Floor_PC || 1300) + cum * Number(siteConfig.Mod_Bundle_Rate_PC_Per_Ton || 0.50)) }
    ];

    const grid = el('ecf-modules-grid');
    grid.innerHTML = '';
    defs.forEach((m) => {
      const active = m.key === selectedModule;
      if (active) {
        el('ecf-mod-cost').textContent = `${m.pc.toLocaleString()} PC (₹${(m.pc * pcInr).toLocaleString()})`;
        el('ecf-submit-paid').textContent = `Deduct ${m.pc.toLocaleString()} PC & Submit Action`;
      }
      const card = document.createElement('div');
      card.style.cssText = `padding:14px;border-radius:12px;cursor:pointer;border:2px solid ${active ? '#059669' : '#e5e7eb'};background:${active ? '#ecfdf5' : '#ffffff'};`;
      card.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;"><strong>${m.title}</strong><span style="padding:3px 9px;background:#d1fae5;color:#065f46;border-radius:999px;font-size:12px;font-weight:700;">${m.pc.toLocaleString()} PC</span></div><p style="margin:6px 0 0;font-size:12px;color:#4b5563;">${m.desc}</p>`;
      card.onclick = () => { selectedModule = m.key; recalculate(); };
      grid.appendChild(card);
    });
  }

  async function lookupWallet(id) {
    if (!id) return;
    const res = await fetch(`${ECF_APPS_SCRIPT_URL}?action=wallet&walletId=${encodeURIComponent(id)}`);
    const data = await res.json();
    if (data.wallet) {
      wallet = data.wallet;
      el('ecf-wallet-bal').textContent = `Balance: ${wallet.currentBalance} PC`;
      const thresh = Number(siteConfig.Wallet_Low_Balance_Threshold || 200);
      el('ecf-low-badge').style.display = (wallet.currentBalance > 0 && wallet.currentBalance < thresh) ? 'inline-block' : 'none';
    }
  }

  // Load live sheet config & factors
  fetch(ECF_APPS_SCRIPT_URL).then((r) => r.json()).then((data) => {
    siteConfig = data.siteConfig || {};
    factors = data.factors || {};
    el('ecf-rate-label').textContent = `ECF Prepaid Service Wallet (1 PC = ₹${siteConfig.PC_Value_INR || 10})`;
    const sel = el('ecf-category');
    Object.entries(factors).forEach(([k, v]) => {
      const opt = document.createElement('option');
      opt.value = k;
      opt.textContent = v.label;
      sel.appendChild(opt);
    });
    recalculate();
  });

  ['ecf-category', 'ecf-capacity', 'ecf-startyear'].forEach((id) => el(id).addEventListener('input', recalculate));
  el('ecf-whatsapp').addEventListener('input', (e) => { el('ecf-wallet-id').value = e.target.value; });
  el('ecf-wallet-id').addEventListener('blur', (e) => lookupWallet(e.target.value));

  // Razorpay Top-Ups
  document.querySelectorAll('.ecf-topup-btn').forEach((btn) => {
    btn.onclick = () => {
      const activeId = el('ecf-wallet-id').value.trim() || el('ecf-whatsapp').value.trim();
      if (!activeId) return alert('Enter your WhatsApp or Email ID first.');
      const packKey = btn.dataset.pack;
      const packs = {
        PACK_STARTER: { price: Number(siteConfig.Pack_Starter_Price_INR || 5000), credits: Number(siteConfig.Pack_Starter_Credits || 500) },
        PACK_GROWTH: { price: Number(siteConfig.Pack_Growth_Price_INR || 25000), credits: Number(siteConfig.Pack_Growth_Credits || 2625) },
        PACK_POA: { price: Number(siteConfig.Pack_PoA_Price_INR || 250000), credits: Number(siteConfig.Pack_PoA_Credits || 27500) }
      };
      const p = packs[packKey];
      const rzp = new window.Razorpay({
        key: ECF_RAZORPAY_KEY,
        amount: p.price * 100,
        currency: 'INR',
        name: 'Earth Carbon Foundation',
        description: `Prepaid Wallet Top-Up (${p.credits} PC)`,
        notes: { walletId: activeId, packKey, credits: p.credits, name: el('ecf-name').value, org: el('ecf-org').value },
        handler: async (resp) => {
          const r = await fetch(ECF_APPS_SCRIPT_URL, {
            method: 'POST',
            body: JSON.stringify({ action: 'wallet_topup', walletId: activeId, packKey, credits: p.credits, name: el('ecf-name').value, org: el('ecf-org').value, id: resp.razorpay_payment_id })
          });
          const d = await r.json();
          if (d.wallet) lookupWallet(activeId);
          const box = el('ecf-status-box');
          box.style.display = 'block';
          box.textContent = `Wallet credited with ${p.credits} PC! New Balance: ${d.wallet.currentBalance} PC`;
        }
      });
      rzp.open();
    };
  });

  // Submit Action
  async function submitAction(deductCredits) {
    const activeId = el('ecf-wallet-id').value.trim() || el('ecf-whatsapp').value.trim();
    const name = el('ecf-name').value.trim();
    if (!activeId || !name) return alert('Please enter your Name and WhatsApp/Wallet ID.');
    const box = el('ecf-status-box');
    box.style.display = 'block';
    box.textContent = 'Processing...';

    const res = await fetch(ECF_APPS_SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify({
        name,
        org: el('ecf-org').value.trim(),
        whatsapp: el('ecf-whatsapp').value.trim(),
        walletId: activeId,
        category: el('ecf-category').value,
        capacity: Number(el('ecf-capacity').value),
        startYear: Number(el('ecf-startyear').value),
        serviceModule: selectedModule,
        deductCredits
      })
    });
    const out = await res.json();
    if (out.status === 'INSUFFICIENT_CREDITS') {
      box.textContent = `Insufficient Balance: Need ${out.requiredPC} PC, current balance is ${out.currentBalance} PC. Top up ${out.shortfallPC} PC above.`;
    } else if (out.status === 'SUCCESS') {
      lookupWallet(activeId);
      box.textContent = deductCredits
        ? `Submitted (${out.leadId})! Deducted ${out.requiredPC} PC. Remaining Balance: ${out.wallet.currentBalance} PC.`
        : `Free estimate saved (${out.leadId})! Annual: ${out.annualTCO2} tCO₂e | Cumulative: ${out.cumulativeTCO2} tCO₂e.`;
    }
  }

  el('ecf-submit-paid').onclick = () => submitAction(true);
  el('ecf-submit-free').onclick = () => submitAction(false);
})();
razorpay
