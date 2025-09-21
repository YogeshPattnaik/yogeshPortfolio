"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormState = {
  message: string;
  errors: {
    name?: string;
    email?: string;
    message?: string;
  } | null;
};

export async function sendContactMessage(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    const fieldErrors = validatedFields.error.flatten().fieldErrors;
    return {
      message: "Please correct the errors below.",
      errors: {
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        message: fieldErrors.message?.[0],
      },
    };
  }
  
  // Here you would typically send an email or save to a database.
  // We'll simulate a delay and success response.
  try {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Received contact message:", validatedFields.data);

    return {
      message: "Your message has been sent successfully!",
      errors: null,
    };
  } catch (error) {
    return {
      message: "An unexpected error occurred. Please try again.",
      errors: null,
    };
  }
}
