export interface Contact {
  id: string
  name: string
  email: string
  company?: string
  message: string
  status: "new" | "read" | "replied"
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  email?: string
  full_name?: string
  role: "user" | "admin"
  created_at: string
  updated_at: string
}

export interface ContactFormData {
  name: string
  email: string
  company?: string
  message: string
}
