const formatter = new Intl.NumberFormat("en-us", {
  style: "currency",
  currency: "USD",
});

// Turn cents into a price: 1799 is $17.99
function formatPrice(cents: number) {
  return formatter.format(cents / 100);
}

export default formatPrice;
