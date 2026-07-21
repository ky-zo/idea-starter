"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@idea/ui/components/button";

const prompt = `Set up my new product from https://github.com/ky-zo/idea-starter.

If the repository is not already in this workspace, bring in a fresh copy and treat it as my project; never push my product changes back to the upstream starter. Do this yourself with the tools available instead of asking me to clone or install it. Then read AGENTS.md and .agents/skills/start-product/SKILL.md and follow the start-product workflow.

Important: "set up" means guide me from an idea to a deployed first version, not merely clone the repository, install dependencies, run checks, or launch the starter screen. Assume I am non-technical. After the repository is available, immediately begin product discovery. Ask compact rounds of three independent decision questions, recommend an answer for each, and explain tradeoffs in plain language. Ask one at a time when one answer changes the next decision. Discover technical facts yourself. Keep PRODUCT.md, the domain glossary, and only genuinely important ADRs current. Wait for my approval of the first-version contract before implementing product features. Then build the approved journey, configure only the included batteries it needs, deliberately remove what it does not need, run the release checks, and guide me through provider setup and deployment. Do not declare setup complete until the approved product is live, unless you are waiting for my answer or approval, or blocked by an action only I can take. Start now with the first product question round.`;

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
        <span>{state === "copied" ? "Prompt copied" : "Copy the do-it-all prompt"}</span>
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
