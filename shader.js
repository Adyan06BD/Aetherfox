/* ============================================================
   AETHERFOX — Lightweight WebGL Fluid Light Shader
   Stripe / Lusion inspired subtle sapphire field over bg.jpg.
   Auto-pauses when hidden, caps DPR, skips on reduced motion.
============================================================ */
(() => {
  const canvas = document.getElementById('shaderCanvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return; // Graceful fallback: pure CSS backdrop remains visible

  const vsSrc = `
    attribute vec2 aPos;
    void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
  `;

  const fsSrc = `
    precision mediump float;
    uniform vec2 uRes;
    uniform float uTime;
    uniform vec2 uMouse;

    void main() {
      vec2 uv = gl_FragCoord.xy / uRes.xy;
      vec2 p = uv * 2.0 - 1.0;
      p.x *= uRes.x / max(uRes.y, 1.0);

      vec2 m = (uMouse * 2.0 - 1.0) * 0.28;
      float d1 = length(p - vec2(-0.55 + sin(uTime * 0.22) * 0.25, 0.35) - m);
      float d2 = length(p - vec2(0.6 + cos(uTime * 0.18) * 0.22, -0.35) + m * 0.6);

      float glow1 = exp(-d1 * d1 * 1.45);
      float glow2 = exp(-d2 * d2 * 1.65);

      vec3 colA = vec3(0.14, 0.38, 0.92) * glow1 * 0.55;
      vec3 colB = vec3(0.12, 0.62, 0.88) * glow2 * 0.42;
      vec3 col = colA + colB;

      float alpha = clamp((glow1 + glow2) * 0.38, 0.0, 0.55);
      gl_FragColor = vec4(col, alpha);
    }
  `;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
  };

  const vs = compile(gl.VERTEX_SHADER, vsSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uMouse = gl.getUniformLocation(prog, 'uMouse');

  const isMobile = window.innerWidth < 800;
  let w = 0, h = 0;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 0.75 : 1.0);
    w = Math.floor(window.innerWidth * dpr);
    h = Math.floor(window.innerHeight * dpr);
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uRes, w, h);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  let mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5;
  window.addEventListener('pointermove', (e) => {
    tx = e.clientX / Math.max(window.innerWidth, 1);
    ty = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
  }, { passive: true });

  let paused = false;
  document.addEventListener('visibilitychange', () => { paused = document.hidden; });

  const start = performance.now();
  const loop = (now) => {
    if (!paused) {
      mx += (tx - mx) * 0.04;
      my += (ty - my) * 0.04;
      gl.uniform1f(uTime, (now - start) * 0.001);
      gl.uniform2f(uMouse, mx, my);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();
