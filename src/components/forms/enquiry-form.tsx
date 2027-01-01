"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, Paperclip, Trash2 } from "lucide-react";
import Link from "next/link";
import {
  Suspense,
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
} from "react";
import { useForm } from "react-hook-form";
import { Button, ButtonLink } from "@/components/ui/button";
import type { EnquiryTopic } from "@/content/partnerships";
import { cn } from "@/lib/cn";
import { emailHref, phoneHref, whatsappHref } from "@/lib/contact-links";
import { ATTACHMENT_ACCEPT, ATTACHMENT_HINT, findAttachmentError } from "@/lib/enquiry/attachments";
import { buildWhatsappMessage } from "@/lib/enquiry/message";
import { isPrefilledText } from "@/lib/enquiry/prefill";
import {
  enquirySchema,
  REQUIREMENT_TYPES,
  type Enquiry,
  type EnquiryErrorCode,
  type EnquiryField,
  type EnquiryInput,
  type EnquiryResponse,
} from "@/lib/enquiry/schema";
import { uuidv7 } from "@/lib/uuidv7";
import { UrlPrefill } from "./url-prefill";

const SUBMIT_TIMEOUT_MS = 60_000;

const emptyValues: Partial<EnquiryInput> = {
  fullName: "",
  company: "",
  mobile: "",
  email: "",
  designation: "",
  projectLocation: "",
  details: "",
};

type Failure = {
  readonly code: EnquiryErrorCode | "network";
  readonly message: string;
  readonly enquiry: Enquiry;
};

/** Problems the visitor cannot fix in the form, where another channel is the way forward. */
const CODES_WITH_FALLBACK: ReadonlySet<Failure["code"]> = new Set([
  "not_configured",
  "delivery_failed",
  "network",
  "rate_limited",
]);

async function submitEnquiry(enquiry: Enquiry, files: readonly File[], enquiryId: string, website: string): Promise<EnquiryResponse> {
  const body = new FormData();
  for (const [field, value] of Object.entries(enquiry)) body.set(field, value);
  body.set("enquiryId", enquiryId);
  body.set("website", website);
  for (const file of files) body.append("attachments", file);
  const response = await fetch("/api/enquiry", {
    method: "POST",
    body,
    signal: AbortSignal.timeout(SUBMIT_TIMEOUT_MS),
  });
  return (await response.json()) as EnquiryResponse;
}

const controlClasses =
  "block w-full border border-slate/60 bg-white px-4 py-3 text-base text-navy transition-colors duration-150 placeholder:text-slate hover:border-navy aria-[invalid=true]:border-danger";

type FieldProps = {
  readonly id: string;
  readonly label: string;
  readonly isOptional?: boolean;
  readonly error?: string;
  readonly className?: string;
  readonly children: ReactNode;
};

