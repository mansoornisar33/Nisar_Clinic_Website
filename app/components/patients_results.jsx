import React from 'react'

function Patients_Results() {
    return (
        <div className="overflow-x-hidden p-6">
            <div className="w-full p-10 ">

                <h1 className='text-center w-fit mx-auto text-5xl font-semibold italic'>Solved Cases of <span className='text-blue-400'>Patients</span></h1>

                <div className='items-center justify-around gap-4 pt-10 flex flex-col md:flex-row'>
                    <div className='w-[320px] h-[320px] sm:w-[360px] sm:h-[360px] md:w-[400px] md:h-[400px] border-4 flex-shrink-0  overflow-hidden shadow-xl rounded-full '>
                        <img
                            src="/ENT.jfif"
                            alt="Doctor"
                            className="w-full h-full object-cover"
                        />

                    </div>
                    <div className='p-6  max-w-sm sm:max-w-md md:max-w-lg bg-[#61a5c2] rounded-3xl'>
                        <h2 className="text-lg md:text-2xl font-bold text-blue-900">
                            Professional Healthcare
                        </h2>

                        <p className="mt-3 text-gray-600 leading-relaxed text-sm md:text-base">
                            We provide high-quality medical services with experienced doctors,
                            modern equipment, and patient-focused care.
                        </p>
                        <h1 className="mt-5 px-6 py-2 rounded-full text-center w-fit mx-auto ">
                            Dr.Iftekhar Ahmad Nisar
                        </h1>

                    </div>
                </div>
                <div className=' items-center justify-around gap-4 pt-10 flex flex-col md:flex-row-reverse'>
                    <div className='w-[320px] h-[320px] sm:w-[360px] sm:h-[360px] md:w-[400px] md:h-[400px] border-4 flex-shrink-0  overflow-hidden shadow-xl rounded-full '>
                        <img
                            src="/Pediatric.jfif"
                            alt="Doctor"
                            className="w-full h-full object-cover"
                        />

                    </div>

                    <div className=' p-8 w-full max-w-sm sm:max-w-md md:max-w-lg bg-[#61a5c2] rounded-3xl'>
                        <h2 className="text-xl md:text-2xl font-bold text-blue-900">
                            Professional Healthcare
                        </h2>

                        <p className="mt-3 text-gray-600 leading-relaxed text-sm md:text-base">
                            We provide high-quality medical services with experienced doctors,
                            modern equipment, and patient-focused care.
                        </p>
                        <h1 className="mt-5 text-white px-6 py-2 rounded-full text-center w-fit mx-auto">
                            Dr.Riaz Ahmad Nisar
                        </h1>

                    </div>

                </div>
                <div className=' items-center justify-around gap-4 pt-10 sm:p-0 flex flex-col md:flex-row mb-16'>
                    <div className='w-[320px] h-[320px] sm:w-[360px] sm:h-[360px] md:w-[400px] md:h-[400px] border-4 flex-shrink-0  overflow-hidden shadow-xl rounded-full '>
                        <img
                            src="/Microneedle.jfif"
                            alt="Doctor"
                            className="w-full h-full object-cover"
                        />

                    </div>
                    <div className=' p-8 w-full max-w-sm sm:max-w-md md:max-w-lg bg-[#61a5c2] rounded-3xl'>
                        <h2 className="text-xl md:text-2xl font-bold text-blue-900">
                            Professional Healthcare
                        </h2>

                        <p className="mt-3 text-gray-600 leading-relaxed text-sm md:text-base">
                            We provide high-quality medical services with experienced doctors,
                            modern equipment, and patient-focused care.
                        </p>
                        <h1 className="mt-5 text-white px-6 py-2 rounded-full text-center w-fit mx-auto ">
                            Dr.Ayaz Ahmad Nisar
                        </h1>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Patients_Results;