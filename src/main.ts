import * as THREE from 'three';
import { Heartbeat } from './game/heartbeat';
import { playThump, unlockAudio } from './fx/thump';

const BPM = 70;

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050505);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 6);

scene.add(new THREE.AmbientLight(0xffffff, 0.25));
const key = new THREE.DirectionalLight(0xffffff, 2);
key.position.set(2, 3, 4);
scene.add(key);

const heartMat = new THREE.MeshStandardMaterial({ color: 0xc8102e, roughness: 0.45, emissive: 0xff1a1a, emissiveIntensity: 0 });
const heart = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), heartMat);
heart.rotation.set(0.5, 0.6, 0);
scene.add(heart);

const heartbeat = new Heartbeat(BPM);
heartbeat.onBeat = playThump;

window.addEventListener('pointerdown', unlockAudio);

function resize(): void {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  // Keep the cube framed the same in portrait and landscape.
  camera.position.z = camera.aspect < 1 ? 4.5 / camera.aspect : 6;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), 0.1);
  heartbeat.update(dt);

  const p = heartbeat.pulse;
  heart.scale.setScalar(1 + p * 0.22);
  heartMat.emissiveIntensity = p * 0.6;
  heart.rotation.y += dt * 0.3;

  renderer.render(scene, camera);
});
