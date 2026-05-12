"use client"
import Navbar from '../components/navbar';
import Footer from '../components/footer'
import { useLanguage } from "../context/LanguageContext";
// app/services/page.js


export default function ServicesPage() {

    const { t } = useLanguage();

    return (
        <>
            <Navbar />
            <div className="bg-gradient-to-br from-blue-50 via-sky-50 to-blue-100 min-h-screen">

                {/* 🔹 HERO */}
                <section className="text-center py-16 px-6">
                    <h1 className="text-4xl md:text-5xl font-bold text-blue-900">
                        Our Medical Services
                    </h1>
                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        Comprehensive healthcare solutions with experienced doctors and modern treatments tailored for your needs.
                    </p>
                </section>

                {/* 🔹 SERVICES OVERVIEW */}
                <section className="max-w-7xl mx-auto px-6 pb-16">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

                        {[
                            { title: "ENT Specialist", desc: "Ear, Nose & Throat care", img: "/ENT.jfif" },
                            { title: "Pediatrics", desc: "Child healthcare services", img: "/Pediatric.jfif" },
                            { title: "Ultrasound", desc: "Femal conslutaion and Ultrasonic treatment", img: "/microneedle.jfif" },
                            { title: "Dermatology", desc: "Skin & hair treatments", img: "/Microneedle.jfif" },
                            { title: "Hair Transplant", desc: "Transplant of hair", img: "/" },
                            { title: "Hair PRP", desc: "Hair Growth and improvement", img: "/" },
                            { title: "Skin Tratment", desc: "Clean, white and acne free Skin", img: "/" },
                            { title: "Laser Therapy", desc: "Hair removal therapy, remove unwanted hair", img: "/" },
                        ].map((service) => (
                            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-5 text-center" key={service.title}>

                                <img
                                    src={service.img}
                                    alt={service.title}
                                    className="w-full h-40 object-cover rounded-xl"
                                />

                                <h3 className="mt-4 text-lg font-semibold text-blue-900">
                                    {service.title}
                                </h3>

                                <p className="text-gray-600 text-sm mt-2">
                                    {service.desc}
                                </p>

                            </div>
                        ))}

                    </div>
                </section>


                {/* 🔹 DERMATOLOGY GRID */}
                {/* <section className="max-w-7xl mx-auto px-6 py-16">

                <h2 className="text-3xl font-bold text-blue-900 text-center">
                    Dermatology Services
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-10">

                    {[
                        { img: "/Microneedle.jfif", desc: "PRP Treatment" },
                        { img: "/Microneedle.jfif", desc: "Hair Transplant" },
                        { img: "/Microneedle.jfif", desc: "Skin Diseases" },
                        { img: "/Microneedle.jfif", desc: "Laser Therapy" }
                    ].map((item) => (
                        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition text-center" key={item.desc}>
                            <img src={item.img} alt={item.desc} className="w-full h-50 rounded-xl object-cover " />

                            <h3 className="font-semibold text-blue-800 mt-3">{item.desc}</h3>

                        </div>
                    ))}

                </div>

            </section> */}

                {/* 🔹 CTA */}
                <section className="text-center py-16 px-6">

                    <div className="bg-blue-600 text-white rounded-3xl py-12 px-6 max-w-4xl mx-auto shadow-xl">

                        <h2 className="text-3xl font-bold">
                            Need Medical Consultation?
                        </h2>

                        <p className="mt-3">
                            Book your appointment with our expert doctors today.
                        </p>

                        <button className="mt-6 bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
                            Book Appointment
                        </button>

                    </div>

                </section>

            </div>
            <Footer />
        </>
    );
}