"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type ComponentProps, type FormEvent } from "react";
import { placeOrder } from "@/app/checkout/actions";
import { useCatalogSync } from "@/components/cart/useCatalogSync";
import { primaryButton } from "@/components/ui/buttonClass";
import { EmptyState } from "@/components/ui/EmptyState";
import { cx } from "@/lib/cx";
import { formatINR, PREPAID_DISCOUNT, type PaymentMethod } from "@/lib/pricing";
import { clearCart, useCart, useHydrated } from "@/lib/store";
import {
  CHECKOUT_FIELDS,
  INDIAN_STATES,
  validateCheckout,
  type CheckoutErrors,
  type CheckoutField,
  type CheckoutValues,
} from "@/lib/validation";
import { OrderSummary } from "./OrderSummary";

const EMPTY = Object.fromEntries(CHECKOUT_FIELDS.map((f) => [f, ""])) as CheckoutValues;

const control =
  "min-h-11 w-full rounded-md border border-blush-border bg-ivory-white px-4 font-body text-body-lg text-ink-black aria-invalid:border-primary-magenta aria-invalid:bg-petal-mist";

const fieldProps = (name: CheckoutField, error?: string) => ({
  id: `checkout-${name}`,
  name,
  required: true,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `checkout-${name}-error` : undefined,
});

function Field({
  name,
  label,
  error,
  className,
  children,
}: Pick<ComponentProps<"div">, "className" | "children"> & {
  name: CheckoutField;
  label: string;
  error?: string;
}) {
  return (
    <div className={cx("flex flex-col gap-1", className)}>
      <label htmlFor={`checkout-${name}`} className="font-body text-label-lg text-ink-black">
        {label}
      </label>
      {children}
      {error && (
        <p id={`checkout-${name}-error`} className="font-body text-label-md text-primary-magenta">
          {error}
        </p>
      )}
    </div>
  );
}

export function CheckoutForm() {
  const router = useRouter();
  const lines = useCart();
  const hydrated = useHydrated();
  useCatalogSync();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [message, setMessage] = useState("");
  const [placed, setPlaced] = useState(false);
  const [pending, startTransition] = useTransition();

  if (!hydrated) return <p className="py-12 text-center font-body text-body-md">Loading…</p>;
  if (placed) {
    return <p className="py-12 text-center font-body text-body-md">Confirming your order…</p>;
  }
  if (lines.length === 0) {
    return <EmptyState title="Your cart is empty">Add a piece before checking out.</EmptyState>;
  }

  const bind = (name: CheckoutField) => ({
    ...fieldProps(name, errors[name]),
    value: values[name],
    onChange: (e: { target: { value: string } }) => {
      setValues((v) => ({ ...v, [name]: e.target.value }));
      if (errors[name]) setErrors((all) => ({ ...all, [name]: undefined }));
    },
  });
  const digits = (name: "phone" | "pincode", length: number) => ({
    ...bind(name),
    inputMode: "numeric" as const,
    onChange: (e: { target: { value: string } }) => {
      const value = e.target.value.replace(/\D/g, "").slice(0, length);
      setValues((v) => ({ ...v, [name]: value }));
      if (errors[name]) setErrors((all) => ({ ...all, [name]: undefined }));
    },
  });

  const showErrors = (found: CheckoutErrors) => {
    setErrors(found);
    const first = CHECKOUT_FIELDS.find((f) => found[f]);
    if (first) document.getElementById(`checkout-${first}`)?.focus();
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setMessage("");
    const found = validateCheckout(values);
    if (Object.keys(found).length) return showErrors(found);

    startTransition(async () => {
      try {
        const result = await placeOrder({
          values,
          payment,
          items: lines.map((l) => ({ slug: l.product.slug, qty: l.qty })),
        });
        if (result.ok) {
          setPlaced(true);
          clearCart();
          router.push(result.url);
        } else if (result.errors) showErrors(result.errors);
        else setMessage(result.message ?? "We could not place the order. Please try again.");
      } catch {
        setMessage("We could not reach the store. Check your connection and try again.");
      }
    });
  };

  const methods: Array<{ value: PaymentMethod; label: string; hint: string }> = [
    { value: "cod", label: "Cash on Delivery", hint: "Pay when your order arrives." },
    {
      value: "online",
      label: "Online Payment",
      hint: `Save an extra ${formatINR(PREPAID_DISCOUNT)}. UPI and cards coming soon.`,
    },
  ];

  return (
    <form onSubmit={submit} noValidate className="grid gap-8 lg:grid-cols-[1fr_24rem] lg:gap-12">
      <div className="flex flex-col gap-8">
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-4 font-headline text-headline-md text-deep-berry">
            Delivery Address
          </legend>
          <Field name="name" label="Full name" error={errors.name} className="sm:col-span-2">
            <input {...bind("name")} autoComplete="name" className={control} />
          </Field>
          <Field name="phone" label="Phone (10 digits)" error={errors.phone}>
            <input
              {...digits("phone", 10)}
              type="tel"
              autoComplete="tel-national"
              className={control}
            />
          </Field>
          <Field name="email" label="Email" error={errors.email}>
            <input {...bind("email")} type="email" autoComplete="email" className={control} />
          </Field>
          <Field name="address" label="Address" error={errors.address} className="sm:col-span-2">
            <textarea
              {...bind("address")}
              rows={3}
              autoComplete="street-address"
              className={`${control} py-2`}
            />
          </Field>
          <Field name="pincode" label="Pincode" error={errors.pincode}>
            <input {...digits("pincode", 6)} autoComplete="postal-code" className={control} />
          </Field>
          <Field name="city" label="City" error={errors.city}>
            <input {...bind("city")} autoComplete="address-level2" className={control} />
          </Field>
          <Field name="state" label="State" error={errors.state} className="sm:col-span-2">
            <select {...bind("state")} autoComplete="address-level1" className={control}>
              <option value="">Choose your state</option>
              {INDIAN_STATES.map((state) => (
                <option key={state}>{state}</option>
              ))}
            </select>
          </Field>
        </fieldset>

        <fieldset className="flex flex-col gap-3">
          <legend className="mb-4 font-headline text-headline-md text-deep-berry">Payment</legend>
          {methods.map((method) => (
            <label
              key={method.value}
              className={cx(
                "flex cursor-pointer items-center gap-3 rounded-md border p-4",
                payment === method.value
                  ? "border-primary-magenta bg-petal-mist"
                  : "border-blush-border",
              )}
            >
              <input
                type="radio"
                name="payment"
                value={method.value}
                checked={payment === method.value}
                onChange={() => setPayment(method.value)}
                className="size-5 accent-primary-magenta"
              />
              <span className="font-body">
                <span className="block text-label-lg text-ink-black">{method.label}</span>
                <span className="block text-label-md text-muted-plum">{method.hint}</span>
              </span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className="flex flex-col gap-3 lg:sticky lg:top-24 lg:self-start">
        <OrderSummary lines={lines} payment={payment} />
        <p role="alert" className="font-body text-label-lg text-primary-magenta empty:hidden">
          {message}
        </p>
        <button type="submit" disabled={pending} className={`${primaryButton} w-full`}>
          {pending ? "Placing order…" : "Place Order"}
        </button>
        <p className="text-center font-body text-label-md text-subtle-rose">
          Demo store: no payment is collected.
        </p>
      </div>
    </form>
  );
}
