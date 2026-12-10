const ECF_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw2J65gtuoikN3-w7FZa6i9s9aw7V_ckzQ8V6hBa-W3G2DgmaS3k1VSejfX-ZDE0zO_8A/exec';

const ECF_RAZORPAY_KEY = 'rzp_live_U8N2BTdxVjMAJh';

(function initEcfWalletCalculator() {
  const mount = document.getElementById('ecf-wallet-calculator-root');
  if (!mount) return;

  let siteConfig = {
    PC_Value_INR: 10,
    Wallet_Low_Balance_Threshold: 200,
    Pack_Starter_Price_INR: 5000,
    Pack_Starter_Credits: 500,
    Pack_Growth_Price_INR: 25000,
    Pack_Growth_Credits: 2625,
    Pack_PoA_Price_INR: 250000,
    Pack_PoA_Credits: 27500,
    Mod_Align_Floor_PC: 100,
    Mod_Align_Rate_PC_Per_Ton: 0.05,
    Mod_PoA_Floor_PC: 600,
    Mod_PoA_Rate_PC_Per_Ton: 0.25,
    Mod_Cert_Floor_PC: 800,
    Mod_Cert_Rate_PC_Per_Ton: 0.25,
    Mod_Bundle_Floor_PC: 1300,
    Mod_Bundle_Rate_PC_Per_Ton: 0.50
  };

  let factors = {
    solar_grid:    { label: 'Grid-Connected Solar PV (kW)', ceaFactor: 0.736, yieldPerUnit: 1.50 },
    solar_captive: { label: 'Captive / Off-Grid Solar (kW)', ceaFactor: 0.736, yieldPerUnit: 1.45 },
    energy_eff:    { label: 'Industrial Energy Efficiency (MWh/yr)', ceaFactor: 0.736, yieldPerUnit: 1.00 },
    ev_fleet:      { label: 'Commercial EV Fleet (Vehicles)', ceaFactor: 3.20, yieldPerUnit: 1.00 },
    biogas_waste:  { label: 'Biogas / Methane Recovery (m³/day)', ceaFactor: 0.736, yieldPerUnit: 0.23 }
  };

  let wallet = { currentBalance: 0 };
  let selectedModule = 'MOD_BUNDLE';

  mount.innerHTML = `
    <div style="max-width:1060px;margin:2rem auto;font-family:'Manrope','DM Sans',sans-serif;">
      
      <!-- SPACIOUS 4-STEP USER JOURNEY CARDS -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px;margin-bottom:32px;">
        
        <div style="background:#ffffff;padding:26px 24px;border-radius:18px;border:1px solid #d1fae5;box-shadow:0 10px 28px rgba(18,59,47,0.05);display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:#ecfdf5;color:#059669;font-size:12px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;">Step 01 · Identify</span>
            <h3 style="margin:14px 0 8px;font-size:19px;font-weight:800;color:#123b2f;line-height:1.25;">Link Your Wallet ID</h3>
            <p style="margin:0;font-size:14px;color:#475569;line-height:1.6;">Enter your WhatsApp number or email to open your personal service wallet and check your live credit balance.</p>
          </div>
          <div style="margin-top:16px;padding-top:12px;border-top:1px dashed #e2e8f0;font-size:12px;font-weight:700;color:#059669;">1 Platform Credit = ₹10 ($0.12)</div>
        </div>

        <div style="background:#ffffff;padding:26px 24px;border-radius:18px;border:1px solid #d1fae5;box-shadow:0 10px 28px rgba(18,59,47,0.05);display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:#ecfdf5;color:#059669;font-size:12px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;">Step 02 · Top Up</span>
            <h3 style="margin:14px 0 8px;font-size:19px;font-weight:800;color:#123b2f;line-height:1.25;">Add Prepaid Credits</h3>
            <p style="margin:0;font-size:14px;color:#475569;line-height:1.6;">Choose a Starter, Developer, or PoA pack via Razorpay. Your wallet tops up immediately with up to 10% bonus credits.</p>
          </div>
          <div style="margin-top:16px;padding-top:12px;border-top:1px dashed #e2e8f0;font-size:12px;font-weight:700;color:#059669;">UPI · Cards · Global USD/INR</div>
        </div>

        <div style="background:#ffffff;padding:26px 24px;border-radius:18px;border:1px solid #d1fae5;box-shadow:0 10px 28px rgba(18,59,47,0.05);display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:#ecfdf5;color:#059669;font-size:12px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;">Step 03 · Calculate</span>
            <h3 style="margin:14px 0 8px;font-size:19px;font-weight:800;color:#123b2f;line-height:1.25;">Measure &amp; Pick Tier</h3>
            <p style="margin:0;font-size:14px;color:#475569;line-height:1.6;">Enter your plant size and start year to calculate tCO₂e. Pick Alignment only, PoA filing, Certification, or the Full Bundle.</p>
          </div>
          <div style="margin-top:16px;padding-top:12px;border-top:1px dashed #e2e8f0;font-size:12px;font-weight:700;color:#059669;">Save ~15% on Turnkey Bundle</div>
        </div>

        <div style="background:#ffffff;padding:26px 24px;border-radius:18px;border:1px solid #d1fae5;box-shadow:0 10px 28px rgba(18,59,47,0.05);display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:#ecfdf5;color:#059669;font-size:12px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;">Step 04 · Launch</span>
            <h3 style="margin:14px 0 8px;font-size:19px;font-weight:800;color:#123b2f;line-height:1.25;">Redeem &amp; Track Work</h3>
            <p style="margin:0;font-size:14px;color:#475569;line-height:1.6;">Submit your action to deduct credits automatically and move your project into ECF's PoA registry and audit queue.</p>
          </div>
          <div style="margin-top:16px;padding-top:12px;border-top:1px dashed #e2e8f0;font-size:12px;font-weight:700;color:#059669;">Auto-Alerts Below 200 PC</div>
        </div>

      </div>

      <!-- MAIN CALCULATOR & WALLET CARD -->
      <div style="padding:32px;background:#ffffff;border:1px solid #d1fae5;border-radius:20px;box-shadow:0 14px 36px rgba(18,59,47,0.07);">
        
        <!-- Prepaid Wallet Bar -->
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;padding:20px 22px;background:#123b2f;color:#ffffff;border-radius:14px;margin-bottom:24px;">
          <div>
            <div style="font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#86efac;" id="ecf-rate-label">ECF Prepaid Service Wallet (1 PC = ₹10)</div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:10px;">
              <input id="ecf-wallet-id" type="text" placeholder="Registered Email or WhatsApp" style="padding:10px 14px;border-radius:10px;border:none;color:#0f172a;font-size:14px;font-weight:600;width:240px;" />
              <strong id="ecf-wallet-bal" style="font-size:19px;font-weight:800;">Balance: 0 PC</strong>
              <span id="ecf-low-badge" style="display:none;padding:4px 12px;background:#f59e0b;color:#111827;border-radius:999px;font-size:12px;font-weight:800;">Low Balance (&lt;200 PC)</span>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <button type="button" data-pack="PACK_STARTER" class="ecf-topup-btn" style="padding:10px 15px;background:#10b981;color:#fff;border:none;border-radius:10px;font-weight:800;cursor:pointer;font-size:13px;">Starter: +500 PC (₹5k)</button>
            <button type="button" data-pack="PACK_GROWTH" class="ecf-topup-btn" style="padding:10px 15px;background:#10b981;color:#fff;border:none;border-radius:10px;font-weight:800;cursor:pointer;font-size:13px;">Developer: +2,625 PC (₹25k)</button>
            <button type="button" data-pack="PACK_POA" class="ecf-topup-btn" style="padding:10px 15px;background:#f59e0b;color:#111827;border:none;border-radius:10px;font-weight:800;cursor:pointer;font-size:13px;">PoA Pool: +27,500 PC (₹2.5L)</button>
          </div>
        </div>

        <!-- Asset Inputs -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin-bottom:22px;">
          <div>
            <label style="display:block;font-size:12px;font-weight:800;color:#123b2f;margin-bottom:6px;">Contact Name *</label>
            <input id="ecf-name" type="text" placeholder="e.g. Amit Vakil" style="width:100%;padding:12px 14px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;" />
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:800;color:#123b2f;margin-bottom:6px;">Organisation / Facility</label>
            <input id="ecf-org" type="text" placeholder="e.g. Earth Carbon / GIDC Unit" style="width:100%;padding:12px 14px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;" />
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:800;color:#123b2f;margin-bottom:6px;">WhatsApp / Mobile *</label>
            <input id="ecf-whatsapp" type="text" placeholder="e.g. 919824025431" style="width:100%;padding:12px 14px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;" />
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:800;color:#123b2f;margin-bottom:6px;">Low-Carbon Activity Category *</label>
            <select id="ecf-category" style="width:100%;padding:12px 14px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;background:#ffffff;color:#0f172a;font-weight:600;"></select>
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:800;color:#123b2f;margin-bottom:6px;">Installed Capacity (kW / MWh / EVs) *</label>
            <input id="ecf-capacity" type="number" value="100" min="1" style="width:100%;padding:12px 14px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;font-weight:600;" />
          </div>
          <div>
            <label style="display:block;font-size:12px;font-weight:800;color:#123b2f;margin-bottom:6px;">Commissioning Start Year (2019–2026)</label>
            <input id="ecf-startyear" type="number" value="2022" min="2019" max="2026" style="width:100%;padding:12px 14px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;font-weight:600;" />
          </div>
        </div>

        <!-- Live Calculation Summary -->
        <div style="padding:18px 22px;background:#ecfdf5;border:1px solid #a7f3d0;border-radius:14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;margin-bottom:24px;">
          <div>
            <span style="font-size:14px;font-weight:600;color:#334155;">Estimated Mitigation: </span>
            <strong id="ecf-cum-tco2" style="font-size:22px;font-weight:800;color:#123b2f;">552 tCO₂e</strong>
            <span id="ecf-ann-tco2" style="font-size:13px;color:#475569;margin-left:6px;">(110.4 tCO₂e/yr × 5 yrs)</span>
          </div>
          <div>
            <span style="font-size:14px;font-weight:600;color:#334155;">Selected Tier Cost: </span>
            <strong id="ecf-mod-cost" style="font-size:22px;font-weight:800;color:#059669;">1,576 PC (₹15,760)</strong>
          </div>
        </div>

        <!-- 4 Spacious Service Tier Cards -->
        <div style="margin-bottom:12px;font-size:15px;font-weight:800;color:#123b2f;">Choose Your Service Pathway (Single Module or All-In-One Bundle):</div>
        <div id="ecf-modules-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px;margin-bottom:24px;"></div>

        <!-- Action Buttons -->
        <div style="display:flex;flex-wrap:wrap;gap:14px;">
          <button type="button" id="ecf-submit-paid" style="flex:1;min-width:260px;padding:15px 24px;background:#123b2f;color:#fff;border:none;border-radius:12px;font-weight:800;font-size:15px;cursor:pointer;">Deduct Credits &amp; Submit Action</button>
          <button type="button" id="ecf-submit-free" style="padding:15px 24px;background:#fff;color:#123b2f;border:2px solid #123b2f;border-radius:12px;font-weight:800;font-size:14px;cursor:pointer;">Save Free Estimate Only</button>
        </div>
        <div id="ecf-status-box" style="display:none;margin-top:16px;padding:14px 16px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;font-weight:600;color:#0f172a;"></div>
      </div>
    </div>
  `;

  const el = (id) => document.getElementById(id);

  function populateDropdown() {
    const sel = el('ecf-category');
    const prev = sel.value;
    sel.innerHTML = '';
    Object.entries(factors).forEach(([k, v]) => {
      const opt = document.createElement('option');
      opt.value = k;
      opt.textContent = v.label;
      sel.appendChild(opt);
    });
    if (prev && factors[prev]) sel.value = prev;
  }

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
      {
        key: 'MOD_ALIGN',
        badge: 'Basic Tier',
        title: '1. Data Cleanup & Alignment',
        desc: 'We clean your generation logs, check baseline eligibility, and align your asset into an active carbon pool.',
        pc: Math.ceil(Number(siteConfig.Mod_Align_Floor_PC || 100) + cum * Number(siteConfig.Mod_Align_Rate_PC_Per_Ton || 0.05))
      },
      {
        key: 'MOD_POA',
        badge: 'PoA + PDD',
        title: '2. PoA & CPA Registry Filing',
        desc: 'Full Programme of Activities (PoA) drafting, digital LoI signing, and registry inclusion filing.',
        pc: Math.ceil(Number(siteConfig.Mod_PoA_Floor_PC || 600) + cum * Number(siteConfig.Mod_PoA_Rate_PC_Per_Ton || 0.25))
      },
      {
        key: 'MOD_CERT',
        badge: 'Audit & Issue',
        title: '3. Verification & Certification',
        desc: 'Independent third-party VVB desk audit coordination and verified carbon credit issuance handling.',
        pc: Math.ceil(Number(siteConfig.Mod_Cert_Floor_PC || 800) + cum * Number(siteConfig.Mod_Cert_Rate_PC_Per_Ton || 0.25))
      },
      {
        key: 'MOD_BUNDLE',
        badge: 'Best Value · 15% Off',
        title: '4. Complete Turnkey Bundle',
        desc: 'All-in-one package: Data cleanup + PoA/PDD filing + Registry submission + VVB certification.',
        pc: Math.ceil(Number(siteConfig.Mod_Bundle_Floor_PC || 1300) + cum * Number(siteConfig.Mod_Bundle_Rate_PC_Per_Ton || 0.50))
      }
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
      card.style.cssText = `padding:20px;border-radius:14px;cursor:pointer;border:2px solid ${active ? '#059669' : '#e2e8f0'};background:${active ? '#ecfdf5' : '#ffffff'};transition:0.15s;`;
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.05em;color:${active ? '#059669' : '#64748b'};">${m.badge}</span>
          <span style="padding:4px 11px;background:${active ? '#059669' : '#d1fae5'};color:${active ? '#ffffff' : '#065f46'};border-radius:999px;font-size:13px;font-weight:800;">${m.pc.toLocaleString()} PC</span>
        </div>
        <strong style="display:block;font-size:16px;font-weight:800;color:#123b2f;margin-bottom:6px;">${m.title}</strong>
        <p style="margin:0;font-size:13px;color:#475569;line-height:1.55;">${m.desc}</p>
      `;
      card.onclick = () => { selectedModule = m.key; recalculate(); };
      grid.appendChild(card);
    });
  }

  populateDropdown();
  recalculate();

  async function lookupWallet(id) {
    if (!id) return;
    try {
      const res = await fetch(`${ECF_APPS_SCRIPT_URL}?action=wallet&walletId=${encodeURIComponent(id)}`);
      const data = await res.json();
      if (data.wallet) {
        wallet = data.wallet;
        el('ecf-wallet-bal').textContent = `Balance: ${wallet.currentBalance} PC`;
        const thresh = Number(siteConfig.Wallet_Low_Balance_Threshold || 200);
        el('ecf-low-badge').style.display = (wallet.currentBalance > 0 && wallet.currentBalance < thresh) ? 'inline-block' : 'none';
      }
    } catch (err) { console.warn('Wallet lookup pending:', err); }
  }

  fetch(ECF_APPS_SCRIPT_URL)
    .then((r) => r.json())
    .then((data) => {
      if (data.siteConfig) siteConfig = { ...siteConfig, ...data.siteConfig };
      if (data.factors && Object.keys(data.factors).length) factors = data.factors;
      el('ecf-rate-label').textContent = `ECF Prepaid Service Wallet (1 PC = ₹${siteConfig.PC_Value_INR || 10})`;
      populateDropdown();
      recalculate();
    })
    .catch((err) => console.warn('Using default config:', err));

  ['ecf-category', 'ecf-capacity', 'ecf-startyear'].forEach((id) => el(id).addEventListener('input', recalculate));
  el('ecf-whatsapp').addEventListener('input', (e) => { if (!el('ecf-wallet-id').value) el('ecf-wallet-id').value = e.target.value; });
  el('ecf-wallet-id').addEventListener('blur', (e) => lookupWallet(e.target.value));

  document.querySelectorAll('.ecf-topup-btn').forEach((btn) => {
    btn.onclick = () => {
      const activeId = el('ecf-wallet-id').value.trim() || el('ecf-whatsapp').value.trim();
      if (!activeId) return alert('Enter your registered Email or WhatsApp ID first.');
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
        description: `Prepaid Service Credits (${p.credits} PC)`,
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

  async function submitAction(deductCredits) {
    const activeId = el('ecf-wallet-id').value.trim() || el('ecf-whatsapp').value.trim();
    const name = el('ecf-name').value.trim();
    if (!activeId || !name) return alert('Please enter your Name and Email/WhatsApp Wallet ID.');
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
