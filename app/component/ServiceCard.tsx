// components/ServiceCard.tsx

type ServiceCardProps = {
    title: string;
    desc: string;
};

export default function ServiceCard({ title, desc }: ServiceCardProps) {
    return (
        <div className="h-full rounded-xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6 md:p-8">

            {/* عنوان کارت */}
            <h3 className="mb-3 text-lg font-bold leading-relaxed text-gray-900 sm:text-xl">
                {title}
            </h3>

            {/* توضیحات کارت */}
            <p className="text-sm leading-7 text-gray-600 sm:text-base sm:leading-relaxed">
                {desc}
            </p>

        </div>
    );
}
