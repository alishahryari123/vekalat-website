
'use server'

import { ContactFormSchema, BookingFormSchema } from '@/lib/schema';

// --- انواع داده‌ها ---
export type BookingState = {
    success: boolean;
    message: string;
    errors?: {
        name?: string[];
        phone?: string[];
        date?: string[];
        time?: string[];
        serviceType?: string[];
    };
}

export type FormState = {
    success: boolean;
    message: string;
    errors?: {
        name?: string[];
        email?: string[];
        phone?: string[];
        message?: string[];
    };
}

// --- اکشن فرم رزرو نوبت ---
export async function submitBooking(
    prevState: BookingState,
    formData: FormData
): Promise<BookingState> {

    const rawData = Object.fromEntries(formData.entries());
    const result = BookingFormSchema.safeParse(rawData);

    if (!result.success) {
        return {
            success: false,
            message: "خطا در اعتبارسنجی رزرو",
            errors: result.error.flatten().fieldErrors,
        };
    }

    const { name, phone, date, time, serviceType } = result.data;

    console.log("رزرو جدید:", {
        name,
        phone,
        date,
        time,
        serviceType,
    });

    return {
        success: true,
        message: `درخواست نوبت شما برای تاریخ ${date} با موفقیت ثبت شد.`
    };
}

// --- اکشن فرم تماس ---
export async function submitForm(
    prevState: FormState,
    formData: FormData
): Promise<FormState> {

    const rawData = Object.fromEntries(formData.entries());
    const result = ContactFormSchema.safeParse(rawData);

    if (!result.success) {
        return {
            success: false,
            message: "خطا در اعتبارسنجی فرم",
            errors: result.error.flatten().fieldErrors,
        };
    }

    const { name, email, phone, message } = result.data;

    console.log("درخواست مشاوره جدید:", {
        name,
        email: email || "وارد نشده",
        phone,
        message,
    });

    return {
        success: true,
        message: "درخواست مشاوره شما با موفقیت ثبت شد."
    };
}
