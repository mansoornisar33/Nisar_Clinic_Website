import Link from 'next/link'

const Footer = () => {
    return (
        <footer className="bg-[#89c2d9] text-white mb-0 ">
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                {/* Clinic Info */}
                <div>
                    <h2 className="text-xl font-bold">Nisar Clinic</h2>
                    <p className="text-sm text-[#01497c] mt-3">
                        Providing trusted healthcare with experienced doctors and modern facilities.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="font-semibold text-lg mb-3">Quick Links</h3>
                    <ul className="space-y-2 text-[#01497c]">
                        <li className="hover:text-white cursor-pointer"><Link href="/">Home </Link></li>
                        <li className="hover:text-white cursor-pointer"><Link href="/services">Services </Link></li>
                        <li className="hover:text-white cursor-pointer"><Link href="/about">Doctors</Link></li>
                        <li className="hover:text-white cursor-pointer"><Link href="/contact">Contact </Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="font-semibold text-lg mb-3">Contact</h3>
                    <p className="text-[#01497c] text-sm">Kabul, Afghanistan</p>
                    <p className="text-[#01497c] text-sm mt-2">+93 000 000 000</p>
                    <p className="text-[#01497c] text-sm mt-2">info@nisarclinic.com</p>
                </div>

                {/* CTA */}
                <div>
                    <h3 className="font-semibold text-lg mb-3">Locationt</h3>
                    <p className="text-[#01497c] text-sm mb-4">
                        Near Nanrhar High School, Nisar CLinic
                    </p>
                    <button className="bg-sky-500 hover:bg-sky-600 px-5 py-2 rounded-full font-semibold">
                        Visit Us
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