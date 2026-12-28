'use client';

import { useEffect, useRef } from 'react';

const VERTEX = `attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

// Cada volta do laço dobra o espaço com ondas menores; o resultado lembra seda ou lava em movimento.
const FRAGMENT = `
precision highp float;
uniform vec2 uSize;
uniform float uTime;
uniform float uDark;
uniform float uReveal;
uniform vec2 uPointer;
uniform vec2 uVelocity;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  float aspect = uSize.x / uSize.y;
  vec2 p = vec2(uv.x * aspect, uv.y) * (aspect < 1.0 ? 3.6 : 2.5);

  // O cursor empurra e gira o fluido ao redor dele
  vec2 d = vec2((uv.x - uPointer.x) * aspect, uv.y - uPointer.y);
  float near = exp(-dot(d, d) * 9.0);
  float speed = length(uVelocity);
  p -= uVelocity * near * 2.6;
  p += vec2(-d.y, d.x) * near * (0.8 + speed * 5.0);

  float t = uTime * 0.28;
  for (int i = 1; i < 7; i++) {
    float n = float(i);
    p.x += 0.72 / n * sin(n * p.y * 1.15 + t + n * 0.7);
    p.y += 0.72 / n * cos(n * p.x * 1.05 - t * 0.8 + n * 1.9);
  }
  float silk = 0.5 + 0.5 * sin(p.x * 1.5 + p.y * 1.1);
  float shade = 0.5 + 0.5 * sin(p.y * 1.9 - p.x * 0.8 + t * 0.6);
  float heat = silk * silk * (0.62 + 0.55 * shade) + near * speed * 0.7;

  // Reserva a área do texto e do menu para manter a leitura
  float wide = smoothstep(0.46, 0.80, uv.x + 0.07 * sin(uv.y * 5.0 + t * 0.7) + 0.05 * (silk - 0.5));
  float tall = 1.7 * smoothstep(0.60, 0.70, uv.y + 0.03 * sin(uv.x * 6.0 + t)) * smoothstep(0.02, 0.42, uv.x);
  float mask = aspect < 1.0 ? tall : wide * smoothstep(0.0, 0.25, uv.y);
  mask *= 1.0 - 0.92 * smoothstep(0.86, 0.97, uv.y);
  heat = clamp(heat, 0.0, 1.15) * mask * uReveal;

  vec3 deep = vec3(0.42, 0.13, 0.0), orange = vec3(1.0, 0.478, 0.0), amber = vec3(1.0, 0.76, 0.40);
  vec3 dark = mix(vec3(0.0), deep, smoothstep(0.0, 0.34, heat));
  dark = mix(dark, orange, smoothstep(0.24, 0.72, heat));
  dark = mix(dark, amber, smoothstep(0.80, 1.12, heat));
  vec3 light = mix(vec3(1.0), vec3(1.0, 0.86, 0.70), smoothstep(0.0, 0.30, heat));
  light = mix(light, orange, smoothstep(0.22, 0.85, heat));
  light = mix(light, vec3(0.93, 0.36, 0.0), smoothstep(0.85, 1.15, heat));

  vec3 color = mix(light, dark, uDark);
  color += (hash(gl_FragCoord.xy) - 0.5) * 0.02 * smoothstep(0.0, 0.1, heat); // evita faixas no degradê
  gl_FragColor = vec4(color, 1.0);
}`;

function createProgram(gl: WebGLRenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Fluido laranja da abertura. Sem WebGL, resta o degradê em CSS de .fluid. */
export const FluidCanvas = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.closest('section');
    const gl = canvas?.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
    if (!canvas || !hero || !gl) return;
    const program = createProgram(gl);
    if (!program) return;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uSize = uniform('uSize');
    const uTime = uniform('uTime');
    const uDark = uniform('uDark');
    const uReveal = uniform('uReveal');
    const uPointer = uniform('uPointer');
    const uVelocity = uniform('uVelocity');

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0.75, y: 0.5, targetX: 0.75, targetY: 0.5, vx: 0, vy: 0 };
    let frame = 0;
    let time = 20;
    let last = 0;
    let reveal = still ? 1 : 0;

    const draw = () => {
      gl.uniform2f(uSize, canvas.width, canvas.height);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uDark, document.documentElement.classList.contains('dark') ? 1 : 0);
      gl.uniform1f(uReveal, 1 - Math.pow(1 - reveal, 3));
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.uniform2f(uVelocity, pointer.vx, pointer.vy);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      time += dt;
      reveal = Math.min(1, reveal + dt / 2.2);

      const ease = 1 - Math.exp(-dt * 7);
      const dx = (pointer.targetX - pointer.x) * ease;
      const dy = (pointer.targetY - pointer.y) * ease;
      pointer.x += dx;
      pointer.y += dy;
      const drag = 1 - Math.exp(-dt * 3);
      pointer.vx += (Math.max(-0.5, Math.min(0.5, dx * 26)) - pointer.vx) * drag;
      pointer.vy += (Math.max(-0.5, Math.min(0.5, dy * 26)) - pointer.vy) * drag;

      draw();
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (still || frame) return;
      last = 0;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    // Metade da resolução: o fluido é suave e assim custa pouco
    const resize = new ResizeObserver(() => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * 0.5));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * 0.5));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    });
    resize.observe(canvas);

    // Só anima enquanto a abertura está na tela
    const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    visibility.observe(canvas);

    // Redesenha na hora em que o tema muda, para a transição capturar a cor certa
    const theme = new MutationObserver(draw);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = (e.clientX - rect.left) / rect.width;
      pointer.targetY = 1 - (e.clientY - rect.top) / rect.height;
    };
    hero.addEventListener('pointermove', handleMove);

    return () => {
      stop();
      resize.disconnect();
      visibility.disconnect();
      theme.disconnect();
      hero.removeEventListener('pointermove', handleMove);
    };
  }, []);

  return <canvas ref={ref} className="fluid" aria-hidden="true" />;
};
