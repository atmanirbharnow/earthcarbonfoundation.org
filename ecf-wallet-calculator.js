<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Earth Carbon Foundation | Carbon Credit & Environmental Advisory India</title>
  <meta name="description" content="Earth Carbon Foundation (ECF) is a Section 8 non-profit in Ahmedabad, India helping businesses, renewable developers, and landowners measure, document, and monetise verified carbon credits." />
  <link rel="canonical" href="https://earthcarbonfoundation.org" />

  <!-- Razorpay Checkout SDK -->
  <script src="https://razorpay.com"></script>

  <!-- AI-Agent & Search Engine Structured Data (JSON-LD) -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": "https://earthcarbonfoundation.org",
        "name": "Earth Carbon Foundation",
        "alternateName": "ECF",
        "legalName": "Earth Carbon Foundation",
        "taxID": "U85300GJ2019NPL106818",
        "nonprofitStatus": "Section 8 Non-Profit Company (India)",
        "url": "https://earthcarbonfoundation.org",
        "email": "admin@earthcarbonfoundation.org",
        "telephone": "+91-9824025431",
        "founder": {
          "@type": "Person",
          "name": "Amitsinh Vaghela-Vakil",
          "jobTitle": "Founder & Managing Trustee"
        },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "358 Saraswatinagar, Azad Society Road, Ambawadi",
          "addressLocality": "Ahmedabad",
          "addressRegion": "Gujarat",
          "postalCode": "380015",
          "addressCountry": "IN"
        },
        "areaServed": ["India", "Global"],
        "knowsAbout": [
          "Carbon Credit Development",
          "Verified Carbon Standard (VCS)",
          "Programme of Activities (PoA)",
          "GHG Accounting",
          "Monitoring Reporting and Verification (MRV)",
          "Project Design Document (PDD)"
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://earthcarbonfoundation.org",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Does it cost anything to start an enquiry with Earth Carbon Foundation?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. The initial discovery discussion and preliminary feasibility check are complimentary. Paid technical work begins only after you approve a written scope and milestone plan."
            }
          },
          {
            "@type": "Question",
            "name": "Can every solar, waste, or plantation project generate carbon credits?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. Eligibility depends on registry rules, project start date (vintage), baseline additionality, and verifiable operating records. ECF assesses these upfront before you commit to registration fees."
            }
          },
          {
            "@type": "Question",
            "name": "Does ECF guarantee carbon credit issuance or revenue?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. ECF provides technical development, PDD drafting, and MRV coordination. Final validation, verification, and credit issuance are decided solely by independent accredited VVBs and carbon registries."
            }
          },
          {
            "@type": "Question",
            "name": "Can multiple sites or sister companies be bundled together?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. ECF specializes in bundling multiple projects or group entities under a single Programme of Activity (PoA) to reduce per-project registry and audit costs."
            }
          }
        ]
      }
    ]
  }
  </script>

  <style>
    :root {
      --bg: #ffffff;
      --surface: #f7faf8;
      --border: #e2e8e4;
      --text: #14211a;
      --muted: #4b5e53;
      --primary: #123b2f;
      --primary-hover: #0d2b22;
      --accent-soft: #ecfdf3;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: var(--text);
      background: var(--bg);
      line-height: 1.6;
    }
    .container { max-width: 1120px; margin: 0 auto; padding: 0 20px; }
    section { padding: 68px 0; border-bottom: 1px solid var(--border); }
    h1, h2, h3 { line-height: 1.25; color: var(--text); }
    h1 { font-size: clamp(2rem, 4vw, 3rem); margin-bottom: 16px; }
    h2 { font-size: clamp(1.5rem, 3vw, 2.1rem); margin-bottom: 12px; }
    p { color: var(--muted); }

    /* Clean Sticky Header */
    header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(255, 255, 255, 0.96);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
    }
    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 68px;
      gap: 16px;
    }
    .brand { font-weight: 800; font-size: 1.1rem; color: var(--primary); text-decoration: none; }
    .nav-links { display: flex; gap: 24px; }
    .nav-links a { text-decoration: none; color: var(--muted); font-size: 0.95rem; font-weight: 500; }
    .nav-links a:hover { color: var(--primary); }
    @media (max-width: 768px) { .nav-links { display: none; } }

    /* Buttons */
    .btn {
      display: inline-block;
      padding: 12px 22px;
      border-radius: 10px;
      font-weight: 700;
      font-size: 0.95rem;
      text-decoration: none;
      cursor: pointer;
      border: 1px solid transparent;
      transition: 0.2s ease;
    }
    .btn-primary { background: var(--primary); color: #fff; }
    .btn-primary:hover { background: var(--primary-hover); }
    .btn-outline { background: #fff; color: var(--primary); border-color: var(--primary); }
    .btn-outline:hover { background: var(--accent-soft); }

    /* Hero */
    .hero { background: linear-gradient(180deg, var(--surface) 0%, #ffffff 100%); }
    .eyebrow {
      display: inline-block;
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--primary);
      background: var(--accent-soft);
      padding: 6px 14px;
      border-radius: 999px;
      margin-bottom: 16px;
    }
    .hero-sub { font-size: 1.125rem; max-width: 740px; margin-bottom: 28px; }
    .cta-row { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 36px; }
    .trust-strip {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 16px;
      padding: 18px;
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 12px;
      font-size: 0.9rem;
    }

    /* Grids */
    .grid-3 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 28px;
    }
    .grid-4 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 20px;
      margin-top: 28px;
    }
    .card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 22px;
    }
    .card h3 { font-size: 1.08rem; margin-bottom: 8px; }
    .step-badge {
      display: inline-block;
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--primary);
      background: var(--accent-soft);
      padding: 3px 10px;
      border-radius: 6px;
      margin-bottom: 10px;
    }

    /* Conversion 2-Col */
    .split {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 36px;
      margin-top: 24px;
    }
    @media (max-width: 840px) { .split { grid-template-columns: 1fr; } }
    .form-group { margin-bottom: 14px; }
    .form-group label { display: block; font-size: 0.9rem; font-weight: 600; margin-bottom: 5px; }
    .form-group input, .form-group textarea {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid var(--border);
      border-radius: 8px;
      font-family: inherit;
      font-size: 0.95rem;
    }
    details {
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px 18px;
      margin-bottom: 12px;
      background: #fff;
    }
    summary { font-weight: 600; cursor: pointer; color: var(--text); }
    details p { margin-top: 10px; font-size: 0.94rem; }

    footer { padding: 40px 0; background: var(--surface); font-size: 0.9rem; color: var(--muted); }
  </style>
