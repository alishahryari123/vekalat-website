export default function Hero() {
    return (
        <section className="bg-gray-50 px-4 py-16 text-center sm:px-6 sm:py-20 md:px-8 md:py-28">

            {/* عنوان اصلی */}
            <h1 className="mx-auto mb-5 max-w-4xl text-3xl leading-relaxed font-bold text-gray-900 sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
                دفاع قدرتمند، آرامش خاطر شما
            </h1>

            {/* توضیحات */}
            <p className="mx-auto mb-8 max-w-2xl text-base leading-8 text-gray-600 sm:mb-10 sm:text-lg">
                با بیش از ۱۰ سال تجربه در پرونده‌های حقوقی و کیفری، در کنار شما هستم تا از حقوق قانونی‌تان دفاع کنم.
            </p>

            {/* دکمه‌ها */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">

                <a
                    href="#contact"
                    className="w-full max-w-xs rounded-lg bg-blue-900 px-8 py-3 text-center font-semibold text-white transition duration-300 hover:bg-blue-800 sm:w-auto"
                >
                    رزرو نوبت
                </a>

                <a
                    href="#services"
                    className="w-full max-w-xs rounded-lg border border-blue-900 px-8 py-3 text-center font-semibold text-blue-900 transition duration-300 hover:bg-blue-900 hover:text-white sm:w-auto"
                >
                    مشاهده خدمات
                </a>

            </div>

        </section>
    );
}
















