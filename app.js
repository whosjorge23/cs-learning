const lessonData = window.lessonData;

class App {
  constructor() {
    this.currentLesson = null;
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.selectedLevel = 'All Levels';
    this.gpa = parseFloat(localStorage.getItem('cs-gpa')) || 0;
    this.completedLessons = JSON.parse(localStorage.getItem('cs-completed-lessons')) || [];
    this.lessonAttempts = JSON.parse(localStorage.getItem('cs-lesson-attempts')) || {};
    this.lessonBestScores = JSON.parse(localStorage.getItem('cs-lesson-best-scores')) || {};
    this.firstTryPerfectLessons = JSON.parse(localStorage.getItem('cs-first-try-perfect-lessons')) || [];
    this.quizHistory = JSON.parse(localStorage.getItem('cs-quiz-history')) || [];
    this.theme = localStorage.getItem('cs-theme') || 'light';
    this.streak = parseInt(localStorage.getItem('cs-streak')) || 0;
    this.lastChallengeDate = localStorage.getItem('cs-last-challenge-date') || '';
    const activeLessonIds = new Set(lessonData.map(lesson => lesson.id));
    this.completedLessons = this.completedLessons.filter(id => activeLessonIds.has(id));
    this.lessonAttempts = Object.fromEntries(Object.entries(this.lessonAttempts).filter(([id]) => activeLessonIds.has(id)));
    this.lessonBestScores = Object.fromEntries(Object.entries(this.lessonBestScores).filter(([id]) => activeLessonIds.has(id)));
    this.firstTryPerfectLessons = this.firstTryPerfectLessons.filter(id => activeLessonIds.has(id));
    this.quizHistory = this.quizHistory.filter(attempt => activeLessonIds.has(attempt.lessonId));
    this.answers = [];
    this.isDailyChallenge = false;
    this.currentDaily = null;
    this.ethernetStep = 0;
    this.networkExampleAttempts = {};
    this.networkExampleIndex = 0;

    this.init();
  }

  init() {
    this.applyTheme();
    this.renderPaths();
    this.renderLevelFilters();
    this.renderHome();
    this.updateStats();
    this.renderAchievements();
    this.checkDailyChallenge();

    document.getElementById('btn-back-home').onclick = (e) => {
      e.preventDefault();
      this.showHome();
    };

    document.getElementById('btn-start-quiz').onclick = () => {
      this.startQuiz();
    };

    document.getElementById('btn-next-question').onclick = () => {
      this.nextQuestion();
    };

    document.getElementById('theme-toggle').onclick = () => {
      this.toggleTheme();
    };

    document.getElementById('btn-start-daily').onclick = () => {
      this.startDailyChallenge();
    };
  }

  toggleTheme() {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('cs-theme', this.theme);
    this.applyTheme();
  }

  applyTheme() {
    document.documentElement.setAttribute('data-theme', this.theme);
    document.getElementById('theme-toggle').innerText = this.theme === 'light' ? '🌙' : '☀️';
  }

  updateStats() {
    document.getElementById('gpa-display').innerText = `GPA: ${this.gpa.toFixed(2)}`;
    document.getElementById('streak-display').innerText = `🔥 ${this.streak}`;
    localStorage.setItem('cs-gpa', this.gpa);
    localStorage.setItem('cs-streak', this.streak);
    localStorage.setItem('cs-last-challenge-date', this.lastChallengeDate);
    localStorage.setItem('cs-lesson-attempts', JSON.stringify(this.lessonAttempts));
    localStorage.setItem('cs-lesson-best-scores', JSON.stringify(this.lessonBestScores));
    localStorage.setItem('cs-first-try-perfect-lessons', JSON.stringify(this.firstTryPerfectLessons));
    localStorage.setItem('cs-quiz-history', JSON.stringify(this.quizHistory));
  }

  checkDailyChallenge() {
    const today = new Date().toDateString();
    const container = document.getElementById('daily-challenge-container');
    const card = document.getElementById('daily-challenge-card');

    // Choose challenge based on date hash
    const dayHash = new Date().getDate() % dailyChallengeData.length;
    this.currentDaily = dailyChallengeData[dayHash];
    document.getElementById('daily-title').innerText = this.currentDaily.question;

    container.style.display = 'block';

    if (this.lastChallengeDate === today) {
      card.classList.add('completed');
      document.getElementById('daily-desc').innerText = "Come back tomorrow for a new challenge!";
      document.getElementById('btn-start-daily').innerText = "Completed today";
      document.getElementById('btn-start-daily').disabled = true;
    } else {
      card.classList.remove('completed');
      document.getElementById('daily-desc').innerText = "Test your knowledge and boost your GPA!";
      document.getElementById('btn-start-daily').innerText = "Solve Now";
      document.getElementById('btn-start-daily').disabled = false;
    }
  }

  startDailyChallenge() {
    this.isDailyChallenge = true;
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.answers = [];

    // Mock a lesson structure for the daily challenge
    this.currentLesson = {
      title: "Daily Challenge",
      id: "daily-challenge",
      quiz: [this.currentDaily]
    };

    this.renderQuestion();
    this.showView('quiz-view');
  }

