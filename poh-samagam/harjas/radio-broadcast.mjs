import { liveRadio, openRadioPeer, lowBandwidthOpus, heartbeatMs } from './radio-peer.mjs';

export function connectRadioControls(getFirebase) {
  const title = document.getElementById('pohBroadcastTitle');
  const start = document.getElementById('pohBroadcastStart');
  const stop = document.getElementById('pohBroadcastStop');
  const status = document.getElementById('pohBroadcastStatus');
  let session;
  let starting = false;

  function show(message) {
    status.textContent = message;
    start.disabled = starting || Boolean(session);
    stop.disabled = !session || Boolean(session.stopping);
    title.disabled = starting || Boolean(session);
  }

  function release(current) {
    clearInterval(current.heartbeat);
    current.mic?.getTracks().forEach(track => track.stop());
    current.peer?.destroy();
    if (current.wakeLock) void current.wakeLock.release().catch(() => {});
  }

  async function stopRadio(message = 'ਰੇਡੀਓ ਬੰਦ ਹੈ।') {
    const current = session;
    if (!current || current.stopping) return current?.stopping;
    release(current);
    current.stopping = (async () => {
      try {
        await current.store.runTransaction(current.db, async tx => {
          const snapshot = await tx.get(current.ref);
          if (snapshot.data()?.peerId === current.peerId) tx.delete(current.ref);
        });
      } catch {
        message += ' ਲਾਈਵ ਸਿਗਨਲ ਆਪਣੇ ਆਪ ਬੰਦ ਹੋ ਜਾਵੇਗਾ।';
      }
    })();
    show('ਰੇਡੀਓ ਬੰਦ ਹੋ ਰਿਹਾ ਹੈ…');
    await current.stopping;
    session = undefined;
    show(message);
  }

  async function updatePresence(current, first) {
    const { store, db, ref, peerId } = current;
    await store.runTransaction(db, async tx => {
      const snapshot = await tx.get(ref);
      const existing = liveRadio(snapshot.data());
      if (!first && snapshot.data()?.peerId !== peerId) throw new Error('ਸਟ੍ਰੀਮ ਹੁਣ ਸਰਗਰਮ ਨਹੀਂ ਹੈ।');
      if (first && existing) throw new Error('ਇੱਕ ਰੇਡੀਓ ਸਟ੍ਰੀਮ ਪਹਿਲਾਂ ਹੀ ਚੱਲ ਰਹੀ ਹੈ।');
      tx.set(ref, { peerId, title: current.title, updatedAt: store.serverTimestamp() });
    });
  }

  function serveListener(current, join) {
    if (join.metadata?.type !== 'poh-radio-listen' || current.listeners.size >= 16 || current.stopping) {
      join.close();
      return;
    }
    if (current.listeners.has(join.peer)) {
      join.close();
      return;
    }
    join.on('open', () => {
      if (current.stopping || current.listeners.size >= 16 || current.listeners.has(join.peer)) return join.close();
      const call = current.peer.call(join.peer, current.mic, { sdpTransform: lowBandwidthOpus });
      if (!call) return join.close();
      current.listeners.set(join.peer, call);
      const timeout = setTimeout(() => {
        if (call.peerConnection?.connectionState !== 'connected') call.close();
      }, 15000);
      const ended = () => {
        clearTimeout(timeout);
        current.listeners.delete(join.peer);
        join.close();
      };
      call.on('close', ended);
      call.on('error', () => { call.close(); ended(); });
      join.on('close', () => { call.close(); ended(); });
      call.peerConnection?.addEventListener('connectionstatechange', () => {
        if (['failed', 'closed'].includes(call.peerConnection?.connectionState)) call.close();
        const sender = call.peerConnection?.getSenders().find(item => item.track?.kind === 'audio');
        if (sender && call.peerConnection?.connectionState === 'connected') {
          const parameters = sender.getParameters();
          if (parameters.encodings?.length) {
            parameters.encodings[0].maxBitrate = 32000;
            void sender.setParameters(parameters).catch(() => {});
          }
        }
      });
    });
  }

  async function keepScreenOn(current) {
    if (!navigator.wakeLock || document.hidden || current.wakeLock && !current.wakeLock.released) return;
    try {
      const lock = await navigator.wakeLock.request('screen');
      if (session === current && !current.stopping) current.wakeLock = lock;
      else await lock.release();
    } catch {
      // The radio also works when a browser does not grant a wake lock.
    }
  }

  start.addEventListener('click', async () => {
    const firebase = getFirebase();
    if (starting || session || !firebase?.user) return;
    starting = true;
    show('ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਚਾਲੂ ਹੋ ਰਿਹਾ ਹੈ…');
    const current = { ...firebase, listeners: new Map() };
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।');
      current.mic = await navigator.mediaDevices.getUserMedia({
        audio: { channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      current.peer = await openRadioPeer();
      current.peerId = current.peer.id;
      current.ref = current.store.doc(current.db, 'radio', 'current');
      current.title = title.value.trim() || 'ਲਾਈਵ ਗੁਰਬਾਣੀ ਕੀਰਤਨ';
      current.peer.on('connection', join => serveListener(current, join));
      await updatePresence(current, true);
      session = current;
      if (current.peer.destroyed || current.peer.disconnected || !current.mic.active) {
        await stopRadio('ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਜਾਂ ਇੰਟਰਨੈੱਟ ਦਾ ਸੰਪਰਕ ਟੁੱਟ ਗਿਆ।');
        return;
      }
      current.peer.on('disconnected', () => void stopRadio('ਕਨੈਕਸ਼ਨ ਟੁੱਟ ਗਿਆ। ਦੁਬਾਰਾ ਸਟ੍ਰੀਮ ਚਾਲੂ ਕਰੋ।'));
      current.peer.on('error', () => {});
      current.mic.getAudioTracks()[0].addEventListener('ended', () => void stopRadio('ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਬੰਦ ਹੋ ਗਿਆ।'));
      current.heartbeat = setInterval(() => {
        void updatePresence(current, false).catch(() => {
          if (!current.stopping) void stopRadio('ਲਾਈਵ ਰੇਡੀਓ ਦਾ ਸੰਪਰਕ ਟੁੱਟ ਗਿਆ।');
        });
      }, heartbeatMs);
      void keepScreenOn(current);
      show('● ਲਾਈਵ ਰੇਡੀਓ ਚੱਲ ਰਿਹਾ ਹੈ। ਕੰਟਰੋਲ ਐਪ ਖੁੱਲ੍ਹੀ ਰੱਖੋ।');
    } catch (error) {
      release(current);
      const hints = {
        'permission-denied': 'ਲਾਈਵ ਰੇਡੀਓ ਲਈ Firebase ਦੀਆਂ ਨਵੀਆਂ ਸੁਰੱਖਿਆ ਸੈਟਿੰਗਾਂ ਲਾਗੂ ਕਰਨੀਆਂ ਪੈਣਗੀਆਂ।',
        NotAllowedError: 'ਸਟ੍ਰੀਮ ਲਈ ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ।',
      };
      show(hints[error.code] || hints[error.name] || error.message);
    } finally {
      starting = false;
      show(status.textContent);
    }
  });

  stop.addEventListener('click', () => void stopRadio());
  document.addEventListener('visibilitychange', () => { if (session) void keepScreenOn(session); });
  window.addEventListener('pagehide', () => { if (session) void stopRadio(); });
  show('ਰੇਡੀਓ ਬੰਦ ਹੈ।');
  return async () => {
    if (starting) return false;
    await stopRadio();
    return true;
  };
}
