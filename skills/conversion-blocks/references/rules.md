# Sourced rules

Checked 2026-12-23. Each line comes from a page opened that day. Law changes; re-read the source
before relying on it. These are prompts to raise with the owner, not legal advice.

## Forms (W3C)

- Labels or instructions are provided where input is required (WCAG 3.3.2, level A).
  Target size for pointer inputs is at least 24 by 24 CSS pixels (2.5.8, level AA), with exceptions
  for enough spacing, an equivalent control, inline targets such as links in a sentence,
  browser-default controls and essential presentation. https://www.w3.org/TR/WCAG22/
- A detected input error identifies the item and describes the error in text (3.3.1, level A).
  https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html
- Status messages are exposed to assistive technology without taking focus (4.1.3, level AA),
  for example with `role="status"` or `role="alert"`.
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
- Error messages say how to fix the problem; success is confirmed; after a failed submit, focus
  goes to the first field with an error. https://www.w3.org/WAI/tutorials/forms/notifications/
- Spam: a honeypot is easy to implement and should be considered; a CAPTCHA often prevents people
  with disabilities from completing the task (W3C Group Draft Note, 2021).
  https://www.w3.org/TR/turingtest/

## FAQ

- `details` with `summary` gives a disclosure without script. A shared `name` allows only one open
  at a time. https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details

## Personal data (EU, GDPR)

Source: https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng

- Art. 5(1)(c): collect only what the purpose needs.
- Art. 7: a consent request is clearly separate from other matters; withdrawing is as easy as
  giving. Recital 32: pre-ticked boxes are not consent.
- Art. 13: at collection, people get the controller's identity, purposes and legal basis,
  recipients, transfers, retention, their rights and more.

## Raise with the owner if selling to consumers in Germany

- Total price is stated (PAngV § 3). https://www.gesetze-im-internet.de/pangv_2022/__3.html
- Distance sales: say VAT and other price parts are included, and whether delivery or other costs
  are added (PAngV § 6). https://www.gesetze-im-internet.de/pangv_2022/__6.html
- The order button says "zahlungspflichtig bestellen" or equally clear wording (BGB § 312j(3)).
  https://www.gesetze-im-internet.de/bgb/__312j.html
- Paid ongoing contracts concluded on a website need a cancellation button, "Verträge hier
  kündigen" or equally clear (BGB § 312k; exceptions apply).
  https://www.gesetze-im-internet.de/bgb/__312k.html
- Online distance contracts may need a withdrawal function, "Vertrag widerrufen" or equally
  clear (BGB § 356a; check scope and exceptions). https://www.gesetze-im-internet.de/bgb/__356a.html
- Advertising by email needs prior express consent, with a narrow existing-customer exception
  (UWG § 7). https://www.gesetze-im-internet.de/uwg_2004/__7.html

## Reviews and testimonials

- EU: banned are claiming reviews come from real users without reasonable checks, and submitting
  or commissioning false reviews or endorsements (Directive 2005/29/EC, Annex I points 23b and
  23c, inserted by Directive 2019/2161, Art. 3(7)).
  https://eur-lex.europa.eu/eli/dir/2019/2161/oj/eng
- US (FTC staff guidance): a business that posts testimonials on its own site could be liable if
  they are fake or false; the rule's only disclosure requirements concern certain situations with
  company insiders. https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers
