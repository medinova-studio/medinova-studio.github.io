"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Cadence, Intensity } from "@/lib/pricing";

type EnrollmentSelection = {
  intensity: Intensity;
  cadence: Cadence;
  select: (intensity: Intensity, cadence: Cadence) => void;
};

const AcademyEnrollContext = createContext<EnrollmentSelection | null>(null);

/**
 * Shares the pricing option chosen on a pricing card with the enrollment form
 * further down the page, so clicking "Start 3 months" preselects 3-month
 * billing in the lead form without a page reload.
 */
export function AcademyEnrollProvider({ children }: { children: ReactNode }) {
  const [intensity, setIntensity] = useState<Intensity>("one");
  const [cadence, setCadence] = useState<Cadence>("monthly");

  const value = useMemo<EnrollmentSelection>(
    () => ({
      intensity,
      cadence,
      select: (nextIntensity, nextCadence) => {
        setIntensity(nextIntensity);
        setCadence(nextCadence);
      },
    }),
    [intensity, cadence]
  );

  return (
    <AcademyEnrollContext.Provider value={value}>
      {children}
    </AcademyEnrollContext.Provider>
  );
}

/**
 * Falls back to standalone state when called outside the provider (for example
 * the enrollment form embedded in academy blog posts), so the form still works
 * without a pricing grid to preselect from.
 */
export function useAcademyEnroll(): EnrollmentSelection {
  const context = useContext(AcademyEnrollContext);
  const [intensity, setIntensity] = useState<Intensity>("one");
  const [cadence, setCadence] = useState<Cadence>("monthly");
  const fallback = useMemo<EnrollmentSelection>(
    () => ({
      intensity,
      cadence,
      select: (nextIntensity, nextCadence) => {
        setIntensity(nextIntensity);
        setCadence(nextCadence);
      },
    }),
    [intensity, cadence]
  );
  return context ?? fallback;
}
