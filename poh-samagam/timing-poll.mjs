const votePrefix = 'poh-2026-timing-';
const choices = ['current', 'shorter', 'custom'];
const options = {
  current: ['21:00', '23:00'],
  shorter: ['21:00', '22:45'],
};
const timePattern = /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/;
const mobilePattern = /^[0-9]{10}$/;
const byId = id => document.getElementById(id);
const copy = {
  pa: {
    results:'ਹੁਣ ਤੱਕ ਦੀ ਵੋਟਿੰਗ', total:'ਕੁੱਲ ਵੋਟਾਂ', loading:'ਵੋਟਾਂ ਦੀ ਗਿਣਤੀ ਲੋਡ ਹੋ ਰਹੀ ਹੈ…', unavailable:'ਵੋਟਾਂ ਦੀ ਗਿਣਤੀ ਹਾਲੇ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀ।',
    title:'ਪੋਹ ਸਮਾਗਮ ਦੇ ਸਮੇਂ ਲਈ ਵੋਟ', skip:'ਛੱਡੋ (Skip)', choose:'ਆਪਣੀ ਪਸੰਦ ਦਾ ਸਮਾਂ ਚੁਣੋ',
    current:'ਰਾਤ 9:00 ਤੋਂ 11:00 ਵਜੇ', shorter:'ਰਾਤ 9:00 ਤੋਂ 10:45 ਵਜੇ', custom:'ਆਪਣੀ ਪਸੰਦ ਦਾ ਸਮਾਂ ਦੱਸੋ',
    start:'ਕਿੰਨੇ ਵਜੇ ਤੋਂ', end:'ਕਿੰਨੇ ਵਜੇ ਤੱਕ', name:'ਤੁਹਾਡਾ ਨਾਮ', mobile:'ਮੋਬਾਈਲ ਨੰਬਰ (10 ਅੰਕ)',
    private:'ਤੁਹਾਡਾ ਨਾਮ ਅਤੇ ਨੰਬਰ ਸਿਰਫ਼ ਪ੍ਰਬੰਧਕ ਦੇਖ ਸਕਦੇ ਹਨ।', submit:'ਵੋਟ ਪਾਓ',
    sent:'ਤੁਹਾਡੀ ਵੋਟ ਦਰਜ ਹੋ ਗਈ ਹੈ।', nameError:'ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਲਿਖੋ।',
    mobileError:'ਕਿਰਪਾ ਕਰਕੇ 10 ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਲਿਖੋ।',
    timeError:'ਸ਼ੁਰੂ ਅਤੇ ਸਮਾਪਤੀ ਦਾ ਵੱਖਰਾ ਸਮਾਂ ਚੁਣੋ।', sending:'ਵੋਟ ਦਰਜ ਹੋ ਰਹੀ ਹੈ…',
    waiting:'ਵੋਟਿੰਗ ਨਾਲ ਸੰਪਰਕ ਹੋ ਰਿਹਾ ਹੈ। ਕੁਝ ਪਲਾਂ ਬਾਅਦ ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    failed:'ਵੋਟ ਦਰਜ ਨਹੀਂ ਹੋ ਸਕੀ। ਕਿਰਪਾ ਕਰਕੇ ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    storage:'ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਵੋਟ ਪਾਉਣ ਲਈ ਸਾਈਟ ਡਾਟਾ ਸੇਵ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਚਾਹੀਦੀ ਹੈ।',
  },
  hi: {
    results:'अब तक की वोटिंग', total:'कुल वोट', loading:'वोटों की गिनती लोड हो रही है…', unavailable:'वोटों की गिनती अभी लोड नहीं हो सकी।',
    title:'पोह समागम के समय के लिए वोट', skip:'छोड़ें (Skip)', choose:'अपनी पसंद का समय चुनें',
    current:'रात 9:00 से 11:00 बजे', shorter:'रात 9:00 से 10:45 बजे', custom:'अपनी पसंद का समय बताएं',
    start:'कितने बजे से', end:'कितने बजे तक', name:'आपका नाम', mobile:'मोबाइल नंबर (10 अंक)',
    private:'आपका नाम और नंबर सिर्फ़ प्रबंधक देख सकते हैं।', submit:'वोट दें',
    sent:'आपका वोट दर्ज हो गया है।', nameError:'कृपया अपना नाम लिखें।',
    mobileError:'कृपया 10 अंकों का मोबाइल नंबर लिखें।',
    timeError:'शुरू और समाप्ति का अलग समय चुनें।', sending:'वोट दर्ज हो रहा है…',
    waiting:'वोटिंग से संपर्क हो रहा है। कुछ पल बाद फिर कोशिश करें।',
    failed:'वोट दर्ज नहीं हो सका। कृपया फिर कोशिश करें।',
    storage:'वोट देने के लिए इस ब्राउज़र में साइट डेटा सेव करने की अनुमति दें।',
  },
  en: {
    results:'Voting so far', total:'Total votes', loading:'Loading the vote count…', unavailable:'The vote count is temporarily unavailable.',
    title:'Vote on the Poh Samagam timings', skip:'Skip', choose:'Choose your preferred time',
    current:'9:00–11:00 PM', shorter:'9:00–10:45 PM', custom:'Suggest your own time',
    start:'Start time', end:'End time', name:'Your name', mobile:'Mobile number (10 digits)',
    private:'Only organizers can see your name and number.', submit:'Submit vote',
    sent:'Your vote has been recorded.', nameError:'Please enter your name.',
    mobileError:'Please enter a 10-digit mobile number.',
    timeError:'Choose different start and end times.', sending:'Recording your vote…',
    waiting:'Connecting to voting. Please try again in a moment.',
    failed:'Your vote could not be recorded. Please try again.',
    storage:'Allow this site to save browser data to cast your vote.',
  },
};