  renderHome() {
    const list = document.getElementById('course-list');
    const lessonsToRender = this.selectedLevel === 'All Levels'
      ? lessonData
      : lessonData.filter(lesson => lesson.level === this.selectedLevel);

    list.innerHTML = lessonsToRender.map(lesson => {
      const isCompleted = this.completedLessons.includes(lesson.id);
      return `
        <div class="glass-card course-card ${isCompleted ? 'completed' : ''}" onclick="app.showLesson('${lesson.id}')">
          ${isCompleted ? '<div class="completion-badge">✔️</div>' : ''}
          <div class="course-card-meta">
            <span class="course-level-badge">${lesson.level}</span>
            <span class="course-path-label">${lesson.path}</span>
          </div>
          <div class="course-icon">${lesson.icon}</div>
          <h3>${lesson.title}</h3>
          <p>${lesson.shortDesc}</p>
          <span style="color: var(--primary); font-weight: 600; font-size: 0.8rem;">
            ${isCompleted ? 'REVIEW LESSON →' : 'START LESSON →'}
          </span>
        </div>
      `;
    }).join('');

    if (!lessonsToRender.length) {
      list.innerHTML = `
        <div class="glass-card empty-state">
          <h3>No lessons in this level yet.</h3>
          <p>Switch filters to explore the rest of the curriculum.</p>
        </div>
      `;
    }
  }

