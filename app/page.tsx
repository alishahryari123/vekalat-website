import Navbar from "./component/navbar";
import Hero from "./component/Hero";
import ServiceCard from "./component/ServiceCard";
import About from "./component/About";
import ContactForm from "./component/ContactForm";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-white">

      {/* هدر سایت */}
      <Navbar />

      {/* بخش اصلی */}
      <Hero />

      {/* بخش خدمات */}
      <section
        id="services"
        className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-6xl">

          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900 sm:mb-10 sm:text-3xl md:mb-12">
            حوزه‌های تخصصی
          </h2>

          {/* گرید خدمات */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">

            <ServiceCard
              title="حقوق خانواده"
              desc="مشاوره تخصصی در زمینه طلاق، مهریه، نفقه و حضانت فرزندان با رویکرد صلح‌آمیز."
            />

            <ServiceCard
              title="امور ملکی"
              desc="تنظیم قراردادهای دقیق، دعاوی خلع ید، تخلیه و مشکلات سند و مالکیت."
            />

            <ServiceCard
              title="دعاوی کیفری"
              desc="دفاع قدرتمند در پرونده‌های کلاهبرداری، خیانت در امانت و جرایم رایانه‌ای."
            />

          </div>
        </div>
      </section>

      {/* درباره من */}
      <div id="about" className="scroll-mt-24">
        <About />
      </div>

      {/* تماس با ما */}
      <div id="contact" className="scroll-mt-24">
        <ContactForm />
      </div>

      {/* فوتر */}
      <footer className="border-t border-gray-100 px-4 py-8 text-center text-sm text-gray-500 sm:py-10 sm:text-base">
        <p>تمامی حقوق برای دفتر وکالت محفوظ است</p>
      </footer>

    </main>
  );
}