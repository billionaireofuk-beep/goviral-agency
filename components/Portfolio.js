'use client';

import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useState } from 'react';
import Image from 'next/image';
import * as THREE from 'three';

function PortfolioScene({ color }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.005;
      meshRef.current.rotation.y += 0.008;
      if (hovered) {
        meshRef.current.scale.setScalar(THREE.MathUtils.lerp(meshRef.current.scale.x, 1.2, 0.1));
      } else {
        meshRef.current.scale.setScalar(THREE.MathUtils.lerp(meshRef.current.scale.x, 1, 0.1));
      }
    }
  });

  return (
    <mesh
      ref={meshRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={[1.5, 1, 0.1]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.9}
        emissive={color}
        emissiveIntensity={hovered ? 0.5 : 0.2}
      />
    </mesh>
  );
}

function PortfolioImage({ imageSrc, color, title }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="h-56 relative overflow-hidden bg-dark-700 group">
      {!imageError && imageSrc ? (
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          onError={() => setImageError(true)}
        />
      ) : (
        <Canvas camera={{ position: [0, 0, 2.5] }}>
          <ambientLight intensity={0.8} />
          <pointLight position={[2, 2, 2]} intensity={1} />
          <PortfolioScene color={color} />
        </Canvas>
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-80" />

      {/* Category badge */}
      <div className="absolute top-4 left-4">
        <span
          className="px-3 py-1 rounded-full text-xs font-medium text-white"
          style={{ background: `${color}40`, border: `1px solid ${color}60` }}
        >
          {color === '#8b5cf6' ? 'Branding' : color === '#06b6d4' ? 'Development' : color === '#ec4899' ? 'Social Media' : color === '#f59e0b' ? 'Video' : color === '#10b981' ? 'UI/UX' : 'Marketing'}
        </span>
      </div>

      {/* Hover shine effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
    </div>
  );
}

const portfolioItems = [
  {
    title: 'Brand Identity Design',
    description: 'Complete brand overhaul including logo, color palette, and brand guidelines.',
    category: 'Branding',
    color: '#8b5cf6',
    tags: ['Logo Design', 'Brand Strategy', 'Guidelines'],
    image: '/images/portfolio/project-1.jpg',
  },
  {
    title: 'E-Commerce Platform',
    description: 'Modern e-commerce website with seamless user experience and secure payments.',
    category: 'Web Development',
    color: '#06b6d4',
    tags: ['React', 'Node.js', 'Stripe'],
    image: '/images/portfolio/project-2.jpg',
  },
  {
    title: 'Social Media Campaign',
    description: 'Viral TikTok and Instagram campaign that reached 10M+ views.',
    category: 'Social Media',
    color: '#ec4899',
    tags: ['TikTok', 'Instagram', 'Content'],
    image: '/images/portfolio/project-3.jpg',
  },
  {
    title: 'Product Video Series',
    description: 'Engaging product videos showcasing features and benefits.',
    category: 'Video Production',
    color: '#f59e0b',
    tags: ['Editing', 'Motion Graphics', 'Sound Design'],
    image: '/images/portfolio/project-4.jpg',
  },
  {
    title: 'Mobile App UI/UX',
    description: 'Sleek and intuitive mobile app interface design.',
    category: 'UI/UX Design',
    color: '#10b981',
    tags: ['Figma', 'Prototyping', 'Mobile'],
    image: '/images/portfolio/project-5.jpg',
  },
  {
    title: 'Facebook Ad Campaign',
    description: 'High-converting Facebook advertising strategy for a tech startup.',
    category: 'Digital Marketing',
    color: '#3b82f6',
    tags: ['Ads', 'Analytics', 'ROI'],
    image: '/images/portfolio/project-6.jpg',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-900/50" />
      <div className="absolute inset-0 grid-bg opacity-50" />

      {/* Decorative elements */}
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-pink-500/10 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="text-purple-400 text-sm font-medium tracking-widest uppercase mb-4 block"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Our Work
          </motion.span>
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Recent{' '}
            <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.p
            className="text-gray-400 max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Explore our portfolio of successful projects and see how we helped brands achieve their goals.
          </motion.p>
        </motion.div>

        {/* Portfolio grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.title}
              className="relative group"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              {/* Card */}
              <div className="glass rounded-2xl overflow-hidden card-hover h-full">
                <PortfolioImage imageSrc={item.image} color={item.color} title={item.title} />

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">{item.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-dark-600 rounded text-xs text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View more button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <button className="btn-secondary inline-flex items-center gap-2">
            View All Projects
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
