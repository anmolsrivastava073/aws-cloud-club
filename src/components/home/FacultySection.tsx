import React from 'react';
import { Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { FACULTY } from '../../data';


export default function FacultySection() {
  return (
    <>
      {/* 🎓 2. FACULTY COORDINATOR SECTION */}
      <section id="faculty" className="py-12 sm:py-24 border-b border-black/10 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 sm:mb-14 text-center"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.05em] leading-none mb-3">
              Faculty <span className="text-[#9b5cff]">Coordinators</span>
            </h2>
            <p className="text-[#5f5f5f] text-xs sm:text-sm md:text-base max-w-2xl mx-auto">
              Our esteemed faculty mentors who guide the chapter initiatives and support academic integration at Manipal University Jaipur.
            </p>
          </motion.div>
          
          <div className="flex flex-col items-center md:flex-row flex-wrap justify-center gap-6 md:gap-12 px-2 sm:px-4 max-w-6xl mx-auto">
            {FACULTY.map((faculty, index) => (
              <motion.div 
                key={faculty.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative w-full max-w-[280px] sm:max-w-[310px] aspect-[3/4] rounded-3xl overflow-hidden group shadow-lg shrink-0"
              >
                <img 
                  src={faculty.image} 
                  alt={faculty.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                    e.currentTarget.src = '/newlogo.jpg';
                  }}
                />
              
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none z-20" />
                
                <div className="absolute bottom-0 left-0 w-full p-5 sm:p-6 flex flex-col items-center text-center justify-end z-30">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-1">
                    {faculty.name}
                  </h3>
                  <p className="text-[#b784ff] font-semibold text-xs sm:text-sm mb-2 md:mb-0 md:group-hover:mb-2 transition-all duration-300">
                    {faculty.position}
                  </p>
                  
                  <div className="max-h-40 opacity-100 md:max-h-0 md:opacity-0 overflow-hidden md:group-hover:max-h-40 md:group-hover:opacity-100 transition-all duration-500 ease-in-out flex flex-col items-center">
                    <p className="text-gray-300 text-[11px] sm:text-xs mb-3 sm:mb-4 mt-1 sm:mt-2 font-semibold">
                      {faculty.department}
                    </p>
                    
                    <div className="h-0.5 w-12 sm:w-16 bg-[#9b5cff] mb-3 sm:mb-4" />
                    {faculty.email && (
                      <a 
                        href={`mailto:${faculty.email}`} 
                        className="inline-flex w-fit items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-gray-300 hover:text-white transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        {faculty.email}
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
