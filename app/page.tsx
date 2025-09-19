"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Coffee, Play, Pause, RotateCcw, ChevronRight, Volume2, VolumeX, Code, Database, Shield, Mic } from 'lucide-react'

interface DialogueLine {
  speaker: "Linet" | "Future_L"
  text: string
  lesson?: string
  chapter?: string
  duration?: number
}

const dialogue: DialogueLine[] = [
  // Chapter 1: The Beginning
  {
    speaker: "Future_L",
    text: "Linet, you've really transformed since we started this KamiLimu journey together. Remember our first ICT Training session? You were so determined, even when we were starting off.",
    chapter: "The Beginning",
    duration: 6500 // ~14 words at 450ms/word (6300ms) + 200ms for reflective tone
  },
  {
    speaker: "Linet",
    text: "Oh my goodness, yes! I was so nervous. I remember staring at that blank VS Code editor thinking 'How am I ever going to understand this?' But Peer Mentorship 3 really anchored me. Having mentors like you who pushed me to think differently taught me that learning isn't just about individual effort — it's about community.",
    lesson: "Growth is faster when you learn from others.",
    duration: 14500 // ~32 words (14400ms) + 100ms for excited tone and pause before lesson
  },
  {
    speaker: "Future_L",
    text: "I loved watching you debug your first JavaScript function. You spent three hours on that loop, but you refused to give up. That persistence really showed during ICT Training 4 when we moved to more complex algorithms.",
    duration: 9000 // ~20 words (9000ms) + 0ms (straightforward, no extra pause)
  },
  {
    speaker: "Linet",
    text: "Those real-world coding scenarios were eye-opening! But you know what really changed my perspective? When we started learning about databases in our advanced sessions. Suddenly, I realized coding wasn't just about making things work — it was about organizing information in ways that could help people.",
    lesson: "Code becomes powerful when it serves a purpose.",
    duration: 13500 // ~30 words (13500ms) + 0ms (enthusiastic but flowing)
  },

  // Chapter 2: Database Adventures
  {
    speaker: "Future_L",
    text: "Speaking of databases, remember our first SQL query? You were so excited when you successfully joined three tables to extract user data for that community project.",
    chapter: "Database Adventures",
    duration: 7500 // ~17 words (7650ms) rounded down for quick recall
  },
  {
    speaker: "Linet",
    text: "That was magical! Writing 'SELECT users.name, projects.title, contributions.amount FROM users JOIN...' and seeing actual meaningful data appear. But the real breakthrough was when we learned about database normalization. Understanding how to structure data efficiently taught me that good organization is the foundation of everything.",
    lesson: "Good structure creates endless possibilities.",
    duration: 16000 // ~35 words (15750ms) + 250ms for technical detail and pause
  },
  {
    speaker: "Future_L",
    text: "And then came the MongoDB sessions! Watching you transition from relational to NoSQL databases was incredible. You grasped document-based storage so quickly.",
    duration: 7500 // ~17 words (7650ms) rounded down for excitement
  },
  {
    speaker: "Linet",
    text: "JSON documents felt more intuitive somehow. But what really excited me was when we built that student management system. Connecting our React frontend to a MongoDB backend, seeing data flow from user input to database storage to display — that's when I truly understood full-stack development.",
    lesson: "Understanding the full picture makes you a better developer.",
    duration: 14500 // ~32 words (14400ms) + 100ms for reflective tone
  },

  // Chapter 3: The Ethics of Technology
  {
    speaker: "Future_L",
    text: "That project actually led us perfectly into Responsible Computing, didn't it? When we realized we were handling sensitive student data, everything changed.",
    chapter: "The Ethics of Technology",
    duration: 6500 // ~15 words (6750ms) rounded down for conversational flow
  },
  {
    speaker: "Linet",
    text: "Responsible Computing I was a wake-up call. Learning about data privacy, user consent, and algorithmic bias made me realize that every line of code we write has ethical implications. We're not just building features — we're shaping how people interact with technology.",
    lesson: "With great coding power comes great responsibility.",
    duration: 14500 // ~32 words (14400ms) + 100ms for serious tone
  },
  {
    speaker: "Future_L",
    text: "I remember the day we discussed AI bias in hiring algorithms. You were so passionate about ensuring our applications would be fair and inclusive.",
    duration: 6500 // ~15 words (6750ms) rounded down for quick recall
  },
  {
    speaker: "Linet",
    text: "That session changed everything for me. We learned about encryption, secure authentication, and protecting user privacy. But more than that, we learned to ask 'Who might be harmed by this technology?' before we build anything. It taught me that being a developer means being a guardian of digital rights.",
    lesson: "Technology should empower, not exploit.",
    duration: 16000 // ~35 words (15750ms) + 250ms for emphasis
  },

  // Chapter 4: Finding Our Voice
  {
    speaker: "Future_L",
    text: "And then came the communication skills! I'll never forget your first attempt at explaining your code during our peer review sessions.",
    chapter: "Finding Our Voice",
    duration: 5500 // ~12 words (5400ms) + 100ms for lighthearted tone
  },
  {
    speaker: "Linet",
    text: "Oh, I was terrible! I kept using technical jargon and assuming everyone understood. But Storytelling Principles III was a turning point. Learning to explain complex technical concepts in simple terms taught me that if you can't communicate your ideas, even the best solutions might be overlooked.",
    lesson: "Communication amplifies impact.",
    duration: 13500 // ~30 words (13500ms) + 0ms (flowing narrative)
  },
  {
    speaker: "Future_L",
    text: "Public Speaking Delivery Skills 1 was where you really found your confidence. Remember practicing your first technical presentation about database optimization?",
    duration: 6500 // ~15 words (6750ms) rounded down for conversational flow
  },
  {
    speaker: "Linet",
    text: "I was shaking! But you helped me practice explaining complex SQL joins using everyday analogies. That's when I learned that good technical communication is about building bridges between complex ideas and human understanding. The Compliment Wall exercise taught me to appreciate not just my technical skills, but my ability to help others learn too.",
    lesson: "Confidence grows when you recognize your own value and that of others.",
    duration: 16000 // ~35 words (15750ms) + 250ms for emotional weight
  },

  // Chapter 5: Real-World Applications
  {
    speaker: "Future_L",
    text: "Your growth really showed when you joined the Public Speaking Competition. That presentation about ethical AI in education was phenomenal.",
    chapter: "Real-World Applications",
    duration: 6500 // ~15 words (6750ms) rounded down for excitement
  },
  {
    speaker: "Linet",
    text: "Preparing that Round 1 speech was intense! I had to research machine learning algorithms, interview teachers about their concerns, and present solutions that were both technically sound and ethically responsible. Around that time, working on Scholarship Writing 1, 2, and 3 taught me how to tell my story in a way that opens doors.",
    lesson: "Your story is your strongest tool.",
    duration: 16000 // ~35 words (15750ms) + 250ms for reflective tone
  },
  {
    speaker: "Future_L",
    text: "I loved how you connected your personal journey with technology. You didn't just talk about code — you talked about how code could solve real problems in your community.",
    duration: 7500 // ~17 words (7650ms) rounded down for conversational flow
  },
  {
    speaker: "Linet",
    text: "That's when everything clicked! Academic Excellence in Practice reminded me that success needs consistent effort, but it's the application that matters. When we worked on the Company Case Study, analyzing how tech companies handle user data, I realized I wanted to be part of building more ethical technology solutions.",
    lesson: "Excellence is about consistent effort toward meaningful goals.",
    duration: 14500 // ~32 words (14400ms) + 100ms for realization tone
  },

  // Chapter 6: Advanced Challenges
  {
    speaker: "Future_L",
    text: "ICT Training 6 really pushed us both. Building that full-stack application with user authentication, data visualization, and real-time updates was our biggest challenge yet.",
    chapter: "Advanced Challenges",
    duration: 7500 // ~17 words (7650ms) rounded down for intensity
  },
  {
    speaker: "Linet",
    text: "I remember debugging that WebSocket connection for hours! But when we finally got real-time chat working, and then added end-to-end encryption for privacy, it felt like we'd built something truly valuable. That project brought together everything — frontend React, backend Node.js, MongoDB database, and responsible security practices.",
    lesson: "Complex problems require integrating multiple skills.",
    duration: 16000 // ~35 words (15750ms) + 250ms for technical detail
  },
  {
    speaker: "Future_L",
    text: "And your presentation about the technical architecture was brilliant. You explained microservices, API design, and database scaling to an audience of both technical and non-technical people.",
    duration: 7500 // ~17 words (7650ms) rounded down for praise
  },
  {
    speaker: "Linet",
    text: "That's when I realized how much I'd grown. I could write clean, efficient code, design secure databases, consider ethical implications, and communicate it all clearly. The group reflection on excellence reinforced that learning is a lifelong journey, but I finally felt like a real developer.",
    lesson: "Growth is a sum of consistent, small steps.",
    duration: 14500 // ~32 words (14400ms) + 100ms for reflective tone
  },

  // Chapter 7: Leadership and Mentorship
  {
    speaker: "Future_L",
    text: "Now in Peer Mentorship 4, I can see how you've become a leader yourself. The way you help newer students debug their code and explain complex concepts is inspiring.",
    chapter: "Leadership and Mentorship",
    duration: 7500 // ~17 words (7650ms) rounded down for encouragement
  },
  {
    speaker: "Linet",
    text: "It's amazing how teaching others deepens your own understanding. When I help someone understand why their SQL query isn't working, or explain the importance of input validation for security, I'm reinforcing my own knowledge while helping them grow.",
    lesson: "Teaching others strengthens your own expertise.",
    duration: 13500 // ~30 words (13500ms) + 0ms (flowing explanation)
  },
  {
    speaker: "Future_L",
    text: "You've also become such an advocate for responsible computing. I love how you always ask 'But is this ethical?' in our development discussions.",
    duration: 6500 // ~15 words (6750ms) rounded down for conversational flow
  },
  {
    speaker: "Linet",
    text: "Someone has to! We're building the future, Future_L. Every database we design, every algorithm we implement, every user interface we create — it all shapes how people interact with technology. We have a responsibility to make it better, more inclusive, more secure.",
    lesson: "Developers are architects of the digital future.",
    duration: 14500 // ~32 words (14400ms) + 100ms for passionate tone
  },

  // Chapter 8: The Big Picture
  {
    speaker: "Future_L",
    text: "So, looking back at this entire KamiLimu journey — from struggling with HTML tags to building full-stack applications — what's the biggest thing you're taking away?",
    chapter: "The Big Picture",
    duration: 7500 // ~17 words (7650ms) rounded down for reflective question
  },
  {
    speaker: "Linet",
    text: "That real success in technology blends hard skills and soft skills. You can write the most elegant code, design the most efficient database, implement the strongest security measures, but it's empathy, communication, ethical thinking, and the ability to collaborate that make you a true technology leader.",
    lesson: "Technical excellence plus human wisdom equals true impact.",
    duration: 16000 // ~35 words (15750ms) + 250ms for profound summary
  },
  {
    speaker: "Future_L",
    text: "And you've shown that learning to code isn't just about syntax and algorithms — it's about learning to think systematically, solve problems creatively, and build solutions that serve humanity.",
    duration: 9000 // ~20 words (9000ms) + 0ms (flowing conclusion)
  },
  {
    speaker: "Linet",
    text: "Exactly! Whether we're writing a simple function, designing a database schema, or giving a presentation about our work, we're always asking: How can this be better? How can this help people? How can this be more ethical and inclusive? That's what KamiLimu taught us.",
    lesson: "Technology is a tool for positive change when guided by wisdom.",
    duration: 16000 // ~35 words (15750ms) + 250ms for final reflection
  },
  {
    speaker: "Future_L",
    text: "Here's to taking these lessons — technical skills, ethical thinking, clear communication, and collaborative spirit — into the world and building technology that truly serves humanity!",
    duration: 9000 // ~20 words (9000ms) + 0ms (uplifting tone)
  },
  {
    speaker: "Linet",
    text: "To the future we're going to code, one ethical line at a time! 🚀",
    duration: 4500 // ~10 words (4500ms) + 0ms (short, excited closer)
  }
];

