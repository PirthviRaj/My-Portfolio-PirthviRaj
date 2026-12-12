import React, { useState } from 'react'
import theme_pattern from '../../assets/theme_pattern.svg'
import { motion } from 'framer-motion'
import { HiOutlineBuildingOffice2, HiOutlineSparkles } from 'react-icons/hi2'

const About = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      id="about"
      className="flex flex-col items-center justify-center max-w-6xl mx-auto my-32 px-5 gap-20"
    >

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative flex items-center justify-center"
      >
        <h1 className="text-5xl md:text-6xl font-semibold px-6">About Me</h1>
        <img
          src={theme_pattern}
          alt=""
          className="absolute -z-10 bottom-0 right-[27vw] w-24 md:w-40 md:left-[10vw]"
        />
      </motion.div>

      {/* Section */}
      <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center">

        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-sm mx-auto md:max-w-none md:mx-0 md:w-1/3 h-72 sm:h-80 md:h-[450px] overflow-hidden rounded-2xl relative group perspective-1000"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className="w-full h-full transition-transform duration-200 ease-out shadow-2xl rounded-2xl overflow-hidden bg-[#1f1f1f] border-2 border-[#b415ff]/20"
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            <img
              src="/dp.JPG"  // <--- Yahan direct path likh den
              alt="About"
              className="object-cover w-full h-full transform scale-100 group-hover:scale-100 transition-transform duration-500 "
              style={{ objectPosition: "50% 50%" }}
            />
            {/* Subtle Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-8 md:w-1/2"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative overflow-hidden rounded-2xl border border-[#b415ff]/40 bg-gradient-to-br from-[#1f1a28] via-[#1a1a1a] to-[#161513] p-6 shadow-[0_0_40px_rgba(180,21,255,0.12)]"
          >
            <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#b415ff]/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-[#df8908]/15 blur-3xl" />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#df8908] to-[#b415ff] text-white shadow-lg">
                  <HiOutlineBuildingOffice2 className="text-2xl" />
                </span>
                <div>
                  <p className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#df8908]">
                    <HiOutlineSparkles className="text-sm" />
                    Currently
                  </p>
                  <h2 className="text-2xl font-bold text-white md:text-3xl">IT Operations</h2>
                  <p className="mt-1 text-lg font-medium text-gray-300">
                    at{' '}
                    <span className="bg-gradient-to-r from-[#df8908] to-[#b415ff] bg-clip-text text-transparent">
                      Thriverged
                    </span>
                  </p>
                </div>
              </div>
              <span className="inline-flex w-fit items-center rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-300">
                <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Active role
              </span>
            </div>
          </motion.div>

          <div className="flex flex-col gap-4 text-base font-medium leading-relaxed text-gray-300">
            <p>
              I&apos;m a{' '}
              <span className="font-semibold text-white">Full Stack Developer</span> and{' '}
              <span className="font-semibold text-white">QA Automation Engineer</span> who also works in{' '}
              <span className="font-semibold text-white">IT Operations at Thriverged</span>—keeping platforms stable,
              supporting deployments, and making sure teams can ship without friction.
            </p>
            <p>
              From customer-facing products like MediConsult to internal tooling and automation, I blend hands-on
              development with operational discipline: monitoring, incident response, documentation, and reliable
              release practices.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {['Thriverged', 'Full Stack', 'QA Automation', 'DevOps mindset', 'Karachi, PK'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#2d2d2d] bg-[#1a1a1a] px-4 py-1.5 text-sm text-gray-300 transition-colors duration-300 hover:border-[#b415ff]/60 hover:text-white"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Core strengths</p>
            {[
              { name: 'HTML & Tailwind CSS', width: '100%' },
              { name: 'React.js & JavaScript', width: '85%' },
              { name: 'Node.js & Express.js', width: '80%' },
              { name: 'QA Automation (Playwright)', width: '85%' },
              { name: 'IT Operations & Support', width: '90%' },
            ].map((skill, i) => (
              <div
                key={i}
                className="flex items-center gap-5 hover:scale-105 transition-transform duration-300"
              >
                <p className="min-w-[130px] shrink-0 text-[15px] font-medium sm:min-w-[200px] sm:text-[17px]">{skill.name}</p>
                <div className="flex-1">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + (i * 0.1) }}
                    className="h-[7px] rounded-full bg-gradient-to-r from-[#df8908] to-[#b415ff] origin-left"
                    style={{ width: skill.width.replace("w-[", "").replace("]", "") }}
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Achievements */}
      <div className="flex flex-col md:flex-row justify-around items-center w-full gap-10 mt-10">
        {[
          { number: '2+', text: 'YEARS OF EXPERIENCE' },
          { number: '9+', text: 'LIVE PROJECTS SHIPPED' },
          { number: '1', text: 'CURRENT ROLE · THRIVERGED' },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            className="flex flex-col items-center text-center hover:scale-110 transition-transform duration-300"
          >
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#df8908] to-[#b415ff] bg-clip-text text-transparent mb-2">
              {item.number}
            </h1>
            <p className="text-sm md:text-base ">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default About