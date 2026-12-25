// Each inner page opens on a picture. Here every picture is set in motion by a small shader that keeps
// drawing the same picture: globes turn, light runs along the lines that are already there, stars flicker.
// Points are in picture widths: x runs 0 to 1, y runs 0 to `tall`. Every movement starts from rest, so the
// first frame is exactly the still picture and the change from one to the other cannot be seen.

const tools = `
precision highp float;
uniform sampler2D pic; uniform float t; uniform float tall; uniform vec2 size; uniform vec4 view;
const float TAU = 6.2831853;
vec3 at(vec2 p) { return texture2D(pic, vec2(p.x, p.y / tall)).rgb; }
float lum(vec3 c) { return dot(c, vec3(.3, .55, .15)); }
float lit(vec3 c, float lo, float hi) { return smoothstep(lo, hi, max(c.r, max(c.g, c.b))); }
float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y); }
mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
float ease() { return smoothstep(0., 2.5, t); }
// turns a ball in the picture by yaw, as a real ball turns; between rim and the edge it comes to rest,
// or with a rim of 2 it turns whole, which suits balls you can see through
vec2 ball(vec2 p, vec2 c, float r, float yaw, float rim) {
  vec2 d = (p - c) / r; float l = length(d); if (l >= 1.) return p; float yaw_ = yaw;
  yaw *= smoothstep(1., rim, l);
  if (rim > 1.) yaw = yaw_; float z = sqrt(1. - l * l), x = d.x * cos(yaw) + z * sin(yaw);
  return c + vec2(x, d.y) * r;
}
// turns a flat ring between two radii
vec2 ringTurn(vec2 p, vec2 c, float r0, float r1, float a) {
  vec2 d = p - c; float l = length(d), k = smoothstep(r0, r0 * 1.06, l) * smoothstep(r1, r1 * .92, l);
  return c + turn(a * k) * d;
}
// a head of light with a tail behind it; k counts along the path, one light per whole number
float comet(float k, float tail) { float f = fract(k); return exp(-(1. - f) * tail) * smoothstep(1., .985, f); }
float glow(vec2 p, vec2 c, float r) { vec2 d = (p - c) / r; return exp(-dot(d, d)); }
// light running round an ellipse; returns core and halo
vec2 orbit(vec2 p, vec2 c, vec2 ab, float lean, float k, float tail, float w) {
  vec2 q = turn(-lean) * (p - c), n = q / ab; float l = length(n);
  float d = abs(l - 1.) * l / max(length(q / (ab * ab)), .001);
  float on = comet(k - atan(n.y, n.x) / TAU, tail);
  return on * vec2(exp(-d * d / (w * w)), exp(-d / (w * 5.)));
}
// light flying along a curve from a to b, pulled towards m
float flight(vec2 p, vec2 a, vec2 m, vec2 b, float k) {
  float s = fract(k), o = 0.;
  for (int i = 0; i < 9; i++) { float u = s * 1.15 - float(i) * .014; if (u < 0. || u > 1.) continue;
    vec2 q = mix(mix(a, m, u), mix(m, b, u), u); float f = 1. - float(i) / 9.; vec2 d = p - q; o += f * f * exp(-dot(d, d) / (.0000045 + .000012 * f)); }
  return o;
}
// how far a point stands out from what is around it: 1 on lines, dots and stars, 0 on soft light
float fine(vec3 c, vec2 q) {
  vec3 near = at(q + vec2(.006, .002)) + at(q - vec2(.006, .002)) + at(q + vec2(-.002, .006)) + at(q - vec2(-.002, .006));
  return smoothstep(.02, .13, lum(c) - lum(near) * .25);
}
// flicker for stars, nodes and sparks
vec3 twinkle(vec3 c, vec2 p, float mask, float amount) { return c * (1. + ease() * amount * mask * (.8 + .8 * sin(t * 1.9 + noise(p * 24.) * 12.))); }
`

