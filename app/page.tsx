"use client"
import Image from "next/image";
import Navbar from './components/navbar'
import Services from './components/doctor_info'
import Footer from './components/footer'
import Patients_Results from './components/patients_results'
import { useLanguage } from "./context/LanguageContext";

export default function Home() {
  const { t, language, setLanguage } = useLanguage();
  return (
    <>
      <div className="bg-linear-to-br from-blue-50 via-sky-100 to-blue-200 min-h-screen" dir={language === "ps" ? "rtl" : "ltr"}>
        <Navbar />
        <div className="h-[calc(100vh-6rem)] ">
          {/* PICTURE AND DISCRIPTION OF CLINIC */}
          <div className="h-auto md:h-[calc(100vh-6rem)] flex flex-col md:flex-row  ">

            {/* LEFT SIDE */}
            <div className="w-full   flex items-center justify-center ">


              <div className="text-center md:text-left max-w-4xl  space-y-4  p-6 md:p-8  ">

                <div className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium">
                  Trusted Healthcare Center
                </div>

                <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-blue-900">
                  {t.hero.welcome}
                  {/* Welcome to <span className="text-sky-600">Nisar Clinic</span> */}
                </h1>

                <p className="text-blue-800/70 md:max-w-lg sm:max-w-md text-base md:text-lg">
                  {t.hero.welcome_para}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                  <button className="bg-[#2c7da0] text-white font-semibold px-6 py-3 rounded-full shadow-md hover:bg-[#01497c] transition">
                    {t.hero.book_applointment}
                  </button>

                  {/* <button className="border border-sky-500 text-sky-600 font-semibold px-6 py-3 rounded-full hover:bg-sky-50 transition">
                    {t.hero.learn_more}
                  </button> */}
                </div>

              </div>

            </div>

            {/* RIGHT SIDE */}
            <div className="md:w-1/2 flex items-center justify-center p-6 md:p-10 md:m-6  mb-10 md:mb-16">

              <div className="relative ">

                {/* Soft background shape */}
                <div className="absolute -bottom-6 -right-6 w-full h-full bg-blue-100 rounded-3xl md:m-6 "></div>

                {/* Main image */}
                <img
                  src="/dr_ifte.jpeg"
                  alt="Clinic"
                  className="relative rounded-3xl shadow-lg w-90 sm:w-105 md:w-130 h-auto object-cover"
                />

              </div>

            </div>

          </div>
        </div>
        <Services />
        <Patients_Results />
        <Footer />
      </div>
    </>
  );
}
