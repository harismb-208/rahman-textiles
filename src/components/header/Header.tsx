import React from "react";
import { ContactBar } from "./ContactBar";
import { Navigation } from "./Navigation";

export function Header() {
  return (
    <header className="w-full flex flex-col z-30">
      <ContactBar />
      <Navigation />
    </header>
  );
}