</head>
<body>

  <!-- CLEAN STICKY HEADER (Single Primary CTA) -->
  <header>
    <div class="container nav-inner">
      <a href="#top" class="brand">Earth Carbon Foundation</a>
      <nav class="nav-links" aria-label="Primary Navigation">
        <a href="#services">Services</a>
        <a href="#estimator">Impact Estimator</a>
        <a href="#process">How We Work</a>
        <a href="#about">About ECF</a>
        <a href="#contact">FAQ</a>
      </nav>
      <a href="#contact" class="btn btn-primary">Start a Conversation</a>
    </div>
  </header>

  <main>
    <!-- SECTION 1: HERO -->
    <section class="hero" id="top">
      <div class="container">
        <span class="eyebrow">Section 8 Non-Profit · Ahmedabad, India · Evidence-Led Advisory</span>
        <h1>You have invested in environmental action. <em>Are you getting its full value?</em></h1>
        <p class="hero-sub">
          Earth Carbon Foundation (ECF) helps businesses, renewable developers, and landowners measure, document, and monetise verified carbon and resource savings across solar, efficiency, water, waste, and forestry projects.
        </p>
        <div class="cta-row">
          <a href="#contact" class="btn btn-primary">Start a Complimentary Discussion</a>
          <a href="#estimator" class="btn btn-outline">Estimate Your Carbon Credits ↓</a>
        </div>
        <div class="trust-strip">
          <div><strong>Legal Entity:</strong> Section 8 Non-Profit (CIN: U85300GJ2019NPL106818)</div>
          <div><strong>Standards:</strong> Verified Carbon Standard (VCS), GHG Protocol, ISO 14064</div>
          <div><strong>Approach:</strong> 100% Evidence-Led · No Upfront Enquiry Fee</div>
        </div>
      </div>
    </section>

    <!-- SECTION 2: WHO WE SERVE & SERVICES -->
    <section id="services">
      <div class="container">
        <h2>Carbon Credit &amp; Environmental Advisory Services by Sector</h2>
        <p>Whether your sustainability records are scattered or your clean-energy assets are under-monetised, we turn operational data into verified environmental value.</p>
        <div class="grid-3">
          <div class="card">
            <h3>Industries &amp; MSMEs</h3>
            <p>Reduce energy, water, and waste costs while building audit-ready GHG inventories and ESG disclosures.</p>
          </div>
          <div class="card">
            <h3>Solar EPCs &amp; Renewable Developers</h3>
            <p>Bundle installed rooftop or ground-mounted solar capacity into Programme of Activities (PoA) carbon credit portfolios.</p>
          </div>
          <div class="card">
            <h3>Institutions, Campuses &amp; Townships</h3>
            <p>Achieve energy and water self-reliance with baseline audits and resource-autonomy roadmaps.</p>
          </div>
          <div class="card">
            <h3>Farmers, Landowners &amp; Rural Projects</h3>
            <p>Structure agroforestry, bamboo, soil carbon, and biochar initiatives for nature-based carbon finance.</p>
          </div>
          <div class="card">
            <h3>Waste, Biogas &amp; Water Operators</h3>
            <p>Quantify methane avoidance and circular resource recovery for carbon credit issuance.</p>
          </div>
          <div class="card">
            <h3>ESG &amp; Sustainability Teams</h3>
            <p>Fill evidence gaps with MRV (Monitoring, Reporting, and Verification) systems and Project Design Documents (PDD).</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 3: INTERACTIVE MITIGATION & RAZORPAY CREDIT ESTIMATOR -->
    <section id="estimator" style="background: var(--surface);">
      <div class="container">
        <h2>Estimate Your Annual Carbon Credits (tCO₂e) &amp; Project Pathway</h2>
        <p>Calculate estimated annual and cumulative tCO₂e reductions using official Central Electricity Authority (CEA) grid factors, or top up prepaid Platform Credits via Razorpay to initiate filing.</p>

        <!-- Mount Point for Live Calculator & Razorpay Wallet -->
        <div id="ecf-wallet-calculator-root"></div>

        <p style="font-size: 0.85rem; margin-top: 14px;">
          <em>Disclaimer: Calculator outputs are preliminary estimates. Final credit issuance depends on independent third-party validation, verification, and registry approval.</em>
        </p>
      </div>
    </section>

    <!-- SECTION 4: 4-STEP ECF WORKFLOW -->
    <section id="process">
      <div class="container">
        <h2>How Earth Carbon Foundation Works: From Raw Data to Verified Credits</h2>
        <p>We listen first, examine your real operating records, and recommend only what your evidence can support.</p>
        <div class="grid-4">
          <div class="card">
            <span class="step-badge">STEP 01</span>
            <h3>Listen &amp; Scope</h3>
            <p>We review your project type, commissioning date, scale, and goals in a complimentary discovery call with zero sales pressure.</p>
          </div>
          <div class="card">
            <span class="step-badge">STEP 02</span>
            <h3>Audit Evidence &amp; Baselines</h3>
            <p>Using <strong>NRBS™</strong> (Natural Resource &amp; Baseline System), we review electricity bills and commissioning logs to verify registry eligibility.</p>
          </div>
          <div class="card">
            <span class="step-badge">STEP 03</span>
            <h3>Build PDD &amp; Digital MRV</h3>
            <p>Our <strong>EAR™</strong> (Automated Verification &amp; Reporting Engine) compiles your Project Design Document and digital audit trails.</p>
          </div>
          <div class="card">
            <span class="step-badge">STEP 04</span>
            <h3>Verify &amp; Issue Credits</h3>
            <p>We manage registry listing and coordinate with accredited third-party VVBs so issued credits vest directly in your account.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: CREDIBILITY & LEADERSHIP -->
    <section id="about" style="background: var(--surface);">
      <div class="container">
        <h2>Why Organisations Trust Earth Carbon Foundation</h2>
        <p>Founded in Ahmedabad, Gujarat, ECF bridges local environmental action with global carbon markets—keeping estimates strictly separate from verified results.</p>
        <div class="grid-4">
          <div class="card">
            <h3>Practitioner-Led</h3>
            <p>Led by founder Amitsinh Vaghela-Vakil (14+ years experience; UN DTU NAMA Practitioner, GHG Practitioner, and LEAP Expert).</p>
          </div>
          <div class="card">
            <h3>Proven Modeling Stack</h3>
            <p>Built on LEAP, RETScreen, SimaPro, EFFECT, and SAM, paired with our proprietary NRBS™ and EAR™ frameworks.</p>
          </div>
          <div class="card">
            <h3>100% Client Asset Ownership</h3>
            <p>Every carbon credit issued through our development support vests directly with the project owner.</p>
          </div>
          <div class="card">
            <h3>Section 8 Governance</h3>
            <p>Registered non-profit (CIN: U85300GJ2019NPL106818) with transparent milestone fees and pass-through audit costs.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 6: CONVERSION ZONE & AI-INDEXABLE FAQS -->
    <section id="contact">
      <div class="container">
        <h2>Start a Conversation with Earth Carbon Foundation</h2>
        <p>Tell us what you have built or what challenge you are facing. No technical jargon or documents are needed to begin.</p>

        <div class="split">
          <!-- Left: Contact Form -->
          <div class="card">
            <form id="ecfEnquiryForm" onsubmit="return handleEnquiry(event)">
              <div class="form-group">
                <label for="userName">Your Name *</label>
                <input type="text" id="userName" required placeholder="Full name" />
              </div>
              <div class="form-group">
                <label for="orgName">Organisation / Project Name</label>
                <input type="text" id="orgName" placeholder="Company or project title" />
              </div>
              <div class="form-group">
                <label for="userPhone">Mobile / WhatsApp *</label>
                <input type="tel" id="userPhone" required placeholder="+91 ..." />
              </div>
              <div class="form-group">
                <label for="userStory">Your Project or Question *</label>
                <textarea id="userStory" rows="4" required placeholder="Example: We commissioned 3.5 MW solar in 2023 and want to check carbon credit eligibility."></textarea>
              </div>
              <div class="cta-row" style="margin-bottom: 0;">
                <button type="submit" class="btn btn-primary">Send via WhatsApp →</button>
                <button type="button" onclick="sendByEmail()" class="btn btn-outline">Send by Email →</button>
              </div>
            </form>
          </div>

          <!-- Right: FAQs -->
          <div>
            <h3 style="margin-bottom: 14px;">Frequently Asked Questions</h3>
            <details open>
              <summary>Does it cost anything to start an enquiry with ECF?</summary>
              <p>No. The initial discovery discussion and preliminary feasibility check are complimentary. Paid technical work begins only after you approve a written scope and milestone plan.</p>
            </details>
            <details>
              <summary>Can every solar, waste, or plantation project generate carbon credits?</summary>
              <p>No. Eligibility depends on registry rules, project start date (vintage), baseline additionality, and verifiable operating records. ECF assesses these upfront before you commit to registration fees.</p>
            </details>
            <details>
              <summary>Does ECF guarantee carbon credit issuance or revenue?</summary>
              <p>No. ECF provides technical development, PDD drafting, and MRV coordination. Final validation, verification, and credit issuance are decided solely by independent accredited VVBs and carbon registries.</p>
            </details>
            <details>
              <summary>Can multiple sites or sister companies be bundled together?</summary>
              <p>Yes. ECF specializes in bundling multiple projects or group entities under a single Programme of Activity (PoA) to reduce per-project registry and audit costs.</p>
            </details>
            <details>
              <summary>Where is Earth Carbon Foundation located?</summary>
              <p>358 Saraswatinagar, Azad Society Road, Ambawadi, Ahmedabad – 380015, Gujarat, India. We serve project owners across India and globally.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container">
      <p><strong>Earth Carbon Foundation</strong> · Atmanirbhar Resource Autonomy · Vasudhaiva Kutumbakam</p>
      <p>358 Saraswatinagar, Azad Society Road, Ambawadi, Ahmedabad – 380 015, Gujarat, India · Phone: +91 9824025431 · Email: admin@earthcarbonfoundation.org</p>
      <p>Corporate Identity Number (CIN): U85300GJ2019NPL106818 · Legal Form: Section 8 Non-Profit Company</p>
    </div>
  </footer>

  <!-- Contact Form Handlers -->
  <script>
    function buildMessage() {
      const name = document.getElementById('userName').value.trim();
      const org = document.getElementById('orgName').value.trim() || 'N/A';
      const phone = document.getElementById('userPhone').value.trim();
      const story = document.getElementById('userStory').value.trim();
      return `Hello Earth Carbon Foundation,%0A%0AName: ${encodeURIComponent(name)}%0AOrganisation: ${encodeURIComponent(org)}%0APhone: ${encodeURIComponent(phone)}%0AProject Details: ${encodeURIComponent(story)}`;
    }
    function handleEnquiry(e) {
      e.preventDefault();
      window.open(`https://wa.me{buildMessage()}`, '_blank');
      return false;
    }
    function sendByEmail() {
      const name = document.getElementById('userName').value.trim();
      if (!name) { document.getElementById('ecfEnquiryForm').reportValidity(); return; }
      window.location.href = `mailto:admin@earthcarbonfoundation.org?subject=Carbon%20Project%20Enquiry%20-%20${encodeURIComponent(name)}&body=${buildMessage()}`;
    }
  </script>

  <!-- Live Mitigation Calculator & Razorpay Prepaid Wallet Logic -->
  <script>
    const ECF_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw2J65gtuoikN3-w7FZa6i9s9aw7V_ckzQ8V6hBa-W3G2DgmaS3k1VSejfX-ZDE0zO_8A/exec';
    const ECF_RAZORPAY_KEY = 'rzp_live_U8N2BTdxVjMAJh';

    (function initEcfWalletCalculator() {
      const mount = document.getElementById('ecf-wallet-calculator-root');
      if (!mount) return;

      let siteConfig = {
        PC_Value_INR: 10,
        PC_Value_USD: 0.12,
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
        solar_grid:    { label: 'Grid-Connected Solar PV (kW)', methodology: 'AMS-I.D/ACM0002', ceaFactor: 0.736, yieldPerUnit: 1.50 },
        solar_captive: { label: 'Captive / Off-Grid Solar (kW)', methodology: 'AMS-I.A/I.F', ceaFactor: 0.736, yieldPerUnit: 1.45 },
        energy_eff:    { label: 'Industrial Energy Efficiency (MWh/yr)', methodology: 'AMS-II.D', ceaFactor: 0.736, yieldPerUnit: 1.00 },
        ev_fleet:      { label: 'Commercial EV Fleet (Vehicles)', methodology: 'AMS-III.C', ceaFactor: 3.20, yieldPerUnit: 1.00 },
        biogas_waste:  { label: 'Biogas / Methane Recovery (m³/day)', methodology: 'AMS-III.D/H', ceaFactor: 28, yieldPerUnit: 0.23 }
      };

      let wallet = { currentBalance: 0 };
      let selectedModule = 'MOD_BUNDLE';

      mount.innerHTML = `
        <div style="max-width:1060px;margin:1.5rem auto 0;font-family:inherit;">
          <div style="padding:28px;background:#ffffff;border:1px solid #d1fae5;border-radius:20px;box-shadow:0 14px 36px rgba(18,59,47,0.07);">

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
                <input id="ecf-org" type="text" placeholder="e.g. Navratna Group / GIDC Unit" style="width:100%;padding:12px 14px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;" />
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

            <!-- 4 Service Tier Cards -->
            <div style="margin-bottom:12px;font-size:15px;font-weight:800;color:#123b2f;">Choose Your Service Pathway (Single Module or All-In-One Bundle):</div>
            <div id="ecf-modules-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-bottom:24px;"></div>

            <!-- Action Buttons -->
            <div style="display:flex;flex-wrap:wrap;gap:14px;">
              <button type="button" id="ecf-submit-paid" style="flex:1;min-width:260px;padding:15px 24px;background:#123b2f;color:#fff;border:none;border-radius:12px;font-weight:800;font-size:15px;cursor:pointer;">Deduct Credits &amp; Submit Action</button>
              <button type="button" id="ecf-submit-free" style="padding:15px 24px;background:#fff;color:#123b2f;border:2px solid #123b2f;border-radius:12px;font-weight:800;font-size:14px;cursor:pointer;">Save Free Estimate Only</button>
            </div>
            <div id="ecf-status-box" style="display:none;margin-top:16px;padding:14px 16px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;font-weight:600;color:#0f172a;"></div>
          </div>
        </div>
      `;

      const catSelect = document.getElementById('ecf-category');
      const capInput = document.getElementById('ecf-capacity');
      const yearInput = document.getElementById('ecf-startyear');
      const walletInput = document.getElementById('ecf-wallet-id');
      const statusBox = document.getElementById('ecf-status-box');

      function showStatus(msg, isError) {
        statusBox.style.display = 'block';
        statusBox.style.background = isError ? '#fef2f2' : '#ecfdf5';
        statusBox.style.borderColor = isError ? '#fecaca' : '#a7f3d0';
        statusBox.style.color = isError ? '#991b1b' : '#065f46';
        statusBox.textContent = msg;
      }

      function populateCategories() {
        catSelect.innerHTML = Object.keys(factors).map(k =>
          `<option value="${k}">${factors[k].label}</option>`
        ).join('');
      }

      function computeMetrics() {
        const key = catSelect.value || 'solar_grid';
        const f = factors[key] || factors.solar_grid;
        const cap = Math.max(1, parseFloat(capInput.value) || 0);
        const startYr = Math.min(2026, Math.max(2019, parseInt(yearInput.value, 10) || 2022));
        const years = Math.max(1, 2026 - startYr + 1);
        const annual = cap * f.yieldPerUnit * f.ceaFactor;
        const cumulative = annual * years;
        return { key, f, cap, startYr, years, annual, cumulative };
      }

      function getTierCosts(cumTons) {
        return [
          {
            id: 'MOD_ALIGN',
            title: '01 · Alignment Check',
            desc: 'Baseline eligibility, vintage & methodology screening.',
            pc: Math.ceil(siteConfig.Mod_Align_Floor_PC + cumTons * siteConfig.Mod_Align_Rate_PC_Per_Ton)
          },
          {
            id: 'MOD_POA',
            title: '02 · PoA Filing',
            desc: 'PDD drafting & bundling into ECF Programme of Activities.',
            pc: Math.ceil(siteConfig.Mod_PoA_Floor_PC + cumTons * siteConfig.Mod_PoA_Rate_PC_Per_Ton)
          },
          {
            id: 'MOD_CERT',
            title: '03 · Verification Prep',
            desc: 'Digital MRV audit trails & third-party VVB coordination.',
            pc: Math.ceil(siteConfig.Mod_Cert_Floor_PC + cumTons * siteConfig.Mod_Cert_Rate_PC_Per_Ton)
          },
          {
            id: 'MOD_BUNDLE',
            title: '04 · Full Turnkey Bundle',
            desc: 'All-in-one Alignment + PoA + Verification support (~15% off).',
            pc: Math.ceil(siteConfig.Mod_Bundle_Floor_PC + cumTons * siteConfig.Mod_Bundle_Rate_PC_Per_Ton)
          }
        ];
      }

      function renderAll() {
        const m = computeMetrics();
        const tiers = getTierCosts(m.cumulative);
        const activeTier = tiers.find(t => t.id === selectedModule) || tiers[3];

        document.getElementById('ecf-cum-tco2').textContent = `${Math.round(m.cumulative).toLocaleString()} tCO₂e`;
        document.getElementById('ecf-ann-tco2').textContent = `(${m.annual.toFixed(1)} tCO₂e/yr × ${m.years} yrs)`;
        document.getElementById('ecf-mod-cost').textContent = `${activeTier.pc.toLocaleString()} PC (₹${(activeTier.pc * siteConfig.PC_Value_INR).toLocaleString()})`;

        const grid = document.getElementById('ecf-modules-grid');
        grid.innerHTML = tiers.map(t => {
          const isSelected = t.id === selectedModule;
          return `
            <div data-mod="${t.id}" class="ecf-mod-card" style="padding:18px;border-radius:14px;cursor:pointer;border:2px solid ${isSelected ? '#123b2f' : '#e2e8e4'};background:${isSelected ? '#ecfdf5' : '#ffffff'};transition:0.15s;">
              <div style="font-size:14px;font-weight:800;color:#123b2f;margin-bottom:6px;">${t.title}</div>
              <div style="font-size:12.5px;color:#475569;margin-bottom:12px;line-height:1.45;">${t.desc}</div>
              <div style="font-size:16px;font-weight:800;color:#059669;">${t.pc.toLocaleString()} PC <span style="font-size:12px;color:#64748b;font-weight:600;">(₹${(t.pc * siteConfig.PC_Value_INR).toLocaleString()})</span></div>
            </div>
          `;
        }).join('');

        document.querySelectorAll('.ecf-mod-card').forEach(card => {
          card.addEventListener('click', () => {
            selectedModule = card.getAttribute('data-mod');
            renderAll();
          });
        });

        document.getElementById('ecf-wallet-bal').textContent = `Balance: ${wallet.currentBalance.toLocaleString()} PC`;
        const lowBadge = document.getElementById('ecf-low-badge');
        lowBadge.style.display = (wallet.currentBalance > 0 && wallet.currentBalance < siteConfig.Wallet_Low_Balance_Threshold) ? 'inline-block' : 'none';
      }

      async function loadConfigAndWallet(walletId) {
        try {
          const url = walletId ? `${ECF_APPS_SCRIPT_URL}?walletId=${encodeURIComponent(walletId)}` : ECF_APPS_SCRIPT_URL;
          const res = await fetch(url);
          const data = await res.json();
          if (data.siteConfig) siteConfig = { ...siteConfig, ...data.siteConfig };
          if (data.factors) {
            factors = data.factors;
            populateCategories();
          }
          if (data.wallet && typeof data.wallet.currentBalance === 'number') {
            wallet.currentBalance = data.wallet.currentBalance;
          }
          renderAll();
        } catch (err) {
          console.warn('Using fallback ECF config:', err);
        }
      }

      // Top-Up via Razorpay
      document.querySelectorAll('.ecf-topup-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const pack = btn.getAttribute('data-pack');
          const walletId = walletInput.value.trim() || document.getElementById('ecf-whatsapp').value.trim();
          if (!walletId) {
            showStatus('Please enter your Email or WhatsApp number in the Wallet ID box before topping up.', true);
            walletInput.focus();
            return;
          }

          const packMap = {
            PACK_STARTER: { amountINR: siteConfig.Pack_Starter_Price_INR, credits: siteConfig.Pack_Starter_Credits, name: 'ECF Starter Pack (+500 PC)' },
            PACK_GROWTH:  { amountINR: siteConfig.Pack_Growth_Price_INR, credits: siteConfig.Pack_Growth_Credits, name: 'ECF Developer Pack (+2,625 PC)' },
            PACK_POA:     { amountINR: siteConfig.Pack_PoA_Price_INR, credits: siteConfig.Pack_PoA_Credits, name: 'ECF PoA Pool Pack (+27,500 PC)' }
          };
          const chosen = packMap[pack];
          if (!chosen) return;

          if (typeof Razorpay === 'undefined') {
            showStatus('Razorpay SDK is still loading. Please try again in 2 seconds.', true);
            return;
          }

          const options = {
            key: ECF_RAZORPAY_KEY,
            amount: chosen.amountINR * 100,
            currency: 'INR',
            name: 'Earth Carbon Foundation',
            description: chosen.name,
            prefill: {
              name: document.getElementById('ecf-name').value.trim(),
              contact: walletId.includes('@') ? '' : walletId,
              email: walletId.includes('@') ? walletId : ''
            },
            notes: { walletId, pack, credits: chosen.credits },
            handler: async function (response) {
              showStatus('Payment received! Crediting your wallet...', false);
              try {
                const res = await fetch(ECF_APPS_SCRIPT_URL, {
                  method: 'POST',
                  body: JSON.stringify({
                    action: 'TOPUP_WALLET',
                    walletId,
                    pack,
                    credits: chosen.credits,
                    amountINR: chosen.amountINR,
                    paymentId: response.razorpay_payment_id
                  })
                });
                const result = await res.json();
                wallet.currentBalance = result.newBalance ?? (wallet.currentBalance + chosen.credits);
                renderAll();
                showStatus(`Success! +${chosen.credits.toLocaleString()} PC added. Payment ID: ${response.razorpay_payment_id}`, false);
              } catch (e) {
                wallet.currentBalance += chosen.credits;
                renderAll();
                showStatus(`Payment captured (${response.razorpay_payment_id}). Wallet updated locally.`, false);
              }
            },
            theme: { color: '#123b2f' }
          };
          new Razorpay(options).open();
        });
      });

      // Submit Paid / Free Estimate
      async function submitEstimate(isPaid) {
        const name = document.getElementById('ecf-name').value.trim();
        const org = document.getElementById('ecf-org').value.trim();
        const whatsapp = document.getElementById('ecf-whatsapp').value.trim();
        const walletId = walletInput.value.trim() || whatsapp;

        if (!name || !whatsapp) {
          showStatus('Please enter your Contact Name and WhatsApp / Mobile number.', true);
          return;
        }

        const m = computeMetrics();
        const tier = getTierCosts(m.cumulative).find(t => t.id === selectedModule);

        if (isPaid && wallet.currentBalance < tier.pc) {
          showStatus(`Insufficient wallet balance (${wallet.currentBalance} PC). Please top up at least ${tier.pc - wallet.currentBalance} PC first.`, true);
          return;
        }

        showStatus('Submitting your project data to Earth Carbon Foundation...', false);
        try {
          const res = await fetch(ECF_APPS_SCRIPT_URL, {
            method: 'POST',
            body: JSON.stringify({
              action: isPaid ? 'REDEEM_ACTION' : 'SAVE_FREE_ESTIMATE',
              walletId,
              name,
              org,
              whatsapp,
              category: m.key,
              methodology: m.f.methodology || '',
              capacity: m.cap,
              startYear: m.startYr,
              annualTCO2: Number(m.annual.toFixed(2)),
              cumulativeTCO2: Number(m.cumulative.toFixed(2)),
              module: tier.id,
              costPC: isPaid ? tier.pc : 0
            })
          });
          const data = await res.json();
          if (isPaid) {
            wallet.currentBalance = data.newBalance ?? Math.max(0, wallet.currentBalance - tier.pc);
            renderAll();
            showStatus(`Submitted! ${tier.pc.toLocaleString()} PC deducted for ${tier.title}. Our technical team will contact you shortly.`, false);
          } else {
            showStatus(`Free estimate saved (${Math.round(m.cumulative).toLocaleString()} tCO₂e). Our specialist will review and reach out on WhatsApp.`, false);
          }
        } catch (err) {
          showStatus('Saved! If you need immediate assistance, click "Send via WhatsApp" in the Contact section below.', false);
        }
      }

      document.getElementById('ecf-submit-paid').addEventListener('click', () => submitEstimate(true));
      document.getElementById('ecf-submit-free').addEventListener('click', () => submitEstimate(false));

      walletInput.addEventListener('change', () => {
        if (walletInput.value.trim()) loadConfigAndWallet(walletInput.value.trim());
      });

      catSelect.addEventListener('change', renderAll);
      capInput.addEventListener('input', renderAll);
      yearInput.addEventListener('input', renderAll);

      populateCategories();
      renderAll();
      loadConfigAndWallet('');
    })();
  </script>
</body>
</html>
