import { getContacts, getContactStats } from "@/lib/contact-actions"
import { ContactsTable } from "@/components/admin/contacts-table"
import { StatsCards } from "@/components/admin/stats-cards"

export async function AdminDashboard() {
  const [contacts, stats] = await Promise.all([getContacts(), getContactStats()])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Manage your business inquiries and portfolio</p>
      </div>

      <StatsCards stats={stats} />

      <div>
        <h2 className="text-2xl font-bold mb-6">Recent Contacts</h2>
        <ContactsTable contacts={contacts} />
      </div>
    </div>
  )
}
