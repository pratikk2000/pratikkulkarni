import React from "react";

/** The PK mark. The arms of the K are a code bracket. `app/icon.svg` is the same drawing. */
export default function Logo({ size = 34 }) {
  return <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" rx="12" fill="#0f5c42"/>
    <path fill="#fff" fillRule="evenodd" d="M9 16h9.5a10.5 10.5 0 0 1 0 21H15v11H9zM15 22v9h3.5a4.5 4.5 0 0 0 0-9zM31.5 16h6v32h-6z"/>
    <path fill="#f3c777" d="M39.3 32 48.3 16h7.2l-9 16 9 16h-7.2z"/>
  </svg>;
}