export function setupTimingPoll(getBackend, language) {
  const dialog = byId('timingPoll');
  const form = byId('timingPollForm');
  const launch = byId('timingPollLaunch');
  const skip = byId('timingPollSkip');
  const results = byId('timingPollResults');
  const resultsTitle = byId('timingPollResultsTitle');
  const resultsStatus = byId('timingPollResultsStatus');
  const resultRows = [...results.querySelectorAll('[data-slot]')];
  let counts = null;
  let watching = false;
  let resultsFailed = false;
  const status = byId('timingPollStatus');
  const submit = byId('timingPollSubmit');
  const nameInput = byId('timingPollName');
  const mobileInput = byId('timingPollMobile');
  const startInput = byId('timingPollStart');
  const endInput = byId('timingPollEnd');
  const recordedKey = votePrefix + 'recorded';
  const browserKey = votePrefix + 'browser';
  const skippedKey = votePrefix + 'skipped';
  const strings = () => copy[language()] || copy.pa;

  function read(storage, key) {
    try { return window[storage].getItem(key); }
    catch { return null; }
  }

  function renderResults() {
    const labels = strings();
    resultsTitle.textContent = labels.results;
    byId('timingPollConfirmation').textContent = labels.sent;
    if (!counts) {
      resultsStatus.textContent = resultsFailed ? labels.unavailable : labels.loading;
      return;
    }

    const total = choices.reduce((sum, choice) => sum + counts[choice], 0);
    const integer = new Intl.NumberFormat(language());
    const percent = new Intl.NumberFormat(language(), { style: 'percent', maximumFractionDigits: 1 });
    resultsStatus.textContent = `${labels.total} · ${integer.format(total)}`;
    for (const row of resultRows) {
      const slot = row.dataset.slot;
      const count = counts[slot];
      const share = total ? count / total : 0;
      row.querySelector('span').textContent = labels[slot];
      row.querySelector('strong').textContent = `${integer.format(count)} · ${percent.format(share)}`;
      row.querySelector('i').style.width = `${share * 100}%`;
      row.hidden = false;
    }
  }

  function watchResults() {
    const { db, store } = getBackend();
    if (results.hidden || watching || !db) return;
    watching = true;
    store.onSnapshot(store.doc(db, 'timingPolls', 'poh-2026'), snapshot => {
      const data = snapshot.data() || {};
      counts = Object.fromEntries(choices.map(slot => [slot,
        Number.isSafeInteger(data[slot]) && data[slot] >= 0 ? data[slot] : 0
      ]));
      renderResults();
    }, () => {
      resultsFailed = true;
      renderResults();
    });
  }

  function markRecorded(focusResults = false) {
    if (dialog.open) dialog.close();
    form.reset();
    launch.hidden = true;
    launch.disabled = true;
    results.hidden = false;
    renderResults();
    watchResults();
    if (focusResults) resultsTitle.focus();
  }

  function translate() {
    const labels = strings();
    dialog.querySelectorAll('[data-poll-text]').forEach(element => {
      element.textContent = labels[element.dataset.pollText];
    });
    launch.textContent = labels.title;
    if (!results.hidden) renderResults();
  }

  function dismiss() {
    try { sessionStorage.setItem(skippedKey, '1'); } catch {}
    dialog.close();
  }

  function updateTimes() {
    const custom = form.elements.namedItem('slot').value === 'custom';
    byId('timingPollCustom').hidden = !custom;
    for (const input of [startInput, endInput]) {
      input.disabled = !custom;
      input.required = custom;
    }
  }

  async function saveVote(vote) {
    const { db, store } = getBackend();
    if (!db) return 'waiting';
    if (read('localStorage', recordedKey)) return 'sent';
    let browserId = read('localStorage', browserKey);
    try {
      if (!browserId) {
        browserId = crypto.randomUUID();
        localStorage.setItem(browserKey, browserId);
      }
    } catch {
      return 'storage';
    }
    const voteId = votePrefix + browserId;
    const totals = { lastVote: voteId };
    for (const choice of choices) totals[choice] = store.increment(vote.slot === choice ? 1 : 0);
    const batch = store.writeBatch(db);
    batch.set(store.doc(db, 'suggestions', voteId), {
      name: vote.name,
      contact: vote.mobile,
      slot: vote.slot,
      message: [vote.slot, vote.start, vote.end].join('|'),
      createdAt: store.serverTimestamp(),
    });
    batch.set(store.doc(db, 'timingPolls', 'poh-2026'), totals, { merge: true });
    await batch.commit();
    try { localStorage.setItem(recordedKey, '1'); } catch {}
    return 'sent';
  }

  form.addEventListener('change', updateTimes);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const name = nameInput.value.trim();
    const mobile = mobileInput.value.trim();
    const slot = form.elements.namedItem('slot').value;
    const [start, end] = options[slot] || [startInput.value, endInput.value];
    const labels = strings();
    if (!name) {
      status.textContent = labels.nameError;
      nameInput.focus();
      return;
    }
    if (!mobilePattern.test(mobile)) {
      status.textContent = labels.mobileError;
      mobileInput.focus();
      return;
    }
    if (!timePattern.test(start) || !timePattern.test(end) || start === end) {
      status.textContent = labels.timeError;
      startInput.focus();
      return;
    }

    const vote = { name, mobile, slot, start, end };
    submit.disabled = true;
    status.textContent = labels.sending;
    try {
      const result = navigator.locks
        ? await navigator.locks.request(votePrefix, () => saveVote(vote))
        : await saveVote(vote);
      if (result === 'sent') markRecorded(true);
      else status.textContent = strings()[result];
    } catch {
      status.textContent = strings().failed;
    } finally {
      submit.disabled = false;
    }
  });
  launch.addEventListener('click', () => {
    status.textContent = '';
    dialog.showModal();
  });
  skip.addEventListener('click', dismiss);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    dismiss();
  });
  window.addEventListener('storage', event => {
    if (event.key === recordedKey && event.newValue) markRecorded();
  });
  byId('lang').addEventListener('change', translate);
  translate();
  updateTimes();
  if (document.documentElement.classList.contains('poh-control')) return;
  if (read('localStorage', recordedKey)) {
    markRecorded();
  } else if (!read('sessionStorage', skippedKey)) {
    dialog.showModal();
  }
  return watchResults;
}

