"use server";

import { z } from "zod";
import { Resend } from "resend";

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
  
  const { name, email, message } = validatedFields.data;
  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const { data, error } = await resend.emails.send({
      // IMPORTANT: This 'from' address must be a domain you have verified in your Resend account.
      // For testing, Resend allows you to use 'onboarding@resend.dev'.
      from: 'Portfolio Contact Form <onboarding@resend.dev>',
      // IMPORTANT: Replace this with your personal email address to receive messages.
      to: ['your-email@example.com'],
      subject: `New message from ${name} via your portfolio`,
      reply_to: email,
      html: `<p>You received a new message from your portfolio contact form.</p>
             <p><strong>Name:</strong> ${name}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Message:</strong></p>
             <p>${message}</p>`,
    });

    if (error) {
      console.error("Error sending email:", error);
      return {
        message: `An error occurred while sending the email: ${error.message}`,
        errors: null,
      };
    }

    return {
      message: "Your message has been sent successfully!",
      errors: null,
    };
  } catch (error) {
    console.error("Error processing contact form:", error);
    return {
      message: "An unexpected error occurred on the server. Please try again.",
      errors: null,
    };
  }
}
