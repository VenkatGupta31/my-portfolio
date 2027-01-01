'use client'

import { useEffect, useRef, useState } from 'react'
import { FiMessageCircle, FiSend, FiX } from 'react-icons/fi'
import { answerPortfolioQuestion, type PortfolioAnswer } from '../data/portfolioAnswers'

type Message = {
  id: number
  role: 'visitor' | 'assistant'
  answer: PortfolioAnswer
}

const suggestions = [
  'When did Venkat graduate?',
  'What did Venkat build at Epiq Scripts?',
  'What are his key skills?'
]

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: 'assistant', answer: { text: 'Hi! Ask me about Venkat’s education, experience, skills or projects.' } }
  ])
  const inputRef = useRef<HTMLInputElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)
  const historyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    if (historyRef.current) historyRef.current.scrollTop = historyRef.current.scrollHeight
  }, [messages, open])

  const close = () => {
    setOpen(false)
    launcherRef.current?.focus()
  }

  const ask = (value: string) => {
    const question = value.trim()
    if (!question) return
    setMessages(previous => [
      ...previous,
      { id: previous.length, role: 'visitor', answer: { text: question } },
      { id: previous.length + 1, role: 'assistant', answer: answerPortfolioQuestion(question) }
    ])
    setInput('')
    inputRef.current?.focus()
  }

  return (
    <div className="fixed bottom-5 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <section
          id="portfolio-assistant"
          role="dialog"
          aria-label="Portfolio assistant"
          onKeyDown={event => { if (event.key === 'Escape') close() }}
          className="flex max-h-[min(540px,calc(100dvh-7rem))] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900"
        >
          <div className="flex items-center justify-between bg-primary-700 px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <FiMessageCircle size={22} aria-hidden="true" />
              <div>
                <h2 className="font-semibold">Portfolio assistant</h2>
                <p className="text-xs text-primary-100">Answers from Venkat’s profile</p>
              </div>
            </div>
            <button type="button" onClick={close} aria-label="Close assistant" className="rounded-lg p-2 hover:bg-white/15">
              <FiX size={20} />
            </button>
          </div>
          <div ref={historyRef} role="log" aria-live="polite" aria-relevant="additions" className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map(message => (
              <div key={message.id} className={`flex ${message.role === 'visitor' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${message.role === 'visitor'
                  ? 'rounded-br-sm bg-primary-700 text-white'
                  : 'rounded-bl-sm bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100'}`}>
                  <p>{message.answer.text}</p>
                  {message.answer.section && (
                    <a href={message.answer.section} onClick={close} className="mt-2 inline-block font-medium text-primary-700 underline dark:text-primary-300">
                      {message.answer.linkLabel}
                    </a>
                  )}
                </div>
              </div>
            ))}
            {messages.length === 1 && (
              <div className="flex flex-col items-start gap-2">
                {suggestions.map(suggestion => (
                  <button key={suggestion} type="button" onClick={() => ask(suggestion)} className="rounded-full border border-primary-200 px-3 py-1.5 text-left text-xs text-primary-800 hover:bg-primary-50 dark:border-primary-800 dark:text-primary-200 dark:hover:bg-primary-900/30">
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form onSubmit={event => { event.preventDefault(); ask(input) }} className="flex gap-2 border-t border-gray-200 p-3 dark:border-gray-700">
            <input
              ref={inputRef}
              value={input}
              onChange={event => setInput(event.target.value)}
              maxLength={300}
              placeholder="Ask about Venkat..."
              aria-label="Your question"
              className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-primary-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
            <button type="submit" disabled={!input.trim()} aria-label="Send question" className="rounded-lg bg-primary-700 px-3 text-white hover:bg-primary-800 disabled:opacity-50">
              <FiSend size={18} />
            </button>
          </form>
        </section>
      )}
      <button
        ref={launcherRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? 'portfolio-assistant' : undefined}
        onClick={() => open ? close() : setOpen(true)}
        className="flex items-center gap-2 rounded-full bg-primary-700 px-4 py-3 font-semibold text-white shadow-lg transition-colors hover:bg-primary-800"
      >
        {open ? <FiX size={20} aria-hidden="true" /> : <FiMessageCircle size={20} aria-hidden="true" />}
        {open ? 'Close chat' : 'Ask about Venkat'}
      </button>
    </div>
  )
}
