import Link from "next/link"
import { CalendarDays, Clock, MapPin, PartyPopper } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function CreateEventPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <PartyPopper className="h-6 w-6 text-purple-500" />
            <span className="text-xl font-bold">BirthdayBash</span>
          </Link>
        </div>
      </header>
      <main className="flex-1 py-12">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl space-y-8">
            <div className="space-y-2 text-center">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Create Birthday Event</h1>
              <p className="text-gray-500 md:text-xl/relaxed dark:text-gray-400">
                Fill out the form below to create a memorable birthday celebration.
              </p>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Event Details</CardTitle>
                <CardDescription>Provide the basic information about the birthday celebration.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="space-y-4">
                    <div className="grid gap-2">
                      <Label htmlFor="celebrant">Celebrant's Name</Label>
                      <Input id="celebrant" placeholder="Who's birthday is it?" required />
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="grid gap-2">
                        <Label htmlFor="date">Date</Label>
                        <div className="relative">
                          <CalendarDays className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                          <Input id="date" type="date" className="pl-10" required />
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="time">Time</Label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                          <Input id="time" type="time" className="pl-10" required />
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="location">Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input id="location" placeholder="Where is the celebration?" className="pl-10" required />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="theme">Party Theme</Label>
                      <select
                        id="theme"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="">Select a theme (optional)</option>
                        <option value="casual">Casual Celebration</option>
                        <option value="formal">Formal Dinner</option>
                        <option value="surprise">Surprise Party</option>
                        <option value="themed">Themed Costume Party</option>
                        <option value="kids">Kids Party</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Add details about the celebration..."
                        className="min-h-[120px]"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="grid gap-2">
                      <Label>Gift Preferences (Optional)</Label>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center space-x-2">
                          <input
                            id="gifts-yes"
                            type="radio"
                            name="gifts"
                            className="h-4 w-4 border-gray-300 text-purple-600 focus:ring-purple-500"
                          />
                          <Label htmlFor="gifts-yes" className="text-sm font-normal">
                            Gifts Welcome
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input
                            id="gifts-no"
                            type="radio"
                            name="gifts"
                            className="h-4 w-4 border-gray-300 text-purple-600 focus:ring-purple-500"
                          />
                          <Label htmlFor="gifts-no" className="text-sm font-normal">
                            No Gifts Please
                          </Label>
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="wishlist">Wishlist Items (Optional)</Label>
                      <Textarea id="wishlist" placeholder="List any gift ideas..." className="min-h-[80px]" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button type="submit" className="flex-1 bg-purple-600 hover:bg-purple-700">
                      Create Event
                    </Button>
                    <Button variant="outline" className="flex-1">
                      Save as Draft
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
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
