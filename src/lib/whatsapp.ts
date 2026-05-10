export function getWhatsAppOrderUrl(params: {
  productName: string;
  sizeLabel?: string;
  quantity: number;
  finalPrice: number;
  productUrl: string;
  whatsappNumber: string;
}) {
  const message = `Hi, I'm interested in ordering:
Product: ${params.productName}
${params.sizeLabel ? `Size: ${params.sizeLabel}\n` : ""}Quantity: ${params.quantity}
Total Price: Rs. ${params.finalPrice.toLocaleString("en-IN")}
Link: ${params.productUrl}
Please confirm availability and delivery time.`;

  return `https://wa.me/${params.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppInquiryUrl(params: {
  name: string;
  email: string;
  phone: string;
  notes?: string;
  fileUrl?: string;
  whatsappNumber: string;
}) {
  const message = `Hello, I have a custom 3D printing request:

Name: ${params.name}
Email: ${params.email}
Phone: ${params.phone}

${params.notes ? `Notes/Specifications:\n${params.notes}\n` : ""}${params.fileUrl ? `\nFile Link: ${params.fileUrl}\n` : ""}
Please quote and confirm timeline.`;

  return `https://wa.me/${params.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppResponseUrl(params: {
  customerPhone: string;
  customerName?: string;
}) {
  const message = `Hi ${params.customerName || "there"}, regarding your 3D printing inquiry:

Quote: Rs. [amount]
Delivery: [X-Y] days
Materials: [listed]

Shall we proceed? Payment method: [options]`;
  return `https://wa.me/${params.customerPhone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
