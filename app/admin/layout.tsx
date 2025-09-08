import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin Dashboard - Portfolio",
  description: "Manage your portfolio and business inquiries",
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
