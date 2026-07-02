"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type DiagnosticInputField = {
  name: string;
  placeholder: string;
  type?: "text" | "email" | "tel";
  required?: boolean;
};

type DiagnosticInputProps = {
  fields: DiagnosticInputField[];
  onSubmit: (values: Record<string, string>) => void;
  submitLabel?: string;
};

export function DiagnosticInput({ fields, onSubmit, submitLabel = "Continuar" }: DiagnosticInputProps) {
  const [values, setValues] = React.useState<Record<string, string>>({});

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      {fields.map((field) => (
        <Input
          key={field.name}
          name={field.name}
          type={field.type ?? "text"}
          placeholder={field.placeholder}
          required={field.required}
          value={values[field.name] ?? ""}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, [field.name]: event.target.value }))
          }
          autoFocus={field === fields[0]}
        />
      ))}

      <Button type="submit" className="self-end">
        {submitLabel}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Button>
    </form>
  );
}
