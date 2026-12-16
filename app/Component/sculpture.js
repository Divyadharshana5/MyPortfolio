import * as T from "three";

// A continuous fluted tube with five lobes. Studio lights are evaluated in view space.
class Ribbon extends T.Curve {
  getPoint(t, target = new T.Vector3()) {
    const a = t * 2 * Math.PI,
      r = 1.22 + 0.43 * Math.cos(5 * a);
    return target.set(r * Math.cos(a), r * Math.sin(a), 0.46 * Math.sin(5 * a));
  }
}
const vertexShader = `
 varying vec3 n;
 varying vec3 pos;
 void main(){
 n=normalMatrix*normal;
 pos=position;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;
const fragmentShader = `
 varying vec3 n;
 varying vec3 pos;
 void main(){
 vec3 N=normalize(n);
 vec3 R=reflect(vec3(0.,0.,-1.),N);
 float v=R.y+.28*R.x+.22*sin(R.x*4.+R.z*2.);
 float band=abs(v+.28);
 vec3 c=mix(vec3(.64,.075,.31),vec3(1.,.62,.76),smoothstep(-.55,.65,v));
 c=mix(c,vec3(.98,.8,.95),smoothstep(.1,.85,R.z)*.85);
 c=mix(c,vec3(.34,.025,.19),.82*(1.-smoothstep(.01,.22,band)));
 c=mix(c,vec3(1.,.85,.78),.91*smoothstep(.52,.94,-v));
 c=mix(c,vec3(.72,.53,.98),smoothstep(.24,.97,-R.x)*.78);
 c+=vec3(.5,.46,.43)*(1.-smoothstep(.02,.24,abs(v-.56)));
 c+=vec3(.52,.55,.61)*(1.-smoothstep(.01,.12,abs(v+.53)));
 c+=.75*pow(max(0.,dot(R,normalize(vec3(.75,.2,.45)))),16.);
 c+=.48*pow(1.-abs(N.z),3.);
 c*=.72+.28*smoothstep(-.48,.6,pos.z);
 gl_FragColor=vec4(c,1.);
 }`;
export function mount(canvas, state) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-2.65, 2.65, 2.65, -2.65, 0.1, 30);
  camera.position.z = 8;
  const material = new T.ShaderMaterial({ vertexShader, fragmentShader });
  const tube = new T.TubeGeometry(new Ribbon(), 480, 0.49, 96, true);
  const mesh = new T.Mesh(tube, material);
  scene.add(mesh);
  const bead = new T.SphereGeometry(1, 48, 32);
  const satellites = [
    [-1.97, 1.42, 0.18],
    [1.98, -1.26, 0.27],
    [1.65, 1.84, 0.09],
    [-2.12, -1, 0.085],
  ].map(([x, y, r]) => {
    const ball = new T.Mesh(bead, material);
    ball.userData.origin = x;
    ball.scale.setScalar(r);
    ball.position.set(x, y, 1);
    scene.add(ball);
    return ball;
  });
  let previousX,
    previousY,
    dirty = true;
  const entrance = state.paused ? 0 : 1.4;
  let time = 0,
    last = 0,
    frame,
    visible = false;
  function draw(now) {
    if (!visible) return;
    frame = requestAnimationFrame(draw);
    if (now - last < 24) return;
    if (
      !dirty &&
      (state.paused || state.drag) &&
      previousX === state.x &&
      previousY === state.y
    )
      return;
    previousX = state.x;
    previousY = state.y;
    dirty = false;
    if (!state.paused && !state.drag) time += Math.min(now - last, 60) / 1000;
    last = now;
    mesh.rotation.set(
      0.32 + state.x + 0.25 * Math.sin(time * 0.56),
      -0.28 + state.y + 0.37 * Math.sin(time * 0.4),
      0.34 + entrance * Math.exp(-time * 2.2) + time * 0.23,
    );
    satellites.forEach(
      (ball, i) =>
        (ball.position.x =
          ball.userData.origin + 0.16 * Math.sin(time * 1.5 + i)),
    );
    renderer.render(scene, camera);
    if (!canvas.dataset.ready) canvas.dataset.ready = "true";
  }
  const resize = new ResizeObserver(() => {
    const width = Math.min(1400, canvas.clientWidth * devicePixelRatio);
    renderer.setSize(width, width, false);
    dirty = true;
  });
  resize.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    cancelAnimationFrame(frame);
    if (visible) frame = requestAnimationFrame(draw);
  });
  observer.observe(canvas);
  return () => {
    delete canvas.dataset.ready;
    cancelAnimationFrame(frame);
    observer.disconnect();
    resize.disconnect();
    tube.dispose();
    bead.dispose();
    material.dispose();
    renderer.dispose();
  };
}
