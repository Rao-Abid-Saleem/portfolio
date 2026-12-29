"use client";

import { useState } from "react";

const requests = {
  own: {
    label: "Their own invoice",
    steps: [
      ["Verify the token", "signed in"],
      ["Read the tenant from the token", "Company A"],
      ["Check the role in that company", "allowed"],
      ["Look up the invoice in Company A", "found"],
    ],
    status: "200",
    result: "The invoice is returned.",
  },
  other: {
    label: "Another company's",
    steps: [
      ["Verify the token", "signed in"],
      ["Read the tenant from the token", "Company A"],
      ["Check the role in that company", "allowed"],
      ["Look up the invoice in Company A", "no match"],
    ],
    status: "404",
    result: "Company B's invoice stays invisible.",
  },
} as const;

type RequestKey = keyof typeof requests;

/** Shows how one API keeps tenants apart. An illustration, not a live call. */
export default function RequestTrace() {
  const [active, setActive] = useState<RequestKey>("own");
  const { steps, status, result } = requests[active];

  return (
    <figure className="trace">
      <figcaption>A user from Company A asks for an invoice</figcaption>
      <div className="trace-switch" role="group" aria-label="Which invoice they ask for">
        {(Object.keys(requests) as RequestKey[]).map((key) => (
          <button key={key} type="button" aria-pressed={key === active} onClick={() => setActive(key)}>
            {requests[key].label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {/* The key restarts the step animation when the request changes. */}
        <ol key={active} className="trace-steps">
          {steps.map(([step, outcome]) => (
            <li key={step}>
              <span>{step}</span>
              <code>{outcome}</code>
            </li>
          ))}
        </ol>
        <p className="trace-result" data-status={status}>
          <strong>{status}</strong> {result}
        </p>
      </div>
    </figure>
  );
}
