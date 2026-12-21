// components/About.tsx

import Image from "next/image";
import ax from "@/public/علیرضا.jpg";

export default function About() {
    return (
        <section
            id="about"
            className="bg-white px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20"
        >
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 md:flex-row md:gap-12">

                {/* تصویر وکیل */}
                <div className="relative w-full overflow-hidden rounded-2xl md:w-1/2">
                    <Image
                        src={ax}
                        width={500}
                        height={500}
                        alt="تصویر علیرضا شهریاری گرایی"
                        className="h-auto max-h-[450px] w-full rounded-2xl object-cover transition-transform duration-500 hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                </div>

                {/* متن درباره من */}
                <div className="w-full text-right md:w-1/2">

                    <h2 className="mb-5 text-2xl leading-relaxed font-bold text-gray-900 sm:mb-6 sm:text-3xl">
                        تجربه و تخصص در کنار شما
                    </h2>

                    <p className="mb-6 text-sm leading-8 text-gray-600 sm:text-base">
                        من با بیش از ۱۰ سال سابقه در دادگاه‌های کیفری و حقوقی،
                        معتقدم که هر پرونده‌ای نیاز به یک استراتژی اختصاصی دارد.
                        هدف من در این دفتر وکالت، نه تنها پیروزی در پرونده،
                        بلکه کاهش استرس و فشار روانی برای موکلین است.
                    </p>

                    {/* نقل قول */}
                    <div className="border-r-4 border-blue-900 pr-4 text-sm leading-8 font-medium text-gray-800 italic sm:text-base">
                        عدالت، حق شماست؛ من راه رسیدن به آن را می‌دانم.
                    </div>

                </div>

            </div>
        </section>
    );
}
