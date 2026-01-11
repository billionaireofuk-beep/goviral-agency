'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef, useState } from 'react';

function TeamCard3D({ children, className = '' }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['15deg', '-15deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-15deg', '15deg']);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`relative preserve-3d ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {children}
      <div
        className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl -z-10"
        style={{ transform: 'translateZ(-50px)' }}
      />
    </motion.div>
  );
}

// Team member image component
function TeamMemberImage({ name, imageSrc, color }) {
  const [imageError, setImageError] = useState(false);

  const fallbackInitial = name.split(' ').map(n => n[0]).join('');

  return (
    <div className="w-full h-64 relative overflow-hidden rounded-t-2xl bg-dark-600">
      {!imageError && imageSrc ? (
        <Image
          src={imageSrc}
          alt={name}
          fill
          className="object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <div
            className="w-32 h-32 rounded-full flex items-center justify-center text-3xl font-bold text-white"
            style={{
              background: `linear-gradient(135deg, ${color}, ${color}88)`,
              boxShadow: `0 0 40px ${color}40`,
            }}
          >
            {fallbackInitial}
          </div>
        </div>
      )}
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
    </div>
  );
}

const teamMembers = [
  {
    name: 'Shaheer',
    role: 'Team Lead & Founder',
    description: 'Visionary leader with 8+ years of experience in digital marketing and brand strategy.',
    color: '#8b5cf6',
    featured: true,
    image: '/images/team/shaheer.jpg',
  },
  {
    name: 'Muneeb',
    role: 'Strategic Partner',
    description: 'Business strategist helping brands scale and reach their full potential in digital spaces.',
    color: '#ec4899',
    featured: true,
    image: '/images/team/muneeb.jpg',
  },
  {
    name: 'Alex Chen',
    role: 'Lead Designer',
    description: 'Award-winning designer specializing in brand identity and visual storytelling.',
    color: '#06b6d4',
    featured: false,
    image: '/images/team/alex-chen.jpg',
  },
  {
    name: 'Sarah Johnson',
    role: 'Senior Developer',
    description: 'Full-stack developer with expertise in modern web technologies and interactive experiences.',
    color: '#f59e0b',
    featured: false,
    image: '/images/team/sarah-johnson.jpg',
  },
  {
    name: 'Mike Williams',
    role: 'Video Editor',
    description: 'Creative editor transforming raw footage into compelling visual narratives.',
    color: '#10b981',
    featured: false,
    image: '/images/team/mike-williams.jpg',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-900/50" />
      <div className="absolute inset-0 grid-bg opacity-50" />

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
            Our Team
          </motion.span>
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Meet the{' '}
            <span className="gradient-text">Creative Minds</span>
          </motion.h2>
          <motion.p
            className="text-gray-400 max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            A passionate team of digital experts dedicated to making your brand stand out in the digital landscape.
          </motion.p>
        </motion.div>

        {/* Featured team members */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {teamMembers.filter(m => m.featured).map((member, index) => (
            <TeamCard3D key={member.name} className="card-hover">
              <div className="glass rounded-2xl overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5">
                    <TeamMemberImage name={member.name} imageSrc={member.image} color={member.color} />
                  </div>
                  <div className="p-8 md:w-3/5 flex flex-col justify-center">
                    <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                    <p className="text-purple-400 font-medium mb-4">{member.role}</p>
                    <p className="text-gray-400">{member.description}</p>
                    <div className="mt-6 flex gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ background: `${member.color}20` }}
                      >
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ background: member.color }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TeamCard3D>
          ))}
        </div>

        {/* Additional team members */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamMembers.filter(m => !m.featured).map((member, index) => (
            <TeamCard3D key={member.name} className="card-hover">
              <div className="glass rounded-2xl overflow-hidden h-full">
                <TeamMemberImage name={member.name} imageSrc={member.image} color={member.color} />
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-purple-400 text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-gray-400 text-sm">{member.description}</p>
                </div>
              </div>
            </TeamCard3D>
          ))}
        </div>
      </div>
    </section>
  );
}
