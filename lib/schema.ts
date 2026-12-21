
import { z } from 'zod';

export const ContactFormSchema = z.object({
    name: z.string().min(2, "نام باید حداقل ۲ حرف باشد"),

    // ایمیل اختیاری است؛ اگر وارد شود باید معتبر باشد
    email: z.union([
        z.literal(''),
        z.string().email("ایمیل معتبر نیست")
    ]).optional(),

    phone: z.string().regex(
        /^09\d{9}$/,
        "شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد"
    ),

    message: z.string().min(10, "پیام باید حداقل ۱۰ حرف باشد"),
});

export const BookingFormSchema = z.object({
    name: z.string().min(2, "نام الزامی است"),
    phone: z.string().regex(/^09\d{9}$/, "شماره موبایل اشتباه است"),
    date: z.string().refine((date) => {
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return selectedDate >= today;
    }, {
        message: "تاریخ رزرو نمی‌تواند مربوط به گذشته باشد"
    }),
    time: z.string().min(1, "ساعت را انتخاب کنید"),
    serviceType: z.string().min(1, "نوع سرویس را انتخاب کنید"),
});