  showView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    window.scrollTo(0, 0);
  }

  showHome() {
    this.showView('home-view');
  }

  showLesson(id) {
    this.currentLesson = lessonData.find(l => l.id === id);
    document.getElementById('lesson-meta').innerHTML = `
      <span class="course-level-badge">${this.currentLesson.level}</span>
      <span class="course-path-label">${this.currentLesson.path}</span>
    `;
    document.getElementById('lesson-title').innerText = this.currentLesson.title;
    document.getElementById('lesson-body').innerHTML = this.currentLesson.content;
    this.updateBaseTool();
    this.updateBcdTool();
    this.updateSignedTool();
    this.updateImageTool();
    this.updateSoundTool();
    this.updateRleTool();
    this.updateNetworkStreamTool();
    this.updateTopologyDemo();
    this.updateNetworkMediaDemo();
    this.updateIpExplorer();
    this.renderEthernetSimulation();
    this.initializeNetworkExamples();
    this.renderMiniPractice();
    document.getElementById('lesson-progress').style.width = '0%';
    this.showView('lesson-view');

    // Animate progress bar for aesthetic effect
    setTimeout(() => {
      const bar = document.getElementById('lesson-progress');
      if (bar) bar.style.width = '100%';
    }, 100);
  }

  updateBaseTool(commit = false) {
    const input = document.getElementById('base-number');
    const output = document.getElementById('base-result');
    if (!input || !output) return;
    const chart = document.getElementById('base-bit-chart');
    const hint = document.getElementById('base-number-hint');
    if (input.value === '') {
      if (hint) hint.textContent = 'Type a number or use + and −';
      output.textContent = 'Enter a whole number from 0 to 255.';
      if (chart) chart.innerHTML = '';
      return;
    }
    let value = Number(input.value);
    if (!Number.isInteger(value) || value < 0 || value > 255) {
      if (commit) {
        value = Math.max(0, Math.min(255, Math.trunc(Number.isFinite(value) ? value : 0)));
        input.value = value;
      } else {
        if (hint) hint.textContent = 'Please choose a whole number from 0 to 255';
        output.textContent = 'Number must be between 0 and 255.';
        if (chart) chart.innerHTML = '';
        return;
      }
    }
    if (hint) hint.textContent = 'Type a number or use + and −';
    output.textContent = `${value} = ${value.toString(2).padStart(8, '0')} = ${value.toString(16).toUpperCase()}`;
    if (chart) {
      const bits = value.toString(2).padStart(8, '0');
      chart.setAttribute('aria-label', `Binary place values for ${value}: ${bits}`);
      chart.innerHTML = Array.from(bits, (bit, index) => {
        const placeValue = 2 ** (7 - index);
        return `<div class="bit-cell ${bit === '1' ? 'active' : ''}"><span>${placeValue}</span><strong>${bit}</strong></div>`;
      }).join('');
    }
  }

  adjustBaseNumber(amount) {
    const input = document.getElementById('base-number');
    if (!input) return;
    const current = Number(input.value);
    input.value = Math.max(0, Math.min(255, (Number.isInteger(current) ? current : 0) + amount));
    this.updateBaseTool();
    input.focus();
  }

  adjustNumber(id, amount, min, max, updateMethod) {
    const input = document.getElementById(id);
    if (!input) return;
    const current = Number(input.value);
    input.value = Math.max(min, Math.min(max, (Number.isInteger(current) ? current : min) + amount));
    this[updateMethod](true);
    input.focus();
  }

  updateBcdTool(commit = false) {
    const input = document.getElementById('bcd-number');
    const output = document.getElementById('bcd-result');
    if (!input || !output) return;
    if (input.value === '' && !commit) return;
    const number = Number(input.value);
    if (!Number.isInteger(number) || number < 0 || number > 9999) {
      if (!commit) return;
      input.value = Math.max(0, Math.min(9999, Math.trunc(Number.isFinite(number) ? number : 0)));
    }
    const value = String(Number(input.value));
    output.textContent = `${value} → ${[...value].map(digit => Number(digit).toString(2).padStart(4, '0')).join(' ')}`;
  }

  updateSignedTool(commit = false) {
    const input = document.getElementById('signed-number');
    const output = document.getElementById('signed-result');
    if (!input || !output) return;
    if (input.value === '' && !commit) return;
    const number = Number(input.value);
    if (!Number.isInteger(number) || number < -128 || number > 127) {
      if (!commit) return;
      input.value = Math.max(-128, Math.min(127, Math.trunc(Number.isFinite(number) ? number : 0)));
    }
    const value = Number(input.value);
    output.textContent = `${value < 0 ? '−' + Math.abs(value) : value} → ${(value & 255).toString(2).padStart(8, '0')}`;
  }

  updateImageTool(commit = false) {
    const width = document.getElementById('image-width');
    const height = document.getElementById('image-height');
    const depth = document.getElementById('image-depth');
    const output = document.getElementById('image-result');
    const demo = document.getElementById('pixel-demo');
    if (!width || !height || !depth || !output) return;
    const clampInput = input => {
      const value = Number(input.value);
      if (input.value === '' && !commit) return null;
      if (!Number.isInteger(value) || value < 1 || value > 100000) {
        if (!commit) return null;
        input.value = Math.max(1, Math.min(100000, Math.trunc(Number.isFinite(value) ? value : 1)));
      }
      return Number(input.value);
    };
    const w = clampInput(width);
    const h = clampInput(height);
    const d = clampInput(depth);
    if (w === null || h === null || d === null) return;
    const bits = w * h * d;
    const bytes = bits / 8;
    output.textContent = `${(w * h).toLocaleString()} pixels · ${bits.toLocaleString()} bits · ${bytes.toLocaleString()} bytes${bytes >= 1024 ? ` · ${(bytes / 1024).toFixed(2)} KiB` : ''}`;
    if (demo) demo.innerHTML = Array.from({ length: 36 }, (_, i) => `<span style="background:${['#4f46e5','#818cf8','#c7d2fe','#0ea5e9','#38bdf8','#bae6fd'][(i + Math.floor(i / 6) * 2) % 6]}"></span>`).join('');
  }

  updateSoundTool() {
    const rate = document.getElementById('sound-rate');
    const depth = document.getElementById('sound-depth');
    const duration = document.getElementById('sound-time');
    const channels = document.getElementById('sound-channels');
    const output = document.getElementById('sound-result');
    const wave = document.getElementById('wave-demo');
    if (!rate || !depth || !duration || !channels || !output) return;
    const bits = Number(rate.value) * Number(depth.value) * Math.max(1, Math.min(3600, Number(duration.value) || 1)) * Number(channels.value);
    output.textContent = `${bits.toLocaleString()} bits · ${(bits / 8).toLocaleString()} bytes · ${Number(channels.value) === 1 ? 'mono' : 'stereo'}`;
    if (wave) wave.innerHTML = Array.from({ length: 18 }, (_, i) => `<span style="height:${12 + Math.abs(Math.sin(i * 0.72)) * 52}px"></span>`).join('');
  }

  checkToolChoice(button, correct, explanation) {
    const group = button.closest('.learn-tool');
    if (!group) return;
    group.querySelectorAll('.option-btn').forEach(option => {
      option.disabled = true;
      if (option === button) option.classList.add(correct ? 'correct' : 'incorrect');
    });
    const feedback = group.querySelector('.tool-feedback');
    feedback.textContent = explanation;
    feedback.className = `tool-feedback ${correct ? 'correct' : 'incorrect'}`;
  }

  checkImageChoices() {
    const photo = document.getElementById('vector-photo');
    const logo = document.getElementById('vector-logo');
    const feedback = document.getElementById('vector-feedback');
    if (!photo || !logo || !feedback) return;
    const correct = photo.value === 'bitmap' && logo.value === 'vector';
    feedback.textContent = correct
      ? 'Great choices! A bitmap captures the photo’s detailed pixels; a vector logo scales cleanly.'
      : 'A photo is usually a bitmap. A logo that must scale cleanly is usually a vector. Try again!';
    feedback.className = `tool-feedback ${correct ? 'correct' : 'incorrect'}`;
  }

  checkCompressionChoices() {
    const code = document.getElementById('compression-code');
    const photo = document.getElementById('compression-photo');
    const feedback = document.getElementById('compression-feedback');
    if (!code || !photo || !feedback) return;
    const correct = code.value === 'lossless' && photo.value === 'lossy';
    feedback.textContent = correct
      ? 'Exactly. Code must be restored exactly, while a small loss of photo detail can be acceptable for a smaller upload.'
      : 'Choose lossless for exact source code. For a photo upload, lossy can suit the need for a smaller file when some detail loss is acceptable.';
    feedback.className = `tool-feedback ${correct ? 'correct' : 'incorrect'}`;
  }

  updateRleTool() {
    const input = document.getElementById('rle-input');
    const output = document.getElementById('rle-result');
    const chart = document.getElementById('rle-chart');
    if (!input || !output || !chart) return;

    const sequence = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 32);
    if (input.value !== sequence) input.value = sequence;
    if (!sequence) {
      output.textContent = 'Enter at least one letter or digit to encode a run.';
      chart.innerHTML = '';
      return;
    }

    const runs = [];
    for (const symbol of sequence) {
      const lastRun = runs[runs.length - 1];
      if (lastRun && lastRun.symbol === symbol) lastRun.count += 1;
      else runs.push({ symbol, count: 1 });
    }
    const encoded = runs.map(run => `${run.count}${run.symbol}`).join(' ');
    const encodedLength = runs.reduce((total, run) => total + String(run.count).length + 1, 0);
    const change = encodedLength - sequence.length;
    output.textContent = `${encoded} · ${change <= 0 ? `${Math.abs(change)} fewer` : `${change} more`} characters in this simple count–value model`;
    chart.setAttribute('aria-label', `Original: ${sequence.length} characters. Encoded count-value pairs: ${encodedLength} characters.`);
    chart.innerHTML = `
      <div class="comparison-track"><span>Original</span><div class="comparison-bar"><i style="width:100%"></i></div><strong>${sequence.length} chars</strong></div>
      <div class="comparison-track"><span>RLE pairs</span><div class="comparison-bar comparison-bar--needed"><i style="width:${Math.min(100, (encodedLength / sequence.length) * 100)}%"></i></div><strong>${encodedLength} chars</strong></div>
    `;
  }

  updateTopologyDemo() {
    const typeInput = document.getElementById('topology-demo-type');
    const faultInput = document.getElementById('topology-demo-fault');
    const diagram = document.getElementById('topology-demo');
    const result = document.getElementById('topology-demo-result');
    if (!typeInput || !faultInput || !diagram || !result) return;

    const type = typeInput.value;
    const fault = faultInput.value;
    const points = [[75, 50], [75, 150], [260, 25], [445, 50], [445, 150]];
    const labels = ['A', 'B', 'C', 'D', 'E'];
    const center = [260, 92];
    const links = [];
    let offline = new Set();
    let brokenBackbone = false;
    let centralFailed = false;

    if (type === 'star') {
      points.forEach((point, index) => links.push({ from: center, to: point, index }));
      if (fault === 'core') { centralFailed = true; offline = new Set(labels); }
      else if (fault === 'node' || fault === 'link') offline = new Set(['A']);
    } else if (type === 'bus') {
      points.forEach((point, index) => links.push({ from: [point[0], 110], to: point, index }));
      if (fault === 'core') brokenBackbone = true;
      else if (fault === 'node' || fault === 'link') offline = new Set(['A']);
    } else {
      [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [1, 3], [2, 4], [1, 4], [0, 3]].forEach(([a, b], index) => {
        links.push({ from: points[a], to: points[b], index, pair: [a, b] });
      });
      if (fault === 'node') offline = new Set(['A']);
      else if (fault === 'core') result.textContent = 'A mesh has no central switch or shared backbone. There is no core component to fail.';
    }

    const lineMarkup = links.map(link => {
      const failed = type === 'mesh'
        ? fault === 'link' && link.pair[0] === 0 && link.pair[1] === 1
        : fault === 'link' && link.index === 0;
      const broken = failed || (type === 'star' && centralFailed) || (type === 'bus' && brokenBackbone);
      if (type === 'bus' && brokenBackbone && link.index === 2) {
        return `<line class="topology-link topology-link--broken" x1="80" y1="110" x2="245" y2="110"/><line class="topology-link" x1="275" y1="110" x2="440" y2="110"/>`;
      }
      if (type === 'bus' && brokenBackbone && link.index !== 2) return '';
      return `<line class="topology-link ${broken ? 'topology-link--broken' : ''}" x1="${link.from[0]}" y1="${link.from[1]}" x2="${link.to[0]}" y2="${link.to[1]}"/>`;
    }).join('');
    const backbone = type === 'bus'
      ? (brokenBackbone ? '' : '<line class="topology-link topology-backbone" x1="80" y1="110" x2="440" y2="110"/>')
      : '';
    const busTaps = type === 'bus' ? points.map((point, index) => {
      const broken = (fault === 'link' && index === 0) || (fault === 'node' && index === 0);
      return `<line class="topology-link ${broken ? 'topology-link--broken' : ''}" x1="${point[0]}" y1="110" x2="${point[0]}" y2="${point[1]}"/>`;
    }).join('') : '';
    const nodeMarkup = points.map((point, index) => {
      const name = labels[index];
      const isOffline = offline.has(name);
      return `<g class="topology-node ${isOffline ? 'topology-node--offline' : ''}"><circle cx="${point[0]}" cy="${point[1]}" r="19"/><text x="${point[0]}" y="${point[1] + 5}">${name}</text></g>`;
    }).join('');
    const hub = type === 'star'
      ? `<g class="topology-hub ${centralFailed ? 'topology-node--offline' : ''}"><rect x="236" y="74" width="48" height="36" rx="8"/><text x="260" y="97">SW</text></g>`
      : type === 'bus' ? '' : '';
    diagram.innerHTML = `<svg viewBox="0 0 520 190" role="presentation">${backbone}${lineMarkup}${busTaps}${nodeMarkup}${hub}</svg><div class="topology-legend"><span><i></i>Connected</span><span><i class="offline-key"></i>Offline</span></div>`;

    if (!(type === 'mesh' && fault === 'core')) {
      if (!fault) result.textContent = 'Choose a fault to see how this topology responds.';
      else if (type === 'star' && centralFailed) result.textContent = 'The central switch has failed: every workstation loses its connection.';
      else if (type === 'bus' && brokenBackbone) result.textContent = 'The backbone is broken: devices on opposite sides can no longer communicate; each side may still communicate locally.';
      else if (type === 'mesh' && fault === 'link') result.textContent = 'One mesh link is broken. The other routes keep the devices connected.';
      else if (fault === 'node') result.textContent = 'Workstation A has failed. Other devices stay connected through the remaining network.';
      else if (fault === 'link') result.textContent = type === 'star'
        ? 'A’s individual cable is broken. Only workstation A loses its connection.'
        : 'A’s tap connection is broken. Other devices can still use the shared backbone.';
      else result.textContent = 'No failure selected yet.';
    }
    diagram.setAttribute('aria-label', `${type} topology. ${result.textContent}`);
    result.className = `tool-feedback ${!fault ? '' : fault === 'core' && type === 'star' ? 'incorrect' : 'correct'}`;
  }

  updateIpExplorer() {
    const input = document.getElementById('ipv4-explorer-input');
    const output = document.getElementById('ipv4-explorer-result');
    const chart = document.getElementById('ipv4-bit-chart');
    if (!input || !output || !chart) return;
    const parts = input.value.trim().split('.');
    const valid = parts.length === 4 && parts.every(part => /^\d{1,3}$/.test(part) && Number(part) >= 0 && Number(part) <= 255);
    if (!valid) {
      output.textContent = 'Enter a valid IPv4 address: four octets from 0 to 255.';
      chart.innerHTML = '';
      return;
    }
    const octets = parts.map(Number);
    const bits = octets.map(value => value.toString(2).padStart(8, '0'));
    const first = octets[0];
    const second = octets[1];
    const isPrivate = first === 10 || (first === 172 && second >= 16 && second <= 31) || (first === 192 && second === 168);
    output.textContent = `${isPrivate ? 'Common private range' : 'Outside common private ranges (may be reserved)'} · ${bits.join(' ')}`;
    chart.innerHTML = bits.map((octet, groupIndex) => `<div class="ipv4-octet"><strong>Octet ${groupIndex + 1}</strong><span>${octets[groupIndex]}</span><div>${Array.from(octet, bit => `<i class="${bit === '1' ? 'on' : ''}">${bit}</i>`).join('')}</div></div>`).join('');
    chart.setAttribute('aria-label', `${input.value}: ${bits.join(' ')}; ${isPrivate ? 'private' : 'not in the common private ranges'}`);
  }

  updateNetworkMediaDemo() {
    const select = document.getElementById('network-media-scenario');
    const output = document.getElementById('network-media-demo');
    if (!select || !output) return;
    const scenarios = {
      wifi: { route: ['Laptop · WNIC', 'Radio waves · Wi-Fi', 'WAP', 'Switch · LAN'], note: 'Mobility is the benefit; walls and distance can weaken radio signals, so access-point placement matters.' },
      campus: { route: ['Building A · Switch', 'Fibre-optic cable', 'Building B · Switch'], note: 'Fibre carries light over long distances and resists electrical interference; it costs more than copper.' },
      remote: { route: ['Remote site', 'Satellite link', 'Satellite', 'Internet gateway'], note: 'Satellite reaches remote locations, but signal travel adds latency and weather can affect the link.' },
      lan: { route: ['PC · NIC', 'Copper Ethernet', 'Switch', 'Server · NIC'], note: 'Copper Ethernet is practical inside a LAN; long runs can weaken signals and suffer interference.' }
    };
    const choice = scenarios[select.value] || scenarios.wifi;
    output.innerHTML = `<div class="media-route">${choice.route.map((step, index) => `${index ? '<span class="media-arrow" aria-hidden="true">→</span>' : ''}<div class="media-route-node"><span>${['💻', '↔️', '📡', '🗄️'][index % 4]}</span><strong>${step}</strong></div>`).join('')}</div><p>${choice.note}</p>`;
  }

  renderEthernetSimulation() {
    const scene = document.getElementById('ethernet-lab-scene');
    const label = document.getElementById('ethernet-step-label');
    const button = document.getElementById('ethernet-step-button');
    if (!scene || !label || !button) return;
    const stages = [
      { text: 'Both devices listen: the shared channel sounds idle.', state: 'listen' },
      { text: 'Both devices begin sending at nearly the same time.', state: 'send' },
      { text: 'The signals collide. Both devices detect the collision.', state: 'collision' },
      { text: 'Both stop and send a jam signal so the collision is noticed.', state: 'jam' },
      { text: 'Each waits a different random backoff, then listens and retries.', state: 'retry' }
    ];
    const stage = this.ethernetStep ? stages[this.ethernetStep - 1] : { text: 'Ready: two devices are waiting to send.', state: 'ready' };
    scene.innerHTML = `<div class="ethernet-device ${['send','collision','jam'].includes(stage.state) ? 'transmitting' : ''}"><span>💻</span><strong>Device A</strong><small>${stage.state === 'retry' ? 'wait: 2 slots' : stage.state === 'listen' || stage.state === 'ready' ? 'listening' : stage.state === 'jam' ? 'jam signal' : 'sending'}</small></div><div class="ethernet-shared ${stage.state}"><span>${stage.state === 'collision' ? '⚡ COLLISION' : stage.state === 'jam' ? 'JAM' : stage.state === 'retry' ? 'random backoff' : 'shared Ethernet channel'}</span></div><div class="ethernet-device ${['send','collision','jam'].includes(stage.state) ? 'transmitting' : ''}"><span>💻</span><strong>Device B</strong><small>${stage.state === 'retry' ? 'wait: 5 slots' : stage.state === 'listen' || stage.state === 'ready' ? 'listening' : stage.state === 'jam' ? 'jam signal' : 'sending'}</small></div>`;
    label.textContent = stage.text;
    button.textContent = this.ethernetStep === 0 ? 'Start simulation' : this.ethernetStep >= stages.length ? 'Replay simulation' : 'Next step';
    scene.setAttribute('aria-label', stage.text);
  }

  stepEthernetSimulation() {
    this.ethernetStep = this.ethernetStep >= 5 ? 0 : this.ethernetStep + 1;
    this.renderEthernetSimulation();
  }

  initializeNetworkExamples() {
    const library = document.getElementById('network-example-library');
    const picker = document.getElementById('network-example-picker');
    const question = document.getElementById('network-example-question');
    const attempt = document.getElementById('network-example-attempt');
    const reveal = document.getElementById('network-example-reveal');
    const solution = document.getElementById('network-example-solution');
    if (!library || !picker || !question || !attempt || !reveal || !solution) return;

    const examples = [...library.querySelectorAll('template[data-title]')];
    if (!examples.length) return;
    picker.innerHTML = examples.map((example, index) => `<option value="${index}">${example.dataset.title}</option>`).join('');
    picker.value = String(Math.min(this.networkExampleIndex, examples.length - 1));

    const showSelectedExample = () => {
      this.networkExampleIndex = Number(picker.value);
      const example = examples[this.networkExampleIndex];
      question.innerHTML = example.content.querySelector('.network-example-question').innerHTML;
      solution.innerHTML = example.content.querySelector('.network-example-solution').innerHTML;
      attempt.value = this.networkExampleAttempts[this.networkExampleIndex] || '';
      solution.hidden = true;
      reveal.textContent = 'Show guided solution';
      reveal.setAttribute('aria-expanded', 'false');
    };

    picker.onchange = showSelectedExample;
    attempt.oninput = () => { this.networkExampleAttempts[this.networkExampleIndex] = attempt.value; };
    reveal.onclick = () => {
      solution.hidden = !solution.hidden;
      reveal.setAttribute('aria-expanded', String(!solution.hidden));
      reveal.textContent = solution.hidden ? 'Show guided solution' : 'Hide guided solution';
    };
    showSelectedExample();
  }

  checkNetworkPractice() {
    const answers = {
      'network-device-choice': 'switch',
      'network-area-choice': 'wan',
      'network-collision-choice': 'random',
      'network-stream-choice': 'realtime'
    };
    const feedback = document.getElementById('network-practice-feedback');
    if (!feedback || !document.getElementById('network-device-choice')) return;
    const selected = Object.entries(answers).map(([id, expected]) => ({
      correct: document.getElementById(id).value === expected
    }));
    const score = selected.filter(item => item.correct).length;
    const notes = [
      'A switch forwards frames within a LAN using MAC addresses.',
      'A link between cities spans a large area, so it is a WAN.',
      'CSMA/CD uses a random backoff before a retry.',
      'A live broadcast is real-time streaming.'
    ];
    feedback.textContent = score === 4
      ? '4/4 — Excellent. You identified all four network concepts correctly.'
      : `${score}/4 correct. Review: ${notes.filter((note, index) => !selected[index].correct).join(' ')}`;
    feedback.className = `tool-feedback ${score === 4 ? 'correct' : 'incorrect'}`;
  }

  checkNetworkTopology() {
    const scenario = document.getElementById('network-topology-scenario');
    const choice = document.getElementById('network-topology-choice');
    const feedback = document.getElementById('network-topology-feedback');
    if (!scenario || !choice || !feedback) return;
    if (!scenario.value || !choice.value) {
      feedback.textContent = 'Choose both a scenario and a topology first.';
      feedback.className = 'tool-feedback incorrect';
      return;
    }
    const expected = { temporary: 'bus', reliability: 'mesh', manageability: 'star' };
    const explanations = {
      temporary: 'A bus is inexpensive and can suit a small temporary network, though a backbone fault can affect the whole network.',
      reliability: 'A mesh offers multiple possible routes, so a link failure need not stop communication; the extra links cost more.',
      manageability: 'A star gives each workstation a separate cable to the central switch, making it easier to manage and isolate cable faults.'
    };
    const correct = choice.value === expected[scenario.value];
    feedback.textContent = `${correct ? 'Correct.' : `Try again. ${explanations[scenario.value]}` } ${correct ? explanations[scenario.value] : ''}`.trim();
    feedback.className = `tool-feedback ${correct ? 'correct' : 'incorrect'}`;
  }

  updateNetworkStreamTool() {
    const speed = document.getElementById('network-stream-speed');
    const required = document.getElementById('network-stream-required');
    const output = document.getElementById('network-stream-result');
    if (!speed || !required || !output) return;
    const available = Number(speed.value);
    const needed = Number(required.value);
    const chart = document.getElementById('network-rate-chart');
    if (chart) {
      const scale = Math.max(available, needed, 1);
      chart.innerHTML = `
        <div class="comparison-track"><span>Connection</span><div class="comparison-bar"><i style="width:${(available / scale) * 100}%"></i></div><strong>${available} Mbit/s</strong></div>
        <div class="comparison-track"><span>Video needed</span><div class="comparison-bar comparison-bar--needed"><i style="width:${(needed / scale) * 100}%"></i></div><strong>${needed} Mbit/s</strong></div>
      `;
    }
    output.textContent = available >= needed
      ? `${available} Mbit/s available ≥ ${needed} Mbit/s required: the connection can keep up under these conditions.`
      : `${available} Mbit/s available < ${needed} Mbit/s required: the buffer is likely to empty and playback may stall or quality may drop.`;
  }

  startQuiz() {
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.answers = [];
    this.renderQuestion();
    this.showView('quiz-view');
  }

  renderQuestion() {
    const question = this.currentLesson.quiz[this.currentQuestionIndex];
    document.getElementById('quiz-progress-text').innerText = `Question ${this.currentQuestionIndex + 1} of ${this.currentLesson.quiz.length}`;
    document.getElementById('quiz-question').innerText = question.question;
    document.getElementById('quiz-feedback').innerText = '';
    document.getElementById('quiz-feedback').className = '';
    document.getElementById('btn-next-question').style.display = 'none';

    const container = document.getElementById('quiz-options-container');
    container.innerHTML = question.options.map((opt, i) => `
      <button class="option-btn" onclick="app.checkAnswer(${i})">${opt}</button>
    `).join('');
  }

  checkAnswer(index) {
    const question = this.currentLesson.quiz[this.currentQuestionIndex];
    const buttons = document.querySelectorAll('.option-btn');

    // Disable all buttons after choice
    buttons.forEach(btn => btn.disabled = true);

    if (index === question.correct) {
      buttons[index].classList.add('correct');
      document.getElementById('quiz-feedback').innerHTML = `
        <strong>Correct.</strong>
        <span>${question.explanation || 'Nice work. You picked the right answer.'}</span>
      `;
      document.getElementById('quiz-feedback').className = 'quiz-feedback-box correct';
      this.score++;
    } else {
      buttons[index].classList.add('incorrect');
      buttons[question.correct].classList.add('correct');
      document.getElementById('quiz-feedback').innerHTML = `
        <strong>Not quite.</strong>
        <span>${question.explanation || `The correct answer is ${question.options[question.correct]}.`}</span>
      `;
      document.getElementById('quiz-feedback').className = 'quiz-feedback-box incorrect';
    }

    this.answers.push({
      question: question.question,
      userAnswer: question.options[index],
      correctAnswer: question.options[question.correct],
      isCorrect: index === question.correct,
      explanation: question.explanation || ''
    });

    document.getElementById('btn-next-question').style.display = 'inline-flex';
  }

  nextQuestion() {
    this.currentQuestionIndex++;
    if (this.currentQuestionIndex < this.currentLesson.quiz.length) {
      this.renderQuestion();
    } else {
      this.showResults();
    }
  }

  showResults() {
    const total = this.currentLesson.quiz.length;
    const percentage = (this.score / total) * 100;

    if (this.isDailyChallenge) {
      if (percentage >= 100) {
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();

        if (this.lastChallengeDate === yesterday) {
          this.streak++;
        } else if (this.lastChallengeDate !== today) {
          this.streak = 1;
        }

        this.lastChallengeDate = today;
        this.gpa = Math.min(4, this.gpa + 0.1); // Bonus for daily
      }
      this.isDailyChallenge = false;
    } else {
      const attemptCount = (this.lessonAttempts[this.currentLesson.id] || 0) + 1;
      this.lessonAttempts[this.currentLesson.id] = attemptCount;
      this.lessonBestScores[this.currentLesson.id] = Math.max(
        this.lessonBestScores[this.currentLesson.id] || 0,
        percentage
      );
      this.quizHistory.push({
        lessonId: this.currentLesson.id,
        score: this.score,
        total,
        percentage,
        perfect: percentage === 100
      });

      if (percentage === 100 && attemptCount === 1 && !this.firstTryPerfectLessons.includes(this.currentLesson.id)) {
        this.firstTryPerfectLessons.push(this.currentLesson.id);
      }

      // Update GPA (very simple logic: weighted average)
      const lessonWeight = 4 / lessonData.length;
      this.gpa = (this.gpa * 0.9) + ((this.score / total) * lessonWeight);
      if (this.gpa > 4) this.gpa = 4;

      // Save completion
      if (percentage >= 100 && !this.completedLessons.includes(this.currentLesson.id)) {
        this.completedLessons.push(this.currentLesson.id);
        localStorage.setItem('cs-completed-lessons', JSON.stringify(this.completedLessons));
      }
    }

    this.updateStats();
    this.renderHome(); // Refresh home grid
    this.renderPaths();
    this.renderAchievements(); // Refresh achievements
    this.checkDailyChallenge();

    if (this.currentLesson.id !== 'daily-challenge') this.downloadResults();

    document.getElementById('results-score').innerText = percentage >= 100 ?
      `Perfect score! You've mastered this topic.` :
      `You got ${this.score} out of ${total} correct (${percentage}%).`;
    this.renderResultsReview();
    this.showView('results-view');
  }

  renderAchievements() {
    const grid = document.getElementById('achievement-grid');
    if (!grid) return;

    grid.innerHTML = achievementData.map(ach => {
      const unlocked = ach.check(this);
      return `
        <div class="glass-card achievement-card ${unlocked ? 'unlocked' : ''}">
          <div class="achievement-icon">${ach.icon}</div>
          <h4>${ach.title}</h4>
          <p>${ach.desc}</p>
        </div>
      `;
    }).join('');
  }

  renderPaths() {
    const container = document.getElementById('path-overview');
    if (!container) return;

    const paths = [...new Set(lessonData.map(lesson => lesson.path))];
    container.innerHTML = paths.map(path => {
      const pathLessons = lessonData.filter(lesson => lesson.path === path);
      const completed = pathLessons.filter(lesson => this.completedLessons.includes(lesson.id)).length;
      return `
        <article class="glass-card path-card">
          <p class="path-kicker">Learning Path</p>
          <h3>${path}</h3>
          <p>${pathLessons[0].pathDescription}</p>
          <div class="path-stats">
            <span>${pathLessons.length} lessons</span>
            <span>${completed} completed</span>
          </div>
        </article>
      `;
    }).join('');
  }

  renderLevelFilters() {
    const container = document.getElementById('level-filter-list');
    if (!container) return;

    const levels = ['All Levels', ...new Set(lessonData.map(lesson => lesson.level))];
    container.innerHTML = levels.map(level => `
      <button
        class="filter-chip ${level === this.selectedLevel ? 'active' : ''}"
        onclick="app.setLevelFilter('${level}')"
      >
        ${level}
      </button>
    `).join('');
  }

  setLevelFilter(level) {
    this.selectedLevel = level;
    this.renderLevelFilters();
    this.renderHome();
  }

  renderMiniPractice() {
    const section = document.getElementById('mini-practice-section');
    const practice = this.currentLesson.miniPractice;

    if (!practice) {
      section.style.display = 'none';
      return;
    }

    section.style.display = 'block';
    document.getElementById('mini-practice-title').innerText = practice.title;
    document.getElementById('mini-practice-question').innerText = practice.question;
    document.getElementById('mini-practice-feedback').innerHTML = '';
    document.getElementById('mini-practice-feedback').className = 'mini-practice-feedback';
    document.getElementById('mini-practice-options').innerHTML = practice.options.map((option, index) => `
      <button class="option-btn" onclick="app.checkMiniPractice(${index})">${option}</button>
    `).join('');
  }

  checkMiniPractice(index) {
    const practice = this.currentLesson.miniPractice;
    const buttons = document.querySelectorAll('#mini-practice-options .option-btn');
    const feedback = document.getElementById('mini-practice-feedback');

    buttons.forEach(button => button.disabled = true);

    if (index === practice.correct) {
      buttons[index].classList.add('correct');
      feedback.className = 'mini-practice-feedback correct';
      feedback.innerHTML = `<strong>Nice.</strong> <span>${practice.success}</span>`;
      return;
    }

    buttons[index].classList.add('incorrect');
    buttons[practice.correct].classList.add('correct');
    feedback.className = 'mini-practice-feedback incorrect';
    feedback.innerHTML = `<strong>Try this mental model:</strong> <span>${practice.retry}</span>`;
  }

  renderResultsReview() {
    const review = document.getElementById('results-review');
    if (!review) return;

    const mistakes = this.answers.filter(answer => !answer.isCorrect);

    if (!mistakes.length) {
      review.innerHTML = `
        <div class="review-summary review-summary--perfect">
          <h3>No mistakes to review</h3>
          <p>You answered every question correctly. Keep that momentum going.</p>
        </div>
      `;
      return;
    }

    review.innerHTML = `
      <div class="review-summary">
        <h3>Mistake Review</h3>
        <p>Look over the questions you missed so the next attempt feels easier.</p>
      </div>
      ${mistakes.map((answer, index) => `
        <article class="review-card">
          <p class="review-label">Missed Question ${index + 1}</p>
          <h4>${answer.question}</h4>
          <p><strong>Your answer:</strong> ${answer.userAnswer}</p>
          <p><strong>Correct answer:</strong> ${answer.correctAnswer}</p>
          <p><strong>Why:</strong> ${answer.explanation || 'Review the lesson and try again.'}</p>
        </article>
      `).join('')}
    `;
  }

  getAverageAccuracy() {
    if (!this.quizHistory.length) return 0;

    const totalPercentage = this.quizHistory.reduce((sum, attempt) => sum + attempt.percentage, 0);
    return totalPercentage / this.quizHistory.length;
  }

  getCompletedLessonsByLevel(level) {
    return lessonData.filter(lesson =>
      lesson.level === level && this.completedLessons.includes(lesson.id)
    ).length;
  }

  hasCompletedPath(path) {
    const pathLessons = lessonData.filter(lesson => lesson.path === path);
    return pathLessons.length > 0 && pathLessons.every(lesson => this.completedLessons.includes(lesson.id));
  }

  downloadResults() {
    const total = this.currentLesson.quiz.length;
    const percentage = ((this.score / total) * 100).toFixed(2);
    const date = new Date().toLocaleString();

    let answersBreakdown = this.answers.map((ans, i) => `
Q${i + 1}: ${ans.question}
Your Answer: ${ans.userAnswer}
Correct Answer: ${ans.correctAnswer}
Result: ${ans.isCorrect ? 'CORRECT' : 'WRONG'}
    `).join('\n');

    const content = `
COMPUTER SCIENCE TEST RESULTS (.cst)
=====================================
Lesson: ${this.currentLesson.title}
Date: ${date}
-------------------------------------
Score: ${this.score} / ${total}
Percentage: ${percentage}%
Current GPA: ${this.gpa.toFixed(2)}
-------------------------------------
Status: ${percentage >= 100 ? 'PASSED (Mastered)' : 'COMPLETED'}
=====================================

DETAILED BREAKDOWN:
${answersBreakdown}
=====================================
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${this.currentLesson.id}-results.cst`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}

const app = new App();
window.app = app;
