// Escrito pela casa (o kit do Atlas Digital), 10.11.2026, sobre o snoise(vec3) de ruido-simplex.glsl. A licença é a do kit.
// O grão da casa: o ruído simplex no pixel da tela, com o tempo quantizado a 24 quadros por segundo (o grão muda 24 vezes
// por segundo, como o do filme, e não a cada quadro da tela) e a amplitude de 0,03 a 0,06 pesada pela luminância: mais nos
// meios-tons, menos no preto e no branco, onde o grão vira sujeira.
// Com movimento reduzido e na pausa, passe o tempo fixo (tempo = 0.0): o grão fica parado (09-movimento.md, seção 15.5).
// Nunca sobre a pessoa da foto do cliente (09-movimento.md, seção 15.8): só no fundo, na textura, no papel.
// Pede comum.glsl e ruido-simplex.glsl antes.

// O grão no pixel (em px da tela, gl_FragCoord.xy), de -1 a 1. `escala` é o tamanho do grão em px (1.5 a 2.0).
float grao(vec2 pixel, float tempo, float escala) {
  float quadro = floor(tempo * 24.0);
  return snoise(vec3(pixel / escala, mod(quadro, 64.0) * 1.37));
}

// A cor (sRGB, de 0 a 1) com o grão da casa somado.
vec3 aplicarGrao(vec3 cor, vec2 pixel, float tempo) {
  float luz = dot(cor, vec3(0.2126, 0.7152, 0.0722));
  float amplitude = mix(0.03, 0.06, 1.0 - abs(2.0 * luz - 1.0));
  return clamp(cor + grao(pixel, tempo, 1.5) * amplitude, 0.0, 1.0);
}
