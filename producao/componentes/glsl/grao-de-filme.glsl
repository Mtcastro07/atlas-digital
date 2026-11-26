// Origem: mattdesl/glsl-film-grain (MIT, © 2015 Matt DesLauriers), https://github.com/mattdesl/glsl-film-grain@4eea024331c65ba82a40cc3741f327eed517f636; adaptado em 10.11.2026: sem o glslify (os #pragma saíram; o snoise3D e o pnoise3D são o snoise(vec3) de ruido-simplex.glsl e o pnoise(vec3, vec3) de ruido-classico.glsl). Licença em LICENCA-glsl-film-grain.txt. Licença relida em 10.11.2026.
// O README diz "Inspired by Martins Upitis" (a origem do algoritmo, um artigo de blog de 2013): a conferir antes do primeiro uso; sem a conferência, use grao-da-casa.glsl.
// grain(texCoord, resolution[, frame[, q]]) devolve o grão monocromático de 0 a 1. Pede comum.glsl, ruido-simplex.glsl e ruido-classico.glsl antes.

float grain(vec2 texCoord, vec2 resolution, float frame, float multiplier) {
    vec2 mult = texCoord * resolution;
    float offset = snoise(vec3(mult / multiplier, frame));
    float n1 = pnoise(vec3(mult, offset), vec3(1.0/texCoord * resolution, 1.0));
    return n1 / 2.0 + 0.5;
}

float grain(vec2 texCoord, vec2 resolution, float frame) {
    return grain(texCoord, resolution, frame, 2.5);
}

float grain(vec2 texCoord, vec2 resolution) {
    return grain(texCoord, resolution, 0.0);
}