export function renderTimingVotes(documents) {
  const votes = [];
  const suggestions = [];
  for (const record of documents) {
    const data = record.data();
    if (!record.id.startsWith(votePrefix)) {
      suggestions.push(data);
      continue;
    }
    const [slot, start, end, extra] = (data.message || '').split('|');
    const fixed = options[slot];
    const validChoice = slot === 'custom' || (Array.isArray(fixed) && fixed[0] === start && fixed[1] === end);
    if (validChoice && timePattern.test(start) && timePattern.test(end) && start !== end &&
        extra === undefined && mobilePattern.test(data.contact) && data.name?.trim()) {
      votes.push({ ...data, slot, start, end });
    }
  }

  const labels = copy.pa;
  const totals = { current: 0, shorter: 0, custom: 0 };
  const rows = document.createDocumentFragment();
  votes.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
  for (const vote of votes) {
    totals[vote.slot]++;
    const row = document.createElement('tr');
    const time = vote.slot === 'custom' ? `${vote.start} – ${vote.end}` : labels[vote.slot];
    for (const value of [vote.name, vote.contact, time]) {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    }
    rows.append(row);
  }
  byId('timingVoteSummary').textContent =
    `ਕੁੱਲ ਵੋਟਾਂ ${votes.length} · 9:00–11:00 PM (${totals.current}) · 9:00–10:45 PM (${totals.shorter}) · ਆਪਣਾ ਸਮਾਂ (${totals.custom})`;
  byId('timingVoteRows').replaceChildren(rows);
  return suggestions;
}
