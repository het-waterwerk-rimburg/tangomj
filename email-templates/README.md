# Email templates (Make.com)

HTML emails that Make.com sends after the contact form on tangomj.nl. They are not
part of the website build: paste a file's HTML into the email module of the Make
scenario (content type HTML). Newsletter emails for Brevo live in `newsletter-templates/`.

| File | When Make sends it | Language |
|---|---|---|
| `1_regular-classes-info.en.html` | Contact form with topic "Regular lessons": times, prices, venue, Google Maps and WhatsApp community | English |
| `2_private-lessons-info.en.html` | Contact form with topic "Private lessons": we received the message and will contact them to agree on days, times, location and price | English |

- `{{1.name}}` is the `name` field of the contact-form webhook (module 1). If the webhook
  has another module number in the scenario, change the `1`. Other form fields: `email`,
  `subject`, `message`, `website`.
- The logo is `https://www.tangomj.nl/email/tangomj-logo.png` (see `newsletter-templates/README.md`).
- Layout: tables and inline styles only, because email clients drop `<style>` blocks,
  flexbox, grid and CSS variables.
- Name new templates `<number>_<purpose>.<language>.html` (e.g. `2_private-lessons-info.en.html`).
