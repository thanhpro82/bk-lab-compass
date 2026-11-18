// Independently implemented motion from the approved Weamis Console preview.
export type FlowRenderState = "running" | "paused" | "unavailable";
export interface FlowSettings {
  active: boolean;
  count: number;
  particleSize: number;
  clusterSpread: number;
  opacity: number;
  colors: string[];
  cycleDuration: number;
  fadeInDuration: number;
  fadeOutDuration: number;
  maxDevicePixelRatio: number;
  interactive: boolean;
}
export interface FlowRenderer {
  update(settings: FlowSettings): void;
  dispose(): void;
}
interface FlowField {
  count: number;
  data: Float32Array;
  seeds: Float32Array;
  anchors: Float32Array;
}
interface GLResources {
  program: WebGLProgram;
  corners: WebGLBuffer;
  particles: WebGLBuffer;
  vao: WebGLVertexArrayObject;
  uniforms: Record<string, WebGLUniformLocation | null>;
}

export function createAntigravityFlow(
  container: HTMLElement,
  initial: FlowSettings,
  onState: (state: FlowRenderState) => void,
): FlowRenderer {
  const canvas = document.createElement("canvas");
  canvas.className = "antigravity__canvas";
  canvas.style.cssText =
    "position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none";
  canvas.setAttribute("aria-hidden", "true");
  container.append(canvas);
  const context = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!context) {
    canvas.remove();
    onState("unavailable");
    return { update() {}, dispose() {} };
  }
  const gl = context;
  const VERTEX = `#version 300 es
    precision highp float;
    layout(location=0) in vec2 aCorner;
    layout(location=1) in vec4 aParticle;
    layout(location=2) in vec4 aMeta;
    uniform vec2 uViewport;
    uniform float uParticle;
    uniform float uColorCount;
    uniform vec3 uColors[6];
    out vec2 vLocal;
    out vec3 vColor;
    out float vColorOpacity;
    out float vHalfLength;
    out float vRadius;
    out float vDepth;
    void main() {
      float depth = clamp(aMeta.x, -1.0, 1.0);
      vec2 radial = vec2(cos(aMeta.w), sin(aMeta.w));
      vec2 direction = radial;
      vec2 normal = vec2(-direction.y, direction.x);
      float size = uParticle * mix(0.72, 1.24, (depth + 1.0) * 0.5) * (0.86 + fract(aMeta.z * 7.31) * 0.28) * clamp(aMeta.y, 0.0, 1.0);
      vRadius = max(size * 0.17, 0.32);
      vHalfLength = size * 0.4;
      vec2 bounds = vec2(vHalfLength + vRadius + 1.1, vRadius + 1.1);
      vLocal = aCorner * bounds;
      vec2 position = aParticle.xy + direction * vLocal.x + normal * vLocal.y;
      gl_Position = vec4(position / uViewport * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
      float palettePosition = clamp(aMeta.z, 0.0, 0.99999) * max(0.0, uColorCount - 1.0);
      int colorA = int(floor(palettePosition));
      int colorB = min(colorA + 1, int(uColorCount) - 1);
      float colorBlend = smoothstep(0.0, 1.0, fract(palettePosition));
      vec3 flowingColor = mix(uColors[colorA], uColors[colorB], colorBlend);
      vColor = flowingColor;
      vColorOpacity = mix(colorA == 0 ? 0.5 : 1.0, colorB == 0 ? 0.5 : 1.0, colorBlend);
      vDepth = smoothstep(0.015, 0.22, aMeta.y);
    }`;
  const FRAGMENT = `#version 300 es
    precision highp float;
    in vec2 vLocal;
    in vec3 vColor;
    in float vColorOpacity;
    in float vHalfLength;
    in float vRadius;
    in float vDepth;
    uniform float uOpacity;
    out vec4 outColor;
    void main() {
      vec2 q = vec2(max(abs(vLocal.x) - vHalfLength, 0.0), vLocal.y);
      float distanceToCapsule = length(q) - vRadius;
      float aa = max(fwidth(distanceToCapsule), 0.4);
      float alpha = (1.0 - smoothstep(-aa, aa, distanceToCapsule)) * uOpacity * vDepth * vColorOpacity;
      if (alpha < 0.001) discard;
      outColor = vec4(vColor * alpha, alpha);
    }`;
  let settings = initial;
  let resources: GLResources | null = null,
    field: FlowField | null = null;
  let width = 1,
    height = 1,
    ratio = 1;
  let frameId = 0,
    last = 0,
    time = 0,
    lost = false,
    disposed = false;
  let reported: FlowRenderState | undefined;
  let pageVisible = document.visibilityState !== "hidden",
    inPage = true;
  const events = new AbortController();
  const pointer = { x: 0, y: 0, moved: -Infinity, inside: false };
  const center = { x: 0.5, y: 0.5, vx: 0, vy: 0 };
  let autoMix = 1,
    pointerBound = false,
    flowPhase = 0;
  const sample = new Float64Array(5),
    palette = new Float32Array(18);
  let paletteKey = "";
  const report = (state: FlowRenderState) => {
    if (state !== reported) {
      reported = state;
      onState(state);
    }
  };
  function shader(type: number, source: string) {
    const result = gl.createShader(type);
    if (!result) throw new Error("Không tạo được WebGL shader.");
    gl.shaderSource(result, source);
    gl.compileShader(result);
    if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(result);
      gl.deleteShader(result);
      throw new Error(message || "Shader compilation failed.");
    }
    return result;
  }
  function destroyGL() {
    if (!resources || gl.isContextLost()) {
      resources = null;
      return;
    }
    gl.deleteBuffer(resources.corners);
    gl.deleteBuffer(resources.particles);
    gl.deleteVertexArray(resources.vao);
    gl.deleteProgram(resources.program);
    resources = null;
  }
  function initGL() {
    let vertex: WebGLShader | undefined, fragment: WebGLShader | undefined;
    let program: WebGLProgram | null | undefined,
      corners: WebGLBuffer | null | undefined,
      particles: WebGLBuffer | null | undefined,
      vao: WebGLVertexArrayObject | null | undefined;
    try {
      vertex = shader(gl.VERTEX_SHADER, VERTEX);
      fragment = shader(gl.FRAGMENT_SHADER, FRAGMENT);
      program = gl.createProgram();
      if (!program) throw new Error("Không tạo được WebGL program.");
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS))
        throw new Error(
          gl.getProgramInfoLog(program) || "Program linking failed.",
        );
      corners = gl.createBuffer();
      particles = gl.createBuffer();
      vao = gl.createVertexArray();
      if (!corners || !particles || !vao)
        throw new Error("Không tạo được WebGL buffer.");
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, corners);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW,
      );
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, particles);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        (field?.data.length || 8) * 4,
        gl.DYNAMIC_DRAW,
      );
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 0);
      gl.vertexAttribDivisor(1, 1);
      gl.enableVertexAttribArray(2);
      gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 32, 16);
      gl.vertexAttribDivisor(2, 1);
      const uniforms: Record<string, WebGLUniformLocation | null> = {};
      for (const name of [
        "uViewport",
        "uParticle",
        "uOpacity",
        "uColorCount",
        "uColors[0]",
      ]) {
        uniforms[name] = gl.getUniformLocation(program, name);
      }
      resources = { program, corners, particles, vao, uniforms };
    } catch (error) {
      if (corners) gl.deleteBuffer(corners);
      if (particles) gl.deleteBuffer(particles);
      if (vao) gl.deleteVertexArray(vao);
      if (program) gl.deleteProgram(program);
      throw error;
    } finally {
      if (vertex) gl.deleteShader(vertex);
      if (fragment) gl.deleteShader(fragment);
    }
  }
  const smooth = (value: number) => {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
  };
  function noise(x: number, y: number, t: number) {
    return (
      (Math.sin(x * 1.73 + Math.sin(y * 1.11 + t * 0.31) + t * 0.43) +
        Math.sin(y * 1.91 + Math.sin(x * 0.87 - t * 0.27) - t * 0.35) +
        Math.cos(x * 0.71 - y * 1.37 + t * 0.23)) /
      3
    );
  }
  function reference(index: number) {
    if (!field) return sample;
    const a = index * 2,
      t = flowPhase * Math.PI * 2;
    const short = Math.min(width, height);
    const bx = field.anchors[a] * width,
      by = field.anchors[a + 1] * height;
    const nx = (bx / short) * 4,
      ny = (by / short) * 4;
    const driftX = noise(nx, ny, t) * short * 0.026;
    const driftY = noise(nx + 8.7, ny - 5.2, t * 0.89) * short * 0.026;
    const dx = bx + driftX - center.x,
      dy = by + driftY - center.y;
    const distance = Math.max(0.001, Math.hypot(dx, dy));
    const radius =
      short *
      0.44 *
      settings.clusterSpread *
      (1 + 0.16 * Math.sin(t) + 0.07 * Math.cos(t * 2.0));
    const roughness = noise(nx * 1.4, ny * 1.4, t * 0.7);
    const relative = distance / Math.max(1, radius) + roughness * 0.05;
    const ring =
      smooth((relative - 0.48) / 0.46) * (1 - smooth((relative - 0.98) / 0.52));
    const rim = Math.exp(-Math.pow((relative - 1.0) / 0.15, 2));
    const live = noise(nx * 0.7 + 11, ny * 0.7 - 7, t * 0.6) * 0.5 + 0.5;
    const gain = 0.025 + live * 0.09 + ring * (0.82 + 0.16 * roughness);
    const push = radius * 0.12 * rim;
    sample[0] = bx + driftX + (dx / distance) * push;
    sample[1] = by + driftY + (dy / distance) * push;
    sample[2] = 0.25;
    sample[3] = Math.atan2(dy, dx) + roughness * 0.24;
    sample[4] = gain;
    return sample;
  }
  function buildField() {
    const count = settings.count;
    if (field?.count === count) return;
    const previous = field;
    field = {
      count,
      data: new Float32Array(count * 8),
      seeds: new Float32Array(count * 7),
      anchors: new Float32Array(count * 2),
    };
    let randomState = 1337;
    const random = () => {
      randomState ^= randomState << 13;
      randomState ^= randomState >>> 17;
      randomState ^= randomState << 5;
      return (randomState >>> 0) / 4294967296;
    };
    for (let i = 0; i < count; i++) {
      const j = i * 7,
        k = i * 8;
      field.anchors[i * 2] = (((i + 1) * 0.7548776662466927) % 1) * 1.12 - 0.06;
      field.anchors[i * 2 + 1] =
        (((i + 1) * 0.5698402909980532) % 1) * 1.12 - 0.06;
      field.seeds[j] = random() * Math.PI * 2;
      field.seeds[j + 1] = 0.22 + 0.78 * Math.cbrt(random());
      field.seeds[j + 2] = (0.32 + random() * 0.5) * (random() < 0.8 ? 1 : -1);
      field.seeds[j + 3] = random() * Math.PI * 2;
      field.seeds[j + 4] = (random() - 0.5) * 1.9;
      field.seeds[j + 5] = 10 + random() * 8;
      field.seeds[j + 6] = random();
      const spacing = Math.sqrt((width * height) / count);
      field.anchors[i * 2] +=
        (((field.seeds[j + 6] - 0.5) * spacing) / width) * 0.9;
      field.anchors[i * 2 + 1] +=
        (((field.seeds[j + 3] / (Math.PI * 2) - 0.5) * spacing) / height) * 0.9;
      if (previous && i < previous.count) {
        field.data.set(previous.data.subarray(k, k + 8), k);
      } else {
        const [x, y, z, angle, gain] = reference(i);
        field.data[k] = x;
        field.data[k + 1] = y;
        field.data[k + 4] = z;
        field.data[k + 5] = gain;
        field.data[k + 6] = field.seeds[j + 6];
        field.data[k + 7] = angle;
      }
    }
    if (resources) {
      gl.bindBuffer(gl.ARRAY_BUFFER, resources.particles);
      gl.bufferData(gl.ARRAY_BUFFER, field.data.byteLength, gl.DYNAMIC_DRAW);
    }
  }
  function resize() {
    if (disposed) return;
    const bounds = container.getBoundingClientRect();
    const nextWidth = Math.max(1, bounds.width),
      nextHeight = Math.max(1, bounds.height);
    if (width !== nextWidth || height !== nextHeight) {
      const sx = nextWidth / width,
        sy = nextHeight / height;
      center.x *= sx;
      center.y *= sy;
      center.vx *= sx;
      center.vy *= sy;
      if (field)
        for (let i = 0; i < field.data.length; i += 8) {
          field.data[i] *= sx;
          field.data[i + 1] *= sy;
          field.data[i + 2] *= sx;
          field.data[i + 3] *= sy;
        }
      width = nextWidth;
      height = nextHeight;
      pointer.inside = false;
    }
    ratio = Math.min(
      devicePixelRatio || 1,
      settings.maxDevicePixelRatio,
      Math.sqrt(2400000 / (width * height)),
    );
    const pixelWidth = Math.max(1, Math.round(width * ratio)),
      pixelHeight = Math.max(1, Math.round(height * ratio));
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
  }
  function simulate(dt: number, now: number, elapsed: number) {
    if (!field) return;
    const useAuto =
      !settings.interactive || !pointer.inside || now - pointer.moved > 1500;
    autoMix += ((useAuto ? 1 : 0) - autoMix) * (1 - Math.exp(-dt / 0.33));
    const autoX =
      width *
      (0.5 + Math.sin(time * 0.22) * 0.22 + Math.sin(time * 0.08 + 0.7) * 0.04);
    const autoY = height * (0.5 + Math.cos(time * 0.17 + 0.8) * 0.18);
    const wander = Math.min(width, height) * 0.025;
    const tx =
      pointer.x * (1 - autoMix) +
      autoX * autoMix +
      Math.sin(time * 0.47) * wander;
    const ty =
      pointer.y * (1 - autoMix) +
      autoY * autoMix +
      Math.cos(time * 0.39 + 0.8) * wander;
    const centerSpring = 18,
      centerDamping = 8.5;
    const steps = Math.max(1, Math.ceil(dt * 120)),
      h = dt / steps;
    for (let step = 0; step < steps; step++) {
      center.vx +=
        ((tx - center.x) * centerSpring - center.vx * centerDamping) * h;
      center.vy +=
        ((ty - center.y) * centerSpring - center.vy * centerDamping) * h;
      center.x += center.vx * h;
      center.y += center.vy * h;
    }
    flowPhase += elapsed / settings.cycleDuration;
    const data = field.data;
    for (let i = 0; i < field.count; i++) {
      const k = i * 8,
        [x, y, z, angle, gain] = reference(i),
        frequency = field.seeds[i * 7 + 5];
      const stiffness = frequency * frequency,
        damping = frequency * 1.9;
      for (let step = 0; step < steps; step++) {
        data[k + 2] += ((x - data[k]) * stiffness - data[k + 2] * damping) * h;
        data[k + 3] +=
          ((y - data[k + 1]) * stiffness - data[k + 3] * damping) * h;
        data[k] += data[k + 2] * h;
        data[k + 1] += data[k + 3] * h;
      }
      data[k + 4] = z;
      const duration =
        gain > data[k + 5] ? settings.fadeInDuration : settings.fadeOutDuration;
      data[k + 5] +=
        (gain - data[k + 5]) * (1 - Math.exp((-elapsed * 3) / duration));
      const nx = (data[k] / Math.min(width, height)) * 2,
        ny = (data[k + 1] / Math.min(width, height)) * 2;
      const colorWave = Math.sin(
        nx * 0.82 + ny * 0.91 + Math.sin(flowPhase * 1.3) * 2.1,
      );
      data[k + 6] = Math.max(
        0,
        Math.min(
          0.99999,
          0.5 +
            colorWave * 0.56 +
            noise(nx + 7.1, ny - 4.6, flowPhase * 3.5) * 0.14,
        ),
      );
      data[k + 7] = angle;
    }
  }
  function draw() {
    if (!resources || !field) return;
    const { uniforms: u } = resources;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(resources.program);
    gl.bindVertexArray(resources.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, resources.particles);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, field.data);
    gl.uniform2f(u.uViewport, width, height);
    gl.uniform1f(
      u.uParticle,
      ((settings.particleSize * Math.min(width, height)) / 31.5) * 0.6,
    );
    gl.uniform1f(u.uOpacity, settings.opacity);
    gl.uniform1f(u.uColorCount, settings.colors.length);
    const nextPaletteKey = settings.colors.join("|");
    if (nextPaletteKey !== paletteKey) {
      paletteKey = nextPaletteKey;
      palette.fill(0);
      settings.colors.forEach((color, i) => {
        const rgb = parseInt(color.slice(1), 16);
        palette[i * 3] = (rgb >> 16) / 255;
        palette[i * 3 + 1] = ((rgb >> 8) & 255) / 255;
        palette[i * 3 + 2] = (rgb & 255) / 255;
      });
    }
    gl.uniform3fv(u["uColors[0]"], palette);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, field.count);
  }
  const canRun = () =>
    !disposed && !lost && resources && settings.active && inPage && pageVisible;
  function frame(now: number) {
    frameId = 0;
    if (!canRun()) {
      report(lost ? "paused" : !resources ? "unavailable" : "paused");
      return;
    }
    const elapsed = last
      ? Math.min(0.1, Math.max(0, (now - last) / 1000))
      : 1 / 60;
    const dt = Math.min(1 / 30, elapsed);
    last = now;
    time += dt;
    simulate(dt, now, elapsed);
    draw();
    report("running");
    frameId = requestAnimationFrame(frame);
  }
  function wake() {
    if (!canRun()) {
      cancelAnimationFrame(frameId);
      frameId = 0;
      last = 0;
      report(lost ? "paused" : !resources ? "unavailable" : "paused");
      return;
    }
    if (!frameId) {
      last = 0;
      frameId = requestAnimationFrame(frame);
    }
  }
  function onMove(event: PointerEvent) {
    if (
      event.pointerType === "touch" ||
      event
        .composedPath()
        .some(
          (el) =>
            el instanceof HTMLElement &&
            /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(el.tagName),
        )
    )
      return;
    const bounds = container.getBoundingClientRect();
    const x = event.clientX - bounds.left,
      y = event.clientY - bounds.top;
    pointer.inside = x >= 0 && x <= width && y >= 0 && y <= height;
    if (pointer.inside && Math.hypot(x - pointer.x, y - pointer.y) > 0.25) {
      pointer.x = x;
      pointer.y = y;
      pointer.moved = performance.now();
    }
  }
  function bindPointer() {
    if (settings.interactive && !pointerBound) {
      window.addEventListener("pointermove", onMove, { passive: true });
      pointerBound = true;
    }
    if (!settings.interactive && pointerBound) {
      window.removeEventListener("pointermove", onMove);
      pointerBound = false;
      pointer.inside = false;
    }
  }
  const listen = (target: EventTarget, event: string, fn: EventListener) =>
    target.addEventListener(event, fn, { signal: events.signal });
  listen(document.documentElement, "pointerleave", () => {
    pointer.inside = false;
  });
  listen(document, "visibilitychange", () => {
    pageVisible = document.visibilityState !== "hidden";
    wake();
  });
  listen(window, "pagehide", () => {
    inPage = false;
    wake();
  });
  listen(window, "pageshow", () => {
    inPage = true;
    pageVisible = document.visibilityState !== "hidden";
    resize();
    wake();
  });
  listen(canvas, "webglcontextlost", (event) => {
    event.preventDefault();
    lost = true;
    wake();
  });
  listen(canvas, "webglcontextrestored", () => {
    try {
      lost = false;
      resources = null;
      initGL();
      resize();
      wake();
    } catch {
      resources = null;
      report("unavailable");
    }
  });
  const resizer = new ResizeObserver(() => {
    resize();
    wake();
  });
  resizer.observe(container);
  const view = new IntersectionObserver((entries) => {
    inPage = entries.some((entry) => entry.isIntersecting);
    wake();
  });
  view.observe(container);
  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frameId);
    frameId = 0;
    events.abort();
    resizer.disconnect();
    view.disconnect();
    if (pointerBound) window.removeEventListener("pointermove", onMove);
    destroyGL();
    canvas.remove();
    field = null;
  }
  try {
    resize();
    buildField();
    initGL();
    bindPointer();
    wake();
  } catch {
    dispose();
    report("unavailable");
    return { update() {}, dispose() {} };
  }
  return {
    update(next: FlowSettings) {
      if (disposed) return;
      settings = next;
      buildField();
      resize();
      bindPointer();
      wake();
    },
    dispose,
  };
}
