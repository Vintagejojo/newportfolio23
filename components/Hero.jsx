'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import * as THREE from 'three';

function HeroParticles() {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      el.clientWidth / el.clientHeight,
      0.1,
      1000,
    );
    camera.position.z = 100;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const count = 220;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 180;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0x6366f1,
      size: 0.5,
      transparent: true,
      opacity: 0.45,
    });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    let baseRotY = 0;
    let mouseOffsetX = 0;
    let mouseOffsetY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.4;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.15;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleResize = () => {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      baseRotY += 0.0003;
      mouseOffsetX += (targetMouseX - mouseOffsetX) * 0.04;
      mouseOffsetY += (targetMouseY - mouseOffsetY) * 0.04;
      points.rotation.y = baseRotY + mouseOffsetX;
      points.rotation.x = mouseOffsetY;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (el.contains(renderer.domElement)) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}

const container = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const item = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-14 overflow-hidden"
    >
      <HeroParticles />

      <div className="relative z-10 max-w-content mx-auto px-6 py-24 w-full">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-12 md:gap-20">

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="shrink-0"
          >
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <Image
                src="/jopic.jpg"
                alt="Jordan Roland"
                width={256}
                height={256}
                className="rounded-full object-cover object-top w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64"
                priority
              />
              {/* Spinning dashed ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[-10px] rounded-full border border-dashed border-accent/50"
              />
              {/* Static outer ring */}
              <div className="absolute inset-[-20px] rounded-full border border-border" />
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            variants={container}
            initial="initial"
            animate="animate"
            className="flex flex-col text-center md:text-left"
          >
            <motion.p
              variants={item}
              className="font-mono text-xs text-text-muted uppercase tracking-widest mb-6"
            >
              Available for opportunities
            </motion.p>

            <motion.h1
              variants={item}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary tracking-tight leading-none mb-5"
            >
              Jordan Roland
              <span className="cursor-blink" aria-hidden="true" />
            </motion.h1>

            <motion.p
              variants={item}
              className="font-mono text-sm text-code mb-7 leading-relaxed"
            >
              Full-Stack Engineer · USAF Veteran
            </motion.p>

            <motion.p
              variants={item}
              className="text-lg text-text-secondary leading-relaxed mb-10 max-w-lg mx-auto md:mx-0"
            >
              Full-stack JavaScript engineer with 4+ years of production
              experience building and deploying web systems, from
              disaster-response platforms to sales intelligence tools.
            </motion.p>

            <motion.div
              variants={item}
              className="flex flex-wrap gap-4 justify-center md:justify-start"
            >
              <a
                href="#projects"
                className="px-6 py-3 bg-accent text-white font-mono text-sm hover:bg-accent-light transition-colors"
              >
                View Projects ↓
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-border text-text-secondary font-mono text-sm hover:border-text-secondary hover:text-text-primary transition-colors"
              >
                Download Resume
              </a>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
