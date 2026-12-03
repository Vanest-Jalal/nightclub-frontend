"use server";

import { contactSchema } from "@/schemas/contactSchema";

export async function createContactMessage(data) {
  const result = contactSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      message: "Please check your information.",
    };
  }

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/contact_messages`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...result.data,
          date: new Date().toISOString(),
        }),
      },
    );

    if (!response.ok) {
      return {
        success: false,
        message: "Your message could not be sent.",
      };
    }

    return {
      success: true,
      message: "Your message has been sent!",
    };
  } catch {
    return {
      success: false,
      message: "Could not connect to the server.",
    };
  }
}
