export type FashionEnquiry = {
  fullName: string;
  businessName: string;
  mobile: string;
  email: string;
  city: string;
  region: string;
  businessType: string;
  solutions: string[];
  purpose: string;
  quantity: string;
  demoDate: string;
  website: string;
  requirements: string;
};

export function localDate() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function buildEnquiryMessage(form: FashionEnquiry, now = new Date()) {
  const lines = [
    "🌸 *LOTUS PRIME DIGITAL SOLUTIONS*",
    "",
    "🤖 *NEW LOTUS FASHION AI ENQUIRY*",
    "━━━━━━━━━━━━━━━━━━━━",
    "",
    `👤 *Name:* ${form.fullName}`,
    `🏢 *Business:* ${form.businessName}`,
    `📞 *Mobile:* ${form.mobile}`,
    ...(form.email ? [`📧 *Email:* ${form.email}`] : []),
    `📍 *City:* ${form.city}`,
    `📍 *State:* ${form.region}`,
    "",
    `🏬 *Business Type:*\n${form.businessType}`,
    "",
    `🖥️ *Interested Solutions:*\n${form.solutions.map((item) => `- ${item}`).join("\n")}`,
    "",
    `📋 *Enquiry Purpose:*\n${form.purpose}`,
    ...(form.quantity ? ["", `📦 *Required Quantity:*\n${form.quantity}`] : []),
    ...(form.demoDate ? ["", `📅 *Preferred Demo Date:*\n${form.demoDate}`] : []),
    ...(form.website ? ["", `🌐 *Business Website:*\n${form.website}`] : []),
    ...(form.requirements ? ["", `💬 *Additional Requirements:*\n${form.requirements}`] : []),
    "",
    "━━━━━━━━━━━━━━━━━━━━",
    "*Source:* Lotus Fashion AI Website",
    `*Enquiry Date:* ${new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }).format(now)} (India time)`,
  ];
  return lines.join("\n");
}

export function whatsappUrl(message: string) {
  return `https://wa.me/919363070456?text=${encodeURIComponent(message)}`;
}
