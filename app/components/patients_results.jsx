import React from 'react'
import { useLanguage } from '../context/LanguageContext';

function Patients_Results() {

    const { t } = useLanguage()

    return (
        <div className="overflow-x-hidden p-6">
            <div className="w-full p-10 ">

                <h1 className='text-center w-fit mx-auto text-5xl font-semibold italic'>{t.patients_case_1.title} <span className='text-blue-400'>{t.patients_case_1.title_1}</span></h1>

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
                            {t.patients_case_1.deseas}
                        </h2>

                        <p className="mt-3 text-gray-600 leading-relaxed text-sm md:text-base">
                            {t.patients_case_1.info}
                        </p>
                        <h1 className=" text-white mt-5 px-6 py-2 rounded-full text-center w-fit mx-auto text-lg">
                            {t.Ifte.title}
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
                            {t.patients_case_2.deseas}
                        </h2>

                        <p className="mt-3 text-gray-600 leading-relaxed text-sm md:text-base">
                            {t.patients_case_2.info}
                        </p>
                        <h1 className="mt-5 text-white px-6 py-2 rounded-full text-center w-fit mx-auto text-lg">
                            {t.Riaz.title}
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
                            {t.patients_case_3.deseas}
                        </h2>

                        <p className="mt-3 text-gray-600 leading-relaxed  md:text-base">
                            {t.patients_case_3.info}
                        </p>
                        <h1 className="mt-5 text-white px-6 py-2 rounded-full text-center w-fit mx-auto text-lg ">
                            {t.Ayaz.title}
                        </h1>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Patients_Results;