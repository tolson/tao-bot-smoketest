"use client";

import { useEffect } from "react";

export default function PendoInitializer(): null {
  useEffect(() => {
    pendo.initialize({
      visitor: {
        id: "",
      },
    });
  }, []);

  return null;
}
