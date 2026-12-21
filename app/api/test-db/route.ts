
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";

export async function GET() {
    try {
        await connectDB();

        return NextResponse.json({
            success: true,
            message: "اتصال به MongoDB با موفقیت برقرار شد"
        });

    } catch (error) {
        console.error("MongoDB Error:", error);

        return NextResponse.json({
            success: false,
            message: "اتصال به دیتابیس برقرار نشد"
        }, { status: 500 });
    }
}
