export const LUMINA_VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`;

export const LUMINA_FRAGMENT_SHADER = `
uniform float u_time;
uniform vec2 u_resolution;
uniform float u_wave_scale;
uniform float u_variation;
uniform float u_glow;
uniform float u_vignette;
// Brand palette uniforms (normalized 0-1)
uniform vec3 u_color_forest;      // #06110c -> rgb(6, 17, 12)
uniform vec3 u_color_crimson;     // #a31c1b -> rgb(163, 28, 27)
uniform vec3 u_color_crimson_bright; // #c93534 -> rgb(201, 53, 52)
uniform vec3 u_color_bone;        // #f1f0eb -> rgb(241, 240, 235)
uniform vec3 u_color_charcoal;    // #171717 -> rgb(23, 23, 23)
varying vec2 vUv;
float hash(float n) { return fract(sin(n) * 1e4); }
float noise(float x) {
  float i = floor(x);
  float f = fract(x);
  float u = f * f * (3.0 - 2.0 * f);
  return mix(hash(i), hash(i + 1.0), u);
}
void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  float yPos = st.y;
  float wave1 = sin(st.x * 3.0 + u_time * 0.5) * 0.1 * u_wave_scale;
  float wave2 = sin(st.x * 5.0 - u_time * 0.3) * 0.05 * u_wave_scale;
  float combinedWave = wave1 + wave2;
  float intensity = smoothstep(0.4, -0.1, yPos + combinedWave);
  float variation = noise(st.x * 2.0 + u_time * 0.1) * 0.5 + 0.5;
  intensity *= variation * 1.5 * u_variation;
  // Base: deep forest (brand)
  vec3 color = u_color_forest;
  // Glow: crimson to crimson-bright gradient (brand)
  vec3 glowColor1 = u_color_crimson;
  vec3 glowColor2 = u_color_crimson_bright;
  vec3 finalGlow = mix(glowColor1, glowColor2, st.x + sin(u_time * 0.2) * 0.5);
  color += finalGlow * pow(intensity, 1.5) * 1.2 * u_glow;
  float vignette = mix(1.0, smoothstep(1.2, 0.5, length(st - vec2(0.5, 0.0))), u_vignette);
  color *= vignette;
  gl_FragColor = vec4(color, 1.0);
}
`;
