"use client";

import React, { useState, useEffect } from "react";
import { Calculator, Target } from "lucide-react";

export function ModelOptimizer() {
  const [weight, setWeight] = useState(1);
  const [bias, setBias] = useState(0);
  
  // Static input data for the demo
  const inputX = 10;
  const targetY = 85;

  // Calculate prediction and loss dynamically
  const prediction = (inputX * weight) + bias;
  const loss = Math.pow((targetY - prediction), 2);

  return (
    <div className="my-8 rounded-xl border border-border/50 bg-card p-6 shadow-sm">
      <h3 className="mb-2 text-lg font-semibold text-card-foreground flex flex-wrap items-center gap-2">
        <Calculator className="h-5 w-5 text-primary" />
        Interactive Loss Optimizer
        <span className="ml-2 rounded-full border border-primary/50 bg-primary/10 px-2 py-0.5 text-[10px] font-bold tracking-widest text-primary animate-pulse">PLAYGROUND</span>
      </h3>
      <p className="mb-6 text-sm text-muted-foreground">
        Adjust the Weight and Bias sliders to make the Prediction match the Target. Watch how the Loss function penalizes mistakes quadratically!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Sliders */}
        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-foreground">Weight (W)</label>
              <span className="font-mono text-sm text-primary">{weight.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="-5"
              max="15"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(parseFloat(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium text-foreground">Bias (b)</label>
              <span className="font-mono text-sm text-primary">{bias.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="-20"
              max="20"
              step="1"
              value={bias}
              onChange={(e) => setBias(parseInt(e.target.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
        </div>

        {/* Math Display */}
        <div className="rounded-lg border border-border bg-background p-5 font-mono flex flex-col justify-center">
          <div className="flex justify-between items-center mb-2 text-sm">
            <span className="text-muted-foreground">Formula:</span>
            <span>(Input × Weight) + Bias</span>
          </div>
          <div className="flex justify-between items-center mb-4 text-base">
            <span className="text-muted-foreground">Calculation:</span>
            <span>({inputX} × <span className="text-primary">{weight.toFixed(1)}</span>) + <span className="text-primary">{bias}</span></span>
          </div>
          <div className="h-px bg-border my-2"></div>
          <div className="flex justify-between items-center mt-2 text-lg font-bold">
            <span className="text-foreground">Prediction (ŷ):</span>
            <span className={loss === 0 ? "text-emerald-500" : "text-foreground"}>
              {prediction.toFixed(1)}
            </span>
          </div>
        </div>
      </div>

      {/* Target & Loss Dashboard */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-4 flex flex-col items-center justify-center">
          <Target className="h-5 w-5 text-emerald-500 mb-1" />
          <span className="text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold mb-1">True Target (y)</span>
          <span className="text-2xl font-mono font-bold text-emerald-700 dark:text-emerald-300">{targetY}</span>
        </div>
        
        <div className={`rounded-lg border p-4 flex flex-col items-center justify-center transition-colors ${loss === 0 ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-red-500/10 border-red-500/20'}`}>
          <span className={`text-xs uppercase tracking-wider font-bold mb-1 ${loss === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>MSE Loss Penalty</span>
          <span className={`text-2xl font-mono font-bold ${loss === 0 ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
            {loss.toFixed(1)}
          </span>
          {loss === 0 && <span className="text-[10px] text-emerald-500 mt-1 uppercase font-bold tracking-wider">Perfect Match!</span>}
        </div>
      </div>
    </div>
  );
}
