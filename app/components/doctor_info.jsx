import Link from "next/link";

const services = [
    {
        title: "Dr.Iftekhar Ahmad Nisar",
        desc: "ENT Specialist: Ear, Nose, Throat",
        img: "/dr_ifte.jpeg",
        link: "/dr_ifte",
        job: "Ajel Ibne-Sina Hostpital Kabul",
    },
    {
        title: "Dr.Riaz Ahmad Nisar",
        desc: "Advanced brain and nervous system treatments.",
        img: "/dr_riaz.jpeg",
        link: "/services/neurology",
        job: "Merman Malali Hospital Jalalbad",
    },
    {
        title: "Dr.Ayaz Ahmad Nisar",
        desc: "Care for infants, children, and teens.",
        img: "/dr_ayaz.jpeg",
        link: "/services/pediatrics",
        job: "",
    },
    {
        title: "Drs.Dewa Nisar",
        desc: "Bone and joint specialist treatments.",
        img: "/picture1.jfif",
        link: "/services/orthopedics",
        job: "Public Hospital jalalabad",
    },
];

export default function Services() {
    return (

        <div className="mt-56 md:mt-0">
            <div className=" mx-auto px-6 py-12 flex justify-around bg-[#61a5c2]">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl  ">

                    {services.map((service) => (
                        <Link href={service.link} key={service.title} className="group">

                            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-5 h-112.5 flex flex-col">

                                {/* Content */}
                                <div className="flex flex-col flex-1">
                                    <img
                                        src={service.img}
                                        alt={service.title}
                                        className="rounded-xl w-full h-60 object-cover"
                                    />

                                    <h3 className="mt-4 text-xl font-semibold text-blue-900">
                                        {service.title}
                                    </h3>

                                    <p className="text-gray-600 text-sm mt-2">
                                        {service.desc}
                                    </p>

                                    <p className="text-gray-600 text-sm mt-2">
                                        {service.job}
                                    </p>
                                </div>

                                {/* Button INSIDE card at bottom */}
                                <button className="w-full bg-[#2c7da0] text-white font-semibold px-4 py-2 rounded-full shadow-md hover:bg-[#01497c] transition">
                                    Contact Me
                                </button>

                            </div>

                        </Link>

                    ))}


                </div>
            </div>
        </div>
    );
}