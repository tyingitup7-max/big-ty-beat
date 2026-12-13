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
          margin: '20px 0',
          backgroundColor: 'white'
        }}>
          <thead>
            <tr style={{ backgroundColor: '#f8f9fa' }}>
              <th style={{
                padding: '10px',
                textAlign: 'left',
                borderBottom: '2px solid #dee2e6'
              }}>Beat Name</th>
              <th style={{
                padding: '10px',
                textAlign: 'left',
                borderBottom: '2px solid #dee2e6'
              }}>License</th>
              <th style={{
                padding: '10px',
                textAlign: 'right',
                borderBottom: '2px solid #dee2e6'
              }}>Price</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr key={index}>
                <td style={{
                  padding: '10px',
                  borderBottom: '1px solid #eee'
                }}>{item.beatName}</td>
                <td style={{
                  padding: '10px',
                  borderBottom: '1px solid #eee'
                }}>{item.licenseType}</td>
                <td style={{
                  padding: '10px',
                  textAlign: 'right',
                  borderBottom: '1px solid #eee'
                }}>${item.price}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr style={{
              backgroundColor: '#f8f9fa',
              fontWeight: 'bold'
            }}>
              <td colSpan="2" style={{
                padding: '10px',
                textAlign: 'right'
              }}>Total:</td>
              <td style={{
                padding: '10px',
                textAlign: 'right'
              }}>${total}</td>
            </tr>
          </tfoot>
        </table>

        <h2 style={{ color: '#007bff', marginTop: '30px' }}>Download Your Beats</h2>
        <p>Click the download buttons below to get your beats. These links are secure and will remain active for your convenience.</p>

        <div style={{ marginTop: '20px' }}>
          {downloadLinks.map((link, index) => (
            <div key={index} style={{ margin: '10px 0' }}>
              <a
                href={link.url}
                style={{
                  backgroundColor: '#007bff',
                  color: 'white',
                  padding: '12px 24px',
                  textDecoration: 'none',
                  borderRadius: '5px',
                  display: 'inline-block',
                  fontWeight: 'bold'
                }}
              >
                Download {link.beatName} ({link.licenseType})
              </a>
            </div>
          ))}
        </div>

        <p style={{ marginTop: '30px' }}>
          If you have any questions or need help, feel free to reply to this email.
        </p>

        <p>Happy producing!<br />
        <strong>Big Ty Beats Team</strong></p>

        <hr style={{
          margin: '30px 0',
          border: 'none',
          borderTop: '1px solid #eee'
        }} />

        <p style={{
          fontSize: '12px',
          color: '#666'
        }}>
          This email was sent to you because you made a purchase at Big Ty Beats.
          If you didn&apos;t make this purchase, please ignore this email.
        </p>
      </div>
    </div>
  );
}