const chapters = [
  "The Beginning",
  "Database Adventures", 
  "The Ethics of Technology",
  "Finding Our Voice",
  "Real-World Applications",
  "Advanced Challenges",
  "Leadership and Mentorship",
  "The Big Picture"
]

export default function KamiLimuExtendedStory() {
  const [currentLine, setCurrentLine] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showLesson, setShowLesson] = useState(false)
  const [collectedLessons, setCollectedLessons] = useState<string[]>([])
  const [currentChapter, setCurrentChapter] = useState("")
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null)

  // Initialize voices
  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = speechSynthesis.getVoices()
      setVoices(availableVoices)
    }
    
    loadVoices()
    speechSynthesis.onvoiceschanged = loadVoices
  }, [])

  const speakText = (text: string, speaker: string) => {
    if (!voiceEnabled || !voices.length) return

    // Stop any current speech
    speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    
    // Try to assign different voices for different speakers
    const femaleVoices = voices.filter(voice => 
      voice.name.toLowerCase().includes('female') || 
      voice.name.toLowerCase().includes('woman') ||
      voice.name.toLowerCase().includes('zira') ||
      voice.name.toLowerCase().includes('hazel')
    )
    
    if (speaker === "Linet" && femaleVoices.length > 0) {
      utterance.voice = femaleVoices[0]
    } else if (speaker === "Future_L" && femaleVoices.length > 1) {
      utterance.voice = femaleVoices[1] || femaleVoices[0]
    } else if (voices.length > 0) {
      utterance.voice = voices[0]
    }

    utterance.rate = 0.9
    utterance.pitch = speaker === "Linet" ? 1.1 : 1.0
    
    speechRef.current = utterance
    speechSynthesis.speak(utterance)
  }

  useEffect(() => {
    let timeout: NodeJS.Timeout
    if (isPlaying && currentLine < dialogue.length - 1) {
      const currentDialogue = dialogue[currentLine]
      const duration = currentDialogue.duration || 3000
      
      // Speak the current line
      if (voiceEnabled) {
        speakText(currentDialogue.text, currentDialogue.speaker)
      }
      
      timeout = setTimeout(() => {
        setCurrentLine(prev => {
          const newLine = prev + 1
          const nextDialogue = dialogue[newLine]
          
          // Update chapter
          if (nextDialogue?.chapter) {
            setCurrentChapter(nextDialogue.chapter)
          }
          
          // Handle lessons
          if (nextDialogue?.lesson && !collectedLessons.includes(nextDialogue.lesson)) {
            setCollectedLessons(prev => [...prev, nextDialogue.lesson!])
            setShowLesson(true)
            setTimeout(() => setShowLesson(false), 4000)
          }
          
          return newLine
        })
      }, duration)
    } else if (currentLine >= dialogue.length - 1) {
      setIsPlaying(false)
    }
    
    return () => {
      clearTimeout(timeout)
      speechSynthesis.cancel()
    }
  }, [isPlaying, currentLine, collectedLessons, voiceEnabled])

  const nextLine = () => {
    if (currentLine < dialogue.length - 1) {
      speechSynthesis.cancel()
      const newLine = currentLine + 1
      setCurrentLine(newLine)
      const currentDialogue = dialogue[newLine]
      
      // Update chapter
      if (currentDialogue?.chapter) {
        setCurrentChapter(currentDialogue.chapter)
      }
      
      // Handle lessons
      if (currentDialogue?.lesson && !collectedLessons.includes(currentDialogue.lesson)) {
        setCollectedLessons(prev => [...prev, currentDialogue.lesson!])
        setShowLesson(true)
        setTimeout(() => setShowLesson(false), 4000)
      }
      
      // Speak if voice is enabled
      if (voiceEnabled) {
        speakText(currentDialogue.text, currentDialogue.speaker)
      }
    }
  }

  const reset = () => {
    speechSynthesis.cancel()
    setCurrentLine(0)
    setIsPlaying(false)
    setCollectedLessons([])
    setShowLesson(false)
    setCurrentChapter("")
  }

  const toggleVoice = () => {
    if (voiceEnabled) {
      speechSynthesis.cancel()
    }
    setVoiceEnabled(!voiceEnabled)
  }

  const currentDialogue = dialogue[currentLine]
  const progress = ((currentLine + 1) / dialogue.length) * 100
  const estimatedTimeRemaining = Math.max(0, Math.ceil((dialogue.length - currentLine - 1) * 4 / 60))

  // Get chapter icon
  const getChapterIcon = (chapter: string) => {
    if (chapter.includes("Database")) return <Database className="w-4 h-4" />
    if (chapter.includes("Ethics") || chapter.includes("Responsible")) return <Shield className="w-4 h-4" />
    if (chapter.includes("Voice") || chapter.includes("Speaking")) return <Mic className="w-4 h-4" />
    return <Code className="w-4 h-4" />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Two Voices, One Journey
          </h1>
          <p className="text-lg text-gray-600 mb-2">Extended Lessons from KamiLimu</p>
          <p className="text-sm text-gray-500 mb-4">A 6-minute journey through coding, databases, ethics, and growth</p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <Coffee className="w-4 h-4" />
            <span>A quiet corner after a KamiLimu session</span>
          </div>
        </div>

        {/* Current Chapter & Time */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            {currentChapter && getChapterIcon(currentChapter)}
            <span className="font-semibold text-gray-700">
              {currentChapter || "Getting Started..."}
            </span>
          </div>
          <div className="text-sm text-gray-500">
            ~{estimatedTimeRemaining} min remaining
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Progress</span>
            <span>{currentLine + 1} / {dialogue.length}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Main Story Area */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
          {/* Characters */}
          <div className="lg:col-span-1 space-y-4">
            <Card className={`transition-all duration-500 ${currentDialogue.speaker === 'Linet' ? 'ring-2 ring-purple-400 shadow-lg scale-105' : 'opacity-70'}`}>
              <CardContent className="p-4 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-xl">
                  L
                </div>
                <h3 className="font-semibold text-purple-700">Linet</h3>
                <p className="text-sm text-gray-600">The Determined Learner</p>
                <div className="mt-2 text-xs text-gray-500">
                  Coding • Databases • Ethics
                </div>
              </CardContent>
            </Card>

            <Card className={`transition-all duration-500 ${currentDialogue.speaker === 'Future_L' ? 'ring-2 ring-blue-400 shadow-lg scale-105' : 'opacity-70'}`}>
              <CardContent className="p-4 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-xl">
                  R
                </div>
                <h3 className="font-semibold text-blue-700">Future_L</h3>
                <p className="text-sm text-gray-600">The Supportive Mentor</p>
                <div className="mt-2 text-xs text-gray-500">
                  Guidance • Support • Wisdom
                </div>
              </CardContent>
            </Card>

            {/* Chapter Progress */}
            <Card className="bg-gradient-to-br from-gray-50 to-gray-100">
              <CardContent className="p-4">
                <h4 className="font-semibold text-sm mb-3">Journey Chapters</h4>
                <div className="space-y-2">
                  {chapters.map((chapter, index) => (
                    <div 
                      key={chapter}
                      className={`text-xs p-2 rounded flex items-center gap-2 ${
                        currentChapter === chapter 
                          ? 'bg-purple-100 text-purple-700 font-semibold' 
                          : dialogue.slice(0, currentLine + 1).some(d => d.chapter === chapter)
                          ? 'bg-green-100 text-green-700'
                          : 'text-gray-500'
                      }`}
                    >
                      {getChapterIcon(chapter)}
                      <span>{chapter}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Dialogue */}
          <div className="lg:col-span-3">
            <Card className="h-80 relative overflow-hidden">
              <CardContent className="p-6 h-full flex flex-col justify-center">
                <div className={`transition-all duration-700 transform ${currentDialogue.speaker === 'Linet' ? 'translate-x-0' : 'translate-x-2'}`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-4 h-4 rounded-full mt-2 flex-shrink-0 ${currentDialogue.speaker === 'Linet' ? 'bg-purple-500' : 'bg-blue-500'}`} />
                    <div className="flex-1">
                      <div className={`font-semibold mb-3 ${currentDialogue.speaker === 'Linet' ? 'text-purple-700' : 'text-blue-700'}`}>
                        {currentDialogue.speaker}:
                      </div>
                      <p className="text-gray-700 leading-relaxed animate-fade-in text-lg">
                        {currentDialogue.text}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Lesson Popup */}
        {showLesson && currentDialogue.lesson && (
          <Card className="mb-6 border-2 border-yellow-400 bg-gradient-to-r from-yellow-50 to-orange-50 animate-bounce">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-yellow-800 font-bold">
                  💡
                </div>
                <div>
                  <p className="font-semibold text-yellow-800 mb-1">Key Lesson Discovered:</p>
                  <p className="text-yellow-700 font-medium">{currentDialogue.lesson}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Controls */}
        <div className="flex justify-center gap-4 mb-6 flex-wrap">
          <Button
            onClick={() => setIsPlaying(!isPlaying)}
            className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
            disabled={currentLine >= dialogue.length - 1}
          >
            {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {isPlaying ? 'Pause Story' : 'Play Story'}
          </Button>
          
          <Button
            onClick={nextLine}
            variant="outline"
            disabled={currentLine >= dialogue.length - 1}
          >
            <ChevronRight className="w-4 h-4 mr-2" />
            Next
          </Button>

          <Button
            onClick={toggleVoice}
            variant="outline"
            className={voiceEnabled ? 'bg-green-50 border-green-300' : ''}
          >
            {voiceEnabled ? <Volume2 className="w-4 h-4 mr-2" /> : <VolumeX className="w-4 h-4 mr-2" />}
            Voice {voiceEnabled ? 'On' : 'Off'}
          </Button>
          
          <Button onClick={reset} variant="outline">
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>

        {/* Collected Lessons */}
        {collectedLessons.length > 0 && (
          <Card className="mb-6">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-4 text-center flex items-center justify-center gap-2">
                <span>🎓</span>
                Lessons Collected ({collectedLessons.length})
              </h3>
              <div className="grid gap-3 md:grid-cols-2">
                {collectedLessons.map((lesson, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="p-3 text-sm bg-gradient-to-r from-purple-100 to-blue-100 text-gray-700 justify-start animate-fade-in h-auto whitespace-normal"
                  >
                    <span className="mr-2 text-purple-600 font-bold">{index + 1}.</span>
                    {lesson}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Final Message */}
        {currentLine >= dialogue.length - 1 && (
          <Card className="mt-6 bg-gradient-to-r from-purple-500 to-blue-500 text-white animate-fade-in">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">🎉 Journey Complete!</h3>
              <p className="mb-4 text-lg">
                You've experienced the full 6-minute KamiLimu conversation and collected {collectedLessons.length} valuable lessons about coding, databases, responsible computing, and communication.
              </p>
              <div className="grid md:grid-cols-4 gap-4 mt-6 text-sm">
                <div className="bg-white/20 rounded-lg p-3">
                  <Code className="w-6 h-6 mx-auto mb-2" />
                  <div className="font-semibold">Coding Skills</div>
                  <div>HTML, CSS, JavaScript, React</div>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <Database className="w-6 h-6 mx-auto mb-2" />
                  <div className="font-semibold">Database Mastery</div>
                  <div>SQL, MongoDB, Data Design</div>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <Shield className="w-6 h-6 mx-auto mb-2" />
                  <div className="font-semibold">Ethical Computing</div>
                  <div>Privacy, Security, Responsibility</div>
                </div>
                <div className="bg-white/20 rounded-lg p-3">
                  <Mic className="w-6 h-6 mx-auto mb-2" />
                  <div className="font-semibold">Communication</div>
                  <div>Public Speaking, Storytelling</div>
                </div>
              </div>
              <p className="text-sm opacity-90 mt-6">
                Ready to code the future, one ethical line at a time? 🚀
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
