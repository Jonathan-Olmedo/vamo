"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useT } from "@/components/i18n/useT";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "worker" | "employer";
}

const validationMessageKeys = {
  fullNameRequired: "contactModal.validation.fullNameRequired",
  invalidEmail: "contactModal.validation.invalidEmail",
  emailRequired: "contactModal.validation.emailRequired",
  companyRequired: "contactModal.validation.companyRequired",
} as const;

export function ContactModal({ isOpen, onClose, type }: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const lastFocusedSubmitRef = useRef(0);
  const isWorker = type === "worker";
  const { t } = useT();

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frameId = window.requestAnimationFrame(() => {
      modalRef.current?.querySelector<HTMLElement>("input, textarea, select")?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !modalRef.current) return;

      const focusableElements = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null);

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      } else if (!modalRef.current.contains(activeElement)) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frameId);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  const validationSchema = Yup.object({
    name: Yup.string().required("fullNameRequired"),
    email: Yup.string()
      .email("invalidEmail")
      .required("emailRequired"),
    company: isWorker
      ? Yup.string()
      : Yup.string().required("companyRequired"),
    phone: Yup.string(),
    message: Yup.string(),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      message: "",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form submitted:", values);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
        formik.resetForm();
      }, 2000);
    },
  });

  useEffect(() => {
    if (formik.submitCount === 0) {
      lastFocusedSubmitRef.current = 0;
      return;
    }

    if (
      !isOpen ||
      formik.submitCount <= lastFocusedSubmitRef.current ||
      Object.keys(formik.errors).length === 0
    ) {
      return;
    }

    const firstInvalidField = Object.keys(formik.errors)[0];
    const frameId = window.requestAnimationFrame(() => {
      modalRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)
        ?.focus();
    });

    lastFocusedSubmitRef.current = formik.submitCount;

    return () => window.cancelAnimationFrame(frameId);
  }, [formik.errors, formik.submitCount, isOpen]);

  if (!isOpen) return null;

  const title = isWorker
    ? t("contactModal.workerTitle")
    : t("contactModal.employerTitle");
  const subtitle = isWorker
    ? t("contactModal.workerSubtitle")
    : t("contactModal.employerSubtitle");

  const inputClass = (field: keyof typeof formik.values) =>
    `w-full px-4 py-3 border rounded-lg transition-all text-sm md:text-base ${
      formik.touched[field] && formik.errors[field]
        ? "border-red-400"
        : "border-gray-300"
    }`;

  const hasError = (field: keyof typeof formik.values) =>
    Boolean(formik.touched[field] && formik.errors[field]);

  const getErrorMessage = (field: keyof typeof formik.values) => {
    const errorCode = formik.errors[field];
    if (typeof errorCode !== "string") return "";

    const translationKey =
      validationMessageKeys[
        errorCode as keyof typeof validationMessageKeys
      ];

    return translationKey ? t(translationKey) : errorCode;
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-start justify-between rounded-t-2xl gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1e2f59]">{title}</h2>
            <p className="text-xs sm:text-sm text-[#1e2f59]/70 mt-1">{subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors shrink-0 mt-1"
            aria-label={t("contactModal.close")}
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={formik.handleSubmit} noValidate autoComplete="off" className="p-4 sm:p-6">
          {submitted ? (
            <div className="py-12 text-center">
              <div className="w-16 h-16 bg-[#95d904] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#1e2f59] mb-2">
                {t("contactModal.thankYouTitle")}
              </h3>
              <p className="text-[#1e2f59]/70">{t("contactModal.thankYouBody")}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-[#1e2f59] mb-1.5"
                >
                  {t("contactModal.fields.fullName")} {" "}
                  <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={inputClass("name")}
                  placeholder={t("contactModal.placeholders.fullName")}
                  aria-required="true"
                  aria-invalid={hasError("name")}
                  aria-describedby={hasError("name") ? "name-error" : undefined}
                />
                {formik.touched.name && formik.errors.name && (
                  <p id="name-error" role="alert" className="mt-1.5 text-xs text-red-500">
                    {getErrorMessage("name")}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[#1e2f59] mb-1.5"
                >
                  {t("contactModal.fields.email")} {" "}
                  <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={inputClass("email")}
                  placeholder={t("contactModal.placeholders.email")}
                  aria-required="true"
                  aria-invalid={hasError("email")}
                  aria-describedby={hasError("email") ? "email-error" : undefined}
                />
                {formik.touched.email && formik.errors.email && (
                  <p id="email-error" role="alert" className="mt-1.5 text-xs text-red-500">
                    {getErrorMessage("email")}
                  </p>
                )}
              </div>

              {/* Company */}
              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-medium text-[#1e2f59] mb-1.5"
                >
                  {t("contactModal.fields.company")} {!isWorker && (
                    <span className="text-red-500" aria-hidden="true">*</span>
                  )}
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formik.values.company}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={inputClass("company")}
                  aria-required={!isWorker}
                  aria-invalid={hasError("company")}
                  aria-describedby={hasError("company") ? "company-error" : undefined}
                  placeholder={
                    isWorker
                      ? t("contactModal.placeholders.companyWorker")
                      : t("contactModal.placeholders.companyEmployer")
                  }
                />
                {formik.touched.company && formik.errors.company && (
                  <p id="company-error" role="alert" className="mt-1.5 text-xs text-red-500">
                    {getErrorMessage("company")}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-[#1e2f59] mb-1.5"
                >
                  {t("contactModal.fields.phone")}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={inputClass("phone")}
                  placeholder={t("contactModal.placeholders.phone")}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-[#1e2f59] mb-1.5"
                >
                  {t("contactModal.fields.message")}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formik.values.message}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={`${inputClass("message")} resize-none`}
                  placeholder={
                    isWorker
                      ? t("contactModal.placeholders.messageWorker")
                      : t("contactModal.placeholders.messageEmployer")
                  }
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 md:h-14 flex items-center justify-center rounded-full bg-gradient-to-t from-[#65a603] to-[#e1f2bd] text-[#1e2f59] text-base font-medium hover:opacity-90 transition-all"
              >
                {t("contactModal.submit")}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
