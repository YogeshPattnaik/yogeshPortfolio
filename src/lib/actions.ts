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
  
  const { name, email, message } = validatedFields.data;

  // --- START: Email Sending Logic Placeholder ---
  // TODO: Replace this section with your chosen email sending service (e.g., Resend, SendGrid, Nodemailer).
  //
  // Example using a hypothetical email service:
  //
  // import { sendEmail } from 'your-email-service';
  // try {
  //   await sendEmail({
  //     from: 'your-portfolio@your-domain.com',
  //     to: 'your-email@example.com', // Your personal email address
  //     subject: `New message from ${name}`,
  //     html: `<p>You received a new message from your portfolio contact form.</p>
  //            <p><strong>Name:</strong> ${name}</p>
  //            <p><strong>Email:</strong> ${email}</p>
  //            <p><strong>Message:</strong></p>
  //            <p>${message}</p>`,
  //   });
  //
  // --- END: Email Sending Logic Placeholder ---


  // For now, we will log the data to the console and simulate a successful response.
  try {
    console.log("--- New Contact Form Submission ---");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);
    console.log("-----------------------------------");
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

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
