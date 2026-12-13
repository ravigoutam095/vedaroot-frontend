"use client";

import React from "react";
import { BotanicalCartProvider } from "@/context/BotanicalCartContext";
import SmoothScroll from "@/components/SmoothScroll";

export default function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SmoothScroll>
      <BotanicalCartProvider>{children}</BotanicalCartProvider>
    </SmoothScroll>
  );
}
