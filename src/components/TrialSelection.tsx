"use client";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type Selection = { program: string; plan: string; setProgram: (p: string) => void; choosePlan: (plan: string) => void; chooseProgram: (program: string) => void };
const Ctx = createContext<Selection | null>(null);

export function TrialSelectionProvider({ children }: { children: ReactNode }) {
  const [program, setProgram] = useState("");
  const [plan, setPlan] = useState("");
  const scrollToTrial = () => document.getElementById("trial")?.scrollIntoView({ behavior: "smooth" });
  const choosePlan = useCallback((p: string) => { setPlan(p); scrollToTrial(); }, []);
  const chooseProgram = useCallback((p: string) => { setProgram(p); scrollToTrial(); }, []);
  return <Ctx.Provider value={{ program, plan, setProgram, choosePlan, chooseProgram }}>{children}</Ctx.Provider>;
}
export function useTrialSelection() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useTrialSelection must be used within TrialSelectionProvider");
  return ctx;
}
