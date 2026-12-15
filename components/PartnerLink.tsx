"use client";
import type { ComponentProps } from "react";

export default function PartnerLink(props: ComponentProps<"a">) {
  return <a {...props} onClick={event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.dispatchEvent(new Event("byj-partner"));
  }} />;
}
