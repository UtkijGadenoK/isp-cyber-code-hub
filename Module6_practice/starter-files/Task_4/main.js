// Make the program code more compact using the techniques you have learned.

document.write('<h1>Your Order</h1>');

// Function to calculate price with a percentage discount.
// Returns the item price with the discount applied.
// price - original price
// percent - discount percentage
function getPercentDiscount(price, percent = 0) {
  let result = price - (price / 100) * percent;
  return result;
}

// Function that returns a <strong> element with text
function getStrong(text) {
  let result = `<strong>${text}</strong>`;
  return result;
}

// Function that creates a <p> element with text
function printParagraph(text) {
  document.write('<p>');
  document.write(text);
  document.write('</p>');
}

// Product 1
{
  let product = 'T-shirt'; // Name
  let price = 800; // Price
  let discount = 15;
  let finalPrice = getPercentDiscount(price, discount); // Discounted price
  printParagraph(
    `${getStrong(product)}, price: $${price} - ${discount}% = $${getStrong(finalPrice)}`,
  );
}

// Product 2
{
  let product = 'Socks'; // Name
  let price = 200; // Price
  let discount = 10;
  let finalPrice = getPercentDiscount(price, discount); // Discounted price
  printParagraph(
    `${getStrong(product)}, price: $${price} - ${discount}% = $${getStrong(finalPrice)}`,
  );
}

// Product 3
{
  let product = 'Pants'; // Name
  let price = 1000; // Price
  let discount = 5;
  let finalPrice = getPercentDiscount(price, discount); // Discounted price
  printParagraph(
    `${getStrong(product)}, price: $${price} - ${discount}% = $${getStrong(finalPrice)}`,
  );
}
