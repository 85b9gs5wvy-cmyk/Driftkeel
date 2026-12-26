/* Driftkeel's small server. It helps two phones find each other and passes notes between them.
   It keeps nothing, and cannot read the notes: the game locks them with the friend code first. */
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';

const MAX = 262144, C = new Set();
const HELLO = { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'cache-control': 'no-store' };

const server = createServer((q, s) => {
  if ((q.url || '').startsWith('/hello')) { s.writeHead(200, HELLO); s.end('{"driftkeel":1}'); return; }
  s.writeHead(200, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' });
  s.end('The Driftkeel server is working. Copy this page\'s address and paste it into the game, under Play with a friend.');
});

server.on('upgrade', (q, k, early) => {
  const key = q.headers['sec-websocket-key'];
  if (!key || C.size > 150) { k.destroy(); return; }
  const ok = createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  const mq = /\bmqtt\b/.test(q.headers['sec-websocket-protocol'] || '') ? 'Sec-WebSocket-Protocol: mqtt\r\n' : '';
  k.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${ok}\r\n${mq}\r\n`);
  k.setNoDelay?.(true); k.setTimeout?.(0);
  const c = { subs: new Set(), seen: Date.now() }; C.add(c);
  let raw = Buffer.alloc(0), notes = Buffer.alloc(0);
  const frame = (op, d) => {
    if (k.destroyed || !k.writable) return;
    const n = d.length, h = Buffer.alloc(n < 126 ? 2 : n < 65536 ? 4 : 10);
    h[0] = 0x80 | op;
    if (n < 126) h[1] = n; else if (n < 65536) { h[1] = 126; h.writeUInt16BE(n, 2); } else { h[1] = 127; h.writeBigUInt64BE(BigInt(n), 2); }
    k.write(Buffer.concat([h, d]));
  };
  c.send = d => { if (k.writableLength < 2e6) frame(2, d); };
  c.end = code => { C.delete(c); clearInterval(c.iv); if (code) { const b = Buffer.alloc(2); b.writeUInt16BE(code); frame(8, b); } k.end(); };
  c.iv = setInterval(() => { if (Date.now() - c.seen > 70000) c.end(1001); else frame(9, Buffer.alloc(0)); }, 25000);
  const note = (h, P, whole) => {
    if (h === 1) c.send(Buffer.from([0x20, 2, 0, 0]));
    else if (h === 8) {
      if (c.subs.size < 8) c.subs.add(P.subarray(4, 4 + P.readUInt16BE(2)).toString());
      c.send(Buffer.from([0x90, 3, P[0], P[1], 0]));
    } else if (h === 12) c.send(Buffer.from([0xD0, 0]));
    else if (h === 14) c.end();
    else if (h === 3) {
      const t = P.subarray(2, 2 + P.readUInt16BE(0)).toString();
      for (const o of C) if (o !== c && o.subs.has(t)) o.send(whole);
    }
  };
  const read = d => {
    raw = Buffer.concat([raw, d]);
    while (raw.length >= 2) {
      const op = raw[0] & 15, masked = raw[1] & 128; let n = raw[1] & 127, i = 2;
      if (n === 126) { if (raw.length < 4) return; n = raw.readUInt16BE(2); i = 4; }
      else if (n === 127) { if (raw.length < 10) return; n = Number(raw.readBigUInt64BE(2)); i = 10; }
      if (n > MAX) { c.end(1009); return; }
      const w = masked ? 4 : 0;
      if (raw.length < i + w + n) return;
      const p = Buffer.from(raw.subarray(i + w, i + w + n));
      if (masked) for (let j = 0; j < n; j++) p[j] ^= raw[i + (j & 3)];
      raw = raw.subarray(i + w + n); c.seen = Date.now();
      if (op === 8) { c.end(1000); return; }
      if (op === 9) { frame(10, p); continue; }
      if (op === 10) continue;
      notes = Buffer.concat([notes, p]);
      if (notes.length > MAX * 2) { c.end(1009); return; }
      while (notes.length >= 2) {
        let j = 1, m = 1, L = 0, b;
        do { if (j >= notes.length) { b = -1; break; } b = notes[j++]; L += (b & 127) * m; m *= 128; } while (b & 128 && j < 5);
        if (b === -1 || notes.length < j + L) break;
        const whole = Buffer.from(notes.subarray(0, j + L));
        notes = notes.subarray(j + L);
        note(whole[0] >> 4, whole.subarray(j), whole);
      }
    }
  };
  const safe = d => { try { read(d); } catch { c.end(1002); } };
  k.on('data', safe); k.on('close', () => c.end()); k.on('error', () => c.end());
  if (early?.length) safe(early);
});

export default server;
