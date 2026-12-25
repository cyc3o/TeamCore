import { CustomBlending, Curve, OneFactor, OneMinusSrcAlphaFactor, ShaderMaterial, TubeGeometry, Vector3 } from 'three'

// The glass, metal and light shared by the 3D pictures (chainScene.js, techScenes.js).

export const vertex = `varying vec3 n, v; varying vec3 o;
void main() { o = position; n = normalMatrix * normal; vec4 p = modelViewMatrix * vec4(position, 1.); v = -p.xyz; gl_Position = projectionMatrix * p; }`
// A small photo studio in a formula: a big light above, a tall one at the left, a violet one low at the right.
const studio = `varying vec3 n, v; varying vec3 o; uniform float glow, bad, dim;
vec3 studio(vec3 r) {
  vec3 c = mix(vec3(.3,.36,.66), vec3(.62,.72,.98), r.y * .5 + .5);
  c += vec3(.92,.96,1.) * smoothstep(.62, .82, r.y) * smoothstep(.75, .45, abs(r.x));
  c += vec3(.6,.72,1.) * smoothstep(.3, .1, abs(r.x + .66)) * smoothstep(.75, .3, abs(r.y - .05)) * .9;
  c += vec3(.55,.3,1.) * smoothstep(.5, .95, dot(r, normalize(vec3(.8,-.45,.3)))) * .8;
  return c;
}
vec3 warn(vec3 c) { return mix(c, vec3(dot(c, vec3(.45,.45,.3))) * vec3(1.45,.3,.36), bad); }`
export const glassPaint = `${studio} uniform float back, tall, rich; uniform vec3 low, high;
void main() {
  vec3 N = normalize(n) * (back > .5 ? -1. : 1.), V = normalize(v);
  float f = pow(1. - clamp(dot(N, V), 0., 1.), 2.4);
  vec3 s = studio(reflect(-V, N));
  vec3 tint = mix(low, high, clamp(o.y / tall + .5, 0., 1.));
  vec3 c; float a;
  // Coloured glass on a pale page: it holds back light instead of adding it.
  if (back > .5) { a = .3 + f * .3; c = tint * a * .95 + s * .05; }
  else { a = .16 + f * .5; c = tint * a * .8 + s * a * .34; }
  // rich is for blocks that must stand out as deep, saturated glass; left alone it is 0.
  float more = rich * (back > .5 ? .34 : .1); c += tint * more; a += more;
  c += high * glow * (.1 + f * .3); a += glow * (.12 + f * .2);
  gl_FragColor = vec4(warn(c), a) * dim;
}`
export const solidPaint = `${studio} uniform vec3 paint; uniform float metal, bright;
void main() {
  vec3 N = normalize(n), V = normalize(v), s = studio(reflect(-V, N));
  float d = clamp(dot(N, normalize(vec3(-.35,.8,.55))), 0., 1.), f = pow(1. - clamp(dot(N, V), 0., 1.), 3.);
  vec3 c = mix(paint * (.42 + d * .62) + s * .22, paint * (s * 1.15 + .1) + f * .25, metal);
  c = mix(c, paint * (.86 + d * .2), bright);
  c += mix(paint, vec3(.35,.5,1.), metal) * glow * mix(.35, .75, metal);
  // What is inside stays readable when its block turns red.
  gl_FragColor = vec4(mix(mix(c, c * mix(vec3(1.05,.82,.84), vec3(1.,.93,.94), bright), bad), warn(c), metal), 1.) * dim;
}`
export const mat = (fragmentShader, uniforms, more) => new ShaderMaterial({
  vertexShader: vertex, fragmentShader, uniforms: { glow: { value: 0 }, bad: { value: 0 }, dim: { value: 1 }, rich: { value: 0 }, bright: { value: 0 }, ...uniforms },
  transparent: true, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, ...more,
})

// A chain link: two straight sides and two half circles, one unit long.
export class Oval extends Curve {
  getPoint(u, out = new Vector3()) {
    const r = 0.27, side = 0.46, round = Math.PI * r, all = 2 * (side + round)
    let d = (u % 1) * all
    if (d < side) return out.set(d - side / 2, r, 0)
    if ((d -= side) < round) return out.set(side / 2 + Math.sin(d / r) * r, Math.cos(d / r) * r, 0)
    if ((d -= round) < side) return out.set(side / 2 - d, -r, 0)
    d -= side
    return out.set(-side / 2 - Math.sin(d / r) * r, -Math.cos(d / r) * r, 0)
  }
}
export const oval = (thick, along = 72) => new TubeGeometry(new Oval(), along, thick, 12, true)
