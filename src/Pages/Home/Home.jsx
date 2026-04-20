import React, { useState } from "react";
import banner from "../../assets/banner.png";

const tags = [
    "Full Stack Developer",
    "Back-end Developer",
    "UI/UX Designer",
    "Senior Product Engineer",
    "DevOps",
    "React Developer",
    "Full Stack Developer",
    "Back-end Developer",
    "UI/UX Designer",
    "Senior Product Engineer",
    "DevOps",
    "React Developer",
    "Full Stack Developer",
];

const industries = [
    "Healthcare",
    "Education",
    "E-commerce",
    "Fintech",
    "Sports",
    "Real Estate",
    "Travel",
    "Fitness",
    "Media",
    "Logistics",
];

const projects = [
    { title: "CRM", img: "/p1.png" },
    { title: "GSMax", img: "/p2.png" },
    { title: "Vidastal", img: "/p3.png" },
    { title: "Gaming App", img: "/p4.png" },
    { title: "AI Research", img: "/p5.png" },
    { title: "Casino App", img: "/p6.png" },
];

const tabs = [
    { id: "uxui", label: "UX/UI" },
    { id: "graphics", label: "Graphics & Logo" },
    { id: "webapp", label: "Website App" },
    { id: "mobile", label: "Mobile App" },
    { id: "cms", label: "CMS & CRM" },
    { id: "erp", label: "ERP" },
    { id: "aiml", label: "AI/ML" },
    { id: "shopify", label: "Shopify" },
    { id: "wordpress", label: "WordPress" },
];

const services = {
    uxui: {
        title: "UX/UI Designing",
        description:
            "Our approach is user-first. We craft intuitive interfaces that offer smooth, consistent experiences across devices. With a strong focus on pixel perfection, responsiveness, and data-driven insights, we refine designs to enhance usability and elevate the customer journey.",
        img: "/service-uxui.png",
    },
    graphics: {
        title: "Graphics & Logo Designing",
        description:
            "Our approach is user-first. We craft intuitive interfaces that offer smooth, consistent experiences across devices. With a strong focus on pixel perfection, responsiveness, and data-driven insights, we refine designs to enhance usability and elevate the customer journey.",
        img: "/service-graphics.png",
    },
    webapp: {
        title: "Website App Development",
        description:
            "Our approach is user-first. We craft intuitive interfaces that offer smooth, consistent experiences across devices. With a strong focus on pixel perfection, responsiveness, and data-driven insights, we refine designs to enhance usability and elevate the customer journey.",
        img: "/service-webapp.png",
    },
    mobile: {
        title: "Mobile App Development",
        description:
            "Our approach is user-first. We craft intuitive interfaces that offer smooth, consistent experiences across devices. With a strong focus on pixel perfection, responsiveness, and data-driven insights, we refine designs to enhance usability and elevate the customer journey.",
        img: "/service-mobile.png",
    },
    cms: {
        title: "CMS & CRM Solutions",
        description:
            "Our approach is user-first. We craft intuitive interfaces that offer smooth, consistent experiences across devices. With a strong focus on pixel perfection, responsiveness, and data-driven insights, we refine designs to enhance usability and elevate the customer journey.",
        img: "/service-cms.png",
    },
    erp: {
        title: "ERP Solutions",
        description:
            "Our approach is user-first. We craft intuitive interfaces that offer smooth, consistent experiences across devices. With a strong focus on pixel perfection, responsiveness, and data-driven insights, we refine designs to enhance usability and elevate the customer journey.",
        img: "/service-erp.png",
    },
    aiml: {
        title: "AI/ML Development",
        description:
            "Our approach is user-first. We craft intuitive interfaces that offer smooth, consistent experiences across devices. With a strong focus on pixel perfection, responsiveness, and data-driven insights, we refine designs to enhance usability and elevate the customer journey.",
        img: "/service-aiml.png",
    },
    shopify: {
        title: "Shopify Development",
        description:
            "Our approach is user-first. We craft intuitive interfaces that offer smooth, consistent experiences across devices. With a strong focus on pixel perfection, responsiveness, and data-driven insights, we refine designs to enhance usability and elevate the customer journey.",
        img: "/service-shopify.png",
    },
    wordpress: {
        title: "WordPress Development",
        description:
            "Our approach is user-first. We craft intuitive interfaces that offer smooth, consistent experiences across devices. With a strong focus on pixel perfection, responsiveness, and data-driven insights, we refine designs to enhance usability and elevate the customer journey.",
        img: "/service-wordpress.png",
    },
};


