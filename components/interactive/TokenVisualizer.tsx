"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function TokenVisualizer() {
  const [text, setText] = useState("Transformers are amazing!");

  // Very rudimentary "tokenization" mock for demonstration purposes
  const tokenize = (input: string) => {
    if (!input) return [];
    
    // Split by spaces but keep punctuation separate
    const rawPieces = input.split(/([ \.,!\?])/).filter(Boolean);
    
    return rawPieces.map((piece, i) => {
      // Mock some BPE logic - split long words sometimes
      if (piece.length > 7 && piece !== "Transformer") {
        return [
          { text: piece.substring(0, 4), id: Math.floor(Math.random() * 50000) + 1000 },
          { text: piece.substring(4), id: Math.floor(Math.random() * 50000) + 1000 }
        ];
      }
      // Punctuation and spaces
      if (piece.length === 1 && /[^a-zA-Z0-9]/.test(piece)) {
        return [{ text: piece, id: piece === " " ? 220 : Math.floor(Math.random() * 500) }];
      }
      // Normal words
      return [{ text: piece, id: Math.floor(Math.random() * 50000) + 1000 }];
    }).flat();
  };

  const tokens = tokenize(text);
  
  // Colors for visualization
  const colors = [
    "bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30",
    "bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30",
    "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    "bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/30",
    "bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-500/30",
  ];

  return (
    <div className="my-8 rounded-xl border border-border/50 bg-card p-6 shadow-sm">
      <h3 className="mb-2 text-lg font-semibold text-card-foreground flex flex-wrap items-center gap-2">
        <Search className="h-5 w-5 text-primary" />
        Interactive BPE Tokenizer
        <span className="ml-2 rounded-full border border-primary/50 bg-primary/10 px-2 py-0.5 text-[10px] font-bold tracking-widest text-primary animate-pulse">PLAYGROUND</span>
      </h3>
      <p className="mb-6 text-sm text-muted-foreground">
        Type a sentence below to see how a model chops text into integer IDs.
      </p>

      <div className="mb-6">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter some text..."
          className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
      </div>

      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">Output Tokens</p>
        <div className="flex flex-wrap gap-2 rounded-lg border border-border bg-background p-4 min-h-[100px]">
          <AnimatePresence>
            {tokens.map((token, idx) => (
              <motion.div
                key={`${idx}-${token.text}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className={`flex flex-col items-center justify-center rounded-md border p-2 ${colors[idx % colors.length]}`}
              >
                <span className="font-mono text-sm whitespace-pre">
                  {token.text === " " ? "␣" : token.text}
                </span>
                <span className="mt-1 text-[10px] opacity-70 font-mono">
                  [{token.id}]
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="mt-4 flex justify-between text-xs text-muted-foreground">
          <span>Total Chars: {text.length}</span>
          <span>Total Tokens: {tokens.length}</span>
        </div>
      </div>
    </div>
  );
}
