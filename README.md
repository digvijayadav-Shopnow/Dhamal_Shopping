# DHAMAL SHOPPING — GitHub Pages website

A responsive static storefront built with HTML, CSS and JavaScript.

## Files
- `index.html` — website structure
- `style.css` — luxury black-and-white responsive design
- `products.js` — store contact/payment settings and editable product catalogue
- `script.js` — search, category filters, cart, WhatsApp and UPI actions
- `images/` — add your product photos here

## Publish free with GitHub Pages
1. Download and unzip `dhamal-shopping.zip`.
2. Open your GitHub repository: `https://github.com/digvijayadav-Shopnow`
3. Open the repository and choose **Add file → Upload files**.
4. Upload the contents of this folder (not the outer folder itself). Ensure `index.html` is in the repository root.
5. Commit the upload to the `main` branch.
6. Open **Settings → Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Select branch `main`, folder `/ (root)`, then **Save**.
9. Wait for the Pages deployment and open the website URL shown in Settings → Pages.

## Change products
Open `products.js`. Edit the sample products or add your own. Prices are example values and must be updated before launch.

To add a product photo:
1. Create an `images` folder in the repository.
2. Upload your photo, for example `black-tshirt.jpg`.
3. Set the product's image field to `images/black-tshirt.jpg`.

Example:
```js
{
  id: 15,
  name: "Black T-Shirt",
  category: "Fashion",
  price: 499,
  oldPrice: 699,
  tag: "NEW",
  image: "images/black-tshirt.jpg",
  description: "Classic black cotton T-shirt."
}
```

## Change WhatsApp and UPI details
At the top of `products.js`, update:
- `whatsappNumber`: country code + number, digits only (India example: `919876543210`)
- `upiId`: your verified UPI ID

## Important payment and order notes
- The WhatsApp button opens a pre-filled order message. The customer still needs to press Send.
- The UPI button opens a UPI app with the cart subtotal as the requested amount. It does not verify payment or confirm an order.
- Confirm stock, delivery charges and final amount with the customer before they pay.
- This static site does not include customer accounts, an order database, a secure admin panel, automatic payment verification, shipping integration or inventory management.
- Sample products and prices are placeholders. Replace them with real products, accurate prices and your own product images before publishing.
- `hello@dhamalshopping.com` is a sample contact email in the footer. Replace it with your actual business email or remove it.

## Free hosting
GitHub Pages can host this static website free on a public repository. A custom domain such as `dhamalshop.com` is optional and generally requires purchasing the domain separately.
