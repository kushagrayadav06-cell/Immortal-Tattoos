"use client";

import React, { useEffect, useRef } from "react";
import { useGlassContext } from "./GlassContext";

const VERTEX_SHADER = `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_pointer;

  float blob(vec2 uv, vec2 center, float radius) {
    float d = length(uv - center);
    return smoothstep(radius, 0.0, d);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    float t = u_time * 0.14;

    vec2 c1 = vec2(sin(t * 0.9) * 0.42, cos(t * 0.7) * 0.34);
    vec2 c2 = vec2(cos(t * 0.65) * 0.48, sin(t * 1.1) * 0.36);
    vec2 c3 = vec2(sin(t * 0.5 + 2.0) * 0.35, cos(t * 0.85 + 1.4) * 0.42);
    vec2 ptr = vec2((u_pointer.x - 0.5) * aspect, (1.0 - u_pointer.y) - 0.5) * 0.45;

    float g = blob(p, c1 + ptr * 0.35, 0.55);
    float r = blob(p, c2 - ptr * 0.2, 0.48);
    float d = blob(p, c3, 0.62);

    vec3 baseCanvas = vec3(0.949, 0.949, 0.949); // #F2F2F2 seamless studio canvas
    vec3 warmCream = vec3(0.973, 0.953, 0.918);  // Warm daylight paper
    vec3 amberGold = vec3(0.843, 0.659, 0.314);  // Luminous burnished gold wash
    vec3 roseInk = vec3(0.835, 0.318, 0.365);    // Vibrant crimson-rose pigment wash
    vec3 irisIndigo = vec3(0.392, 0.365, 0.863); // Soft iridescent indigo aura

    vec3 col = baseCanvas;
    col = mix(col, warmCream, d * 0.78);
    col = mix(col, amberGold, g * 0.26);
    col = mix(col, roseInk, r * 0.19);
    col = mix(col, irisIndigo, clamp((d - g) * 0.45, 0.0, 1.0) * 0.15);

    // Subtle pearlescent daylight wave
    float wave = sin(p.x * 3.5 + t * 1.4) * cos(p.y * 3.2 - t) * 0.02;
    col += warmCream * max(wave, 0.0) * 0.45;

    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * Slow-moving ink-in-water background shader behind the entire page so Liquid Glass
 * surfaces always refract real depth, gold currents, and obsidian shadow.
 */
export function InkAmbienceBg() {
  const { capability, prefersReducedMotion } = useGlassContext();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (capability !== "full" || prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(prog, "position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(prog, "u_resolution");
    const timeLoc = gl.getUniformLocation(prog, "u_time");
    const ptrLoc = gl.getUniformLocation(prog, "u_pointer");

    let pointer = { x: 0.5, y: 0.4 };
    const onMove = (e: PointerEvent) => {
      pointer = {
        x: e.clientX / Math.max(window.innerWidth, 1),
        y: e.clientY / Math.max(window.innerHeight, 1),
      };
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      // Low internal resolution (0.35 scale) keeps shader silky fast while looking smooth
      canvas.width = Math.max(240, Math.floor(window.innerWidth * dpr * 0.35));
      canvas.height = Math.max(240, Math.floor(window.innerHeight * dpr * 0.35));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let rafId = 0;
    const start = performance.now();
    let hidden = document.hidden;

    const onVisibility = () => {
      hidden = document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (hidden) return;
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, (now - start) / 1000);
      gl.uniform2f(ptrLoc, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, [capability, prefersReducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-[#F2F2F2]">
      {capability === "full" && !prefersReducedMotion ? (
        <canvas ref={canvasRef} className="h-full w-full opacity-95" />
      ) : (
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(circle at 18% 16%, rgba(212,162,72,0.24), transparent 45%), radial-gradient(circle at 84% 72%, rgba(196,65,78,0.16), transparent 46%), radial-gradient(circle at 52% 45%, rgba(92,84,216,0.12), transparent 52%), #F2F2F2",
          }}
        />
      )}
    </div>
  );
}
