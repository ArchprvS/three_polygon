const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  50,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);

camera.position.z = 6;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const geometry = new THREE.BoxGeometry(1, 1, 1);
const innerGeometry = new THREE.BoxGeometry(0.85, 0.85, 0.85);
const material = new THREE.MeshBasicMaterial({ color: 0x000000 });
const cube = new THREE.Mesh(geometry, material);

const edges = new THREE.EdgesGeometry(geometry);
const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x00ff00 });
const edgeLines = new THREE.LineSegments(edges, edgeMaterial);

const innerEdges = new THREE.EdgesGeometry(innerGeometry);
const innerEdgeMaterial = new THREE.LineBasicMaterial({ color: 0x00ff00 });
const innerEdgeLines = new THREE.LineSegments(innerEdges, innerEdgeMaterial);

const sphereGeometry = new THREE.SphereGeometry(0.3, 6, 6);
const sphereMaterial = new THREE.MeshBasicMaterial({
  color: 0x00cf00,
  wireframe: true,
});
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);

// scene.add(cube);
scene.add(edgeLines);
scene.add(innerEdgeLines);
scene.add(sphere);

function animate() {
  requestAnimationFrame(animate);

  cube.rotation.y += 0.01;
  cube.rotation.z += 0.01;

  if (camera.position.z < 2) {
    camera.position.z += 0.1;
  }
  if (camera.position.z > 8) {
    camera.position.z -= 0.1;
  }
  edgeLines.rotation.copy(cube.rotation);
  innerEdgeLines.rotation.copy(cube.rotation);
  sphere.rotation.copy(cube.rotation);

  renderer.render(scene, camera);
}

animate();

//Obsługa zmiany rozmiaru okna (opcjonalnie) ---

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});
