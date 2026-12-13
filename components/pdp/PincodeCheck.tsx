"use client";

import { useState, type FormEvent } from "react";
import { cx } from "@/lib/cx";
import { checkPincode } from "@/lib/validation";

export function PincodeCheck() {
  const [pincode, setPincode] = useState("");
  const [result, setResult] = useState<ReturnType<typeof checkPincode> | null>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setResult(checkPincode(pincode));
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-2">
      <label htmlFor="pincode" className="font-body text-label-lg text-ink-black">
        Check delivery
      </label>
      <div className="flex gap-2">
        <input
          id="pincode"
          value={pincode}
          onChange={(e) => {
            setPincode(e.target.value.replace(/\D/g, "").slice(0, 6));
            setResult(null);
          }}
          inputMode="numeric"
          autoComplete="postal-code"
          placeholder="Enter pincode"
          aria-describedby="pincode-result"
          aria-invalid={result?.ok === false}
          className="min-h-11 w-full min-w-0 rounded-full border border-blush-border px-5 font-body text-body-lg text-ink-black placeholder:text-subtle-rose"
        />
        <button
          type="submit"
          className="min-h-11 shrink-0 rounded-full border border-primary-magenta px-5 font-body text-label-lg text-primary-magenta hover:bg-petal-mist"
        >
          Check
        </button>
      </div>
      <p
        id="pincode-result"
        role="status"
        className={cx(
          "min-h-5 font-body text-label-lg",
          result?.ok ? "text-deep-berry" : "text-primary-magenta",
        )}
      >
        {result?.message}
      </p>
    </form>
  );
}
