'use client';

import { useActionState } from 'react';
import { submitBooking } from "@/app/action"; // مطمئن شوید مسیر درست است

export default function BookingPage() {
    // مقدار اولیه شامل errors هم هست
    const [state, formAction, isPending] = useActionState(submitBooking, {
        success: false, message: "", errors: {}
    });

    return (
        <div className="max-w-xl mx-auto p-8">
            <h2 className="text-2xl font-bold mb-6">رزرو نوبت مشاوره</h2>
            <form action={formAction} className="space-y-4">

                {/* فیلد نام */}
                <div>
                    <label className="block text-sm mb-1">نام و نام خانوادگی</label>
                    <input name="name" className="w-full p-2 border rounded" />
                    {state.errors?.name && <p className="text-red-500 text-sm">{state.errors.name[0]}</p>}
                </div>

                {/* فیلد تلفن */}
                <div>
                    <label className="block text-sm mb-1">شماره تماس</label>
                    <input name="phone" className="w-full p-2 border rounded" />
                    {state.errors?.phone && <p className="text-red-500 text-sm">{state.errors.phone[0]}</p>}
                </div>

                {/* تاریخ و ساعت */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm mb-1">تاریخ</label>
                        <input name="date" type="date" className="w-full p-2 border rounded" />
                        {state.errors?.date && <p className="text-red-500 text-sm">{state.errors.date[0]}</p>}
                    </div>
                    <div>
                        <label className="block text-sm mb-1">ساعت</label>
                        <input name="time" type="time" className="w-full p-2 border rounded" />
                        {state.errors?.time && <p className="text-red-500 text-sm">{state.errors.time[0]}</p>}
                    </div>
                </div>

                {/* نوع خدمات */}
                <div>
                    <label className="block text-sm mb-1">نوع خدمات</label>
                    <select name="serviceType" className="w-full p-2 border rounded">
                        <option value="consultation">مشاوره حضوری</option>
                        <option value="online">مشاوره تلفنی</option>
                    </select>
                </div>

                <button disabled={isPending} type="submit" className="w-full bg-blue-900 text-white p-3 rounded disabled:bg-gray-400">
                    {isPending ? "در حال ثبت..." : "ثبت نوبت"}
                </button>

                {/* پیام نتیجه کلی */}
                {state.message && (
                    <div className={`p-3 rounded ${state.success ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                        {state.message}
                    </div>
                )}
            </form>
        </div>
    );
}
