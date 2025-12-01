"use client";
import React from "react";
import Link from "next/link";

export default function Header() {
  return (
    <>
      <header className="header">
        <Link href="/" className="logo">
          <img src="/logo.svg" alt="logo" />
        </Link>
        <h1 className="title">
          <Link href="/">Weather App</Link>
        </h1>
      </header>
    </>
  );
}