function Field({ id, label, isOptional = false, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
        {isOptional && <span className="font-normal text-slate"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-[0.95rem] text-danger">
          <CircleAlert aria-hidden="true" className="mt-1 size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

function FailureNotice({ failure, hasFiles }: { readonly failure: Failure; readonly hasFiles: boolean }) {
  const whatsapp = whatsappHref(buildWhatsappMessage(failure.enquiry));
  const alternatives = [
    { label: "Call us", href: phoneHref() },
    { label: "Email us", href: emailHref() },
  ].filter((option): option is { label: string; href: string } => option.href !== null);

  return (
    <div role="alert" className="border border-danger bg-danger/5 p-5">
      <p className="flex items-start gap-2.5 font-semibold">
        <CircleAlert aria-hidden="true" className="mt-1 size-5 shrink-0 text-danger" />
        {failure.message}
      </p>
      {CODES_WITH_FALLBACK.has(failure.code) && (
        <div className="mt-3 pl-7.5">
          {whatsapp ? (
            <>
              <p>
                Send the same details on WhatsApp instead. Your message is already written.
                {hasFiles && " Attach your files in the chat, since they cannot be carried over."}
              </p>
              <ButtonLink href={whatsapp} variant="navy" className="mt-4">
                Continue on WhatsApp
              </ButtonLink>
            </>
          ) : (
            alternatives.length === 0 && <p>Your details are still in the form. Please try again later.</p>
          )}
          {alternatives.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-3">
              {alternatives.map(({ label, href }) => (
                <ButtonLink key={label} href={href} variant="outline-navy">
                  {label}
                </ButtonLink>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function SuccessNotice({ onReset }: { readonly onReset: () => void }) {
  const headingRef = useCallback((node: HTMLHeadingElement | null) => node?.focus(), []);
  return (
    <div className="panel-enter flex min-h-96 flex-col items-start justify-center">
      <CircleCheck aria-hidden="true" className="size-12 text-blue" strokeWidth={1.75} />
      <h3 ref={headingRef} tabIndex={-1} className="display mt-5 text-title outline-none">
        Enquiry sent
      </h3>
      <p className="mt-4 max-w-[48ch] text-lead text-slate">
        Your project details have reached our team. We will reply using the mobile number or email address you
        gave.
      </p>
      <Button variant="outline-navy" className="mt-7" onClick={onReset}>
        Send another enquiry
      </Button>
    </div>
  );
}

export function EnquiryForm() {
  const formId = useId();
  const honeypotRef = useRef<HTMLInputElement>(null);
  // One ID per enquiry. Resending after a failure reuses it, so the inbox never gets duplicates.
  const enquiryIdRef = useRef<string | null>(null);
  const [files, setFiles] = useState<readonly File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [failure, setFailure] = useState<Failure | null>(null);
  const [isSent, setIsSent] = useState(false);
  const isSentRef = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: emptyValues,
    mode: "onTouched",
  });

  const startOver = useCallback(() => {
    enquiryIdRef.current = null;
    isSentRef.current = false;
    reset(emptyValues);
    setFiles([]);
    setFileError(null);
    setFailure(null);
    setIsSent(false);
  }, [reset]);

  // Next.js keeps visited pages alive in the background. Clear a finished enquiry on the way out.
  useLayoutEffect(
    () => () => {
      if (isSentRef.current) startOver();
    },
    [startOver],
  );

  const applyPrefill = useCallback(
    ({ requirement, opening }: EnquiryTopic) => {
      setValue("requirement", requirement);
      // Text the visitor typed stays. An untouched template from an earlier link does not.
      if (isPrefilledText(getValues("details"))) setValue("details", opening);
    },
    [getValues, setValue],
  );

  const addFiles = (event: ChangeEvent<HTMLInputElement>) => {
    const next = [...files, ...Array.from(event.target.files ?? [])];
    // Clearing the input lets the same file be chosen again after it is removed.
    event.target.value = "";
    const error = findAttachmentError(next);
    setFileError(error);
    if (!error) setFiles(next);
  };

  const removeFile = (index: number) => {
    setFiles(files.filter((_, position) => position !== index));
    setFileError(null);
  };

  const onValid = async (enquiry: Enquiry) => {
    setFailure(null);
    enquiryIdRef.current ??= uuidv7();
    let result: EnquiryResponse;
    try {
      result = await submitEnquiry(enquiry, files, enquiryIdRef.current, honeypotRef.current?.value ?? "");
    } catch {
      setFailure({ code: "network", message: "The enquiry could not be sent. Check your connection and try again.", enquiry });
      return;
    }
    if (result.ok) {
      isSentRef.current = true;
      setIsSent(true);
      return;
    }
    if (result.code === "attachment") {
      setFileError(result.message);
      return;
    }
    for (const [field, message] of Object.entries(result.fieldErrors ?? {})) {
      setError(field as EnquiryField, { message });
    }
    setFailure({ code: result.code, message: result.message, enquiry });
  };

  if (isSent) return <SuccessNotice onReset={startOver} />;

  const control = (field: EnquiryField) => {
    const id = `${formId}-${field}`;
    return {
      ...register(field),
      id,
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? `${id}-error` : undefined,
      className: controlClasses,
    } as const;
  };
  const wrapper = (field: EnquiryField) => ({ id: `${formId}-${field}`, error: errors[field]?.message });
  const fileInputId = `${formId}-attachments`;

  return (
    <form noValidate onSubmit={(event) => void handleSubmit(onValid)(event)} className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
      <Suspense fallback={null}>
        <UrlPrefill onPrefill={applyPrefill} />
      </Suspense>

      <Field {...wrapper("fullName")} label="Full Name">
        <input {...control("fullName")} type="text" autoComplete="name" required />
      </Field>
      <Field {...wrapper("company")} label="Company / Organisation Name" isOptional>
        <input {...control("company")} type="text" autoComplete="organization" />
      </Field>
      <Field {...wrapper("mobile")} label="Mobile Number">
        <input {...control("mobile")} type="tel" inputMode="tel" autoComplete="tel" required />
      </Field>
      <Field {...wrapper("email")} label="Email Address">
        <input {...control("email")} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} required />
      </Field>
      <Field {...wrapper("designation")} label="Your Designation">
        <input {...control("designation")} type="text" autoComplete="organization-title" required />
      </Field>
      <Field {...wrapper("projectLocation")} label="Project Location">
        <input {...control("projectLocation")} type="text" autoComplete="off" required />
      </Field>
      <Field {...wrapper("requirement")} label="Type of Requirement" className="sm:col-span-2">
        <select {...control("requirement")} defaultValue="" required>
          <option value="" disabled>
            Choose a requirement
          </option>
          {REQUIREMENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </Field>
      <Field {...wrapper("details")} label="Project Details / BOQ Requirements" className="sm:col-span-2">
        <textarea {...control("details")} rows={5} required />
      </Field>

      <div className="sm:col-span-2">
        <span className="mb-1.5 block font-semibold" id={`${fileInputId}-label`}>
          Upload BOQ / Drawings <span className="font-normal text-slate">(optional)</span>
        </span>
        <label
          className={cn(
            "flex cursor-pointer items-center gap-3 border border-dashed bg-mist px-4 py-4 transition-colors duration-150 hover:border-navy has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-blue",
            fileError ? "border-danger" : "border-slate/60",
          )}
        >
          <Paperclip aria-hidden="true" className="size-5 shrink-0" />
          <span>
            <span className="font-semibold">Choose files</span>
            <span id={`${fileInputId}-hint`} className="block text-[0.95rem] text-slate">
              {ATTACHMENT_HINT}
            </span>
          </span>
          <input
            type="file"
            multiple
            accept={ATTACHMENT_ACCEPT}
            onChange={addFiles}
            aria-labelledby={`${fileInputId}-label`}
            aria-describedby={`${fileInputId}-hint ${fileInputId}-error`}
            className="sr-only"
          />
        </label>
        <p id={`${fileInputId}-error`} role="alert" className="text-[0.95rem] text-danger not-empty:mt-1.5">
          {fileError}
        </p>
        {files.length > 0 && (
          <ul className="mt-2 divide-y divide-line border border-line">
            {files.map((file, index) => (
              <li key={`${file.name}-${index}`} className="flex items-center justify-between gap-3 pl-4">
                <span className="min-w-0 truncate" title={file.name}>
                  {file.name}
                </span>
                <button
                  type="button"
                  onClick={() => removeFile(index)}
                  aria-label={`Remove ${file.name}`}
                  className="grid size-12 shrink-0 place-items-center text-slate hover:text-danger"
                >
                  <Trash2 aria-hidden="true" className="size-5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Hidden from people and assistive technology. Automated scripts tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website
          <input ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="space-y-5 sm:col-span-2">
        {failure && <FailureNotice failure={failure} hasFiles={files.length > 0} />}
        <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto sm:px-10">
          {isSubmitting ? "Sending enquiry..." : "SUBMIT PROJECT ENQUIRY"}
        </Button>
        <p className="text-[0.95rem] text-slate">
          We use these details only to respond to your enquiry. See the{" "}
          <Link href="/privacy-policy" className="text-blue-ink underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
