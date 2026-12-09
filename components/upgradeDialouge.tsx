
"use client";

import React, {
    createContext,
    ReactNode,
    useContext,
    useState,
} from "react";

import { PricingTable, useAuth } from "@clerk/nextjs";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

type UpgradeReason = {
    title: string;
    description?: string;
};

const DEFAULT_REASON: UpgradeReason = {
    title: "Upgrade your plan",
    description:
        "Get more agent prompts, unlimited workspaces, share links and PDF export.",
};

const UpgradeDialougeContext = createContext<
    (reason?: UpgradeReason) => void
>(() => {});

export const UpgradeDialougeProvider = ({
    children,
}: {
    children: ReactNode;
}) => {
    const [reason, setReason] = useState<UpgradeReason | null>(null);

    const { orgId } = useAuth();

    const close = () => setReason(null);

    const payerType = orgId ? "organization" : "user";

    return (
        <UpgradeDialougeContext.Provider
            value={(next) => setReason(next ?? DEFAULT_REASON)}
        >
            {children}

            <Dialog
                modal={false}
                open={reason !== null}
                onOpenChange={(open) => !open && close()}
            >
                <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-5xl">

                    <DialogHeader className="items-center text-center">
                        <DialogTitle className="text-2xl">
                            {reason?.title}
                        </DialogTitle>

                        {reason?.description && (
                            <DialogDescription>
                                {reason.description}
                            </DialogDescription>
                        )}
                    </DialogHeader>

                    {/* Clerk Billing Plans */}
                    <div className="mt-4 w-full">
                        <PricingTable
                            for={payerType}
                        />
                    </div>

                </DialogContent>
            </Dialog>
        </UpgradeDialougeContext.Provider>
    );
};

export function useUpgradeDialouge() {
    return useContext(UpgradeDialougeContext);
}
