export function PurchaseEmail({ customerName, items, orderNumber }) {
  return `
    <div style="font-family: Arial, sans-serif; color: #111;">
      <h1>BIG TY BEATS Order Complete</h1>
      <p>Thank you ${customerName || "for your purchase"}.</p>
      <p>Your order <strong>#${orderNumber}</strong> is complete.</p>
      <ul>
        ${items
          .map(
            (item) => `
          <li>
            <strong>${item.beatTitle}</strong> — ${item.licenseName}<br/>
            Download: <a href="${item.downloadUrl}">${item.downloadUrl}</a>
          </li>
        `
          )
          .join("")}
      </ul>
      <p>Soundtrack For Pain And Victory</p>
    </div>
  `;
}