// Shared by the browser (instant feedback) and the server action (the check that counts).
export const PINCODE_PATTERN = /^[1-9]\d{5}$/;
export const PHONE_PATTERN = /^[6-9]\d{9}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Demo answer. Replace with a courier serviceability API. */
export function checkPincode(pincode: string): { ok: boolean; message: string } {
  return PINCODE_PATTERN.test(pincode.trim())
    ? { ok: true, message: "Delivery in 4-7 days" }
    : { ok: false, message: "Enter a valid 6-digit pincode." };
}

export const INDIAN_STATES = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
] as const;

export const CHECKOUT_FIELDS = [
  "name",
  "phone",
  "email",
  "pincode",
  "address",
  "city",
  "state",
] as const;

export type CheckoutField = (typeof CHECKOUT_FIELDS)[number];
export type CheckoutValues = Record<CheckoutField, string>;
export type CheckoutErrors = Partial<Record<CheckoutField, string>>;

export function validateCheckout(values: CheckoutValues): CheckoutErrors {
  const v = Object.fromEntries(
    CHECKOUT_FIELDS.map((f) => [f, String(values[f] ?? "").trim()]),
  ) as CheckoutValues;
  const errors: CheckoutErrors = {};
  if (v.name.length < 2 || v.name.length > 80) errors.name = "Enter your full name.";
  if (!PHONE_PATTERN.test(v.phone)) errors.phone = "Enter a 10-digit mobile number.";
  if (!EMAIL_PATTERN.test(v.email) || v.email.length > 254)
    errors.email = "Enter a valid email address.";
  if (!PINCODE_PATTERN.test(v.pincode)) errors.pincode = "Enter a valid 6-digit pincode.";
  if (v.address.length < 8 || v.address.length > 300)
    errors.address = "Enter your house number, street and area.";
  if (v.city.length < 2 || v.city.length > 60) errors.city = "Enter your city.";
  if (!(INDIAN_STATES as readonly string[]).includes(v.state)) errors.state = "Choose your state.";
  return errors;
}
