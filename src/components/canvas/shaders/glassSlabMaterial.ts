import * as THREE from "three";

/**
 * Sleek Holographic Frosted Glass Slab Shader.
 * Features razor-thin glowing edge border, delicate circuit grid,
 * diagonal glass sheen, and smooth laser scan sweep (no noisy hash checkerboards!).
 */
export const GlassSlabShader = {
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color("#0C1524") },
    uEdgeColor: { value: new THREE.Color("#39D0BD") },
    uEncryptionSweep: { value: 0.0 },
    uCipherColor: { value: new THREE.Color("#65CFE5") },
    uFresnelPower: { value: 2.2 },
    uOpacity: { value: 0.72 },
    uRoughness: { value: 0.14 },
  },
  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    varying vec2 vUv;

    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      vViewPosition = -mvPosition.xyz;
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColor;
    uniform vec3 uEdgeColor;
    uniform float uEncryptionSweep;
    uniform vec3 uCipherColor;
    uniform float uFresnelPower;
    uniform float uOpacity;

    varying vec3 vNormal;
    varying vec3 vViewPosition;
    varying vec2 vUv;

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);

      // Subtle fresnel luminance rim
      float fresnel = pow(1.0 - abs(dot(viewDir, normal)), uFresnelPower);

      // Clean rounded-square border SDF edge glow
      vec2 p = abs(vUv - 0.5) * 2.0;
      float edgeDist = max(p.x, p.y);
      float outerBorder = smoothstep(0.92, 0.99, edgeDist);
      float innerLine = smoothstep(0.83, 0.85, edgeDist) * (1.0 - smoothstep(0.85, 0.87, edgeDist)) * 0.25;

      // Delicate thin architectural coordinate grid (pure AA lines, zero noise)
      float gx = 1.0 - smoothstep(0.0, 0.035, abs(fract(vUv.x * 8.0) - 0.5));
      float gy = 1.0 - smoothstep(0.0, 0.035, abs(fract(vUv.y * 8.0) - 0.5));
      float grid = max(gx, gy) * 0.14;

      // Center microchip die inlay outline
      float dieBox = max(abs(vUv.x - 0.5), abs(vUv.y - 0.5));
      float dieBorder = smoothstep(0.17, 0.18, dieBox) * (1.0 - smoothstep(0.18, 0.195, dieBox)) * 0.45;
      float dieFill = (1.0 - smoothstep(0.16, 0.175, dieBox)) * 0.12;

      // Smooth diagonal frosted glass specular sheen
      float diag = vUv.x * 0.7 + vUv.y * 0.7;
      float sheen = smoothstep(0.55, 0.75, diag) * (1.0 - smoothstep(0.75, 0.98, diag)) * 0.18;

      // Base glass color tinted gently by layer accent
      vec3 baseTone = mix(uColor, uEdgeColor, 0.09 + sheen + dieFill);
      vec3 finalColor = baseTone;
      finalColor += uEdgeColor * (grid + dieBorder + innerLine);
      finalColor += uEdgeColor * outerBorder * 1.15;
      finalColor += uEdgeColor * fresnel * 0.45;

      // Clean glowing laser scan sweep (no checkerboard blocks!)
      if (uEncryptionSweep > 0.001) {
        float beamPos = uEncryptionSweep;
        float beam = smoothstep(0.09, 0.0, abs(vUv.y - beamPos));
        float trail = smoothstep(0.28, 0.0, beamPos - vUv.y) * step(vUv.y, beamPos) * 0.16;
        finalColor += uCipherColor * (beam * 1.35 + trail);
      }

      // Soft frosted corner-to-center alpha
      float alpha = clamp(uOpacity * (0.62 + outerBorder * 0.55 + innerLine * 0.3 + dieFill * 0.4), 0.0, 0.95);
      gl_FragColor = vec4(finalColor, alpha);
    }
  `,
};

export function createGlassSlabMaterial(options: {
  baseColor?: string;
  edgeColor?: string;
  cipherColor?: string;
}) {
  const mat = new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.clone(GlassSlabShader.uniforms),
    vertexShader: GlassSlabShader.vertexShader,
    fragmentShader: GlassSlabShader.fragmentShader,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  if (options.baseColor) mat.uniforms.uColor.value.set(options.baseColor);
  if (options.edgeColor) mat.uniforms.uEdgeColor.value.set(options.edgeColor);
  if (options.cipherColor) mat.uniforms.uCipherColor.value.set(options.cipherColor);

  return mat;
}
