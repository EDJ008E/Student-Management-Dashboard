'use client';
import React, { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
precision highp float;
attribute vec3 aPosition;
attribute vec3 aColor;
attribute float aSize;

uniform mat4 uProjection;
uniform mat4 uView;
uniform float uTime;

varying vec3 vColor;
varying float vDepth;

void main() {
  // apply a slow field rotation and a wave-like motion
  float t = uTime * 0.3;
  vec3 pos = aPosition;

  // subtle orbit/rotation
  float cx = cos(t * 0.6) * 0.6 + 1.0;
  float sy = sin(t * 0.4) * 0.5;
  mat3 rotY = mat3(
    cos(t), 0.0, sin(t),
    0.0, 1.0, 0.0,
   -sin(t), 0.0, cos(t)
  );

  pos = rotY * pos;

  // add a slow z oscillation per particle (based on x+y)
  pos.z += sin((pos.x + pos.y) * 0.02 + t) * 15.0;

  // calculate final gl_Position using view and projection
  vec4 worldPos = vec4(pos, 1.0);
  vec4 viewPos = uView * worldPos;
  gl_Position = uProjection * viewPos;

  // scale point size by distance and provided size
  // larger when closer to camera (negative z in view space)
  float dist = max(1.0, -viewPos.z);
  gl_PointSize = aSize * (200.0 / dist);

  vColor = aColor;
  vDepth = -viewPos.z;
}
`;

const FRAGMENT_SHADER = `
precision highp float;
varying vec3 vColor;
varying float vDepth;

uniform float uTime;

// draw circular soft point using gl_PointCoord
void main() {
  vec2 coord = gl_PointCoord - 0.5;
  float dist = length(coord);

  // soft edge
  float alpha = smoothstep(0.5, 0.45, dist);

  // depth-based fade (distant particles are dimmer)
  float depthFade = clamp(1.0 - (vDepth / 1200.0), 0.0, 1.0);

  // subtle pulsing by time
  float pulse = 0.85 + 0.15 * sin(uTime * 1.8 + vDepth * 0.02);

  vec3 color = vColor * pulse;

  // glow (slight additive)
  float glow = smoothstep(0.0, 0.4, 1.0 - dist);

  // final color
  gl_FragColor = vec4(color * (depthFade * glow), alpha * depthFade);

  // discard fully transparent fragments (optional)
  if (gl_FragColor.a < 0.01) discard;
}
`;

function compileShader(gl: WebGLRenderingContext, src: string, type: number) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error('Shader compile error: ' + info);
  }
  return shader;
}

function linkProgram(gl: WebGLRenderingContext, vs: WebGLShader, fs: WebGLShader) {
  const program = gl.createProgram()!;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error('Program link error: ' + info);
  }
  return program;
}

export default function WebGLParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    if (!canvas) return;

    // Get WebGL context
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
    if (!gl) {
      console.error('WebGL not supported');
      return;
    }

    // Basic GL setup
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0); // transparent

    // compile shaders & link program
    const vs = compileShader(gl, VERTEX_SHADER, gl.VERTEX_SHADER);
    const fs = compileShader(gl, FRAGMENT_SHADER, gl.FRAGMENT_SHADER);
    const program = linkProgram(gl, vs, fs);
    gl.useProgram(program);

    // attributes + uniforms
    const aPositionLoc = gl.getAttribLocation(program, 'aPosition');
    const aColorLoc = gl.getAttribLocation(program, 'aColor');
    const aSizeLoc = gl.getAttribLocation(program, 'aSize');

    const uProjectionLoc = gl.getUniformLocation(program, 'uProjection')!;
    const uViewLoc = gl.getUniformLocation(program, 'uView')!;
    const uTimeLoc = gl.getUniformLocation(program, 'uTime')!;

    // create particle data
    const NUM = 1200; // try 800-2000 depending on perf
    const positions = new Float32Array(NUM * 3);
    const colors = new Float32Array(NUM * 10);
    const sizes = new Float32Array(NUM);

    // layout: spread in a wide box in front of camera
    for (let i = 0; i < NUM; i++) {
      // random in a flattened spherical/cuboid field
      const x = (Math.random() - 0.5) * 1600; // width
      const y = (Math.random() - 0.5) * 900;  // height
      const z = (Math.random() - 0.5) * 800 - 200; // depth biased slightly forward

      positions[i * 3 + 0] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // color palette: bluish -> purple -> pink variants
      const hue = 210 + Math.random() * 90.0; // 210..300
      // convert HSL to rgb roughly (cheap conversion)
      const h = hue / 360;
      const s = 0.7;
      const l = 0.55 + (Math.random() - 0.5) * 0.1;

      // simple HSL->RGB converter
      function hslToRgb(h: number, s: number, l: number) {
        function hue2rgb(p: number, q: number, t: number) {
          if (t < 0) t += 1;
          if (t > 1) t -= 1;
          if (t < 1/6) return p + (q - p) * 6 * t;
          if (t < 1/2) return q;
          if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
          return p;
        }
        let r: number, g: number, b: number;
        if (s === 0) {
          r = g = b = l;
        } else {
          const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
          const p = 2 * l - q;
          r = hue2rgb(p, q, h + 1/3);
          g = hue2rgb(p, q, h);
          b = hue2rgb(p, q, h - 1/3);
        }
        return [r, g, b];
      }

      const [r, g, b] = hslToRgb(h, s, l);
      colors[i * 3 + 0] = r;
      colors[i * 3 + 1] = g;
      colors[i * 3 + 2] = b;

      sizes[i] = 6 + Math.random() * 8; // base size in vertex shader units
    }

    // create buffers
    const posBuffer = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    gl.enableVertexAttribArray(aPositionLoc);
    gl.vertexAttribPointer(aPositionLoc, 3, gl.FLOAT, false, 0, 0);

    const colorBuffer = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, colors, gl.STATIC_DRAW);

    gl.enableVertexAttribArray(aColorLoc);
    gl.vertexAttribPointer(aColorLoc, 3, gl.FLOAT, false, 0, 0);

    const sizeBuffer = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, sizes, gl.STATIC_DRAW);

    gl.enableVertexAttribArray(aSizeLoc);
    gl.vertexAttribPointer(aSizeLoc, 1, gl.FLOAT, false, 0, 0);

    // projection matrix (perspective)
    function makeProjection(aspect: number, fov = 45, near = 0.1, far = 3000) {
      const f = 1.0 / Math.tan((fov * Math.PI / 180) / 2);
      const rangeInv = 1.0 / (near - far);

      const out = new Float32Array(16);
      out[0] = f / aspect;
      out[1] = 0;
      out[2] = 0;
      out[3] = 0;

      out[4] = 0;
      out[5] = f;
      out[6] = 0;
      out[7] = 0;

      out[8] = 0;
      out[9] = 0;
      out[10] = (near + far) * rangeInv;
      out[11] = -1;

      out[12] = 0;
      out[13] = 0;
      out[14] = near * far * rangeInv * 2;
      out[15] = 0;
      return out;
    }

    // simple lookAt / view matrix (camera)
    function makeView(eye: [number, number, number], center: [number, number, number], upVec: [number, number, number]) {
      const [ex, ey, ez] = eye;
      const [cx, cy, cz] = center;
      const [ux, uy, uz] = upVec;

      let zx = ex - cx, zy = ey - cy, zz = ez - cz;
      let zl = Math.hypot(zx, zy, zz);
      zx /= zl; zy /= zl; zz /= zl;

      let xx = uy * zz - uz * zy;
      let xy = uz * zx - ux * zz;
      let xz = ux * zy - uy * zx;
      let xl = Math.hypot(xx, xy, xz);
      if (xl === 0) {
        xx = 1; xy = 0; xz = 0;
      } else {
        xx /= xl; xy /= xl; xz /= xl;
      }

      let yx = zy * xz - zz * xy;
      let yy = zz * xx - zx * xz;
      let yz = zx * xy - zy * xx;

      const out = new Float32Array(16);
      out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0;
      out[4] = xy; out[5] = yy; out[6] = zy; out[7] = 0;
      out[8] = xz; out[9] = yz; out[10] = zz; out[11] = 0;
      out[12] = -(xx * ex + xy * ey + xz * ez);
      out[13] = -(yx * ex + yy * ey + yz * ez);
      out[14] = -(zx * ex + zy * ey + zz * ez);
      out[15] = 1;
      return out;
    }

    // resize
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);

      const proj = makeProjection(canvas.width / canvas.height, 50, 0.1, 3000);
      gl.uniformMatrix4fv(uProjectionLoc, false, proj);
    }

    // Initial resize & style: make canvas match container CSS pixels
    // Parent container should be positioned/size to fill area; we use clientWidth/Height
    resize();

    // animation loop
    let start = performance.now();
    const render = (now: number) => {
      const t = (now - start) * 0.001; // seconds
      gl.clear(gl.COLOR_BUFFER_BIT);

      // camera position with slow drift
      const camX = Math.sin(t * 0.2) * 120;
      const camY = Math.cos(t * 0.14) * 60;
      const camZ = 400 + Math.sin(t * 0.07) * 40;

      const view = makeView([camX, camY, camZ], [0, 0, -50], [0, 1, 0]);
      gl.uniformMatrix4fv(uViewLoc, false, view);

      // time uniform
      gl.uniform1f(uTimeLoc, t);

      // draw points
      gl.drawArrays(gl.POINTS, 0, NUM);

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    // handle resize observer (better than window resize)
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);

    // cleanup on unmount
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      // delete buffers and program
      gl.deleteBuffer(posBuffer);
      gl.deleteBuffer(colorBuffer);
      gl.deleteBuffer(sizeBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      // NOTE: don't remove canvas element - React controls it
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full z-0"
      style={{ background: 'linear-gradient(180deg, rgba(7,12,23,0.6), rgba(18,20,30,0.65))' }}
    />
  );
}