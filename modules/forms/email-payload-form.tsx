"use client";

import * as React from "react";
import { CheckIcon, CopyIcon, MailIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/content/site";

type FormField = {
  name: string;
  label: string;
  type: string;
  placeholder?: string;
  required?: boolean;
};

type EmailPayloadFormProps = {
  title: string;
  description: string;
  subject: string;
  submitLabel: string;
  fields: readonly FormField[];
  introLines?: readonly string[];
  confirmationMessage?: string;
};

export function EmailPayloadForm({
  title,
  description,
  subject,
  submitLabel,
  fields,
  introLines = [],
  confirmationMessage,
}: EmailPayloadFormProps) {
  const [payload, setPayload] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const schoolEmail = site.contacts.emails[0];

  function buildPayload(formData: FormData) {
    const submittedLines = fields.map((field) => {
      const value = String(formData.get(field.name) ?? "").trim();
      return `${field.label}: ${value || "Not provided"}`;
    });

    return [
      `Hello ${site.shortName},`,
      "",
      ...introLines,
      introLines.length ? "" : null,
      ...submittedLines,
      "",
      "Please contact me with the next steps.",
      "",
      "Thank you.",
    ]
      .filter((line): line is string => line !== null)
      .join("\n");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const nextPayload = buildPayload(formData);
    const mailto = `mailto:${schoolEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(nextPayload)}`;

    setPayload(nextPayload);
    setCopied(false);
    window.location.href = mailto;
  }

  async function handleCopy() {
    if (!payload || !navigator.clipboard) return;

    await navigator.clipboard.writeText(payload);
    setCopied(true);
  }

  return (
    <section className="border bg-card p-5 shadow-sm md:p-6">
      <div className="mb-6 space-y-2">
        <p className="text-sm font-semibold uppercase text-primary">
          Contact form
        </p>
        <h2 className="text-2xl font-semibold">{title}</h2>
        <p className="leading-7 text-muted-foreground">{description}</p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => {
          const fieldId = `${subject}-${field.name}`;
          const isTextarea = field.type === "textarea";

          return (
            <div
              key={field.name}
              className={isTextarea ? "space-y-2 sm:col-span-2" : "space-y-2"}
            >
              <Label htmlFor={fieldId}>
                {field.label}
                {field.required ? (
                  <span className="text-destructive">*</span>
                ) : null}
              </Label>
              {isTextarea ? (
                <Textarea
                  id={fieldId}
                  name={field.name}
                  placeholder={field.placeholder}
                  required={field.required}
                  className="min-h-28 rounded-md"
                />
              ) : (
                <Input
                  id={fieldId}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  required={field.required}
                  className="h-11 rounded-md"
                />
              )}
            </div>
          );
        })}

        <div className="flex flex-wrap gap-3 sm:col-span-2">
          <Button type="submit" variant="brand">
            <MailIcon className="size-4" />
            {submitLabel}
          </Button>
          {payload ? (
            <Button type="button" variant="outline" onClick={handleCopy}>
              {copied ? (
                <CheckIcon className="size-4" />
              ) : (
                <CopyIcon className="size-4" />
              )}
              {copied ? "Copied" : "Copy Details"}
            </Button>
          ) : null}
        </div>
      </form>

      {payload ? (
        <div className="mt-6 space-y-4">
          <div className="border-l-2 border-primary bg-muted p-4 leading-7 text-muted-foreground">
            {confirmationMessage ??
              `Thank you. Please copy the message below and send it to ${schoolEmail}.`}
          </div>
          <p className="text-sm font-semibold text-foreground">
            Message details for {schoolEmail}
          </p>
          <pre className="max-h-80 overflow-auto whitespace-pre-wrap bg-muted p-4 text-sm leading-6 text-muted-foreground">
            {payload}
          </pre>
        </div>
      ) : null}
    </section>
  );
}
