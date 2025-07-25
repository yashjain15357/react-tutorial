import React from 'react';

const About = () => {
    return (
        <section className='c-space section-spacing'>
            <h2 className='text-heading '>About ME</h2>
            <div className='grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12'>
                {/* grid1 */}
                <div className='flex items-end grid-default-color grid-1'>
                    <img src="src/assets/coding-pov.png" alt="" className='absolute scale-[1.75] -right[5rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5] ' />
                    <div className='z-10'>
                        <p className='headtext'>Hi, I'm Yash jain </p>
                        <p className='subtext'>
                            Over the last 4 years, I developed my frontend and backend dev
                            skills to deliver dynamic and software and web application
                        </p>
                        <div className='absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo'/>

                    </div>

                </div>
                {/* grid2 */}
                <div className='grid-default-color grid-2'>
                     
                </div>
                {/* grid3 */}
                <div className='grid-black-color grid-3'>
                     
                </div>
                {/* grid4 */}
                <div className='grid-special-color grid-4'>
                     
                </div>
                {/* grid5 */}
                <div className='grid-default-color grid-5'>
                     
                </div>

            </div>
            
        </section>
    );
};

export default About;