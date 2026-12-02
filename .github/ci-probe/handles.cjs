const t0 = Date.now();
const describe = h => {
  const n = h && h.constructor ? h.constructor.name : typeof h;
  const o = { type: n };
  if (h.spawnargs) Object.assign(o, { pid: h.pid, args: h.spawnargs.join(' ').slice(0, 300), exit: h.exitCode });
  if (typeof h.remoteAddress !== 'undefined' || typeof h.localPort !== 'undefined')
    Object.assign(o, { remote: `${h.remoteAddress}:${h.remotePort}`, local: h.localPort, fd: h._handle && h._handle.fd, destroyed: h.destroyed });
  if (typeof h.address === 'function' && !h.remoteAddress) { try { o.listen = JSON.stringify(h.address()); } catch {} }
  if (h._onTimeout) Object.assign(o, { ms: h._idleTimeout, fn: String(h._onTimeout).slice(0, 300) });
  return o;
};
const iv = setInterval(() => {
  const s = (Date.now() - t0) / 1000;
  if (s < 30) return;
  console.error(`[handles pid=${process.pid} +${s}s]`, JSON.stringify(process.getActiveResourcesInfo()));
  for (const h of process._getActiveHandles()) if (h !== iv) console.error('  ', JSON.stringify(describe(h)));
  for (const r of process._getActiveRequests()) console.error('   req', r && r.constructor && r.constructor.name);
}, 15000);
iv.unref();
