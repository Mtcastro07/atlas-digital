// Escrito pela casa (o kit do Atlas Digital), 10.11.2026. A licença é a do kit.
// A passagem por limiar de ruído: o pixel passa do estado de antes ao novo quando o ruído dele cai abaixo do avanço, com a
// borda suave smoothstep(t - 0,05, t + 0,05, n) e a cor da borda vinda de um token da marca (um uniform).
// `n` é o ruído do pixel de 0 a 1 (por exemplo, snoise(vec3(uv * 3.0, 0.0)) * 0.5 + 0.5, de ruido-simplex.glsl, ou uma textura);
// `avanco` vai de 0 (tudo antes) a 1 (tudo novo): a rampa começa e termina limpa.
// Sobre a foto de pessoa, só a forma dura (cada pixel é de A ou de B, nunca uma mistura) e sem a cor da borda
// (09-movimento.md, seção 15.8). Com movimento reduzido, o estado final, sem a passagem.
// Não pede outro arquivo (o ruído vem de quem chama).

// Quanto do pixel já passou ao novo estado: 0, ainda o de antes; 1, o novo.
float dissolucao(float n, float avanco) {
  float t = mix(-0.05, 1.05, avanco);
  return 1.0 - smoothstep(t - 0.05, t + 0.05, n);
}

// A forma dura, para a foto de pessoa: 0 ou 1, sem meio-termo.
float dissolucaoDura(float n, float avanco) {
  float t = mix(-0.001, 1.001, avanco);
  return 1.0 - step(t, n);
}

// A passagem pronta, com a borda pintada na cor do token (nunca sobre pessoa).
vec3 passagemPorDissolucao(vec3 antes, vec3 depois, vec3 corDaBorda, float n, float avanco) {
  float m = dissolucao(n, avanco);
  float borda = 1.0 - abs(2.0 * m - 1.0);
  return mix(mix(antes, depois, m), corDaBorda, borda);
}
