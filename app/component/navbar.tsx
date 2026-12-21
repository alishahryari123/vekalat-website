"use client";

import { useState } from "react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="relative flex items-center justify-between border-b border-gray-200 bg-white px-4 py-4 sm:px-6 md:px-8 md:py-6">

            {/* نام وکیل */}
            <div className="text-lg font-bold text-gray-800 sm:text-xl md:text-2xl">
                علیرضا شهریاری گرایی
            </div>

            {/* منوی دسکتاپ */}
            <ul className="hidden items-center gap-8 text-gray-600 md:flex">
                <li><a href="#" className="transition hover:text-blue-900">خانه</a></li>
                <li><a href="#services" className="transition hover:text-blue-900">خدمات</a></li>
                <li><a href="#about" className="transition hover:text-blue-900">درباره من</a></li>
                <li><a href="#contact" className="transition hover:text-blue-900">تماس</a></li>
            </ul>

            {/* دکمه مشاوره دسکتاپ */}
            <a
                href="#contact"
                className="hidden rounded-lg bg-blue-900 px-6 py-2 text-white transition hover:bg-blue-800 md:inline-block"
            >
                مشاوره رایگان
            </a>

            {/* دکمه منوی موبایل */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-center rounded-lg border border-gray-200 p-2 text-gray-800 md:hidden"
                aria-label="باز و بسته کردن منو"
                aria-expanded={isOpen}
            >
                {isOpen ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                )}
            </button>

            {/* منوی موبایل */}
            {isOpen && (
                <div className="absolute left-0 right-0 top-full z-50 border-b border-gray-200 bg-white p-5 shadow-lg md:hidden">
                    <ul className="flex flex-col gap-5 text-gray-700">
                        <li><a href="#" onClick={() => setIsOpen(false)}>خانه</a></li>
                        <li><a href="#services" onClick={() => setIsOpen(false)}>خدمات</a></li>
                        <li><a href="#about" onClick={() => setIsOpen(false)}>درباره من</a></li>
                        <li><a href="#contact" onClick={() => setIsOpen(false)}>تماس</a></li>
                    </ul>

                    <a
                        href="#contact"
                        onClick={() => setIsOpen(false)}
                        className="mt-5 block rounded-lg bg-blue-900 px-5 py-3 text-center text-white transition hover:bg-blue-800"
                    >
                        مشاوره رایگان
                    </a>
                </div>
            )}

        </nav>
    );
}
















