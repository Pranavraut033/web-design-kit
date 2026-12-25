/* The chart: invented coasts as height fields (metres above chart datum), flooded to a given level. */
(function (root) {
  'use strict';
  const HIGH_WATER = 5.7;           // top of the foreshore, metres

  // ---------- noise ----------
  const P = new Uint8Array(512);
  (function () { let s = 90417; for (let i = 0; i < 256; i++) P[i] = i;
    for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); const t = P[i]; P[i] = P[j]; P[j] = t; }
    for (let i = 0; i < 256; i++) P[i + 256] = P[i]; })();
  function vnoise(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), a = xi & 255, b = yi & 255;
    let fx = x - xi, fy = y - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const h = (i, j) => P[P[(a + i) & 255] + ((b + j) & 255)] / 127.5 - 1;
    const t = h(0, 0) + (h(1, 0) - h(0, 0)) * fx, u = h(0, 1) + (h(1, 1) - h(0, 1)) * fx;
    return t + (u - t) * fy;
  }
  function fbm(x, y, o) { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * vnoise(x, y); x = x * 2.03 + 17.1; y = y * 2.03 - 9.7; a *= .5; } return s; }
  const smax = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * k * .25; };
  // d: distance inside the high-water line (negative = seaward). slope: metres per unit on the foreshore
  function shore(d, slope, deep) {
    if (d > 0) return HIGH_WATER + d * 34;
    const flat = 6.2 / slope;
    return -d < flat ? HIGH_WATER + d * slope : HIGH_WATER - 6.2 + (d + flat) * deep;
  }
  // broken ground under water, fading out as the bottom rises
  function rough(h, n) { const k = Math.min(1, Math.max(0, (1.6 - h) / 4)); return Math.max(-14, h + n * k * k * (3 - 2 * k)); }
  // ---------- a path across the sand, as a sampled curve ----------
  function curve(p0, p1, p2, p3) {
    const pts = [];
    for (let i = 0; i <= 48; i++) { const t = i / 48, u = 1 - t;
      pts.push([u*u*u*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t*t*t*p3[0], u*u*u*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t*t*t*p3[1]]); }
    return pts;
  }
  function nearest(pts, x, y) { let best = 9, k = 0;
    for (let i = 0; i < pts.length; i++) { const dx = pts[i][0] - x, dy = pts[i][1] - y, d = dx * dx + dy * dy; if (d < best) { best = d; k = i; } }
    return [Math.sqrt(best), k / (pts.length - 1)]; }

  // ---------- three places ----------
  const PLACES = {
    causeway: {
      box: [-.35, -.35, 3.0, 1.7], grid: [860, 488], dip: 2.2, dipAt: .47,
      path: curve([.745, .60], [.93, .72], [1.04, .36], [1.295, .46]),
      height(x, y) {
        const n = fbm(x * 5, y * 5, 4), n2 = fbm(x * 13 + 40, y * 13, 3);
        const coast = .735 + .045 * Math.sin(y * 6.1 + .6) + n * .10 + Math.exp(-Math.pow((y - .60) / .11, 2)) * .035;
        let h = shore(coast - x, 30, 34) ;
        const ex = (x - 1.42) / 1.25, ey = (y - .43) / .92;
        const isle = .122 - Math.hypot(ex, ey) + n * .11 + n2 * .024;
        h = smax(h, shore(isle, 62, 40), 1.4);
        const sk = .014 - Math.hypot(x - 1.12, (y - .115) * 1.4) + n * .05; h = smax(h, shore(sk, 90, 46), 1);
        const sk2 = .006 - Math.hypot((x - 1.60) * .8, y - .70) + n * .05; h = smax(h, shore(sk2, 110, 46), 1);
        const [d, s] = nearest(this.path, x, y);
        h = smax(h, 1.75 - Math.pow(d / .125, 2) * 3.4 + n * 1.5 + n2 * .7, .8);    // sand flats either side
        const ridge = this.dip + 3.1 * Math.pow(Math.abs(s - this.dipAt) / .53, 2.1);
        h = Math.max(h, ridge - Math.pow(Math.max(0, d - .006) / .017, 2) * 1.5 + n2 * .05);
        return rough(h, n * 1.9);
      }
    },
    cove: {
      box: [-.1, -.1, 1.7, 1.4], grid: [420, 346], dip: 2.0, dipAt: .5,
      path: curve([.37, .40], [.44, 1.02], [.92, 1.04], [1.03, .42]),
      height(x, y) {
        const n = fbm(x * 5.5 + 7, y * 5.5 + 3, 4), n2 = fbm(x * 15, y * 15 + 9, 3);
        const bayA = Math.exp(-Math.pow((x - .32) / .19, 4)) * .34, bayB = Math.exp(-Math.pow((x - 1.08) / .20, 4)) * .38;
        const d = (.74 - bayA - bayB + n * .13) - y;                 // land above, two bays bitten out
        let h = shore(d, 34, 26);
        const [q, s] = nearest(this.path, x, y);
        h = Math.max(h, this.dip + 3.6 * Math.pow(Math.abs(s - .5) / .5, 1.5) - Math.pow(q / .05, 2) * 1.3 + n2 * .4);
        return rough(h, n * 1.6);
      }
    },
    flats: {
      box: [-.1, -.1, 1.7, 1.4], grid: [420, 346], dip: 1.6, dipAt: .42,
      path: curve([.16, .30], [.42, .32], [.62, .62], [1.02, .66]),
      height(x, y) {
        const n = fbm(x * 4 + 21, y * 4 + 5, 4), n2 = fbm(x * 12 + 3, y * 12 + 9, 3);
        let h = shore(.24 + n * .12 + (y - .5) * -.12 - x, 34, 20);
        const bank = 3.3 - Math.pow(Math.hypot((x - 1.02) / .50, (y - .66) / .33), 2) * 3.0 + n * 1.5 + n2 * .7;
        h = smax(h, bank, .8);
        const [q, s] = nearest(this.path, x, y);
        h = Math.max(h, this.dip + 2.2 * Math.pow(Math.abs(s - .42) / .58, 1.6) - Math.pow(q / .06, 2) * 1.2 + n2 * .35);
        return rough(h, n * 2);
      }
    }
  };
  function build(place) {
    if (place.data) return place;
    const [w, h] = place.grid, [bx, by, bw, bh] = place.box, a = new Float32Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) a[j * w + i] = place.height(bx + (i + .5) / w * bw, by + (j + .5) / h * bh);
    place.data = a; return place;
  }
  function sample(place, x, y) {
    const [w, h] = place.grid, [bx, by, bw, bh] = place.box;
    const u = Math.min(w - 1.001, Math.max(0, (x - bx) / bw * w - .5)), v = Math.min(h - 1.001, Math.max(0, (y - by) / bh * h - .5));
    const i = u | 0, j = v | 0, f = u - i, g = v - j, d = place.data, k = j * w + i;
    return (d[k] * (1 - f) + d[k + 1] * f) * (1 - g) + (d[k + w] * (1 - f) + d[k + w + 1] * f) * g;
  }

  // Chart colours, 0..255. Same values as the CSS tokens.
  const C = { land: [242, 218, 148], land2: [237, 210, 133], dry: [178, 199, 143], dry2: [198, 211, 160], wet: [150, 180, 128],
    w1: [120, 188, 212], w2: [160, 210, 226], w3: [196, 228, 237], w4: [222, 240, 245], w5: [240, 248, 250], ink: [18, 48, 61] };

  // ---------- GPU drawing, one shared context ----------
  const VS = '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}';
  const v3 = a => 'vec3(' + a.map(n => (n / 255).toFixed(4)).join(',') + ')';
  const FS = `#version 300 es
  precision highp float; precision highp sampler2D;
  uniform sampler2D H; uniform vec4 box; uniform vec2 res, grid; uniform vec4 cam; uniform float L, turn, dpr; out vec4 o;
  float bic(vec2 uv){ vec2 t=uv*grid-.5, f=fract(t); t-=f;
    vec2 w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f);
    vec2 w12=w1+w2, p0=(t-.5)/grid, p3=(t+2.5)/grid, p12=(t+.5+w2/w12)/grid; float s=0.;
    s+=texture(H,vec2(p12.x,p0.y)).r*w12.x*w0.y + texture(H,vec2(p0.x,p12.y)).r*w0.x*w12.y;
    s+=texture(H,p12).r*w12.x*w12.y + texture(H,vec2(p3.x,p12.y)).r*w3.x*w12.y + texture(H,vec2(p12.x,p3.y)).r*w12.x*w3.y;
    return s/(w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y); }
  float st(float e,float x,float w){ return smoothstep(e-w,e+w,x); }
  float ln(float h,float e,float px,float g){ return 1.-smoothstep(px-.6,px+.6,abs(h-e)/g); }
  float hash(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
  void main(){
    vec2 px=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);
    vec2 q=px/cam.z; vec2 w=turn>.5?cam.xy+vec2(q.y,-q.x):cam.xy+q;
    float h=bic((w-box.xy)/box.zw), g=max(length(vec2(dFdx(h),dFdy(h))),1e-5), a=g*.7, d=L-h;
    vec3 c=mix(${v3(C.w1)},${v3(C.w2)},st(.8,d,a)); c=mix(c,${v3(C.w3)},st(2.4,d,a)); c=mix(c,${v3(C.w4)},st(5.,d,a)); c=mix(c,${v3(C.w5)},st(9.,d,a));
    c=mix(c,${v3(C.w1)}*.82,.55*max(ln(d,2.4,.35*dpr,g),max(ln(d,5.,.35*dpr,g),ln(d,9.,.35*dpr,g))));
    vec3 s=mix(${v3(C.dry)},${v3(C.dry2)},st(3.6,h,a)); s=mix(${v3(C.wet)},s,smoothstep(0.,.34,h-L));
    vec2 cell=px/(6.5*dpr), id=floor(cell), r=vec2(hash(id),hash(id+7.7)); float dot_=1.-smoothstep(.55,1.1,length((fract(cell)-.25-.5*r)*6.5));
    s=mix(s,${v3(C.ink)},dot_*step(.62,hash(id+3.1))*.38*smoothstep(.1,.5,h-L));
    vec3 l=mix(${v3(C.land)},${v3(C.land2)},st(13.,h,a)); float k=0.; for(int i=1;i<6;i++) k=max(k,ln(h,${HIGH_WATER.toFixed(1)}+float(i)*3.7,.3*dpr,g));
    l=mix(l,vec3(.63,.46,.16),k*.42);
    vec3 dryc=mix(s,l,st(${HIGH_WATER.toFixed(1)},h,a));
    c=mix(c,dryc,st(0.,-d,a));
    c=mix(c,${v3(C.ink)},.8*ln(h,${HIGH_WATER.toFixed(1)},.62*dpr,g)); c=mix(c,${v3(C.ink)},.62*ln(d,0.,.42*dpr,g));
    o=vec4(c,1);
  }`;
  let gl, prog, U, cv, dead = false;
  function init() {
    if (gl || dead) return;
    try {
      cv = document.createElement('canvas'); gl = cv.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true });
      if (!gl) throw 0;
      prog = gl.createProgram();
      for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(prog, o);
        if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); }
      gl.linkProgram(prog); gl.useProgram(prog); U = {};
      for (const n of ['H', 'box', 'res', 'grid', 'cam', 'L', 'turn', 'dpr']) U[n] = gl.getUniformLocation(prog, n);
      cv.addEventListener('webglcontextlost', () => { dead = true; gl = null; });
    } catch (e) { dead = true; gl = null; }
  }
  // Draw a place at a water level into a 2D canvas. cam: {x, y, z (device px per unit), turn}
  function draw(ctx, place, level, cam, dpr) {
    init(); if (!gl) return false; build(place);
    const w = ctx.canvas.width, h = ctx.canvas.height; if (!w || !h) return true;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    gl.viewport(0, 0, w, h);
    if (!place.tex) { place.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, place.tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, place.grid[0], place.grid[1], 0, gl.RED, gl.FLOAT, place.data);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); }
    gl.bindTexture(gl.TEXTURE_2D, place.tex);
    gl.uniform4f(U.box, ...place.box); gl.uniform2f(U.res, w, h); gl.uniform2f(U.grid, ...place.grid);
    gl.uniform4f(U.cam, cam.x, cam.y, cam.z, 0); gl.uniform1f(U.L, level); gl.uniform1f(U.turn, cam.turn ? 1 : 0); gl.uniform1f(U.dpr, dpr);
    gl.drawArrays(gl.TRIANGLES, 0, 3); ctx.drawImage(cv, 0, 0); return true;
  }
  const toScreen = (cam, x, y) => cam.turn ? [(cam.y - y) * cam.z, (x - cam.x) * cam.z] : [(x - cam.x) * cam.z, (y - cam.y) * cam.z];
  const toWorld = (cam, sx, sy) => cam.turn ? [cam.x + sy / cam.z, cam.y - sx / cam.z] : [cam.x + sx / cam.z, cam.y + sy / cam.z];

  // ---------- the tide: a plain cosine, sample values ----------
  const LOW = 640, PERIOD = 745, MEAN = 3.1, AMP = 2.6;      // low water 10:40, 12 h 25 min apart
  const tide = t => MEAN - AMP * Math.cos((t - LOW) / PERIOD * 2 * Math.PI);
  const half = Math.acos((MEAN - 2.2) / AMP) / (2 * Math.PI) * PERIOD;   // minutes either side of low water that the path is dry
  root.Chart = { PLACES, build, sample, draw, toScreen, toWorld, tide, LOW, PERIOD, HALF: half, HIGH_WATER, C };
  if (typeof module !== 'undefined') module.exports = root.Chart;
})(typeof window !== 'undefined' ? window : globalThis);
