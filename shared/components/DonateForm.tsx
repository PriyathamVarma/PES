"use client";

import { FormEvent, useState } from "react";

const amounts = ["500", "1,000", "2,500", "5,000", "Other"];

export default function DonateForm() {
  const [amount, setAmount] = useState("2,500");

  const submit = (event: FormEvent) => {
    event.preventDefault();
  };

  return (
    <form onSubmit={submit} className="rounded-2xl bg-white p-6 shadow-xl md:p-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {amounts.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setAmount(item)}
            className={`rounded-xl border px-4 py-3 text-sm font-bold transition ${
              amount === item ? "border-emerald-700 bg-emerald-700 text-white" : "border-stone-200 bg-white text-stone-700 hover:border-emerald-500"
            }`}
          >
            {item === "Other" ? item : `₹${item}`}
          </button>
        ))}
      </div>
      <label className="mt-6 block text-sm font-bold text-stone-700">
        Select a Cause
        <select className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3 font-medium outline-none focus:border-emerald-700">
          <option>Where it is needed most</option>
          <option>Women Empowerment</option>
          <option>Education</option>
          <option>Health</option>
          <option>Climate Action</option>
        </select>
      </label>
      <label className="mt-5 flex items-center gap-3 text-sm font-semibold text-stone-600">
        <input type="checkbox" className="h-5 w-5 rounded border-stone-300 text-emerald-700" />
        I want my donation to remain anonymous
      </label>
      <button className="btn btn-primary mt-7 w-full justify-center" type="submit">
        Donate Securely
      </button>
      <p className="mt-4 text-center text-xs font-semibold text-stone-400">Secure payment powered by Razorpay</p>
    </form>
  );
}
