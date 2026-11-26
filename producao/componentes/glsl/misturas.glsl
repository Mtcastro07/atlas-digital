// Escrito pela casa (o kit do Atlas Digital), 10.11.2026, a partir das fórmulas da especificação Compositing and Blending
// Level 1 do W3C (https://www.w3.org/TR/compositing-1/, seção 10.1, "Separable blend modes": 10.1.2 multiply, 10.1.3 screen,
// 10.1.4 overlay, 10.1.9 hard-light e 10.1.10 soft-light; lidas em 10.11.2026). A licença é a do kit. O jamieowen/glsl-blend
// (MIT) serviu só de conferência, sem cópia: o README dele diz que as fórmulas vêm de um artigo de blog.
// Os nomes da especificação: cb é o fundo (o backdrop), cs é a cor que se pinta por cima (a source); tudo em sRGB de 0 a 1,
// componente a componente. Sem desvio (if) por componente: o step escolhe o ramo.
// Não pede outro arquivo.

vec3 misturaMultiplicar(vec3 cb, vec3 cs) {
  return cb * cs;
}

vec3 misturaTela(vec3 cb, vec3 cs) {
  return cb + cs - cb * cs;
}

// hard-light: se cs <= 0,5, multiply(cb, 2cs); senão, screen(cb, 2cs - 1). Em cs = 0,5 os dois ramos dão cb.
vec3 misturaLuzDura(vec3 cb, vec3 cs) {
  return mix(misturaMultiplicar(cb, 2.0 * cs), misturaTela(cb, 2.0 * cs - 1.0), step(0.5, cs));
}

// overlay é o hard-light com os papéis trocados: overlay(cb, cs) = hard-light(cs, cb).
vec3 misturaSobrepor(vec3 cb, vec3 cs) {
  return misturaLuzDura(cs, cb);
}

// soft-light: se cs <= 0,5, cb - (1 - 2cs) cb (1 - cb); senão, cb + (2cs - 1) (D(cb) - cb), com
// D(cb) = ((16cb - 12) cb + 4) cb se cb <= 0,25, e sqrt(cb) acima. Nos dois limites, os ramos se encontram.
vec3 misturaLuzSuave(vec3 cb, vec3 cs) {
  vec3 d = mix(((16.0 * cb - 12.0) * cb + 4.0) * cb, sqrt(cb), step(0.25, cb));
  vec3 escura = cb - (1.0 - 2.0 * cs) * cb * (1.0 - cb);
  vec3 clara = cb + (2.0 * cs - 1.0) * (d - cb);
  return mix(escura, clara, step(0.5, cs));
}
