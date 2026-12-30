const formatter = new Intl.NumberFormat("en-us", {
  style: "currency",
  currency: "USD",
});

function formatPrice(cents: number) {
  return formatter.format(cents / 100);
}

export default formatPrice;
