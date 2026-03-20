import * as THREE from 'three';
import { useEffect, useRef } from 'react';

function App() {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      width / height,
      0.1,
      1000
    );
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(width, height);
    renderer.setClearColor(0xffffff);
    mountRef.current.appendChild(renderer.domElement);

    const textureLoader = new THREE.TextureLoader();

    // --- Original textures ---
    const textureFiles = ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg'];
    const textures = textureFiles.map((file) =>
      textureLoader.load(`/textures/${file}`)
    );

    const createTextTexture = (name, seat) => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "black";
      ctx.font = "bold 48px Arial";
      ctx.textAlign = "center";

      ctx.fillText(`Name: ${name}`, canvas.width / 2, 200);
      ctx.fillText(`Seat No: ${seat}`, canvas.width / 2, 260);

      return new THREE.CanvasTexture(canvas);
    };

    // Replace front face (first texture) with Name & Seat Number
    textures[0] = createTextTexture("Ghania Khan", "B23110006031");

    // --- Cube setup ---
    const geometry = new THREE.BoxGeometry(4, 4, 4);
    const material = textures.map(texture => new THREE.MeshBasicMaterial({ map: texture }));

    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    // --- Animate cube ---
    function animate() {
      requestAnimationFrame(animate);
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      renderer.render(scene, camera);
    }
    animate();

    // --- Cleanup ---
    return () => {
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        width: '100vw',
        height: '100vh',
        backgroundColor: 'white'
      }}
    />
  );
}

export default App;