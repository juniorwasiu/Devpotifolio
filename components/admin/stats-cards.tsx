import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, MessageSquare, CheckCircle, Reply } from "lucide-react"

interface StatsCardsProps {
  stats: {
    total: number
    new: number
    read: number
    replied: number
  }
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Total Contacts",
      value: stats.total,
      icon: Mail,
      description: "All time inquiries",
    },
    {
      title: "New Messages",
      value: stats.new,
      icon: MessageSquare,
      description: "Unread inquiries",
    },
    {
      title: "Read",
      value: stats.read,
      icon: CheckCircle,
      description: "Viewed messages",
    },
    {
      title: "Replied",
      value: stats.replied,
      icon: Reply,
      description: "Responded to",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            <card.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            <p className="text-xs text-muted-foreground">{card.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
