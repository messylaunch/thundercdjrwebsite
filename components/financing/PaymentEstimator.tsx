"use client";

import { useMemo, useState } from "react";
import { Calculator, MessageSquareText } from "lucide-react";
import { estimateMonthlyPayment, formatCurrency } from "@/lib/inventory";
import Button from "@/components/ui/Button";

const TERM_OPTIONS = [36, 48, 60, 72];

export default function PaymentEstimator() {
  const [price, setPrice] = useState(45000);
  const [downPayment, setDownPayment] = useState(4000);
  const [apr, setApr] = useState(6.9);
  const [termMonths, setTermMonths] = useState(60);

  const monthlyPayment = useMemo(
    () => estimateMonthlyPayment(price, { downPayment, apr, termMonths }),
    [price, downPayment, apr, termMonths],
  );

  const smsHref = `sms:15551234587?body=${encodeURIComponent(
    `Hi Thunder CDJR, I ran the numbers on your site: ${formatCurrency(
      price,
    )} vehicle, ${formatCurrency(downPayment)} down, ${termMonths} months. Can we talk financing?`,
  )}`;

  return (
    <div
      id="payment-calculator"
      className="scroll-mt-24 rounded-2xl border-2 border-paper/20 bg-ink-soft p-6 sm:p-8"
    >
      <div className="flex items-center gap-2 text-volt">
        <Calculator className="h-5 w-5" aria-hidden="true" />
        <span className="font-display text-xs font-bold uppercase tracking-[0.2em]">
          Payment Estimator
        </span>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 sm:col-span-2">
          <span className="font-display text-xs font-semibold uppercase tracking-wide text-mist">
            Vehicle Price
          </span>
          <div className="flex items-center gap-2 rounded-xl border-2 border-paper/20 bg-ink px-4 py-3">
            <span className="text-paper/50">$</span>
            <input
              type="number"
              min={0}
              step={500}
              value={price}
              onChange={(e) => setPrice(Math.max(0, Number(e.target.value) || 0))}
              className="w-full bg-transparent text-paper outline-none"
              aria-label="Vehicle price"
            />
          </div>
        </label>

        <label className="flex flex-col gap-2">
          <span className="font-display text-xs font-semibold uppercase tracking-wide text-mist">
            Down Payment
          </span>
          <div className="flex items-center gap-2 rounded-xl border-2 border-paper/20 bg-ink px-4 py-3">
            <span className="text-paper/50">$</span>
            <input
              type="number"
              min={0}
              step={100}
              value={downPayment}
              onChange={(e) => setDownPayment(Math.max(0, Number(e.target.value) || 0))}
              className="w-full bg-transparent text-paper outline-none"
              aria-label="Down payment"
            />
          </div>
        </label>

        <label className="flex flex-col gap-2">
          <span className="font-display text-xs font-semibold uppercase tracking-wide text-mist">
            APR (%)
          </span>
          <div className="flex items-center gap-2 rounded-xl border-2 border-paper/20 bg-ink px-4 py-3">
            <input
              type="number"
              min={0}
              max={29}
              step={0.1}
              value={apr}
              onChange={(e) => setApr(Math.max(0, Number(e.target.value) || 0))}
              className="w-full bg-transparent text-paper outline-none"
              aria-label="APR percent"
            />
            <span className="text-paper/50">%</span>
          </div>
        </label>

        <label className="flex flex-col gap-2 sm:col-span-2">
          <span className="font-display text-xs font-semibold uppercase tracking-wide text-mist">
            Loan Term
          </span>
          <select
            value={termMonths}
            onChange={(e) => setTermMonths(Number(e.target.value))}
            className="w-full appearance-none rounded-xl border-2 border-paper/20 bg-ink px-4 py-3 text-paper outline-none"
            aria-label="Loan term in months"
          >
            {TERM_OPTIONS.map((term) => (
              <option key={term} value={term} className="bg-ink text-paper">
                {term} months
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 rounded-xl border-2 border-volt bg-ink p-6 text-center">
        <p className="font-display text-xs font-semibold uppercase tracking-wide text-mist">
          Estimated Monthly Payment
        </p>
        <p className="mt-1 font-display text-5xl font-bold text-volt">
          {formatCurrency(Math.round(monthlyPayment))}
          <span className="text-lg text-mist">/mo</span>
        </p>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-mist/70">
        Estimate only &mdash; excludes tax, title, registration, and dealer fees. Actual payment
        depends on credit approval and terms confirmed with our finance team.
      </p>

      <Button href={smsHref} variant="primary" className="mt-5 w-full">
        <MessageSquareText className="h-4 w-4" /> Text Us These Numbers
      </Button>
    </div>
  );
}
