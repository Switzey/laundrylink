import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const validRoles = new Set(["customer", "vendor", "both", "other"]);

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function clean(value: unknown, maxLength = 500) {
  return String(value || "").trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Honeypot field. Real users should never fill this.
    if (clean(body.company)) {
      return NextResponse.json({ message: "Submitted successfully." });
    }

    const fullName = clean(body.fullName, 120);
    const email = clean(body.email, 160).toLowerCase();
    const phone = clean(body.phone, 40);
    const city = clean(body.city, 120);
    const role = clean(body.role, 30);
    const interest = clean(body.interest, 1000);

    if (!fullName) {
      return NextResponse.json({ message: "Full name is required." }, { status: 400 });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ message: "A valid email address is required." }, { status: 400 });
    }

    if (!validRoles.has(role)) {
      return NextResponse.json({ message: "Please choose a valid waitlist category." }, { status: 400 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      return NextResponse.json(
        {
          message:
            "Waitlist is not connected yet. Add Supabase environment variables before accepting signups.",
        },
        { status: 503 }
      );
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false },
    });

    const { error } = await supabase.from("waitlist").insert({
      full_name: fullName,
      email,
      phone,
      city,
      role,
      interest,
      source: process.env.WAITLIST_SOURCE || "landing_page",
    });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { message: "You are already on the LaundryLink waitlist." },
          { status: 409 }
        );
      }

      console.error("Waitlist insert error:", error);
      return NextResponse.json(
        { message: "Unable to save your details right now. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: "You have successfully joined the LaundryLink waitlist.",
    });
  } catch (error) {
    console.error("Waitlist route error:", error);
    return NextResponse.json(
      { message: "Invalid request. Please check your details and try again." },
      { status: 400 }
    );
  }
}
