// Contact form delivery via Web3Forms (called from the browser).
// The access key is public by design: it only lets someone submit this form,
// and submissions go to the inbox registered with Web3Forms.
const WEB3FORMS_ACCESS_KEY = "99700d04-6100-4322-8b4c-cc99c59c6ba0"

export async function submitContactForm(formData: {
  name: string
  email: string
  company: string
  projectDetails: string
  budgetRange: string
}): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New website enquiry: ${formData.name}`,
        from_name: "WeCode4U Website",
        name: formData.name,
        email: formData.email,
        replyto: formData.email,
        company: formData.company || "Not provided",
        budget_range: formData.budgetRange || "Not selected",
        message: formData.projectDetails,
      }),
    })
    const data = await response.json().catch(() => null)
    if (response.ok && data?.success) return { success: true }
    console.error("Web3Forms error:", data)
    return { success: false, error: "Failed to send. Please email info@wecode4u.com instead." }
  } catch (error) {
    console.error("Form submission error:", error)
    return { success: false, error: "An unexpected error occurred. Please email info@wecode4u.com instead." }
  }
}
