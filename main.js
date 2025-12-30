import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { supabase } from './supabaseClient.js';

console.log('Supabase client initialized:', supabase);

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x222222); // Dark grey studio background

// Camera
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(5, 3, 5);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 0, 0);

// Lighting (Studio Setup)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.3); // General ambiance
scene.add(ambientLight);

// Key Light (Warm, bright, creates shadows)
const keyLight = new THREE.SpotLight(0xffeeba, 20);
keyLight.position.set(5, 8, 5);
keyLight.castShadow = true;
keyLight.shadow.mapSize.width = 2048;
keyLight.shadow.mapSize.height = 2048;
scene.add(keyLight);

// Fill Light (Cool, softer, fills shadows)
const fillLight = new THREE.PointLight(0xc2e2ff, 5);
fillLight.position.set(-5, 3, 5);
scene.add(fillLight);

// Rim Light (Bright, highlights edges)
const rimLight = new THREE.SpotLight(0xffffff, 10);
rimLight.position.set(0, 5, -8);
scene.add(rimLight);

// Floor
const floorGeometry = new THREE.PlaneGeometry(20, 20);
const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x222222,
    roughness: 0.8,
    metalness: 0.1
});
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -1; // Sit the cube slightly above or on floor
floor.receiveShadow = true;
scene.add(floor);

// Load GLB
const loader = new GLTFLoader();
loader.load(
    'gold_cube.glb',
    function (gltf) {
        const model = gltf.scene;

        // Center the model
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());

        model.position.x += (model.position.x - center.x);
        model.position.y += (model.position.y - center.y); // Reset y to 0 relative
        model.position.z += (model.position.z - center.z);

        model.traverse((node) => {
            if (node.isMesh) {
                node.castShadow = true;
                node.receiveShadow = true;
                // Ensure gold material properties if lost (though GLB should keep them)
                if (node.material) {
                    node.material.envMapIntensity = 1.0;
                }
            }
        });

        scene.add(model);
        console.log('Model loaded');
    },
    function (xhr) {
        console.log((xhr.loaded / xhr.total * 100) + '% loaded');
    },
    function (error) {
        console.error('An error happened', error);
    }
);

// Window resize handling
window.addEventListener('resize', onWindowResize, false);
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Animation Loop
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}

animate();
