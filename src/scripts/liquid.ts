// The app's Liquid theme backdrop (mobile/components/ui/liquid-backdrop.tsx),
// ported from SkSL to WebGL. Same domain-warped flow, same caustic band, same
// colours. One WebGL context draws every <canvas data-liquid> on the page:
// each visible target is rendered into a shared canvas and copied across, so
// the page never holds more than one GPU context however many phones it shows.

type Mode = 'dark' | 'light';

const PRESETS: Record<Mode, { a: string; b: string; base: string; mix: number; glow: number }> = {
  dark: { a: '#A391FF', b: '#38BDF8', base: '#0B0914', mix: 0.62, glow: 0.12 },
  light: { a: '#5B3DF5', b: '#0EA5E9', base: '#F3F1FA', mix: 0.5, glow: 0.22 },
};

const VERT = `
attribute vec2 pos;
void main() { gl_Position = vec4(pos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_a;
uniform vec3 u_b;
uniform vec3 u_base;
uniform float u_mix;
uniform float u_glow;

void main() {
  vec2 p = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);
  vec2 uv = p / u_res;
  vec2 q = vec2(uv.x * (u_res.x / u_res.y), uv.y) * 1.6;
  float t = u_time * 0.00011;

  vec2 w = q;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    w += 0.42 * vec2(
      sin(w.y * 1.7 + t * 2.3 + fi * 1.3),
      cos(w.x * 1.5 - t * 1.9 + fi * 2.1)
    );
  }

  float s = 0.5 + 0.5 * sin(w.x * 1.2 + t * 3.0);
  float r = 0.5 + 0.5 * cos(w.y * 1.4 - t * 2.4);
  vec3 mid = clamp(mix(u_a, u_b, 0.5) + 0.18, 0.0, 1.0);
  vec3 col = mix(u_a, u_b, s);
  col = mix(col, mid, r * 0.55);

  float band = sin((w.x + w.y) * 3.2 + t * 5.0);
  float caustic = pow(0.5 + 0.5 * band, 18.0);
  col += caustic * u_glow;

  col = mix(u_base, col, u_mix);
  gl_FragColor = vec4(col, 1.0);
}
`;

function rgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

interface Target {
  el: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  a: [number, number, number];
  b: [number, number, number];
  base: [number, number, number];
  mix: number;
  glow: number;
  scale: number;
  seed: number;
  visible: boolean;
}

export function startLiquid(reduced: boolean) {
  const els = Array.from(document.querySelectorAll<HTMLCanvasElement>('canvas[data-liquid]'));
  if (!els.length) return;

  const shared = document.createElement('canvas');
  const gl = shared.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true });
  if (!gl) return; // the parent's ground colour stays, which is still the theme

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'pos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const U = { res: u('u_res'), time: u('u_time'), a: u('u_a'), b: u('u_b'), base: u('u_base'), mix: u('u_mix'), glow: u('u_glow') };

  const targets: Target[] = els.map((el, i) => {
    const mode = (el.dataset.liquid as Mode) in PRESETS ? (el.dataset.liquid as Mode) : 'dark';
    const p = PRESETS[mode];
    return {
      el,
      ctx: el.getContext('2d')!,
      a: rgb(el.dataset.a ?? p.a),
      b: rgb(el.dataset.b ?? p.b),
      base: rgb(el.dataset.base ?? p.base),
      mix: Number(el.dataset.mix ?? p.mix),
      glow: Number(el.dataset.glow ?? p.glow),
      scale: Number(el.dataset.scale ?? 0.5),
      seed: i * 9000,
      visible: false,
    };
  });

  const size = (t: Target) => {
    const w = Math.max(2, Math.round(t.el.clientWidth * t.scale));
    const h = Math.max(2, Math.round(t.el.clientHeight * t.scale));
    if (t.el.width !== w || t.el.height !== h) {
      t.el.width = w;
      t.el.height = h;
    }
  };

  const draw = (t: Target, now: number) => {
    const w = t.el.width;
    const h = t.el.height;
    if (shared.width < w || shared.height < h) {
      shared.width = Math.max(shared.width, w);
      shared.height = Math.max(shared.height, h);
    }
    gl.viewport(0, 0, w, h);
    gl.uniform2f(U.res, w, h);
    // Offset into the loop, as the app does: at t = 0 nothing has folded yet.
    gl.uniform1f(U.time, 24000 + t.seed + now * 1.5);
    gl.uniform3fv(U.a, t.a);
    gl.uniform3fv(U.b, t.b);
    gl.uniform3fv(U.base, t.base);
    gl.uniform1f(U.mix, t.mix);
    gl.uniform1f(U.glow, t.glow);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    t.ctx.drawImage(shared, 0, shared.height - h, w, h, 0, 0, w, h);
  };

  const ro = new ResizeObserver((entries) => {
    entries.forEach((e) => {
      const t = targets.find((x) => x.el === e.target);
      if (t) {
        size(t);
        draw(t, performance.now());
      }
    });
  });
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      const t = targets.find((x) => x.el === e.target);
      if (t) t.visible = e.isIntersecting;
    }),
    { rootMargin: '120px' },
  );
  targets.forEach((t) => {
    size(t);
    ro.observe(t.el);
    io.observe(t.el);
    draw(t, 0);
  });

  if (reduced) return;

  let last = 0;
  const loop = (now: number) => {
    requestAnimationFrame(loop);
    if (document.hidden || now - last < 33) return; // ~30 fps is plenty for a slow flow
    last = now;
    for (const t of targets) if (t.visible) draw(t, now);
  };
  requestAnimationFrame(loop);
}
