"use client";

import { createContext, useContext } from "react";

/**
 * Lets a coverage CTA (the explorer, a coverage row) preselect "Me interesa" in the #contacto form.
 * The CTAs stay plain `#contacto` links, so they still work before hydration.
 */
export const ContactServiceContext = createContext<(service: string) => void>(() => {});

export const useContactService = () => useContext(ContactServiceContext);
