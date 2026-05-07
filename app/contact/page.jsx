
// app/contact/page.js

"use client";
import Navbar from '../components/navbar'
import Footer from '../components/footer'

import { motion } from "framer-motion";

import {
    Phone,
    MessageCircle,
    MapPin,
    Clock3,
    CalendarCheck,
} from "lucide-react";

export default function ContactPage() {

    const doctors = [
        {
            name: "Dr. Iftekhar Ahmad Nisar",
            specialty: "ENT Specialist",
            image: "/dr_ifte.jpeg",
            phone: "+93 78 000 5581",
            whatsapp: "923001234567",
        },

        {
            name: "Dr. Riaz",
            specialty: "Pediatric Specialist",
            image: "/dr_riaz.jpeg",
            phone: "+92 311 9876543",
            whatsapp: "923119876543",
        },

        {
            name: "Dr. Ayaz",
            specialty: "Dermatologist",
            image: "/dr_ayaz.jpeg",
            phone: "+92 322 4567890",
            whatsapp: "923224567890",
        }
    ];

    const quickCards = [
        {
            icon: <Phone size={30} />,
            title: "Call Clinic",
            subtitle: "+92 300 1234567",
        },

        {
            icon: <MessageCircle size={30} />,
            title: "WhatsApp",
            subtitle: "Quick Consultation",
        },

        {
            icon: <MapPin size={30} />,
            title: "Clinic Address",
            subtitle: "Nisar Clinic, Nangarhar",
        },

        {
            icon: <Clock3 size={30} />,
            title: "Opening Hours",
            subtitle: "9 AM - 9 PM",
        }
    ];

    return (

        <>
            <Navbar />
            <div className="bg-gradient-to-br from-blue-50 via-sky-50 to-gray-100 overflow-hidden">

                {/* HERO SECTION */}
                <section className="py-24 px-6">

                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="max-w-5xl mx-auto text-center"
                    >

                        <div className="inline-block bg-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold">
                            Contact Nisar Clinic
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold text-blue-950 mt-6 leading-tight">
                            We Are Here To
                            <span className="text-sky-600"> Help You</span>
                        </h1>

                        <p className="text-gray-600 text-lg mt-6 max-w-3xl mx-auto leading-relaxed">
                            Contact our healthcare specialists for appointments,
                            consultations, and professional medical guidance.
                        </p>

                    </motion.div>

                </section>

                {/* QUICK CONTACT CARDS */}
                <section className="max-w-7xl mx-auto px-6">

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

                        {quickCards.map((card, index) => (

                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 shadow-xl hover:-translate-y-2 hover:shadow-2xl transition"
                            >

                                <div className="text-blue-700">
                                    {card.icon}
                                </div>

                                <h2 className="text-2xl font-bold text-blue-950 mt-5">
                                    {card.title}
                                </h2>

                                <p className="text-gray-600 mt-3">
                                    {card.subtitle}
                                </p>

                            </motion.div>

                        ))}

                    </div>

                </section>

                {/* DOCTORS CONTACT SECTION */}
                <section className="max-w-7xl mx-auto px-6 py-24">

                    <div className="text-center mb-16">

                        <h2 className="text-4xl font-bold text-blue-950">
                            Contact Our Specialists
                        </h2>

                        <p className="text-gray-600 mt-4">
                            Reach out directly to your preferred healthcare specialist.
                        </p>

                    </div>

                    <div className="space-y-8">

                        {doctors.map((doctor, index) => (

                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                                className="bg-white/80 backdrop-blur-lg rounded-[35px] p-6 md:p-8 shadow-xl flex flex-col md:flex-row items-center gap-8 hover:shadow-2xl transition"
                            >

                                {/* IMAGE */}
                                <div className="w-[140px] h-[140px] rounded-full overflow-hidden shadow-lg flex-shrink-0">

                                    <img
                                        src={doctor.image}
                                        alt={doctor.name}
                                        className="w-full h-full object-cover object-top"
                                    />

                                </div>

                                {/* INFO */}
                                <div className="flex-1 text-center md:text-left">

                                    <h2 className="text-3xl font-bold text-blue-950">
                                        {doctor.name}
                                    </h2>

                                    <p className="text-sky-600 text-lg mt-2">
                                        {doctor.specialty}
                                    </p>

                                    {/* BUTTONS */}
                                    <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-6">

                                        <a
                                            href={`tel:${doctor.phone}`}
                                            className="bg-blue-700 text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-blue-800 transition"
                                        >
                                            <Phone size={18} />
                                            Call Now
                                        </a>

                                        <a
                                            href={`https://wa.me/${doctor.whatsapp}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="bg-green-500 text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-green-600 transition"
                                        >
                                            <MessageCircle size={18} />
                                            WhatsApp
                                        </a>

                                    </div>

                                </div>

                            </motion.div>

                        ))}

                    </div>

                </section>

                {/* CLINIC TIMINGS */}
                <section className="max-w-5xl mx-auto px-6 py-10">

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="bg-white/80 backdrop-blur-lg rounded-[40px] shadow-2xl p-10 md:p-14"
                    >

                        <div className="flex items-center gap-4 mb-10">

                            <Clock3 className="text-blue-700" size={35} />

                            <h2 className="text-4xl font-bold text-blue-950">
                                Clinic Timings
                            </h2>

                        </div>

                        <div className="space-y-5 text-lg">

                            <div className="flex justify-between border-b pb-4">
                                <span className="font-medium text-gray-700">
                                    Saturday - Thursday
                                </span>

                                <span className="text-blue-900 font-semibold">
                                    08:00 AM - 09:00 PM
                                </span>
                            </div>

                            <div className="flex justify-between border-b pb-4">
                                <span className="font-medium text-gray-700">
                                    Friday after 12 PM
                                </span>

                                <span className="text-red-500 font-semibold">
                                    Closed
                                </span>
                            </div>

                        </div>

                    </motion.div>

                </section>

                {/* GOOGLE MAP */}
                <section className="max-w-7xl mx-auto px-6 py-24">

                    <div className="text-center mb-12">

                        <h2 className="text-4xl font-bold text-blue-950">
                            Visit Our Clinic
                        </h2>

                        <p className="text-gray-600 mt-4">
                            Easily locate Nisar Clinic through Google Maps.
                        </p>

                    </div>

                    <div className="rounded-[40px] overflow-hidden shadow-2xl h-[450px]">

                        <iframe
                            src="https://www.google.com/maps/embed?pb="
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>

                    </div>

                </section>

                {/* FINAL CTA */}
                <section className="py-24 px-6">

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-5xl mx-auto bg-gradient-to-r from-blue-700 to-sky-600 rounded-[40px] p-12 md:p-20 text-center text-white shadow-2xl"
                    >

                        <CalendarCheck size={60} className="mx-auto mb-6" />

                        <h2 className="text-4xl md:text-5xl font-bold">
                            Book Your Appointment Today
                        </h2>

                        <p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto">
                            Professional healthcare with experienced specialists
                            and patient-focused medical care.
                        </p>

                        <div className="flex flex-wrap justify-center gap-5 mt-10">

                            <button className="bg-white text-blue-700 px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
                                Book Appointment
                            </button>

                            <button className="border border-white px-8 py-4 rounded-full hover:bg-white/10 transition">
                                Contact Clinic
                            </button>

                        </div>

                    </motion.div>

                </section>

            </div>
            <Footer />
        </>
    );
}