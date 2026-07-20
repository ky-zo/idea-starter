"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@idea/ui/components/button";

const prompt =
  "Read AGENTS.md and .agents/skills/start-product/SKILL.md, then use the start-product workflow to help me turn my idea into a deployed first version. Assume I am not technical. Ask one decision question at a time, recommend an answer, and explain tradeoffs in plain language. Discover facts yourself. Do not start building until you have written PRODUCT.md and I approve the first-version scope. Start from the batteries-included stack, configure what the product needs, deliberately remove what it does not need, run the checks, and guide me through deployment.";

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();

    const copied = document.execCommand("copy");
    textarea.remove();

    if (!copied) {
      throw new Error("The browser denied clipboard access.");
    }
  }
}

export function CopyPrompt() {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  async function copy() {
    try {
      await copyText(prompt);
      setState("copied");
      window.setTimeout(() => setState("idle"), 2200);
    } catch {
      setState("error");
    }
  }

  return (
    <div className="mt-7">
      <Button onClick={copy} size="lg" className="w-full justify-between rounded-none">
        <span>{state === "copied" ? "Prompt copied" : "Copy the starting prompt"}</span>
        {state === "copied" ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
      </Button>
      <p className="mt-2 min-h-5 text-xs text-muted-foreground" aria-live="polite">
        {state === "error"
          ? "Clipboard access failed. Copy the prompt from README.md instead."
          : "Paste it into Codex, Claude Code, Cursor, or another coding agent."}
      </p>
    </div>
  );
}
