"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { ContactModal } from "./ContactModal";

type ModalType = "worker" | "employer";

interface ContactModalContextValue {
  openModal: (type: ModalType) => void;
}

const ContactModalContext = createContext<ContactModalContextValue | null>(null);

export function useContactModal() {
  const ctx = useContext(ContactModalContext);
  if (!ctx) {
    throw new Error("useContactModal must be used within ContactModalProvider");
  }
  return ctx;
}

export function ContactModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [modalType, setModalType] = useState<ModalType>("worker");

  const openModal = useCallback((type: ModalType) => {
    setModalType(type);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <ContactModalContext.Provider value={{ openModal }}>
      {children}
      <ContactModal
        isOpen={isOpen}
        onClose={closeModal}
        type={modalType}
      />
    </ContactModalContext.Provider>
  );
}
