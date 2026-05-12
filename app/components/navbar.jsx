"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { t, language, setLanguage } = useLanguage();

    // 👉 Example appointment count (later you can fetch from API)
    const appointmentCount = 3;

    return (
        <nav className="bg-white/90 backdrop-blur-md shadow-sm border-b sticky top-0 z-50" dir={language === "ps" ? "rtl" : "ltr"}>

            <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

                {/* 🏥 Logo */}
                <div className="flex items-center gap-3">
                    <Image
                        src="/logo.png"
                        alt="Clinic Logo"
                        width={42}
                        height={42}
                        className="rounded-full shadow-sm"
                    />

                    <h1 className="text-3xl font-bold text-blue-700 tracking-tight">
                        {t.title} <span className="text-sky-500">{t.title_1}</span>
                    </h1>
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex gap-8 items-center text-gray-600 font-medium">

                    <li className="hover:text-blue-600 transition">
                        <Link href="/">{t.home}</Link>
                    </li>

                    <li className="hover:text-blue-600 transition">
                        <Link href="/about">{t.about}</Link>
                    </li>

                    <li className="hover:text-blue-600 transition">
                        <Link href="/services">{t.services}</Link>
                    </li>

                    <li className="hover:text-blue-600 transition">
                        <Link href="/contact">{t.contact}</Link>
                    </li>

                </ul>

                {/* Right Actions */}
                <div className="hidden md:flex items-center gap-4">

                    {/* Appointments */}
                    <Link href="/appointments" className="relative">

                        <div className="bg-sky-50 text-sky-700 px-4 py-2 rounded-full hover:bg-sky-100 transition font-medium">
                            Appointments
                        </div>

                        {appointmentCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full shadow-md">
                                {appointmentCount}
                            </span>
                        )}

                    </Link>

                    {/* CTA Button */}
                    <Link
                        href="/appointment"
                        className="bg-blue-600 text-white px-5 py-2 rounded-full shadow-md hover:bg-blue-700 hover:scale-105 transition"
                    >
                        Book Appointment
                    </Link>
                    <button
                        onClick={() =>
                            setLanguage(language === "ps" ? "en" : "ps")
                        }
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                        {language === "ps" ? "English" : "پښتو"}
                    </button>

                </div>

                {/* Mobile Button */}
                <button
                    className="md:hidden text-blue-700 text-2xl"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    ☰
                </button>

            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden px-4 pb-4 bg-white border-t">

                    <ul className="flex flex-col gap-3 text-gray-700 font-medium">

                        <li><Link href="/">{t.home}</Link></li>
                        <li><Link href="/about">{t.about}</Link></li>
                        <li><Link href="/services">{t.services}</Link></li>
                        <li><Link href="/contact">{t.contact}</Link></li>
                        <li>
                            <button
                                onClick={() =>
                                    setLanguage(language === "ps" ? "en" : "ps")
                                }
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                            >
                                {language === "ps" ? "English" : "پښتو"}
                            </button>
                        </li>

                        <li className="flex items-center gap-2">
                            <Link href="/appointments">Appointments</Link>
                            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                {appointmentCount}
                            </span>
                        </li>

                        <li>
                            <Link
                                href="/appointment"
                                className="block bg-blue-600 text-white px-4 py-2 rounded-full text-center"
                            >
                                Book Appointment
                            </Link>
                        </li>

                    </ul>

                </div>
            )}
        </nav>
    );
}