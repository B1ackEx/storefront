# Kadak: Brand and Promotion Storefront

Kadak is an original tea brand for Lahore. This project is its online store and a marketer page.

- **Brand name:** Kadak
- **Logo:** a chai cup seen from above (SVG in the header)
- **Slogan:** Strong tea. No shortcuts.
- **Target customer:** office teams and chai-loving homes in Lahore who want a proper cup without a trip to the dhaba
- **Live site:** https://YOUR-USERNAME.github.io/storefront/
- **Repository:** https://github.com/YOUR-USERNAME/storefront

## Store (`index.html`)

- 9 products with prices
- Cross-selling: "Goes well with" suggestions based on the cart
- Upselling: offer to swap the 250 g Classic Tea for the 500 g Family Pack
- Flash-sale countdown (15% off two products)
- Working coupon code: `KADAK10` gives 10% off
- Free-shipping progress bar (free delivery from PKR 3,000)
- Loyalty points: 1 point per PKR 100 spent, 100 points = PKR 50 off
- Email sign-up with validation (gives 100 welcome points)

## Marketer page (`marketer.html`)

- Four persona cards (geographic, demographic, psychographic, behavioural). "Feature on store" changes the featured products on the store.
- Promotion planner for six tools, each marked above or below the line, with a budget split
- Market share calculator with a bar chart and a growth what-if
- Three non-competing partner brands with cross-promotion ideas

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Store |
| `marketer.html` | Marketer page |
| `style.css` | Styling for both pages |
| `script.js` | All logic for both pages |

Plain HTML, CSS and JavaScript. No backend. Cart, points, emails and marketer choices are saved in `localStorage`. The only external resource is Google Fonts, with system fonts as a fallback.

## Notes

- Nothing can be bought: "Place order" is a demo and takes no payment.
- The flash-sale timer restarts every 2 hours so the sale can always be demonstrated.
- Prices, personas, market numbers and partner brands are samples and examples. No partner agreement exists.

## Run locally

Open `index.html` in a browser.

## Publish

GitHub Pages: Settings, Pages, deploy from branch `main`, folder `/ (root)`.
