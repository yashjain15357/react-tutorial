import React from 'react';
import { FlipWords } from './FlipWord';
import { animate, motion } from 'motion/react';
motion
function HeroText() {
    const words = ["Secure", "Modern", "Scalable"]
    const varient = { hidden: { opacity: 0, x: -50 }, view: { opacity: 1, x:0 } }
    return (
        
        <div className='z-10 mt-20 text-center md:mt-40 md:text-left rounded-3xl bg-clip-text'>
            {/* destop view */}

            <div className='flex-col hidden md:flex c-space text-white'>
                <motion.h1
                    className='text-4xl font-medium text-neutral-300'
                    variants={varient}
                    initial="hidden"
                    animate="view"
                    transition={{ delay: 1 }}
                >Hi I'm Yash Jain</motion.h1>
                <div className='flex flex-col items-start'>
                    <motion.p
                        className='text-5xl font-medium text-neutral-300'
                        variants={varient}
                        initial="hidden"
                        animate="view"
                        transition={{ delay: 1.3 }}
                    >
                        A Developer <br />Dedicated to Crafting
                    </motion.p>
                    <motion.div
                    variants={varient}
                        initial="hidden"
                        animate="view"
                        transition={{ delay: 1.5 }}>
                        <FlipWords words={words}
                            className="text-8xl font-medium text-neutral-300"
                        /></motion.div>
                    <motion.p 
                    className='text-4xl font-medium text-yellow-300'
                    variants={varient}
                        initial="hidden"
                        animate="view"
                        transition={{ delay: 1.8 }}
                    >
                        WEB Solution
                    </motion.p>


                </div>
            </div>

            {/* mobile view */}
            <div className='md:hidden flex flex-col space-y-6  '>
                <motion.p 
                className='text-4xl font-medium text-neutral-300'
                variants={varient}
                        initial="hidden"
                        animate="view"
                        transition={{ delay: 1}}
                >Hi, I'm Yash</motion.p>
                <div>
                    <motion.p 
                    className='text-5xl font-bold text-neutral-300 p-4'
                    variants={varient}
                        initial="hidden"
                        animate="view"
                        transition={{ delay: 1.3}}
                    >Building</motion.p>
                    <motion.div
                    variants={varient}
                        initial="hidden"
                        animate="view"
                        transition={{ delay: 1.5}}
                    > <FlipWords words={words}
                        className='text-7xl font-bold text-white'
                    /></motion.div>
                    <motion.p 
                    className='text-4xl font-bold text-neutral-300'
                    variants={varient}
                        initial="hidden"
                        animate="view"
                        transition={{ delay: 1.8}}
                    >Wed Application</motion.p></div>
            </div>
        </div>
    );
}

export default HeroText;