export default function Home() {
    const [active, setActive] = useState("uxui");
    const service = services[active];

    return (
        <div className="font-sans">
            <div className="relative">
                <section className="text-center pt-16 bg-gray-00 md:px-16 py-0">
                    <h1 className="text-4xl font-bold">
                        Turn Your Vision Into Reality With
                    </h1>
                    <h2 className="text-4xl font-bold text-blue-600 mt-2">
                        Expert Developers
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto mt-4">
                        We help startups and businesses build high-quality software.
                    </p>
                    <div className="max-w-6xl mx-auto mt-8">
                        <img src={banner} alt="Banner" className="w-full h-auto" />
                    </div>
                </section>

                <section className="py-12 max-w-6xl absolute mx-auto text-center bg-blue-800 rounded-xl" style={{
                    bottom: "-144px",
                    transform: "translate(-50%, -0%)",
                    left: "50%",
                    width: "100%",
                    zIndex: "-9",
                }}>
                    <div className="flex flex-wrap justify-center gap-3">
                        {tags.map((tag, i) => (
                            <span
                                key={i}
                                className="px-4 py-2 border border-white text-white rounded-full text-sm">
                                {tag}
                            </span>
                        ))}
                    </div>
                </section>
            </div>

            {/* SERVICES */}

            <section className="py-20 mt-32">
                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-5xl font-extrabold">
                        <span className="text-blue-600 underline decoration-green-500 decoration-4 underline-offset-4">
                            Services
                        </span>{" "}
                        We Deliver
                    </h2>
                    <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-base">
                        We understand that every business is unique, so we take the time to
                        understand your requirements and deliver custom technology solutions
                        aligned with your brand and goals.
                    </p>
                </div>

                {/* Tab bar + Card wrapper */}
                <div className="max-w-6xl mx-auto px-4">
                    {/* Tabs */}
                    <div className="flex items-center gap-1 border border-gray-200 rounded-xl px-4 py-1 w-fit mx-auto mb-0 bg-white shadow-sm flex-wrap justify-center">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActive(tab.id)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${active === tab.id
                                    ? "bg-blue-600 text-white shadow"
                                    : "text-gray-600 hover:text-blue-600"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Service Card */}
                    <div className="relative rounded-2xl overflow-hidden bg-blue-50 mt-0 flex items-stretch min-h-[300px]">
                        {/* Left content */}
                        <div className="flex flex-col justify-center px-12 py-12 w-full max-w-lg z-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                {service.title}
                            </h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-8">
                                {service.description}
                            </p>
                            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-6 py-3 rounded-lg w-fit transition-colors duration-200">
                                View Details
                                <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2.5}
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                                    />
                                </svg>
                            </button>
                        </div>

                        {/* Right image — fills remaining space, slightly overflowing top/bottom */}
                        <div className="flex-1 relative hidden md:block">
                            <img
                                src={service.img}
                                alt={service.title}
                                className="absolute inset-0 w-full h-full object-cover object-center"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* PROCESS */}
            <section className="py-16 bg-gray-50 text-center">
                <h2 className="text-3xl font-bold">
                    Our <span className="text-blue-600">Process</span>
                </h2>

                <div className="grid md:grid-cols-4 gap-6 mt-10 max-w-6xl mx-auto">
                    {["Discover", "Design", "Build", "Deliver"].map((step, i) => (
                        <div key={i} className="p-6 border rounded-xl">
                            <h3 className="font-semibold">{step}</h3>
                            <p className="text-gray-500 text-sm mt-2">
                                Simple explanation of {step}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* INDUSTRIES */}
            <section className="py-16 text-center">
                <h2 className="text-3xl font-bold">
                    <span className="text-blue-600">Industries</span> We Work In
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-10 max-w-6xl mx-auto">
                    {industries.map((item, i) => (
                        <div
                            key={i}
                            className="p-4 border rounded-lg text-sm font-medium"
                        >
                            {item}
                        </div>
                    ))}
                </div>
            </section>

            {/* STATS */}
            <section className="py-16 bg-blue-700 text-white text-center">
                <div className="grid md:grid-cols-5 gap-6 max-w-6xl mx-auto">
                    {["10+ Team", "15+ Clients", "5+ Countries", "2+ Years", "20+ Projects"].map((stat, i) => (
                        <div key={i} className="text-xl font-bold">
                            {stat}
                        </div>
                    ))}
                </div>
            </section>

            {/* PROJECTS */}
            <section className="py-16 text-center">
                <h2 className="text-3xl font-bold">
                    Our <span className="text-blue-600">Work</span>
                </h2>

                <div className="grid md:grid-cols-3 gap-6 mt-10 max-w-6xl mx-auto">
                    {projects.map((p, i) => (
                        <div key={i} className="border rounded-xl overflow-hidden">
                            <img src={p.img} alt="" className="w-full h-40 object-cover" />
                            <div className="p-4 font-semibold">{p.title}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-blue-600 text-white text-center">
                <h2 className="text-3xl font-bold">Ready To Scale Your Vision?</h2>
                <button className="mt-6 px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold">
                    Contact Us
                </button>
            </section>
        </div>
    );
}
