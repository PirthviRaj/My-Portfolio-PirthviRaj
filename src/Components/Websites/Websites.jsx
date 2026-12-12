import React, { useState } from 'react'
import mywork_data from '../../assets/mywork_data'
import theme_pattern from '../../assets/theme_pattern.svg'
import { motion } from 'framer-motion'
import { HiOutlineArrowUpRight } from 'react-icons/hi2'

const Websites = () => {
  const [showAll, setShowAll] = useState(false)

  const displayData = showAll ? mywork_data : mywork_data.slice(0, 3)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      id='work'
      className='w-full flex justify-center px-4 sm:px-5 md:px-6 lg:px-8 py-0 relative'
    >
      <div className='w-full max-w-7xl flex flex-col items-center relative'>
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className='mb-16 sm:mb-20 mt-[5vh] relative flex items-center justify-center w-full'
        >
          <h1 className='text-4xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center'>My Latest work</h1>
          <img
            className='theme w-[85px] absolute top-[10px] right-[90px] z-[-2] md:w-[180px] md:right-[30%] md:top-2'
            src={theme_pattern}
            alt=''
          />
        </motion.div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full'>
          {displayData.map((work, index) => (
            <motion.a
              key={work.w_no}
              href={work.w_link}
              target='_blank'
              rel='noopener noreferrer'
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.4) }}
              layout
              className='group flex flex-col overflow-hidden rounded-2xl border-2 border-[#2d2d2d] bg-[#1a1a1a] transition-all duration-300 hover:border-[#b415ff] hover:shadow-[0_0_32px_rgba(180,21,255,0.15)]'
            >
              <div className='relative aspect-[16/10] w-full overflow-hidden bg-[#0f0f12]'>
                <img
                  className='h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                  src={work.w_img}
                  alt={work.w_name}
                  loading='lazy'
                />
                <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent opacity-80' />
                <span className='absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100'>
                  <HiOutlineArrowUpRight className='text-lg' />
                </span>
              </div>
              <div className='flex items-center justify-between gap-3 px-5 py-4'>
                <div className='min-w-0'>
                  <h3 className='truncate text-lg font-semibold text-white'>{work.w_name}</h3>
                  <p className='mt-0.5 text-sm text-gray-400'>Live project</p>
                </div>
                <span className='shrink-0 text-sm font-medium text-[#b415ff] opacity-0 transition-opacity duration-300 group-hover:opacity-100'>
                  Visit →
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {mywork_data.length > 3 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className='flex justify-center mt-10 md:mt-12'
          >
            <button
              type='button'
              onClick={() => setShowAll(!showAll)}
              className='rounded-lg border-2 border-[#b415ff] bg-transparent px-8 py-3 font-medium text-white transition-all duration-300 hover:bg-[#b415ff] hover:shadow-[0_0_24px_rgba(180,21,255,0.35)] focus:outline-none focus:ring-2 focus:ring-[#b415ff] focus:ring-offset-2 focus:ring-offset-[#161513]'
            >
              {showAll ? 'Show Less' : `Show More (${mywork_data.length - 3})`}
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default Websites