const scenes = {
  // a net of points, drifting; light passes through it from one corner to the other
  about: `vec2 q = p + ease() * vec2(sin(p.y * 13. + t * .55) + .6 * sin(p.x * 17. - t * .4), cos(p.x * 12. + t * .5) + .6 * sin(p.y * 21. + t * .45)) * mix(.0105, .0062, smoothstep(.15, .45, p.x));
    vec3 c = at(q); float f = fine(c, q); c = twinkle(c, q, f, .55);
    float w = comet(t * .11 - dot(q, vec2(.8, .6)) * .8, 7.);
    return c + c * w * 2. * (f + .25 * lit(c, .25, .7)) * ease();`,

  // a wire ball between a pink and a blue light
  blog: `vec2 q = ball(p, vec2(.498, .222), .311, .42 * sin(t * .34), 2.);
    vec3 c = at(q), flat_ = at(q + vec2(.004, .003));
    float line = smoothstep(.03, .16, lum(c) - lum(flat_) + max(c.b - flat_.b, 0.) * .6);
    c += vec3(.55, .6, 1.) * line * comet(t * .16 - length(p - vec2(.31, .23)) * 1.5, 5.) * ease();
    c *= 1. + ease() * (.22 * sin(t * .8) * glow(p, vec2(0., .24), .22) + .22 * sin(t * .8 + 2.) * glow(p, vec2(1., .32), .2));
    return c;`,

  // a leaning disc of rings, each with its own light going round
  careers: `vec2 d = p - vec2(.619, .255); mat2 back = turn(.44); vec2 q = back * d; q.y /= .46; float r = length(q);
    vec2 mid = vec2(.619, .255) + vec2(.17, .1) * r; q = back * (p - mid); q.y /= .46; r = length(q);
    float inside = smoothstep(.085, .11, r), band = floor(r * 42.), dir = mod(band, 2.) < 1. ? 1. : -1.;
    vec2 s = turn(.10 * sin(t * .4) * inside * smoothstep(.62, .3, r)) * q; s.y *= .46;
    vec3 c = at(mid + turn(-.44) * s);
    float a = atan(q.y, q.x) / TAU, run = comet(dir * a + t * (.07 + .07 * hash(band)) + hash(band + 9.), 5.5);
    c += c * run * 1.9 * lit(c, .4, .85) * inside * ease();
    return c * (1. + .18 * ease() * sin(t * .9) * glow(p, vec2(.97, .22), .16));`,

  // two loops of neon, with sparks, digits and a meter around them
  contact: `vec2 q = p + ease() * .0035 * vec2(sin(t * .7 + p.y * 9.), cos(t * .6 + p.x * 8.));
    vec3 c = at(q);
    if (p.x > .845 && p.x < .895 && p.y > .16 && p.y < .255) { float bar = floor((p.x - .85) / .0142);
      c *= mix(1., .12 + step((.252 - p.y) / .09, .35 + .6 * noise(vec2(bar * 7., t * 2.4))) * 1.2, ease() * fine(c, q)); }
    if (p.x > .078 && p.x < .19 && p.y > .295 && p.y < .325) c *= mix(1., .5 + 1.6 * step(.5, hash2(vec2(floor((p.x - .08) / .0089), floor(t * 3.) + floor(p.y / .0103)))), ease() * fine(c, q));
    if (p.x < .2) c = twinkle(c, q, fine(c, q), .7);
    vec2 a = orbit(q, vec2(.525, .1255), vec2(.332, .1085), -.4974, t * .13 + .2, 9., .0022) + orbit(q, vec2(.525, .1255), vec2(.332, .1085), -.4974, t * .13 + .7, 9., .0022);
    vec2 b = orbit(q, vec2(.503, .108), vec2(.2686, .2076), 0., t * .1 + .55, 9., .0022);
    c += ease() * smoothstep(.22, .6, c.r) * ((a.x + b.x) * vec3(1., .85, 1.) + (a.y + b.y) * vec3(.95, .2, .95) * .8);
    return c * (1. + ease() * (.3 * sin(t * 1.3) * glow(p, vec2(.65, .285), .06) + .3 * sin(t * 1.3 + 2.) * glow(p, vec2(.238, .08), .035) + .2 * sin(t * .8) * glow(p, vec2(.6, .33), .2)));`,

  // a machine dial wired to a circuit
  faq: `vec2 m = vec2(.1945, .254), d = p - m; float r = length(d);
    vec2 q = p; if (r < .05) q = m + turn(-t * .9 * smoothstep(.05, .045, r)) * d; else q = ringTurn(p, m, .084, .285, .11 * sin(t * .4));
    vec3 c = at(q);
    float a = atan(d.y, d.x) / TAU, right = smoothstep(-.02, .06, d.x), band = floor(p.y * 52.);
    float wires = comet(t * (.22 + .16 * hash(band)) + hash(band + 3.) - r * 2.2, 8.) * right;
    float dial = comet(a + t * .12, 5.) + comet(a + t * .12 + .5, 5.);
    c += c * ease() * fine(c, q) * (wires * 2.4 + dial * (1. - right * .7) * 1.8) * smoothstep(.3, .27, r);
    c += vec3(.1, .55, 1.) * ease() * .3 * (.5 + .5 * sin(t * 1.5)) * glow(p, vec2(.413, .232), .045);
    return c;`,

  // the earth from orbit, with connections flying between cities
  industries: `vec2 q = ball(p, vec2(.5, .542), .332, .16 * sin(t * .28), .9); vec3 c = at(q); c = twinkle(c, q, fine(c, q) * step(length(p - vec2(.5, .542)), .9) * smoothstep(.31, .345, length(p - vec2(.5, .542))), .6);
    vec2 h = orbit(p, vec2(.498, .646), vec2(.472), 0., t * .06 + .5, 14., .0028) + orbit(p, vec2(.498, .646), vec2(.472), 0., t * .06, 14., .0028);
    c += ease() * vec3(.45, .8, 1.) * (h.x + h.y * .45);
    float f = flight(p, vec2(.0932, .4364), vec2(.2619, .0636), vec2(.3432, .261), t * .21)
      + flight(p, vec2(.3686, .2305), vec2(.5763, -.0508), vec2(.7839, .3805), t * .17 + .4)
      + flight(p, vec2(.8856, .4364), vec2(.8076, .1271), vec2(.5881, .2483), t * .2 + .7)
      + flight(p, vec2(.4127, .3025), vec2(.5339, .161), vec2(.6542, .4364), t * .19 + .2);
    return c + ease() * vec3(.75, .95, 1.) * min(f, 1.4);`,

  // a cloth of points, seen up close, moving like water
  'product-detail': `float k = ease() * mix(.004, .0095, smoothstep(.05, .45, p.y));
    vec2 q = p + k * vec2(cos(p.y * 11. + t * .6), sin(p.x * 15. - t * .9) + .5 * sin(p.x * 27. + t * .7));
    vec3 c = at(q); c = twinkle(c, q, fine(c, q), .4);
    c += c * ease() * lit(c, .35, .9) * comet(t * .12 - (p.x + p.y * .5) * .75, 6.) * .85;
    return c * (1. + ease() * .16 * sin(t * .8) * glow(p, vec2(.07, .17), .2));`,

  // our planet, with two rings of light climbing past it
  products: `vec2 q = ball(p, vec2(.81, .44), .37, .13 * sin(t * .32), .88); vec3 c = at(q); float f = fine(c, q), pink = smoothstep(.12, .5, c.r - c.g); c = twinkle(c, q, f * (1. - pink), .5);
    float up = dot(p, vec2(.777, -.63));
    c += ease() * pink * (vec3(1., .55, .95) * comet(t * .22 - up * 1.1, 7.) * 1.1 + vec3(1., .4, .9) * comet(t * .15 - up * 1.1 + .5, 7.) * .7);
    float d = length(p - vec2(.645, .27));
    c += c * ease() * smoothstep(.5, .57, p.x) * f * comet(t * .2 - d * 2.2, 5.) * 1.5;
    return c * (1. + ease() * (.35 * sin(t * 1.6) * glow(p, vec2(.788, .102), .025) + .25 * sin(t * 1.2 + 1.) * glow(p, vec2(.62, .215), .06)));`,

  // a ball of dots turning under a rising sun
  'service-detail': `vec2 q = ball(p, vec2(.2, .325), .303, .3 * sin(t * .3), 2.); vec3 c = at(q); float f = fine(c, q); c = twinkle(c, q, f, .4);
    c += c * ease() * f * comet(t * .15 - length(p - vec2(.441, .136)) * 1.6, 6.) * 1.8;
    vec2 d = p - vec2(.441, .136); float r = length(d), a = atan(d.y, d.x);
    float rays = pow(.5 + .5 * sin(a * 7. + t * .35), 6.) + pow(.5 + .5 * sin(a * 5. - t * .27), 8.);
    c += ease() * vec3(.55, .4, 1.) * rays * exp(-r * 17.) * .55;
    return c * (1. + ease() * .25 * sin(t * 1.1) * glow(p, vec2(.441, .136), .09));`,

  // a planet turning inside a shell of satellites that turns the other way
  services: `float r = length(p - vec2(.676, .335)), yaw = .3 * sin(t * .3);
    vec2 q = ball(p, vec2(.657, .322), .213, yaw, .88); vec2 s = ringTurn(p, vec2(.676, .335), .212, .285, -.16 * sin(t * .26));
    if (length(p - vec2(.657, .322)) > .213) q = s;
    vec3 c = at(q); float f = fine(c, q); c = twinkle(c, q, f * step(.213, length(p - vec2(.657, .322))), .75);
    float a = atan(p.y - .335, p.x - .676) / TAU;
    c += c * ease() * f * smoothstep(.21, .23, r) * smoothstep(.3, .28, r) * (comet(t * .1 - a, 7.) + comet(t * .1 - a + .5, 7.)) * 1.8;
    return c * (1. + ease() * .2 * sin(t * .8) * glow(p, vec2(.5, .19), .16));`,

  // an atom: electrons on their three orbits, rays turning round the core
  'tech-detail': `vec2 m = vec2(.716, .25); vec3 c = at(p); c = twinkle(c, p, fine(c, p) * smoothstep(.15, .25, length(p - m)), .6);
    vec2 o = orbit(p, m, vec2(.2627, .0495), .62, t * .24 + .5, 8., .002) + orbit(p, m, vec2(.2559, .0517), -.5, t * .2 + .1, 8., .0018) + orbit(p, m, vec2(.2559, .0405), -1.302, t * .27 + .75, 8., .0018);
    c += ease() * (o.x * vec3(.9, .98, 1.) + o.y * vec3(.1, .55, 1.) * .7);
    vec2 d = p - m; float r = length(d), a = atan(d.y, d.x);
    float rays = pow(.5 + .5 * sin(a * 9. + t * .5), 9.) + pow(.5 + .5 * sin(a * 7. - t * .38 + 1.), 11.) + .6 * pow(.5 + .5 * sin(a * 13. + t * .3), 14.);
    c += ease() * vec3(.12, .55, 1.) * rays * exp(-r * 15.) * .6;
    c += ease() * vec3(.6, .85, 1.) * (.12 + .12 * sin(t * 1.7)) * glow(p, m, .055);
    return c * (1. + ease() * .8 * comet(t * .14 + p.x, 5.) * step(p.x, .37));`,

  // a chip sending data down every track
  technologies: `vec2 m = vec2(.6525, .193), d = p - m; float out_ = abs(d.x) + 2. * abs(d.y);
    vec3 c = at(p); float f = fine(c, p);
    float lane = floor((d.y - sign(d.x) * d.x * .5) * 46.) + (d.x > 0. ? 90. : 0.) + (d.y > 0. ? 300. : 0.);
    float run = comet(t * (.16 + .14 * hash(lane)) + hash(lane + 5.) - out_ * 1.25, 10.), away = smoothstep(.17, .22, abs(d.x) + 1.9 * abs(d.y - .025));
    c = twinkle(c, p, f * away, .45);
    c += ease() * away * f * run * vec3(.35, 1., 1.) * 1.5;
    float col = floor(p.x * 130.), h = hash(col), y = fract(t * (.1 + .1 * h) + h * 7.);
    if (h > .6 && abs(d.x) < .2) { float x = (p.x * 130. - col - .5), top = m.y + .03 - y * .2;
      c += ease() * vec3(.3, 1., 1.) * exp(-x * x * 26.) * smoothstep(top + .035, top, p.y) * step(top, p.y) * sin(y * 3.14) * .7 * step(p.y, m.y + .03 + abs(d.x) * .5); }
    return c + ease() * vec3(.1, .9, .85) * (.10 + .10 * sin(t * 1.6)) * smoothstep(.055, .03, abs(d.x) + 2. * abs(d.y));`,

  // the earth in a ring of instruments
  'blog-post': `vec2 m = vec2(.6705, .309); float r = length(p - m);
    vec2 q = r < .2 ? ball(p, m, .2, .34 * sin(t * .3), .9) : ringTurn(p, m, .203, .3, -.3 * sin(t * .24));
    vec3 c = at(q); float a = atan(p.y - m.y, p.x - m.x) / TAU;
    c += c * ease() * fine(c, q) * smoothstep(.198, .206, r) * smoothstep(.3, .28, r) * (comet(t * .14 - a, 5.) + comet(t * .14 - a + .5, 5.)) * 1.6;
    c += ease() * vec3(.2, .75, 1.) * orbit(p, m, vec2(.2015), 0., t * .16, 6., .0016).x * .9;
    return c * (1. + ease() * .3 * sin(t * 1.) * glow(p, vec2(.87, .25), .07));`,
}

export const shaderFor = (pic) => scenes[pic] && `${tools}
vec3 scene(vec2 p) { ${scenes[pic]} }
void main() { vec2 s = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size; 
// The pictures are lit from the dark; here light and dark change places and every colour stays, so they read on a pale page.
vec3 c = clamp(scene(view.xy + s * view.zw), 0., 1.); c = clamp(1. + c - 2. * dot(c, vec3(.213, .715, .072)), 0., 1.);
gl_FragColor = vec4(mix(vec3(.914, .933, 1.), mix(vec3(.3, .38, .86), vec3(1.), c), .8), 1.); }`

// How the picture sits in the header; the same numbers as its background in pages.css.
export function placing(pic, nearer, w, h, tall) {
  const wide = pic === 'technologies' || pic === 'products' ? Math.max(w * (nearer ? 1.2 : 1.28), 1150) : Math.max(w, h / tall)
  const x = pic === 'technologies' || pic === 'products' ? 0 : 0.5
  const y = pic === 'technologies' || pic === 'products' ? 0.45 : pic === 'industries' || pic === 'contact' ? 0 : 0.5
  return [((wide - w) * x) / wide, ((wide * tall - h) * y) / wide, w / wide, h / wide]
}
