"use server"

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

const CONTACT_RECIPIENTS = [
  "info@wecode4u.com",
  "alind.gupta@wecode4u.com",
  "shashwat.gupta@wecode4u.com",
  "aniruddh.gupta@wecode4u.com",
]

export async function submitContactForm(formData: {
  name: string
  email: string
  company: string
  projectDetails: string
  budgetRange: string
}) {
  const RESEND_API_KEY = process.env.RESEND_API_KEY

  if (!RESEND_API_KEY) {
    console.error("Missing RESEND_API_KEY environment variable")
    return { success: false, error: "Server configuration error: Email service is not configured." }
  }

  try {
    const name = escapeHtml(formData.name)
    const email = escapeHtml(formData.email)
    const company = escapeHtml(formData.company)
    const budgetRange = escapeHtml(formData.budgetRange)
    const projectDetails = escapeHtml(formData.projectDetails)

    const htmlBody = `
      <h2>New WeCode4U Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Company:</strong> ${company || "Not provided"}</p>
      <p><strong>Budget Range:</strong> ${budgetRange || "Not selected"}</p>
      <br />
      <h3>Project Details:</h3>
      <p style="white-space: pre-wrap;">${projectDetails}</p>
    `

    // By default Resend provides an onboarding email domain for testing.
    // In production, set RESEND_FROM_EMAIL to an authenticated wecode4u.com sender.
    const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev"

    // Strip line breaks from the subject to prevent header injection.
    const subjectName = String(formData.name ?? "").replace(/[\r\n]+/g, " ")

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: CONTACT_RECIPIENTS,
        reply_to: formData.email,
        subject: `New WeCode4U Contact Form Submission: ${subjectName}`,
        html: htmlBody,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => null)
      console.error("Resend API error:", errorData)
      return { success: false, error: "Failed to send email. Please try again later." }
    }

    return { success: true }
  } catch (error) {
    console.error("Form submission error:", error)
    return { success: false, error: "An unexpected error occurred." }
  }
}
