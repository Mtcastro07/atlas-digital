// Origem: stegu/webgl-noise (MIT; © 2011 Ashima Arts, © 2011-2016 Stefan Gustavson), https://github.com/stegu/webgl-noise@22434e04d7753f7e949e8d724ab3da2864c17a0f; as funções auxiliares de noise2D, noise3D, noise4D, classicnoise2D, classicnoise3D, cellular2D e cellular3D, reunidas aqui em 10.11.2026, uma vez cada (iguais nos sete arquivos). Licença em LICENCA-webgl-noise.txt. Licença relida em 10.11.2026.
// Vem antes de ruido-simplex.glsl, ruido-classico.glsl, ruido-celular.glsl e grao-de-filme.glsl. A guarda deixa incluir duas vezes.

#ifndef ATLAS_GLSL_COMUM
#define ATLAS_GLSL_COMUM

// Modulo 289 without a division (only multiplications)
float mod289(float x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}
vec2 mod289(vec2 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}
vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}
vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

// Modulo 7 without a division
vec3 mod7(vec3 x) {
  return x - floor(x * (1.0 / 7.0)) * 7.0;
}

// Permutation polynomial: (34x^2 + 10x) mod 289
float permute(float x) {
  return mod289(((x * 34.0) + 10.0) * x);
}
vec3 permute(vec3 x) {
  return mod289(((x * 34.0) + 10.0) * x);
}
vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 10.0) * x);
}

float taylorInvSqrt(float r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}
vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec2 fade(vec2 t) {
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}
vec3 fade(vec3 t) {
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

#endif
