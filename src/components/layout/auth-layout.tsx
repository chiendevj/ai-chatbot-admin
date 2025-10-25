import React from "react";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-white flex items-center">
      <div className="h-full w-full flex justify-center">{children}</div>
    </div>
  );
}
