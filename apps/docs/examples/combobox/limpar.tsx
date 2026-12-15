"use client";

import { Combobox, type ComboboxOption } from "@t2-educacao/midas";

const certificacoes: ComboboxOption[] = [
  { value: "cpa", label: "CPA" },
  { value: "cpro-r", label: "C-Pro R" },
  { value: "cpro-i", label: "C-Pro I" },
  { value: "cfp", label: "CFP®" },
  { value: "ancord", label: "ANCORD" },
];

export default function ComboboxLimpar() {
  return (
    <Combobox
      clearable
      className="max-w-56"
      options={certificacoes}
      defaultValue="cpa"
      aria-label="Certificação"
    />
  );
}
