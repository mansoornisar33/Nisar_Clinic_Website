import Link from 'next/link'
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {

    const { t, language } = useLanguage()

    return (
        <footer className="bg-[#89c2d9] text-white mb-0 " dir={language === "ps" ? "rtl" : "ltr"}>
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                {/* Clinic Info */}
                <div>
                    <h2 className="text-4xl font-bold">{t.title} <span className="text-sky-500">{t.title_1}</span></h2>
                    <p className="text-lg text-[#01497c] mt-3">
                        {t.footer.desc}
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="font-semibold text-xl mb-3">{t.footer.quick_links}</h3>
                    <ul className="space-y-2 text-[#01497c]">
                        <li className="hover:text-white cursor-pointer text-xl"><Link href="/">{t.home}</Link></li>
                        <li className="hover:text-white cursor-pointer text-xl"><Link href="/services">{t.about} </Link></li>
                        <li className="hover:text-white cursor-pointer text-xl"><Link href="/about">{t.services}</Link></li>
                        <li className="hover:text-white cursor-pointer text-xl"><Link href="/contact">{t.contact} </Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="font-semibold text-xl mb-3">{t.contact}</h3>
                    <p className="text-[#01497c] text-lg">{t.footer.contact_details}</p>
                    <p className="text-[#01497c] text-lg mt-2">+93 000 000 000</p>
                    <p className="text-[#01497c] text-lg mt-2">info@nisarclinic.com</p>
                </div>

                {/* CTA */}
                <div>
                    <h3 className="font-semibold text-xl mb-3">{t.footer.location}</h3>
                    <p className="text-[#01497c] text-lg mb-4">
                        {t.footer.address}
                    </p>
                    <button className="bg-sky-500 hover:bg-sky-600 px-5 py-2 rounded-full font-semibold text-lg">
                        {t.footer.visit}
                    </button>
                </div>

            </div>

            {/* Bottom */}
            <div className="border-t border-blue-800 text-center py-4 text-sm text-black">
                © {new Date().getFullYear()} Nisar Clinic. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;