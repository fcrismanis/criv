import { Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/types/diagnostico";

type AgentMessageProps = {
  message: ChatMessage;
};

export function AgentMessage({ message }: AgentMessageProps) {
  const isAgent = message.role === "agent";

  return (
    <div
      className={cn(
        "flex w-full items-start gap-3 animate-fade-up",
        isAgent ? "justify-start" : "justify-end"
      )}
    >
      {isAgent && (
        <span
          className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-electric to-pulse text-white"
          aria-hidden="true"
        >
          <Sparkles className="size-4" />
        </span>
      )}

      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:text-base",
          isAgent
            ? "rounded-tl-sm border border-border bg-card text-foreground"
            : "rounded-tr-sm bg-gradient-to-r from-electric to-pulse text-white"
        )}
      >
        {message.content}
      </div>
    </div>
  );
}
