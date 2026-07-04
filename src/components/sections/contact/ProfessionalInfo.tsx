'use client'

import { motion, Variants } from 'framer-motion'
import {
  Mail,
  MapPin,
  Briefcase,
  Clock,
  Code,
  ExternalLink,
  Download,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
}

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: smoothEase,
    },
  },
}

const infoItems = [
  {
    icon: Mail,
    label: 'Email',
    value: 'sanjivaniramtekkar@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Nagpur, Maharashtra, India',
  },
  {
    icon: Briefcase,
    label: 'Role',
    value: 'Full Stack Developer',
  },
  {
    icon: Clock,
    label: 'Availability',
    value: 'Open to Full-Time Opportunities',
  },
]

const skills = ['React.js', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB']

const links = [
  {
    icon: FaGithub,
    label: 'GitHub',
    url: 'https://github.com/sanjivani-pro',
  },
  {
    icon: FaLinkedinIn,
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/sanjivani-ramtekkar-466591271/',
  },
  {
    icon: Download,
    label: 'Resume',
    url: '#',
  },
]

export default function ProfessionalInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.8,
        ease: smoothEase,
      }}
      viewport={{ once: true, amount: 0.2 }}
      className="rounded-[28px] md:rounded-[34px] border border-white/10 bg-white/5 backdrop-blur-xl p-5 md:p-8 h-full"
    >
      {/* HEADER */}
      <div className="mb-5 md:mb-6">
        <h3 className="text-xl md:text-2xl font-semibold mb-1">
          Professional Information
        </h3>

        <p className="text-xs md:text-sm text-white/40">
          Let's build something amazing together.
        </p>
      </div>

      {/* INFO ITEMS */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="space-y-3 md:space-y-4 mb-5 md:mb-6"
      >
        {infoItems.map((item, i) => {
          const Icon = item.icon

          return (
            <motion.div
              key={i}
              variants={itemVariants}
              className="rounded-2xl border border-white/10 bg-black/20 p-4 flex items-center gap-4"
            >
              <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Icon size={16} className="text-white/60" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-white/40 uppercase tracking-wider mb-0.5">
                  {item.label}
                </p>
                <p className="text-sm font-medium truncate">
                  {item.value}
                </p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* PRIMARY SKILLS */}
      <div className="mb-5 md:mb-6">
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex items-center gap-2 mb-3"
        >
          <Code size={14} className="text-white/50" />
          <p className="text-xs text-white/50 uppercase tracking-wider">
            Primary Skills
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-wrap gap-2"
        >
          {skills.map((skill, i) => (
            <motion.span
              key={i}
              variants={itemVariants}
              className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-xs text-white/70"
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* LINKS */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="space-y-3"
      >
        {links.map((item, i) => {
          const Icon = item.icon

          return (
            <motion.a
              key={i}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.12 },
              }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/20 p-4 flex items-center justify-between"
            >
              <div className="absolute inset-0 bg-white/[0.04] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700 ease-out" />

              <div className="relative z-10 flex items-center gap-3">
                <Icon size={18} />

                <p className="text-sm font-medium">{item.label}</p>
              </div>

              <div className="relative z-10 opacity-0 group-hover:opacity-100 transition">
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center">
                  <ExternalLink size={14} />
                </div>
              </div>
            </motion.a>
          )
        })}
      </motion.div>
    </motion.div>
  )
}
