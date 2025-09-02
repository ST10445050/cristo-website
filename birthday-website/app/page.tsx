"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Heart } from "lucide-react"

export default function ApologyPage() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    // Auto-play audio when the page loads (if browser allows)
    const playAudio = async () => {
      try {
        if (audioRef.current) {
          await audioRef.current.play()
          setIsPlaying(true)
        }
      } catch (error) {
        console.log("Auto-play prevented by browser. User interaction required.")
      }
    }

    playAudio()
  }, [])

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        audioRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#fff0f0] text-[#4a1c1c]">
      <div className="max-w-3xl mx-auto px-4 py-8 text-center">
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-[#c80000] mb-2">My Love, My Baba 💘</h1>
          <div className="flex justify-center">
            <Heart className="text-[#c80000] animate-pulse" size={32} />
          </div>
        </header>

        <section className="message bg-[#ffe6e6] p-6 rounded-xl shadow-md mb-10">
          <div className="text-lg leading-relaxed text-left">
            <p className="mb-4">My love, my Baba,</p>

            <p className="mb-4">
              I need to start with the words I've been holding inside: I am sorry. Sorry for the hurt I've caused you,
              sorry for the doubts I've put in your heart, and sorry for making you feel like you weren't enough. You
              are more than enough — you are everything I've ever wanted and more.
            </p>

            <p className="mb-4">
              I know you feel like I cheated, but please believe me, it wasn't like that. My heart has always belonged
              to you and only you. The thought of you believing otherwise tears me apart. I would never betray the love
              we share, because you mean too much to me, Baba. You're not just my girlfriend — you're my partner, my
              blessing, my safe place, and my future.
            </p>

            <p className="mb-4">
              My sweet KK Star, you've always been the light that brightens up my world. You bring joy into my darkest
              days, you make me laugh when I don't even feel like smiling, and you remind me of what true love feels
              like. I never want to see you hurt, especially not because of me. I promise to do better — to show you
              with my actions, not just my words, how deeply I love you.
            </p>

            <p className="mb-4">
              My precious Dobby, I know trust is fragile, and I broke that for you. I hate myself for making you feel
              pain, for giving you even one reason to doubt me. You deserve someone who protects your heart, who makes
              you feel safe and cherished every single day. I want to be that person for you. I will never stop fighting
              for us, never stop proving that my love is real.
            </p>

            <p className="mb-4">
              My baby, I need you to know this: you are the most important person in my life. I can't imagine a future
              without you in it. I want to share every sunrise, every laugh, every little and big moment with you.
              You're my home, my comfort, my favorite part of every day.
            </p>

            <p className="mb-4">
              I may stumble, I may make mistakes, but my love for you will never change. Please forgive me. Please let
              me hold you close again and prove that you're my forever. I'm not giving up on us, because you're my
              heart, my soul, my everything.
            </p>

            <p className="text-right">
              Forever and always,
              <br />
              Your love ❤️
            </p>
          </div>
        </section>

        <section className="photo-gallery mb-10">
          <h2 className="text-2xl font-bold mb-6">📸 Our Beautiful Memories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-02%20at%2017.54.15%20%281%29-YUujzcgFS40SZtIjU8HlDc1y8YEuE6.jpeg"
                alt="Our memory together"
                width={400}
                height={500}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-02%20at%2017.54.16-DxhLHkporcj6UGqCaCXCP1CEMICxGA.jpeg"
                alt="Our memory together"
                width={400}
                height={500}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-02%20at%2017.54.17-59tmTyVncSVn5O5odkcp4p4gUEFWqh.jpeg"
                alt="Our memory together"
                width={400}
                height={500}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-02%20at%2017.54.15%20%282%29-bgjeyxUQoWmZuQghQmsFNUERjfJdm2.jpeg"
                alt="Our memory together"
                width={400}
                height={500}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-02%20at%2017.54.15-zv6VwbX6AZ5PQfA1ZeM9lCoegf9qxd.jpeg"
                alt="Our memory together"
                width={400}
                height={500}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202025-09-02%20at%2017.54.14-1lpONTZb61RDi1NOWLbXZAfLxi3IyH.jpeg"
                alt="Our memory together"
                width={400}
                height={500}
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>
        </section>

        <section className="music mb-10">
          <h2 className="text-2xl font-bold mb-4">🎶 Our Song – Adorn by Miguel</h2>
          <div className="bg-[#ffe6e6] p-4 rounded-xl shadow-md">
            <button
              onClick={togglePlay}
              className="bg-[#c80000] text-white px-4 py-2 rounded-full hover:bg-[#a00000] transition-colors mb-4"
            >
              {isPlaying ? "Pause" : "Play"} Our Song
            </button>
            <audio
              ref={audioRef}
              controls
              loop
              className="w-full"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            >
              <source src="/adorn-miguel.mp3" type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
          </div>
        </section>

        <section className="reasons bg-[#fff5f5] p-6 rounded-xl shadow-md mb-10">
          <h2 className="text-2xl font-bold mb-4">💘 100 Reasons Why I Love You</h2>
          <div className="text-left">
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 pl-6">
              <li>You make me smile every day 😊</li>
              <li>Your laugh is the sweetest sound 🎶</li>
              <li>The way your eyes light up when you're happy ✨</li>
              <li>You believe in me even when I don't 💪</li>
              <li>You're my safe place 🏡</li>
              <li>You're beautiful inside and out 🌹</li>
              <li>The way you say my name 💕</li>
              <li>You make ordinary moments special 🌈</li>
              <li>You're my best friend 🤝</li>
              <li>You know how to make me laugh 😂</li>
              <li>You're kind-hearted 💖</li>
              <li>You support my dreams 🌟</li>
              <li>You give the best hugs 🤗</li>
              <li>You're strong and brave 🦋</li>
              <li>You love me despite my flaws 💯</li>
              <li>You inspire me to be better 🌱</li>
              <li>You're so thoughtful 💌</li>
              <li>You make my heart race ❤️‍🔥</li>
              <li>You're my biggest cheerleader 🏆</li>
              <li>You're loyal and true 🐾</li>
              <li>You look so cute when you're sleepy 😴</li>
              <li>You make life exciting 🎢</li>
              <li>You believe in love 💘</li>
              <li>You understand me like no one else 🫶</li>
              <li>You're my favorite person 🌍</li>
              <li>You make me feel wanted 💞</li>
              <li>You're patient with me 🙏</li>
              <li>You have the most beautiful smile 😍</li>
              <li>You make me feel complete 🧩</li>
              <li>You never give up 💎</li>
              <li>You listen when I need you 👂</li>
              <li>You're my biggest blessing 🙌</li>
              <li>You look beautiful even without makeup 🌸</li>
              <li>You're funny in the cutest way 🤭</li>
              <li>You hold my hand and I feel safe ✋❤️✋</li>
              <li>You know my moods instantly 🌦️</li>
              <li>You're my sunshine ☀️</li>
              <li>You're irreplaceable 💎</li>
              <li>You love me for me 🫂</li>
              <li>You're my adventure buddy 🧭</li>
              <li>You make me proud every day 🏅</li>
              <li>You're so caring 💕</li>
              <li>You're my favorite hello 👋</li>
              <li>You're my hardest goodbye 😢</li>
              <li>You're my forever person ♾️</li>
              <li>You forgive me when I mess up 🕊️</li>
              <li>You make me laugh at silly things 😂</li>
              <li>You're my home no matter where we are 🏠</li>
              <li>You give me butterflies 🦋</li>
              <li>You're my soulmate 💍</li>
              <li>You look gorgeous in every outfit 👗</li>
              <li>You're smart and witty 🧠</li>
              <li>You challenge me in good ways 🎯</li>
              <li>You smell amazing 🌹</li>
              <li>You're my partner in crime 🔒</li>
              <li>You're the most caring person I know 💌</li>
              <li>You're my motivation 🚀</li>
              <li>You're the reason I believe in love 💘</li>
              <li>You're magical ✨</li>
              <li>You're my favorite dream 🌙</li>
              <li>You make me laugh until I cry 😂😭</li>
              <li>You're honest with me 💯</li>
              <li>You're my angel 😇</li>
              <li>You're the reason I'm happy 🌟</li>
              <li>You're gorgeous when you're mad 😡❤️</li>
              <li>You're unique and special 🦄</li>
              <li>You love me unconditionally 💝</li>
              <li>You're my baby 🍼💕</li>
              <li>You're always on my mind 💭</li>
              <li>You're stronger than you realize 💪</li>
              <li>You're fun to be around 🎉</li>
              <li>You make everything better 🌈</li>
              <li>You're my peace 🕊️</li>
              <li>You're my favorite song 🎶</li>
              <li>You're my happy place 🌺</li>
              <li>You're my future 💍</li>
              <li>You're the reason I work hard 🛠️</li>
              <li>You make even bad days good ☔➡️☀️</li>
              <li>You're the prettiest girl in the world 👑</li>
              <li>You're lovable in every way ❤️</li>
              <li>You're my sunshine after the rain 🌦️</li>
              <li>You're perfect to me 💎</li>
              <li>You're sweet like candy 🍭</li>
              <li>You're the best thing in my life 🌸</li>
              <li>You're my best decision ✅</li>
              <li>You're everything I ever wanted 🌌</li>
              <li>You're irreplaceable 💫</li>
              <li>You're the reason I smile in my sleep 😴😊</li>
              <li>You're mine and I'm yours 🤝</li>
              <li>You're my comfort blanket 🛌</li>
              <li>You're the best part of my day 🌞</li>
              <li>You're amazing at everything you do 🏆</li>
              <li>You're gorgeous every single day 💃</li>
              <li>You're my dream come true 🌠</li>
              <li>You're precious to me 💍</li>
              <li>You're beautiful when you're silly 🤪</li>
              <li>You're the love of my life ❤️‍🔥</li>
              <li>You're my forever and always ♾️</li>
              <li>You're my heart ❤️</li>
              <li>You're my everything 🌍💞</li>
            </ol>
          </div>
        </section>

        <footer className="text-center text-sm text-[#4a1c1c]/70 mt-12">
          <p>Made with 💖 for my Baba</p>
        </footer>
      </div>
    </div>
  )
}
