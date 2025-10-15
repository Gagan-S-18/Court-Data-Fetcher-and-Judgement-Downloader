(function () {
  const $ = (sel) => document.querySelector(sel);
  const state = {
    step: 1,
    states: [
      { id: 'AN', name: 'Andaman and Nicobar Islands' },
      { id: 'AP', name: 'Andhra Pradesh' },
      { id: 'AR', name: 'Arunachal Pradesh' },
      { id: 'AS', name: 'Assam' },
      { id: 'BR', name: 'Bihar' },
      { id: 'CH', name: 'Chandigarh' },
      { id: 'CT', name: 'Chhattisgarh' },
      { id: 'DN', name: 'Dadra and Nagar Haveli and Daman and Diu' },
      { id: 'DL', name: 'Delhi' },
      { id: 'GA', name: 'Goa' },
      { id: 'GJ', name: 'Gujarat' },
      { id: 'HR', name: 'Haryana' },
      { id: 'HP', name: 'Himachal Pradesh' },
      { id: 'JK', name: 'Jammu and Kashmir' },
      { id: 'JH', name: 'Jharkhand' },
      { id: 'KA', name: 'Karnataka' },
      { id: 'KL', name: 'Kerala' },
      { id: 'LA', name: 'Ladakh' },
      { id: 'LD', name: 'Lakshadweep' },
      { id: 'MP', name: 'Madhya Pradesh' },
      { id: 'MH', name: 'Maharashtra' },
      { id: 'MN', name: 'Manipur' },
      { id: 'ML', name: 'Meghalaya' },
      { id: 'MZ', name: 'Mizoram' },
      { id: 'NL', name: 'Nagaland' },
      { id: 'OR', name: 'Odisha' },
      { id: 'PY', name: 'Puducherry' },
      { id: 'PB', name: 'Punjab' },
      { id: 'RJ', name: 'Rajasthan' },
      { id: 'SK', name: 'Sikkim' },
      { id: 'TN', name: 'Tamil Nadu' },
      { id: 'TS', name: 'Telangana' },
      { id: 'TR', name: 'Tripura' },
      { id: 'UP', name: 'Uttar Pradesh' },
      { id: 'UK', name: 'Uttarakhand' },
      { id: 'WB', name: 'West Bengal' }
    ],
    districtsByState: {
      AP: ['Anantapur', 'Chittoor', 'East Godavari', 'Guntur', 'Krishna', 'Kurnool', 'Nellore', 'Prakasam', 'Srikakulam', 'Visakhapatnam', 'Vizianagaram', 'West Godavari', 'YSR Kadapa'],
      AR: ['Itanagar', 'Changlang', 'Tawang', 'West Kameng', 'East Siang'],
      AS: ['Guwahati', 'Jorhat', 'Dibrugarh', 'Silchar', 'Tezpur'],
      BR: ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Purnia'],
      CH: ['Chandigarh'],
      CT: ['Raipur', 'Bilaspur', 'Durg', 'Korba', 'Raigarh'],
      DN: ['Daman', 'Diu', 'Silvassa'],
      DL: ['New Delhi', 'South East', 'Rohini', 'Saket', 'Dwarka'],
      GA: ['North Goa', 'South Goa'],
      GJ: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Junagadh', 'Gandhinagar'],
      HR: ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Hisar', 'Karnal'],
      HP: ['Shimla', 'Chamba', 'Una', 'Solan', 'Mandi', 'Kangra', 'Kullu', 'Bilaspur', 'Hamirpur', 'Kinnaur', 'Sirmaur'],
      JK: ['Jammu', 'Srinagar', 'Anantnag', 'Baramulla', 'Udhampur'],
      JH: ['Ranchi', 'Dhanbad', 'Jamshedpur', 'Hazaribagh', 'Bokaro'],
      KA: ['Bengaluru', 'Mysuru', 'Mangaluru', 'Belagavi', 'Hubballi-Dharwad'],
      KL: ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Palakkad'],
      LA: ['Leh', 'Kargil'],
      LD: ['Kavaratti', 'Agatti'],
      MP: ['Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain'],
      MH: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Thane', 'Aurangabad'],
      MN: ['Imphal East', 'Imphal West', 'Thoubal'],
      ML: ['East Khasi Hills', 'West Garo Hills'],
      MZ: ['Aizawl', 'Lunglei'],
      NL: ['Kohima', 'Dimapur'],
      OR: ['Bhubaneswar', 'Cuttack', 'Sambalpur', 'Rourkela', 'Berhampur'],
      PY: ['Puducherry', 'Karaikal', 'Mahe', 'Yanam'],
      PB: ['Amritsar', 'Ludhiana', 'Jalandhar', 'Patiala', 'Bathinda'],
      RJ: ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer'],
      SK: ['Gangtok', 'Gyalshing'],
      TN: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem'],
      TS: ['Hyderabad', 'Warangal', 'Karimnagar', 'Nizamabad'],
      TR: ['Agartala', 'Dharmanagar'],
      UP: ['Lucknow', 'Kanpur', 'Varanasi', 'Agra', 'Prayagraj', 'Ghaziabad', 'Noida'],
      UK: ['Dehradun', 'Haridwar', 'Nainital', 'Haldwani'],
      WB: ['Kolkata', 'Howrah', 'Darjeeling', 'Durgapur', 'Siliguri']
    },
    caseTypes: [
      'Civil Suit', 'Civil Appeal', 'Commercial Suit', 'Criminal Case', 'Bail Application', 'Child Labour Act',
      'Arms Act', 'Atrocity Cases', 'Calandra', 'Civil Execution', 'Civil Misc. Appeal', 'Civil Misc. Application',
      'Civil Misc. Petition', 'Civil Revision', 'Claim Petition', 'Commercial Appeal', 'Company Petition',
      'Consumer Complaint', 'Motor Accident Claim', 'Rent Control', 'Family Court Petition', 'Writ Petition'
    ],
    partyNamesA: ['Ramesh Kumar', 'Ravi Verma', 'Meera Joshi', 'Asha Devi', 'Vikram Singh', 'Maya Rao', 'Akash Mehta', 'Kiran Patel', 'Neha Sharma', 'Anil Yadav', 'State'],
    partyNamesB: ['Sapna', 'Rahul Sharma', 'City Corporation', 'National Insurance Co.', 'Union of India', 'Anita Kumari', 'Shyam Lal', 'Sunita Devi', 'Vijay Kumar', 'Green Builders Pvt Ltd'],
    captcha: '',
    query: {}
  };

  function setStep(step) {
    state.step = step;
    document.querySelectorAll('.step').forEach(s => s.classList.remove('visible'));
    document.querySelector(`#step-${step}`).classList.add('visible');
    document.querySelectorAll('#steps li').forEach(li => {
      li.classList.toggle('active', Number(li.dataset.step) === step);
    });
  }

  function fillSelect(select, options) {
    select.innerHTML = '<option value="">' + select.querySelector('option')?.textContent + '</option>';
    options.forEach(opt => {
      const o = document.createElement('option');
      if (typeof opt === 'string') { o.value = opt; o.textContent = opt; }
      else { o.value = opt.id; o.textContent = opt.name; }
      select.appendChild(o);
    });
  }

  // Init options
  fillSelect($('#stateSelect'), state.states);
  fillSelect($('#caseTypeSelect'), state.caseTypes);
  // Try loading full districts mapping from data/districts.json
  (async function loadDistrictsJson(){
    try {
      const res = await fetch('data/districts.json');
      if (!res.ok) return;
      const json = await res.json();
      // Merge/override existing districtsByState
      state.districtsByState = { ...state.districtsByState, ...json };
    } catch (_) { /* ignore fetch errors for offline use */ }
  })();
  // Populate filing year datalist: 1990 -> current year
  (function populateYearList(){
    const list = document.getElementById('yearList');
    if (!list) return;
    const current = new Date().getFullYear();
    const opts = [];
    for (let y = current; y >= 1990; y--) {
      opts.push(`<option value="${y}"></option>`);
    }
    list.innerHTML = opts.join('');
    const fy = document.getElementById('filingYear');
    if (fy && !fy.placeholder) fy.placeholder = String(current);
  })();

  $('#next-1').addEventListener('click', () => {
    const st = $('#stateSelect').value;
    if (!st) return alert('Please choose a state');
    state.query.state = st;
    const districts = state.districtsByState[st] || [];
    fillSelect($('#districtSelect'), districts);
    setStep(2);
  });

  $('[data-prev="1"]').addEventListener('click', () => setStep(1));
  $('#next-2').addEventListener('click', () => {
    const d = $('#districtSelect').value;
    if (!d) return alert('Please choose a district');
    state.query.district = d;
    setStep(3);
  });
  $('[data-prev="2"]').addEventListener('click', () => setStep(2));

  // Session init (mock)
  $('#initSessionBtn').addEventListener('click', async () => {
    $('#sessionStatus').textContent = 'Connecting…';
    await new Promise(r => setTimeout(r, 700));
    $('#sessionStatus').textContent = 'Session initialized successfully.';
    $('#next-3').disabled = false;
  });
  $('#next-3').addEventListener('click', () => setStep(4));
  $('[data-prev="3"]').addEventListener('click', () => setStep(3));

  $('#next-4').addEventListener('click', () => {
    const ct = $('#caseTypeSelect').value;
    if (!ct) return alert('Please choose a case type');
    state.query.caseType = ct;
    setStep(5);
  });
  $('[data-prev="4"]').addEventListener('click', () => setStep(4));

  $('#next-5').addEventListener('click', () => {
    const num = $('#caseNumber').value.trim();
    const year = $('#filingYear').value.trim();
    if (!num || !year) return alert('Enter case number and filing year');
    if (!/^\d{1,6}$/.test(num)) return alert('Case number should be 1-6 digits');
    if (!/^\d{4}$/.test(year)) return alert('Year should be 4 digits');
    const yr = Number(year);
    const minYear = 1990;
    const maxYear = new Date().getFullYear();
    if (yr < minYear || yr > maxYear) return alert(`Year must be between ${minYear} and ${maxYear}`);
    state.query.caseNumber = num;
    state.query.year = year;
    generateCaptcha();
    setStep(6);
  });
  $('[data-prev="5"]').addEventListener('click', () => setStep(5));

  // Captcha
  function generateCaptcha() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    let str = '';
    for (let i = 0; i < 5; i++) str += chars[Math.floor(Math.random() * chars.length)];
    state.captcha = str;
    drawCaptcha(str);
  }

  function drawCaptcha(text) {
    const c = document.getElementById('captchaCanvas');
    const ctx = c.getContext('2d');
    // background
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(0, 0, c.width, c.height);
    // noise
    for (let i = 0; i < 20; i++) {
      ctx.strokeStyle = `rgba(0,0,0,${Math.random() * .5})`;
      ctx.beginPath();
      ctx.moveTo(Math.random() * c.width, Math.random() * c.height);
      ctx.lineTo(Math.random() * c.width, Math.random() * c.height);
      ctx.stroke();
    }
    // text
    ctx.font = 'bold 36px monospace';
    ctx.fillStyle = '#111827';
    const x = 20; const y = 52;
    for (let i = 0; i < text.length; i++) {
      const jitter = (Math.random() - .5) * 8;
      ctx.save();
      ctx.translate(x + i * 32, y);
      ctx.rotate((Math.random() - .5) * 0.25);
      ctx.fillText(text[i], 0, jitter);
      ctx.restore();
    }
  }

  document.getElementById('refreshCaptcha').addEventListener('click', generateCaptcha);

  // Search (mock)
  document.getElementById('searchBtn').addEventListener('click', () => {
    const input = document.getElementById('captchaInput').value.trim();
    if (input !== state.captcha) return alert('Captcha does not match');
    // Randomly simulate not found/unavailable in demo (10% chance)
    const dice = Math.random();
    if (dice < 0.1) {
      showNoResults();
      persistLog({ status: 'Failed', error: 'No results', json: null });
    } else {
      const data = mockResult();
      showResults(data);
      persistLog({ status: 'Success', error: null, json: data });
    }
    setStep(7);
  });

  document.getElementById('newSearch').addEventListener('click', () => {
    document.getElementById('resultBanner').classList.add('hidden');
    document.getElementById('results').innerHTML = '';
    setStep(1);
  });

  // Cause list download
  document.getElementById('downloadCauseList').addEventListener('click', () => {
    const cause = buildCauseList();
    sessionStorage.setItem('causeListPayload', JSON.stringify(cause));
    window.open('cause-list.html', '_blank');
  });

  function mockResult() {
    const now = new Date();
    function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
    const petitioner = pick(state.partyNamesA);
    let respondent = pick(state.partyNamesB);
    if (petitioner === 'State') respondent = pick(['Rahul Sharma','Ramesh Kumar','Suresh Kumar','Mohan Lal']);
    const acts = getActsForCaseType(state.query.caseType);
    return {
      caseDetails: {
        caseType: state.query.caseType,
        filingNumber: `${state.query.caseNumber}/${state.query.year}`,
        filingDate: '07-07-2025',
        registrationNumber: `${state.query.caseNumber}/${state.query.year}`,
        registrationDate: '07-07-2025',
        cnrNumber: 'HPCH010018042025'
      },
      caseStatus: {
        firstHearing: '18-July-2025',
        decisionDate: '18-September-2025',
        status: 'Pending',
        natureOfDisposal: 'Service',
        courtAndJudge: '1 - District And Sessions Judge'
      },
      petitioners: [`1) ${petitioner}`],
      respondents: [`1) ${respondent}`],
      acts,
      history: getHistoryForCaseType(state.query.caseType),
      orders: [
        { number: 1, date: '22-07-2025', details: 'Notice to respondent', downloadUrl: 'order.html' }
      ]
    };
  }

  function kv(label, value) { return `<div class="kv"><b>${label}:</b> ${value}</div>`; }

  function showResults(data) {
    document.getElementById('resultErrorBanner').classList.add('hidden');
    document.getElementById('resultBanner').classList.remove('hidden');
    const root = document.getElementById('results');
    root.innerHTML = `
      <div class="results-grid">
        <div class="section"><h3>Case Details</h3>
          <div class="kvs">
            ${kv('Case Type', data.caseDetails.caseType)}
            ${kv('Filing Number', data.caseDetails.filingNumber)}
            ${kv('Filing Date', data.caseDetails.filingDate)}
            ${kv('Registration Number', data.caseDetails.registrationNumber)}
            ${kv('Registration Date', data.caseDetails.registrationDate)}
            ${kv('CNR Number', data.caseDetails.cnrNumber)}
          </div>
        </div>
        <div class="section"><h3>Case Status</h3>
          <div class="kvs">
            ${kv('First Hearing', data.caseStatus.firstHearing)}
            ${kv('Decision Date', data.caseStatus.decisionDate)}
            ${kv('Status', data.caseStatus.status)}
            ${kv('Nature of Disposal', data.caseStatus.natureOfDisposal)}
            ${kv('Court & Judge', data.caseStatus.courtAndJudge)}
          </div>
        </div>
        <div class="section"><h3>Petitioners</h3>
          <ul>${data.petitioners.map(p => `<li>${p}</li>`).join('')}</ul>
        </div>
        <div class="section"><h3>Respondents</h3>
          <ul>${data.respondents.map(r => `<li>${r}</li>`).join('')}</ul>
        </div>
        <div class="section"><h3>Acts</h3>
          <ul>${data.acts.map(a => `<li>${a}</li>`).join('')}</ul>
        </div>
        <div class="section"><h3>Case History</h3>
          <ul>
            ${data.history.map(h => `<li>Entry ${h.entry}: Judge: ${h.judge} | Business: ${h.businessDate} | Hearing: ${h.hearingDate} | Purpose: ${h.purpose}</li>`).join('')}
          </ul>
        </div>
        <div class="section"><h3>Orders</h3>
          <ul>
            ${data.orders.map(o => `<li>Order ${o.number} | Date: ${o.date} | Details: ${o.details} — <a class="link" href="${o.downloadUrl}" target="_blank">Download Order</a></li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  }

  function showNoResults(){
    document.getElementById('resultBanner').classList.add('hidden');
    document.getElementById('resultErrorBanner').classList.remove('hidden');
    const root = document.getElementById('results');
    root.innerHTML = `<div class="section"><h3>Search</h3><p>No matching case found for the provided details. Please verify case number/year and try again.</p></div>`;
  }

  // Persist recent search logs for admin page (localStorage)
  function persistLog({ status, error, json }){
    try {
      const key = 'ec_logs_v1';
      const arr = JSON.parse(localStorage.getItem(key) || '[]');
      const stateName = (state.states.find(s => s.id === state.query.state) || {}).name || state.query.state;
      const entry = {
        time: new Date().toISOString(),
        state: stateName,
        district: state.query.district,
        case: `${state.query.caseNumber}/${state.query.year}`,
        status,
        error,
        json
      };
      arr.unshift(entry);
      const trimmed = arr.slice(0, 100);
      localStorage.setItem(key, JSON.stringify(trimmed));
    } catch (e) {
      // ignore storage errors (private mode, etc.)
    }
  }

  function buildCauseList() {
    const today = new Date();
    const dateStr = today.toLocaleDateString('en-GB');
    const items = [];
    const baseCourt = `${state.query.district} District & Sessions Court`;
    for (let i = 0; i < 12; i++) {
      const n = (100 + i).toString();
      items.push({
        sn: i + 1,
        caseNumber: `${n}/${state.query.year}`,
        partyA: i % 2 ? 'State' : 'Ramesh Kumar',
        partyB: i % 2 ? 'Rahul Sharma' : 'Sapna',
        court: i % 3 === 0 ? `${baseCourt} - Courtroom 1` : `${baseCourt} - Courtroom 2`,
        judge: i % 3 === 0 ? 'Sh. A. Verma' : 'Smt. P. Thakur',
        stage: ['Service', 'Evidence', 'Arguments'][i % 3],
        time: `${10 + (i % 4)}:${i % 2 ? '30' : '00'} AM`
      });
    }
    return {
      title: 'Daily Cause List',
      date: dateStr,
      state: state.states.find(s => s.id === state.query.state)?.name || state.query.state,
      district: state.query.district,
      courtComplex: `${state.query.district} Court Complex`,
      items
    };
  }

  // Acts generator based on case type
  function getActsForCaseType(caseType){
    const map = {
      'Civil Suit': ['Code of Civil Procedure, 1908 - Order VII', 'Specific Relief Act, 1963 - Section 34'],
      'Civil Appeal': ['Civil Procedure Code, 1908 - Section 96', 'Limitation Act, 1963 - Article 116'],
      'Commercial Suit': ['Commercial Courts Act, 2015 - Section 2(c)', 'Indian Contract Act, 1872 - Section 73'],
      'Criminal Case': ['Indian Penal Code, 1860 - Section 420', 'CrPC, 1973 - Section 173'],
      'Bail Application': ['CrPC, 1973 - Section 437', 'CrPC, 1973 - Section 439'],
      'Child Labour Act': ['Child Labour (Prohibition & Regulation) Act, 1986 - Section 3'],
      'Arms Act': ['Arms Act, 1959 - Section 25'],
      'Atrocity Cases': ['SC/ST (Prevention of Atrocities) Act, 1989 - Section 3(1)'],
      'Calandra': ['Police Act/Local & Special Laws - Preventive Proceedings'],
      'Civil Execution': ['CPC, 1908 - Order XXI'],
      'Civil Misc. Appeal': ['CPC, 1908 - Order XLIII Rule 1'],
      'Civil Misc. Application': ['CPC, 1908 - Order VI Rule 17'],
      'Civil Misc. Petition': ['CPC, 1908 - Section 151'],
      'Civil Revision': ['CPC, 1908 - Section 115'],
      'Claim Petition': ['Motor Vehicles Act, 1988 - Section 166'],
      'Commercial Appeal': ['Commercial Courts Act, 2015 - Section 13'],
      'Company Petition': ['Companies Act, 2013 - Section 241'],
      'Consumer Complaint': ['Consumer Protection Act, 2019 - Section 35'],
      'Motor Accident Claim': ['Motor Vehicles Act, 1988 - Section 168'],
      'Rent Control': ['Rent Control Act (State) - Eviction/Arrears'],
      'Family Court Petition': ['Hindu Marriage Act, 1955 - Section 13', 'Guardians and Wards Act, 1890 - Section 7'],
      'Writ Petition': ['Constitution of India - Article 226']
    };
    const list = map[caseType] || ['General Laws Applicable'];
    // Add slight variation each time
    return list.slice(0, 2 + Math.floor(Math.random()*Math.max(1, list.length - 1)));
  }

  // Case history generator based on case type
  function getHistoryForCaseType(caseType){
    const chains = {
      'Civil Suit': [
        'Filing & Scrutiny', 'Registration', 'Summons/Notice', 'Written Statement', 'Issues Framed', 'Plaintiff Evidence', 'Defence Evidence', 'Arguments'
      ],
      'Commercial Suit': [
        'Institution & Scrutiny', 'Admission/Registration', 'Summons Returnable', 'Case Management Hearing', 'Evidence (PW)', 'Evidence (DW)', 'Final Arguments'
      ],
      'Criminal Case': [
        'Cognizance', 'Bail/Remand', 'Charge Framed', 'Prosecution Evidence', 'Statement u/s 313 CrPC', 'Defence Evidence', 'Arguments'
      ],
      'Bail Application': ['Filing', 'Notice to State', 'Arguments'],
      'Family Court Petition': ['Filing', 'Counselling/Mediation', 'Evidence', 'Arguments'],
      'Writ Petition': ['Admission', 'Notice/Rule', 'Counter/Affidavits', 'Final Hearing']
    };
    const flow = chains[caseType] || ['Filing', 'Notice', 'Hearing'];
    const today = new Date('2025-07-07'); // using same base as mock
    const addDays = (d, n) => {
      const x = new Date(d); x.setDate(x.getDate()+n); return x;
    };
    const fmt = (d) => d.toLocaleDateString('en-GB');
    const judge = 'District And Sessions Judge';
    const history = [];
    let cursor = today;
    for (let i=0;i<flow.length;i++){
      const business = fmt(addDays(cursor, i*5 + 11));
      const hearing = fmt(addDays(cursor, i*5 + 15));
      history.push({ entry: i+1, judge, businessDate: business, hearingDate: hearing, purpose: flow[i] });
    }
    return history;
  }
})();


