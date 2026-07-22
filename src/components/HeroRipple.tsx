"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uTexture;
  uniform vec2 uMouse;
  uniform float uTime;
  uniform float uHoverState;
  
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    
    // Calculate distance from current pixel to mouse
    float dist = distance(uv, uMouse);
    
    // Create ripple effect using sine wave
    float ripple = sin(dist * 20.0 - uTime * 5.0) * 0.05 * uHoverState;
    
    // Attenuate ripple based on distance so it fades out
    ripple *= exp(-dist * 5.0);
    
    // Displace UVs
    uv += ripple;
    
    // Sample texture with displaced UVs
    vec4 color = texture2D(uTexture, uv);
    
    gl_FragColor = color;
  }
`;

export default function HeroRipple() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    let w = containerRef.current.clientWidth;
    let h = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    camera.position.z = 1; // Fix near clipping plane issue

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(w, h);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);

    // Load Image
    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin("anonymous"); // Fix CORS issue preventing image load
    const texture = textureLoader.load("https://picsum.photos/id/1015/2800/1600");
    
    // Calculate proper cover aspect ratio logic if needed, but for simplicity we rely on uv mapping
    // We can just use the aspect ratio uniform
    
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTexture: { value: texture },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uTime: { value: 0 },
        uHoverState: { value: 0 }, // 0 = no ripple, 1 = max ripple
      }
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Mouse Interaction
    let targetHover = 0;
    const targetMouse = new THREE.Vector2(0.5, 0.5);

    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = e.clientX / window.innerWidth;
      targetMouse.y = 1.0 - (e.clientY / window.innerHeight);
      targetHover = 1.0; // Always active when mouse is moving
    };

    const onMouseLeave = () => { 
      targetHover = 0.0; 
    };

    window.addEventListener("mousemove", onMouseMove);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    // Handle Resize
    const onResize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Animation Loop
    let animationId: number;
    const startTime = performance.now();

    const tick = () => {
      const elapsedTime = (performance.now() - startTime) / 1000;
      
      // Update uniforms
      material.uniforms.uTime.value = elapsedTime;
      
      // Lerp mouse and hover states for smoothness
      material.uniforms.uHoverState.value += (targetHover - material.uniforms.uHoverState.value) * 0.1;
      material.uniforms.uMouse.value.lerp(targetMouse, 0.1);
      
      renderer.render(scene, camera);
      animationId = requestAnimationFrame(tick);
    };
    
    tick();

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full z-0 overflow-hidden"
    />
  );
}
