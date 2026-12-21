'use client';

import { useActionState } from 'react';
import { FormState, submitForm } from "@/app/action";

const initialState: FormState = {
    success: false,
    message: "",
};

export default function ContactForm() {
    const [state, formAction, isPending] = useActionState(
        submitForm,
        initialState
    );

    return (
        <section
            id="contact"
            className="bg-gray-50 px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20"
        >
            <div className="mx-auto max-w-2xl rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-8 md:p-10">

                {/* عنوان فرم */}
                <h2 className="mb-6 text-center text-xl font-bold text-gray-900 sm:mb-8 sm:text-2xl">
                    ارسال درخواست مشاوره
                </h2>

                <form action={formAction} className="space-y-5">

                    {/* نام و نام خانوادگی */}
                    <div>
                        <label
                            htmlFor="name"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            نام و نام خانوادگی
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            autoComplete="name"
                            className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none transition focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 sm:text-base"
                            placeholder="نام شما..."
                        />
                    </div>

                    {/* شماره تماس */}
                    <div>
                        <label
                            htmlFor="phone"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            شماره تماس
                        </label>

                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            required
                            autoComplete="tel"
                            dir="ltr"
                            className="w-full rounded-lg border border-gray-300 p-3 text-left text-sm outline-none transition focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 sm:text-base"
                            placeholder="0912..."
                        />
                    </div>

                    {/* ایمیل */}
                    {/* ایمیل اختیاری */}
                    <div>
                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            ایمیل (اختیاری)
                        </label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            dir="ltr"
                            className="w-full rounded-lg border border-gray-300 p-3 text-left text-sm outline-none transition focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 sm:text-base"
                            placeholder="example@gmail.com (در صورت تمایل)"
                        />
                    </div>                                                                                                                                                                                                                                                                                                   
                    {/* متن پیام */}
                    <div>
                        <label
                            htmlFor="message"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            متن پیام
                        </label>

                        <textarea
                            id="message"
                            name="message"
                            rows={4}
                            required
                            className="w-full resize-y rounded-lg border border-gray-300 p-3 text-sm leading-7 outline-none transition focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 sm:text-base"
                            placeholder="شرح مختصر مشکل حقوقی..."
                        />
                    </div>

                    {/* دکمه ارسال */}
                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full rounded-lg bg-blue-900 py-3.5 text-sm font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-blue-400 sm:text-base"
                    >
                        {isPending ? "در حال ارسال ..." : "ارسال درخواست"}
                    </button>

                </form>

                {/* پیام وضعیت */}
                {state?.message && (
                    <div
                        role="status"
                        aria-live="polite"
                        className={`mt-6 rounded-lg p-4 text-center text-sm leading-7 sm:text-base ${state.success
                                ? 'bg-green-50 text-green-700'
                                : 'bg-red-50 text-red-700'
                            }`}
                    >
                        {state.message}
                    </div>
                )}

            </div>
        </section>
    );
}
