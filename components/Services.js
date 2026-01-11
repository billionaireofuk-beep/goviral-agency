'use client';

import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useState } from 'react';
import Image from 'next/image';
import * as THREE from 'three';

function ServiceIcon({ color, iconType }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
      meshRef.current.rotation.y += 0.01;
    }
  });

  const shapes = {
    cube: <boxGeometry args={[1, 1, 1]} />,
    sphere: <sphereGeometry args={[0.7, 32, 32]} />,
    torus: <torusGeometry args={[0.6, 0.2, 16, 100]} />,
    cone: <coneGeometry args={[0.7, 1.2, 32]} />,
    octahedron: <octahedronGeometry args={[0.8]} />,
    icosahedron: <icosahedronGeometry args={[0.7, 0]} />,
  };

  return (
    <mesh ref={meshRef}>
      {shapes[iconType] || shapes.cube}
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.8}
        emissive={color}
        emissiveIntensity={0.3}
        metalness={0.3}
        roughness={0.4}
      />
    </mesh>
  );
}

function ServiceImage({ imageSrc, color, iconType }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="h-48 mb-6 relative">
      {!imageError && imageSrc ? (
        <Image
          src={imageSrc}
          alt="Service"
          fill
          className="object-cover rounded-xl"
          onError={() => setImageError(true)}
        />
      ) : (
        <Canvas camera={{ position: [0, 0, 2.5] }}>
          <ambientLight intensity={0.6} />
          <pointLight position={[2, 2, 2]} intensity={1} color={color} />
          <pointLight position={[-2, -2, 2]} intensity={0.5} color={color} />
          <ServiceIcon color={color} iconType={iconType} />
        </Canvas>
      )}
      <motion.div
        className="absolute top-0 right-0 w-16 h-16 rounded-full blur-2xl"
        style={{ background: color }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
}

function ServiceCard3D({ service, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="glass rounded-2xl p-8 h-full card-hover cursor-pointer relative overflow-hidden"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        {/* Gradient overlay on hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 transition-opacity duration-300 ${isHovered ? 'opacity-10' : ''}`}
        />

        {/* Image/Icon */}
        <ServiceImage imageSrc={service.image} color={service.color} iconType={service.shape} />

        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
          <p className="text-purple-400 font-medium mb-4">{service.original}</p>
          <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-4 right-4 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
          <motion.svg
            className="w-6 h-6 text-white/40"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            animate={{ x: isHovered ? 5 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </motion.svg>
        </div>
      </motion.div>
    </motion.div>
  );
}

const services = [
  {
    title: 'Visual Magic',
    original: 'Graphic Design',
    description: 'Stunning visuals that capture attention and communicate your brand story effectively through creative design.',
    color: '#8b5cf6',
    gradient: 'from-purple-500 to-pink-500',
    shape: 'cube',
    image: '/images/services/service-1.jpg',
  },
  {
    title: 'Code Wizards',
    original: 'Web Development',
    description: 'Modern, responsive websites built with cutting-edge technologies that deliver exceptional user experiences.',
    color: '#06b6d4',
    gradient: 'from-cyan-500 to-blue-500',
    shape: 'sphere',
    image: '/images/services/service-2.jpg',
  },
  {
    title: 'Frame Masters',
    original: 'Video Editing',
    description: 'Professional video editing that transforms your footage into captivating content for all platforms.',
    color: '#ec4899',
    gradient: 'from-pink-500 to-rose-500',
    shape: 'torus',
    image: '/images/services/service-3.jpg',
  },
  {
    title: 'Viral TikTok',
    original: 'TikTok Marketing',
    description: 'Strategic TikTok campaigns designed to maximize reach and engagement for your target audience.',
    color: '#f59e0b',
    gradient: 'from-amber-500 to-orange-500',
    shape: 'cone',
    image: '/images/services/service-4.jpg',
  },
  {
    title: 'Social Boost',
    original: 'Facebook Marketing',
    description: 'Targeted Facebook advertising and content strategies that drive conversions and build community.',
    color: '#3b82f6',
    gradient: 'from-blue-500 to-indigo-500',
    shape: 'octahedron',
    image: '/images/services/service-5.jpg',
  },
  {
    title: 'Brand Amplify',
    original: 'Social Media Marketing',
    description: 'Comprehensive social media strategies that amplify your brand voice across all digital channels.',
    color: '#10b981',
    gradient: 'from-emerald-500 to-teal-500',
    shape: 'icosahedron',
    image: '/images/services/service-6.jpg',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-800/50" />
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Ambient glow */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-[100px]" />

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
            What We Do
          </motion.span>
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Our{' '}
            <span className="gradient-text">Services</span>
          </motion.h2>
          <motion.p
            className="text-gray-400 max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Comprehensive digital solutions tailored to make your brand go viral and achieve unprecedented growth.
          </motion.p>
        </motion.div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard3D key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
