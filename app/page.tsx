"use client";

import { useState, useEffect } from "react";
import Hero from "./hero";
import Script from "next/script";

export default function Home() {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const fetchToken = async () => {
      try {
        const response = await fetch("/api/token", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: "002",
            name: "Arun Barua",
            email: "arun.barua@onit.com",
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setToken(data.token);
      } catch (error) {
        console.error("Failed to fetch token:", error);
      }
    };

    fetchToken();
  }, []);

  const handleOnReady = () => {
    if (window.Maven?.ChatWidget) {
      try {
        window.Maven.ChatWidget.load({
          organizationId: "onit",
          agentId: "support",
          horizontalPosition: "right",
          verticalPosition: "bottom",
          signedUserData: token ? token : "",
        });
        console.log("signedUserData: ", token);
      } catch (error) {
        console.warn("Failed to load Maven ChatWidget:", error);
      }
    }
  };

  return (
    <div>
      {token && (
        <Script
          src="https://chat.onmaven.app/js/widget.js"
          strategy="lazyOnload"
          onReady={handleOnReady}
        />
      )}
      <Hero />
    </div>
  );
}
