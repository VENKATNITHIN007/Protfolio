"use client";

import React, { useState } from "react";
import { Check, X } from "lucide-react";

export function PasswordValidator() {
  const [password, setPassword] = useState("");

  const rules = [
    { label: "At least 8 characters", test: (p: string) => p.length >= 8 },
    { label: "Contains uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
    { label: "Contains lowercase letter", test: (p: string) => /[a-z]/.test(p) },
    { label: "Contains a number", test: (p: string) => /\d/.test(p) },
    { label: "Contains special character", test: (p: string) => /[!@#$%^&*(),.?":{}|<>]/.test(p) },
  ];

  return (
    <div className="my-6 rounded-lg border border-border/50 bg-card p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold text-card-foreground flex items-center">
        Interactive Zod Validation Demo
        <span className="ml-3 rounded-full border border-primary/50 bg-primary/10 px-2 py-0.5 text-[10px] font-bold tracking-widest text-primary animate-pulse">PLAYGROUND</span>
      </h3>
      
      <div className="mb-6">
        <label htmlFor="password-demo" className="mb-2 block text-sm font-medium text-muted-foreground">
          Try breaking the rules:
        </label>
        <input
          id="password-demo"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter a secure password..."
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
      </div>

      <div className="space-y-2 font-mono text-sm">
        {rules.map((rule, idx) => {
          const pass = rule.test(password);
          return (
            <div key={idx} className={`flex items-center gap-2 ${pass ? "text-emerald-500" : "text-muted-foreground"}`}>
              {pass ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
              <span>{rule.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
