import { resend } from "@/lib/resend";
import { PurchaseEmail } from "@/components/purchase-email";

export async function fulfillOrder({
  customerEmail,
  customerName,
  orderNumber,
  purchasedItems,
}) {
  const deliveredItems = purchasedItems.map((item) => {
    return {
      ...item,
      downloadUrl: `${process.env.NEXT_PUBLIC_SITE_URL}/api/deliver-downloads?path=${encodeURIComponent(
        item.blobPath
      )}&order=${encodeURIComponent(orderNumber)}`,
    };
  });

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL,
    to: customerEmail,
    subject: `BIG TY BEATS - Your files are ready (#${orderNumber})`,
    html: PurchaseEmail({
      customerName,
      items: deliveredItems,
      orderNumber,
    }),
  });

  return deliveredItems;
}

    // For now, return the direct blob URL
    // Note: Vercel Blob URLs are publicly accessible by default
    return blobUrl;
  } catch (error) {
    console.error('Error generating secure download link:', error);
    throw new Error('Failed to generate download link');
  }
}

export function validatePurchaseData(orderId, paymentId, customerEmail, items) {
  if (!orderId || typeof orderId !== 'string') {
    throw new Error('Invalid order ID');
  }

  if (!paymentId || typeof paymentId !== 'string') {
    throw new Error('Invalid payment ID');
  }

  if (!customerEmail || !isValidEmail(customerEmail)) {
    throw new Error('Invalid customer email');
  }

  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Invalid items array');
  }

  // Validate each item
  for (const item of items) {
    if (!item.beatName || typeof item.beatName !== 'string') {
      throw new Error('Invalid beat name in item');
    }

    if (!item.licenseType || typeof item.licenseType !== 'string') {
      throw new Error('Invalid license type in item');
    }

    if (!item.price || typeof item.price !== 'number' || item.price <= 0) {
      throw new Error('Invalid price in item');
    }
  }

  return true;
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}