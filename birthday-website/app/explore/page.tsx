import Link from "next/link"
import { CalendarDays, MapPin, PartyPopper, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function ExplorePage() {
  // Sample birthday events data
  const events = [
    {
      id: 1,
      celebrant: "Emma Johnson",
      date: "2025-05-15",
      time: "18:00",
      location: "Sunset Restaurant, 123 Main St",
      theme: "Casual Celebration",
      description: "Join us for Emma's 30th birthday celebration! Food and drinks will be provided.",
    },
    {
      id: 2,
      celebrant: "Michael Smith",
      date: "2025-05-22",
      time: "19:30",
      location: "City Park Pavilion",
      theme: "Outdoor BBQ",
      description: "Michael is turning 25! We're having a BBQ at the park pavilion. Bring your own drinks!",
    },
    {
      id: 3,
      celebrant: "Sophia Williams",
      date: "2025-06-05",
      time: "20:00",
      location: "Skyline Lounge",
      theme: "Formal Dinner",
      description: "Please join us for a formal dinner celebrating Sophia's 40th birthday.",
    },
    {
      id: 4,
      celebrant: "Daniel Brown",
      date: "2025-06-12",
      time: "15:00",
      location: "Adventure Zone",
      theme: "Kids Party",
      description: "Daniel is turning 10! Join us for games, cake, and fun at Adventure Zone.",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <PartyPopper className="h-6 w-6 text-purple-500" />
            <span className="text-xl font-bold">BirthdayBash</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/create">
              <Button className="bg-purple-600 hover:bg-purple-700">Create Event</Button>
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 py-12">
        <div className="container px-4 md:px-6">
          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Explore Birthday Events</h1>
              <p className="text-gray-500 md:text-xl/relaxed dark:text-gray-400">
                Discover upcoming birthday celebrations and join the fun.
              </p>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search events..." className="pl-10" />
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <Card key={event.id} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <CardTitle>{event.celebrant}'s Birthday</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-2">
                      <CalendarDays className="mt-0.5 h-4 w-4 text-purple-500" />
                      <div>
                        <p className="font-medium">
                          {new Date(event.date).toLocaleDateString("en-US", {
                            weekday: "long",
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {event.time} • {event.theme}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 text-purple-500" />
                      <p>{event.location}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{event.description}</p>
                  </CardContent>
                  <CardFooter className="pt-3">
                    <Button variant="outline" className="w-full">
                      View Details
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
      <footer className="border-t py-6">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-center text-sm leading-loose text-gray-500 md:text-left">
            © 2025 BirthdayBash. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
