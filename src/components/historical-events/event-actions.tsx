"use client";

import { useState } from "react";
import { SaveEvent } from "./saved-events";

export function EventActions({ id }: { readonly id: string }) {
  const [message, setMessage] = useState("");
  const [fallback, setFallback] = useState("");
  const copy = async () => {
    const url = new URL("/", window.location.origin);
    url.hash = "event=" + id;
    try {
      await navigator.clipboard.writeText(url.href);
      setFallback("");
      setMessage("Event link copied.");
    } catch {
      setFallback(url.href);
      setMessage("Select the event link to copy it.");
    }
  };
  return (
    <>
      <SaveEvent id={id} />
      <button className="copy-event" type="button" onClick={copy}>
        Copy event link
      </button>
      <span className="copy-feedback" role="status">
        {message}
      </span>
      {fallback && (
        <input
          className="copy-fallback"
          aria-label="Event link"
          readOnly
          value={fallback}
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
    </>
  );
}
