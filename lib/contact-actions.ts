"use server"

import { createClient } from "@/lib/supabase/server"
import type { Contact } from "@/lib/types"

export async function getContacts(): Promise<Contact[]> {
  const supabase = await createClient()

  const { data, error } = await supabase.from("contacts").select("*").order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching contacts:", error)
    return []
  }

  return data || []
}

export async function updateContactStatus(id: string, status: "new" | "read" | "replied") {
  const supabase = await createClient()

  const { error } = await supabase
    .from("contacts")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id)

  if (error) {
    console.error("Error updating contact status:", error)
    throw new Error("Failed to update contact status")
  }
}

export async function deleteContact(id: string) {
  const supabase = await createClient()

  const { error } = await supabase.from("contacts").delete().eq("id", id)

  if (error) {
    console.error("Error deleting contact:", error)
    throw new Error("Failed to delete contact")
  }
}

export async function getContactStats() {
  const supabase = await createClient()

  const { data, error } = await supabase.from("contacts").select("status")

  if (error) {
    console.error("Error fetching contact stats:", error)
    return { total: 0, new: 0, read: 0, replied: 0 }
  }

  const stats = data.reduce(
    (acc, contact) => {
      acc.total++
      acc[contact.status as keyof typeof acc]++
      return acc
    },
    { total: 0, new: 0, read: 0, replied: 0 },
  )

  return stats
}
