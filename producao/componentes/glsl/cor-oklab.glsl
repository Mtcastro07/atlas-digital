// Escrito pela casa (o kit do Atlas Digital), 10.11.2026, a partir da conversão publicada na CSS Color 4 do W3C (as funções
// lin_sRGB, gam_sRGB, lin_sRGB_to_XYZ, XYZ_to_lin_sRGB, XYZ_to_OKLab e OKLab_to_XYZ do código de exemplo,
// https://drafts.csswg.org/css-color-4/conversions.js, lido em 10.11.2026; as matrizes são as dele). A licença é a do kit;
// a licença dos trechos de código do W3C (o "W3C Software and Document License") se confere antes do primeiro uso [NV].
// sRGB, linear e OKLab, ida e volta, para o degradê e a correção de cor na GPU: misturar no OKLab não acinzenta o meio do
// degradê, como a mistura em sRGB (06-cor-forma-e-superficie.md).
// Não pede outro arquivo.

// A curva do sRGB, estendida aos negativos por reflexão, como na especificação.
vec3 srgbParaLinear(vec3 c) {
  vec3 a = abs(c);
  vec3 baixo = c / 12.92;
  vec3 alto = sign(c) * pow((a + 0.055) / 1.055, vec3(2.4));
  return mix(alto, baixo, step(a, vec3(0.04045)));
}

vec3 linearParaSrgb(vec3 c) {
  vec3 a = abs(c);
  vec3 baixo = 12.92 * c;
  vec3 alto = sign(c) * (1.055 * pow(a, vec3(1.0 / 2.4)) - 0.055);
  return mix(alto, baixo, step(a, vec3(0.0031308)));
}

// As linhas das matrizes, como na especificação (M · v = vec3(dot(linha0, v), dot(linha1, v), dot(linha2, v))).
vec3 atlasMultiplicar(vec3 l0, vec3 l1, vec3 l2, vec3 v) {
  return vec3(dot(l0, v), dot(l1, v), dot(l2, v));
}

// A raiz cúbica com o sinal (a especificação avisa: o pow geral não serve aos negativos).
vec3 atlasRaizCubica(vec3 x) {
  return sign(x) * pow(abs(x), vec3(1.0 / 3.0));
}

vec3 linearParaOklab(vec3 rgb) {
  vec3 xyz = atlasMultiplicar(
    vec3(506752.0 / 1228815.0, 87881.0 / 245763.0, 12673.0 / 70218.0),
    vec3(87098.0 / 409605.0, 175762.0 / 245763.0, 12673.0 / 175545.0),
    vec3(7918.0 / 409605.0, 87881.0 / 737289.0, 1001167.0 / 1053270.0), rgb);
  vec3 lms = atlasMultiplicar(
    vec3(0.8190224379967030, 0.3619062600528904, -0.1288737815209879),
    vec3(0.0329836539323885, 0.9292868615863434, 0.0361446663506424),
    vec3(0.0481771893596242, 0.2642395317527308, 0.6335478284694309), xyz);
  return atlasMultiplicar(
    vec3(0.2104542683093140, 0.7936177747023054, -0.0040720430116193),
    vec3(1.9779985324311684, -2.4285922420485799, 0.4505937096174110),
    vec3(0.0259040424655478, 0.7827717124575296, -0.8086757549230774), atlasRaizCubica(lms));
}

vec3 oklabParaLinear(vec3 lab) {
  vec3 lms = atlasMultiplicar(
    vec3(1.0, 0.3963377773761749, 0.2158037573099136),
    vec3(1.0, -0.1055613458156586, -0.0638541728258133),
    vec3(1.0, -0.0894841775298119, -1.2914855480194092), lab);
  lms = lms * lms * lms;
  vec3 xyz = atlasMultiplicar(
    vec3(1.2268798758459243, -0.5578149944602171, 0.2813910456659647),
    vec3(-0.0405757452148008, 1.1122868032803170, -0.0717110580655164),
    vec3(-0.0763729366746601, -0.4214933324022432, 1.5869240198367816), lms);
  return atlasMultiplicar(
    vec3(12831.0 / 3959.0, -329.0 / 214.0, -1974.0 / 3959.0),
    vec3(-851781.0 / 878810.0, 1648619.0 / 878810.0, 36519.0 / 878810.0),
    vec3(705.0 / 12673.0, -2585.0 / 12673.0, 705.0 / 667.0), xyz);
}

// A mistura de duas cores sRGB pelo OKLab: o degradê da marca sem o meio cinzento.
vec3 misturaOklab(vec3 a, vec3 b, float t) {
  vec3 lab = mix(linearParaOklab(srgbParaLinear(a)), linearParaOklab(srgbParaLinear(b)), t);
  return linearParaSrgb(oklabParaLinear(lab));
}
