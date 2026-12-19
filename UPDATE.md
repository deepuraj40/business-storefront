# Updating the storefront data

The product catalogue lives in `products.json`. That is the main file to edit when you want to change products later.

## Easiest way

Ask RAM in chat, for example:

> Add a product called Blue Hoodie, category Apparel, price $45, compare-at price $90, colours black and blue.

RAM can update `products.json`, push the change to GitHub, and GitHub Pages will redeploy the site automatically.

## Edit it yourself on GitHub

1. Open the repository on GitHub.
2. Open `products.json`.
3. Click the pencil icon to edit.
4. Change a product name, price, category, colours, or copy an existing product block to add a new product.
5. Click **Commit changes**.
6. Wait for the GitHub Pages deployment to finish, then refresh the site.

## Product fields

- `id`: unique short name with hyphens, for example `blue-hoodie`
- `name`: product name shown on the site
- `category`: `Apparel` or `Travel`
- `price`: current selling price
- `compareAt`: original price shown struck through
- `colors`: list of colour hex codes
- `initials`: short letters shown on the product card
- `gradient`: card background colours
- `newArrival`: `true` to show it in New arrivals, otherwise `false`

Keep commas between product blocks and do not add a comma after the last product.
