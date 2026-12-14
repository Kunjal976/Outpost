"use client"
import { useFetch } from "@/hooks/use-fetch";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createWorkspace } from '@/actions/workspace';
import { useUpgradeDialouge } from '@/components/upgradeDialouge'
import { submitOnEnter } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";
import { UPGRADE_REASONS } from "@/lib/plan-limits";
import { toast } from "sonner";
import { MicButton } from "@/components/MicButton";

const MAX_NAME_LENGTH = 48;

const EXAMPLE_PROMPTS = [
    "Design a blog database and document each table",
    "Map out a user onboarding flow",
    "Plan the architecture for a chat app",
];

// "design a blog schema: users, posts..." -> "Design a blog schema: users, posts",
// cut on a word.
function nameFromPrompt(prompt: string) {
    const firstLine = prompt.trim().split("\n")[0];
    const name =
        firstLine.length <= MAX_NAME_LENGTH
            ? firstLine
            : firstLine.slice(0, MAX_NAME_LENGTH).replace(/\s+\S*$/, "");
    const clean = name.replace(/[\s.,:;!?-]+$/, "");
    return clean.charAt(0).toUpperCase() + clean.slice(1);
}
export function DashboardPrompt() {
    const [prompt, setPrompt] = useState("");
    const router = useRouter();
    const { fn: createWorkspaceFn, loading } = useFetch(createWorkspace);
    const openUpgrade = useUpgradeDialouge();
    const busy = loading ?? false;

    const handleSubmit = async () => {
    const trimmed = prompt.trim();
    if (!trimmed || busy) return;

    const result = await createWorkspaceFn(nameFromPrompt(trimmed), trimmed);
    if (!result) return;
   
    if ("limit" in result) return openUpgrade(UPGRADE_REASONS[result.limit]);
    toast.success("Workspace Created!");
    router.push(`/workspace/${result.workspace.id}`);
  };

    return (
        <section className="topo-bg mx-auto mb-14 w-full max-w-4xl px-6 py-10 text-center">
            <h2 className="text-3xl font-semibold tracking-tight [text-shadow:0_2px_20px_rgba(0,0,0,0.9)] md:text-5xl">
                What are we planning today?
            </h2>
            <p className="mt-2 font-semibold text-orange-300 [text-shadow:0_2px_16px_rgba(0,0,0,0.9)]">
                Describe it, and the agent drafts the doc and the canvas for you!
            </p>
            
            <div className="mx-auto mt-7 max-w-3xl rounded-3xl border border-white/12 bg-card p-3 text-left shadow-2xl shadow-black/40 transition focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={submitOnEnter(handleSubmit)}
                    placeholder="e.g. Design the database for a food delivery app and document it"
                    rows={2}
                    disabled={busy}
                    autoFocus
                    className="field-sizing-content max-h-60 min-h-14 w-full resize-none bg-transparent px-2 pt-1 text-base leading-6 outline-none placeholder:text-muted-foreground/70"
                />
                <div className="mt-1 flex items-center justify-between gap-2 pl-2">
                    <span className="text-xs text-muted-foreground/70">
                        Shift + Enter for a new line
                    </span>

                    <div className="flex items-center gap-1.5">
                        <MicButton value={prompt} onChange={setPrompt} disabled={busy} />
                        <Button
                            size="icon"
                            onClick={handleSubmit}
                            disabled={!prompt.trim() || busy}
                            aria-label="Create workspace"
                            className="rounded-full shadow-lg shadow-primary/25"
                        >
                            <ArrowUp className="size-4" />
                        </Button>
                    </div>
                </div>
            </div>
            <div className="mx-auto mt-4 flex max-w-3xl flex-wrap justify-center gap-2">
                {EXAMPLE_PROMPTS.map((example) => (
                    <button
                        key={example}
                        type="button"
                        onClick={() => setPrompt(example)}
                        disabled={busy}
                        className="rounded-full border border-white/15 bg-background px-3.5 py-1.5 text-xs text-foreground/80 transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                        {example}
                    </button>
                ))}
            </div>
        </section>
    );
}


