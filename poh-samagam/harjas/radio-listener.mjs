import { liveRadio, openRadioPeer, lowBandwidthOpus } from './radio-peer.mjs';

export function watchRadio(db, store) {
  const button = document.getElementById('pohRadio');
  const label = document.getElementById('pohRadioLabel');
  const state = document.getElementById('pohRadioState');
  const feedback = document.getElementById('pohRadioFeedback');
  const audio = document.getElementById('pohRadioAudio');
  const lang = document.getElementById('lang');
  const copy = {
    pa: ['ਲਾਈਵ ਰੇਡੀਓ', 'ਲਾਈਵ ਕੀਰਤਨ', 'ਬੰਦ', 'ਆਵਾਜ਼ ਬੰਦ ਕਰੋ', 'ਆਵਾਜ਼ ਸੁਣਨ ਲਈ ਰੇਡੀਓ ਦਬਾਓ।', 'ਰੇਡੀਓ ਨਾਲ ਸੰਪਰਕ ਨਹੀਂ ਹੋਇਆ। ਦੁਬਾਰਾ ਦਬਾਓ।'],
    hi: ['लाइव रेडियो', 'लाइव कीर्तन', 'बंद', 'आवाज़ बंद करें', 'आवाज़ सुनने के लिए रेडियो दबाएँ।', 'रेडियो से कनेक्शन नहीं हुआ। फिर दबाएँ।'],
    en: ['Live Radio', 'LIVE Kirtan', 'Off Air', 'Turn audio off', 'Tap Radio to listen.', 'Could not connect to radio. Tap to retry.'],
  };
  let current;
  let wanted = localStorage.getItem('poh-radio-on') === '1';
  let expiryTimer;
  let connection;
  let notice;

  function render() {
    const [radio, live, off, mute] = copy[lang.value] || copy.pa;
    label.textContent = radio;
    state.textContent = current ? live : off;
    button.disabled = !current;
    button.dataset.live = String(Boolean(current));
    button.setAttribute('aria-pressed', String(Boolean(connection && !audio.paused)));
    button.title = connection && !audio.paused ? mute : (current?.title || radio);
    feedback.textContent = current && notice ? (copy[lang.value] || copy.pa)[notice] : '';
  }

  function disconnect() {
    const previous = connection;
    connection = undefined;
    clearTimeout(previous?.timeout);
    previous?.call?.close();
    previous?.peer?.destroy();
    audio.pause();
    audio.srcObject = null;
  }

  function unavailable(attempt) {
    if (connection !== attempt) return;
    disconnect();
    notice = 5;
    render();
  }

  async function listen() {
    const attempt = { hostId: current.peerId };
    connection = attempt;
    notice = 0;
    render();
    try {
      const peer = await openRadioPeer();
      if (connection !== attempt) return peer.destroy();
      attempt.peer = peer;
      attempt.timeout = setTimeout(() => unavailable(attempt), 12000);
      peer.on('error', () => unavailable(attempt));
      peer.on('disconnected', () => unavailable(attempt));
      peer.on('call', call => {
        if (connection !== attempt || call.peer !== attempt.hostId || attempt.call) return call.close();
        attempt.call = call;
        call.on('stream', async stream => {
          if (connection !== attempt) return;
          clearTimeout(attempt.timeout);
          audio.srcObject = stream;
          try {
            await audio.play();
          } catch {
            if (connection !== attempt) return;
            notice = 4;
          }
          render();
        });
        call.on('error', () => unavailable(attempt));
        call.on('close', () => {
          if (connection !== attempt) return;
          disconnect();
          render();
        });
        call.answer(undefined, { sdpTransform: lowBandwidthOpus });
        const rtc = call.peerConnection;
        rtc?.addEventListener('connectionstatechange', () => {
          if (['failed', 'closed'].includes(rtc.connectionState)) unavailable(attempt);
        });
      });
      const join = peer.connect(attempt.hostId, { metadata: { type: 'poh-radio-listen' } });
      join.on('error', () => unavailable(attempt));
    } catch {
      unavailable(attempt);
    }
  }

  function apply(next) {
    clearTimeout(expiryTimer);
    if (next?.peerId !== current?.peerId) {
      disconnect();
      notice = 0;
      current = next;
      if (wanted && current) void listen();
    } else {
      current = next;
    }
    if (current) expiryTimer = setTimeout(() => apply(null), Math.max(0, current.expiresAt - Date.now()));
    render();
  }

  button.addEventListener('click', async () => {
    if (!current) return;
    if (audio.srcObject && audio.paused) {
      try {
        await audio.play();
        notice = 0;
      } catch {
        notice = 4;
      }
    } else if (connection) {
      wanted = false;
      disconnect();
      notice = 0;
    } else {
      wanted = true;
      void listen();
    }
    localStorage.setItem('poh-radio-on', wanted ? '1' : '0');
    render();
  });
  lang.addEventListener('change', render);
  render();
  store.onSnapshot(store.doc(db, 'radio', 'current'), snapshot => {
    if (!snapshot.metadata.hasPendingWrites) apply(liveRadio(snapshot.data()));
  }, () => apply(null));
}
