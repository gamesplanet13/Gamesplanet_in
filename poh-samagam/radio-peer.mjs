export const heartbeatMs = 45000;
export const expiresMs = 100000;
const peerPattern = /^poh-radio-[a-f0-9-]{36}$/;

export function liveRadio(data) {
  const updated = data?.updatedAt?.toMillis();
  if (!peerPattern.test(data?.peerId || '') || !Number.isFinite(updated)) return null;
  const age = Date.now() - updated;
  return age < expiresMs && age > -30000 ? { ...data, expiresAt: updated + expiresMs } : null;
}

export async function openRadioPeer() {
  if (typeof window.Peer !== 'function') {
    await new Promise((resolve, reject) => {
      const script = document.getElementById('pohPeerScript');
      if (!script) return reject(new Error('PeerJS is unavailable.'));
      const timer = setTimeout(() => reject(new Error('PeerJS is unavailable.')), 5000);
      script.addEventListener('load', () => { clearTimeout(timer); resolve(); }, { once: true });
      script.addEventListener('error', () => { clearTimeout(timer); reject(new Error('PeerJS could not load.')); }, { once: true });
    });
  }
  const peer = new window.Peer('poh-radio-' + crypto.randomUUID(), { debug: 0 });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => fail(new Error('Radio connection timed out.')), 10000);
    function fail(error) {
      clearTimeout(timer);
      peer.destroy();
      reject(error);
    }
    peer.once('open', () => {
      clearTimeout(timer);
      peer.off('error', fail);
      resolve();
    });
    peer.once('error', fail);
  });
  return peer;
}

export function lowBandwidthOpus(sdp) {
  const match = sdp.match(/^a=rtpmap:(\d+) opus\/48000\/2\r?$/mi);
  if (!match) return sdp;
  const payload = match[1];
  const params = 'maxaveragebitrate=32000;stereo=0;sprop-stereo=0;useinbandfec=1;usedtx=1';
  const fmtp = new RegExp('^a=fmtp:' + payload + ' [^\\r\\n]*', 'm');
  if (fmtp.test(sdp)) return sdp.replace(fmtp, 'a=fmtp:' + payload + ' ' + params);
  const line = match[0].replace(/\r$/, '');
  return sdp.replace(line, line + '\r\na=fmtp:' + payload + ' ' + params);
}
