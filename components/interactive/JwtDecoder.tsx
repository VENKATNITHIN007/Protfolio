"use client";

import React, { useState } from "react";
import { Lock, Unlock, Eye } from "lucide-react";
import { motion } from "motion/react";

export function JwtDecoder() {
  const [decoded, setDecoded] = useState(false);

  // A mock JWT string representing a simple payload
  // Header: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9 (HS256)
  // Payload: eyJ1c2VySWQiOiI1ZjhmYWU0Y2EyMTk0Iiwicm9sZSI6InBob3RvZ3JhcGhlciIsImlhdCI6MTcxNjM5ODQwMCwiZXhwIjoxNzE2NDA1NjAwfQ
  // Signature: SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
  const header = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9";
  const payload = "eyJ1c2VySWQiOiI1ZjhmYWU0Y2EyMTk0Iiwicm9sZSI6InBob3RvZ3JhcGhlciIsImlhdCI6MTcxNjM5ODQwMCwiZXhwIjoxNzE2NDA1NjAwfQ";
  const signature = "SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
  
  const jwt = `${header}.${payload}.${signature}`;

  return (
    <div className="my-8 rounded-xl border border-border/50 bg-card p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <h3 className="text-lg font-semibold text-card-foreground flex flex-wrap items-center gap-2">
          {decoded ? <Unlock className="h-5 w-5 text-emerald-500" /> : <Lock className="h-5 w-5 text-primary" />}
          JWT Decoder Simulation
          <span className="ml-2 rounded-full border border-primary/50 bg-primary/10 px-2 py-0.5 text-[10px] font-bold tracking-widest text-primary animate-pulse">PLAYGROUND</span>
        </h3>
        <button
          onClick={() => setDecoded(!decoded)}
          className="flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(var(--primary),0.5)] hover:shadow-[0_0_25px_rgba(var(--primary),0.8)]"
        >
          <Eye className="h-4 w-4" />
          {decoded ? "Reset" : "Decode Token"}
        </button>
      </div>

      <div className="space-y-6">
        {/* Raw JWT Display */}
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Raw JWT Token</p>
          <div className="rounded-lg border border-border bg-background p-4 font-mono text-sm break-all">
            <span className={decoded ? "text-red-400" : "text-muted-foreground"}>{header}</span>
            <span className={decoded ? "text-foreground" : "text-muted-foreground"}>.</span>
            <span className={decoded ? "text-emerald-400" : "text-muted-foreground"}>{payload}</span>
            <span className={decoded ? "text-foreground" : "text-muted-foreground"}>.</span>
            <span className={decoded ? "text-blue-400" : "text-muted-foreground"}>{signature}</span>
          </div>
        </div>

        {/* Decoded Display */}
        {decoded && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-500">Header (Algorithm)</p>
              <pre className="text-xs text-foreground overflow-x-auto">
{`{
  "alg": "HS256",
  "typ": "JWT"
}`}
              </pre>
            </div>
            
            <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-500">Payload (Data)</p>
              <pre className="text-xs text-foreground overflow-x-auto">
{`{
  "userId": "5f8fae4ca2194",
  "role": "photographer",
  "iat": 1716398400,
  "exp": 1716405600
}`}
              </pre>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
