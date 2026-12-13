import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);
    const { data, error } = await resend.emails.send({
      from: 'Big Ty Beats <noreply@bigtybeats.com>',
      to: [email],
      subject: 'Your Beat Purchase - Download Links',
      html: generatePurchaseEmailHtml(orderDetails),
    });

    if (error) {
      console.error('Error sending purchase email:', error);
      throw new Error('Failed to send purchase email');
    }

    return data;
  } catch (error) {
    console.error('Error in sendPurchaseEmail:', error);
    throw error;
  }
}

function generatePurchaseEmailHtml(orderDetails) {
  const { items, total, downloadLinks } = orderDetails;

  const itemsHtml = items.map(item => `
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.beatName}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee;">${item.licenseType}</td>
      <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right;">$${item.price}</td>
    </tr>
  `).join('');

  const downloadLinksHtml = downloadLinks.map(link => `
    <div style="margin: 10px 0;">
      <a href="${link.url}" style="background-color: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Download ${link.beatName} (${link.licenseType})</a>
    </div>
  `).join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Your Beat Purchase</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h1 style="color: #007bff;">Thank you for your purchase!</h1>

      <p>Hi there,</p>

      <p>Thank you for purchasing beats from Big Ty Beats! Your payment has been processed successfully. Here are the details of your order:</p>

      <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
        <thead>
          <tr style="background-color: #f8f9fa;">
            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #dee2e6;">Beat Name</th>
            <th style="padding: 10px; text-align: left; border-bottom: 2px solid #dee2e6;">License</th>
            <th style="padding: 10px; text-align: right; border-bottom: 2px solid #dee2e6;">Price</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
        <tfoot>
          <tr style="background-color: #f8f9fa; font-weight: bold;">
            <td colspan="2" style="padding: 10px; text-align: right;">Total:</td>
            <td style="padding: 10px; text-align: right;">$${total}</td>
          </tr>
        </tfoot>
      </table>

      <h2>Download Your Beats</h2>
      <p>Click the download links below to get your beats. These links are secure and will expire in 7 days for your protection.</p>

      ${downloadLinksHtml}

      <p style="margin-top: 30px;">If you have any questions or need help, feel free to reply to this email.</p>

      <p>Happy producing!<br>
      Big Ty Beats Team</p>

      <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">

      <p style="font-size: 12px; color: #666;">
        This email was sent to you because you made a purchase at Big Ty Beats.
        If you didn't make this purchase, please ignore this email.
      </p>
    </body>
    </html>
  `;
}