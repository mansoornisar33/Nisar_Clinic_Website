
"use client";
import React from 'react'
import Navbar from '../components/navbar'
import Footer from '../components/footer'
import Link from 'next/link'
// import { Phone, User, } from "lucide-react";
import { FaFacebookF, FaWhatsapp, FaInstagram } from "react-icons/fa";

// app/about/page.js


import {
    Phone,
    MessageCircle,
    Star,
    Users,
    Stethoscope,
    Award
} from "lucide-react";

import { motion } from "framer-motion";

export default function AboutPage() {

    const doctors = [
        {
            name: "Dr. Iftekhar Ahmad Nisar",
            specialty: "ENT Specialist",
            image: "/dr_ifte.jpeg",
            patients: "8000+ Patients",
            experience: "15+ Years Experience",
            description:
                "Advanced diagnosis and treatment for ear, nose, and throat conditions with modern healthcare solutions.",
            facebook: "https://www.facebook.com/share/1Dr5APgFYE/?mibextid=wwXIfr",
            instagram: ""
        },

        {
            name: "Dr. Riaz",
            specialty: "Pediatric Specialist",
            image: "/dr_riaz.jpeg",
            patients: "5000+ Children Treated",
            experience: "12+ Years Experience",
            description:
                "Dedicated child healthcare specialist providing compassionate pediatric care and vaccinations.",
            facebook: "",
            instagram: ""
        },

        {
            name: "Dr. Ayaz",
            specialty: "Dermatologist",
            image: "/dr_ayaz.jpeg",
            patients: "7000+ Skin Treatments",
            experience: "10+ Years Experience",
            description:
                "Expert dermatologist specializing in PRP, hair transplant, acne treatment, and skin rejuvenation.",
            facebook: "https://www.facebook.com/share/14bdWV87C8K/?mibextid=wwXIfr",
            instagram: ""
        }
    ];

    const stats = [
        {
            icon: <Users size={34} />,
            title: "20,000+",
            subtitle: "Patients Treated"
        },

        {
            icon: <Award size={34} />,
            title: "15+",
            subtitle: "Years Experience"
        },

        {
            icon: <Stethoscope size={34} />,
            title: "4",
            subtitle: "Specialized Departments"
        },

        {
            icon: <Star size={34} />,
            title: "98%",
            subtitle: "Patient Satisfaction"
        }
    ];

    const treatments = [
        "PRP Therapy",
        "Hair Transplant",
        "Acne Treatment",
        "Skin Diseases",
        "Laser Procedures",
        "New Born child",
        "Baby health care",
        "ENT Consultation",
        "Sinus Treatment"
    ];

    return (
        <>
            <Navbar />
            <div className="bg-gradient-to-br from-blue-50 via-sky-50 to-gray-100 overflow-hidden">

                {/* HERO SECTION */}
                <section className="min-h-screen flex items-center justify-center px-6 py-20">

                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

                        {/* IMAGE */}
                        <motion.div
                            initial={{ opacity: 0, x: -80 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >

                            <div className="absolute inset-0 bg-blue-300 blur-3xl opacity-20 rounded-full"></div>

                            <img
                                src="/dr_ifte.jpeg"
                                alt="Doctor"
                                className="relative w-[320px] sm:w-[380px] md:w-[430px] rounded-[40px] shadow-2xl object-cover object-top hover:scale-[1.02] transition duration-500"
                            />

                        </motion.div>

                        {/* CONTENT */}
                        <motion.div
                            initial={{ opacity: 0, x: 80 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="max-w-2xl"
                        >

                            <div className="inline-block bg-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold">
                                Trusted Healthcare Center
                            </div>

                            <h1 className="text-4xl md:text-6xl font-bold text-blue-950 mt-6 leading-tight">
                                Modern Healthcare
                                <span className="text-sky-600"> Nisar Clinic</span>
                            </h1>

                            <p className="text-gray-600 text-lg mt-6 leading-relaxed">
                                Nisar Clinic provides advanced ENT, Pediatric, and Dermatology & Cosmatalogy services
                                with modern equipment, experienced doctors, and patient-centered care.
                            </p>

                            {/* STATS */}
                            <div className="grid grid-cols-2 gap-5 mt-10">

                                <div className="bg-white/70 backdrop-blur-md rounded-2xl p-5 shadow-lg">
                                    <h2 className="text-3xl font-bold text-blue-900">
                                        20K+
                                    </h2>
                                    <p className="text-gray-600 mt-1">
                                        Happy Patients
                                    </p>
                                </div>



                            </div>

                            {/* BUTTONS */}
                            <div className="flex flex-wrap gap-4 mt-10">
                                <button className="bg-blue-700 text-white px-8 py-4 rounded-full shadow-lg hover:bg-blue-800 transition">
                                    Book Appointment
                                </button>
                            </div>
                        </motion.div>

                    </div>

                </section>

                {/* PHILOSOPHY */}
                <section className="py-24 px-6">

                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="max-w-4xl mx-auto text-center"
                    >

                        <h2 className="text-4xl font-bold text-blue-950">
                            Our Philosophy
                        </h2>

                        <p className="text-gray-600 text-xl mt-8 leading-relaxed">
                            “At Nisar Clinic, we believe healthcare should be compassionate,
                            modern, and accessible. Our mission is to deliver trusted medical
                            care with professionalism, empathy, and advanced treatment methods.”
                        </p>

                    </motion.div>

                </section>

                {/* DOCTORS */}
                <section className="max-w-7xl mx-auto px-6 py-24">

                    <div className="text-center mb-20">

                        <h2 className="text-4xl font-bold text-blue-950">
                            Meet Our Specialists
                        </h2>

                        <p className="text-gray-600 mt-4">
                            Experienced doctors committed to exceptional patient care.
                        </p>

                    </div>

                    <div className="space-y-20">

                        {doctors.map((doctor, index) => (

                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 80 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                className={`flex flex-col items-center gap-10 
                            
                            ${index % 2 === 0
                                        ? "md:flex-row"
                                        : "md:flex-row-reverse"
                                    }`}
                            >

                                {/* IMAGE */}
                                <div className="md:w-1/2">

                                    <img
                                        src={doctor.image}
                                        alt={doctor.name}
                                        className="rounded-[35px] shadow-2xl w-full h-[500px] object-cover object-top hover:scale-[1.02] transition duration-500"
                                    />

                                </div>

                                {/* INFO */}
                                <div className="md:w-1/2 bg-white/80 backdrop-blur-lg p-10 rounded-[35px] shadow-xl">

                                    <div className="inline-block bg-sky-100 text-sky-700 px-4 py-2 rounded-full text-sm font-semibold">
                                        {doctor.specialty}
                                    </div>

                                    <h2 className="text-4xl font-bold text-blue-950 mt-6">
                                        {doctor.name}
                                    </h2>

                                    <p className="text-gray-600 mt-6 leading-relaxed text-lg">
                                        {doctor.description}
                                    </p>

                                    {/* MINI STATS */}
                                    <div className="flex flex-wrap gap-4 mt-8">

                                        <div className="bg-blue-50 px-5 py-3 rounded-2xl">
                                            <h3 className="font-bold text-blue-900">
                                                {doctor.patients}
                                            </h3>
                                        </div>

                                        <div className="bg-blue-50 px-5 py-3 rounded-2xl">
                                            <h3 className="font-bold text-blue-900">
                                                {doctor.experience}
                                            </h3>
                                        </div>

                                    </div>

                                    {/* SOCIALS */}
                                    <div className="flex items-center gap-4 mt-10">

                                        <a className="bg-blue-600 p-3 rounded-full text-white hover:scale-110 transition" href={doctor.facebook} target="_blank" rel="noopener noreferrer">
                                            <FaFacebookF size={20} />
                                        </a>

                                        {/* <a className="bg-green-500 p-3 rounded-full text-white hover:scale-110 transition">
                                            <MessageCircle size={20} />
                                        </a> */}

                                        <a className="bg-pink-500 p-3 rounded-full text-white hover:scale-110 transition" href={doctor.instagram} target="_blank" rel='noopener noreferrer'>
                                            <FaInstagram size={20} />
                                        </a>

                                        <button className="bg-blue-700 text-white px-6 py-3 rounded-full hover:bg-blue-800 transition">
                                            About Doctor
                                        </button>

                                    </div>

                                </div>

                            </motion.div>

                        ))}

                    </div>

                </section>

                {/* STATS SECTION */}
                <section className="py-24 px-6">

                    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

                        {stats.map((stat, index) => (

                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="bg-white/80 backdrop-blur-md rounded-3xl p-10 text-center shadow-xl hover:-translate-y-2 transition"
                            >

                                <div className="text-blue-700 flex justify-center">
                                    {stat.icon}
                                </div>

                                <h2 className="text-4xl font-bold text-blue-950 mt-5">
                                    {stat.title}
                                </h2>

                                <p className="text-gray-600 mt-3">
                                    {stat.subtitle}
                                </p>

                            </motion.div>

                        ))}

                    </div>

                </section>

                {/* TREATMENTS */}
                <section className="max-w-7xl mx-auto px-6 py-24">

                    <div className="text-center">

                        <h2 className="text-4xl font-bold text-blue-950">
                            Specialized Treatments
                        </h2>

                        <p className="text-gray-600 mt-4">
                            Advanced treatment procedures with modern medical care.
                        </p>

                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">

                        {treatments.map((item, index) => (

                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                                className="bg-white rounded-3xl p-8 shadow-lg text-center hover:shadow-2xl hover:-translate-y-2 transition"
                            >

                                <h3 className="font-semibold text-blue-900">
                                    {item}
                                </h3>

                            </motion.div>

                        ))}

                    </div>

                </section>

                {/* TESTIMONIALS */}
                <section className="py-24 px-6">

                    <div className="max-w-5xl mx-auto text-center">

                        <h2 className="text-4xl font-bold text-blue-950">
                            Patient Testimonials
                        </h2>

                        <div className="grid md:grid-cols-3 gap-8 mt-16">

                            {[
                                "Excellent treatment and very professional doctors.",
                                "Highly recommended for skin treatments and PRP.",
                                "Very caring doctors and modern clinic environment."
                            ].map((review, index) => (

                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="bg-white rounded-3xl p-8 shadow-xl"
                                >

                                    <div className="flex justify-center text-yellow-500 mb-4">
                                        ⭐⭐⭐⭐⭐
                                    </div>

                                    <p className="text-gray-600 italic">
                                        "{review}"
                                    </p>

                                </motion.div>

                            ))}

                        </div>

                    </div>

                </section>

                {/* FINAL CTA */}
                <section className="py-24 px-6">

                    <div className="max-w-5xl mx-auto bg-gradient-to-r from-blue-700 to-sky-600 rounded-[40px] p-12 md:p-20 text-center text-white shadow-2xl">

                        <h2 className="text-4xl md:text-5xl font-bold">
                            Book Your Consultation Today
                        </h2>

                        <p className="mt-6 text-lg text-blue-100">
                            Trusted medical care with experienced specialists and modern treatments.
                        </p>

                        <div className="flex flex-wrap justify-center gap-5 mt-10">

                            <button className="bg-white text-blue-700 px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
                                Book Appointment
                            </button>

                            <button className="border border-white px-8 py-4 rounded-full hover:bg-white/10 transition">
                                Contact Us
                            </button>

                        </div>

                    </div>

                </section>

            </div>
            <Footer />
        </>
    );
}