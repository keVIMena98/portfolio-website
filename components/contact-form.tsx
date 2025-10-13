'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Send } from 'lucide-react'

// Validation schema using Zod
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null
    message: string
  }>({ type: null, message: '' })

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: '' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: 'Message sent successfully! I&apos;ll get back to you soon.',
        })
        reset()
      } else {
        throw new Error('Failed to send message')
      }
    } catch {
      setSubmitStatus({
        type: 'error',
        message:
          'Failed to send message. Please try again or email me directly.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-lg border-2 border-black bg-white p-6 dark:border-gray-500 dark:bg-gray-900 lg:p-8"
    >
      {/* Name Field */}
      <div>
        <label
          htmlFor="name"
          className="mb-2 block font-bold dark:text-gray-300"
        >
          Name *
        </label>
        <input
          {...register('name')}
          type="text"
          id="name"
          className="w-full rounded-md border-2 border-black px-4 py-3 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 dark:border-gray-500 dark:bg-gray-800 dark:text-white dark:focus:border-purple-400 dark:focus:ring-purple-400"
          placeholder="Your Name"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Email Field */}
      <div>
        <label
          htmlFor="email"
          className="mb-2 block font-bold dark:text-gray-300"
        >
          Email *
        </label>
        <input
          {...register('email')}
          type="email"
          id="email"
          className="w-full rounded-md border-2 border-black px-4 py-3 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 dark:border-gray-500 dark:bg-gray-800 dark:text-white dark:focus:border-purple-400 dark:focus:ring-purple-400"
          placeholder="your.email@example.com"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Subject Field */}
      <div>
        <label
          htmlFor="subject"
          className="mb-2 block font-bold dark:text-gray-300"
        >
          Subject *
        </label>
        <input
          {...register('subject')}
          type="text"
          id="subject"
          className="w-full rounded-md border-2 border-black px-4 py-3 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 dark:border-gray-500 dark:bg-gray-800 dark:text-white dark:focus:border-purple-400 dark:focus:ring-purple-400"
          placeholder="What is this about?"
        />
        {errors.subject && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.subject.message}
          </p>
        )}
      </div>

      {/* Message Field */}
      <div>
        <label
          htmlFor="message"
          className="mb-2 block font-bold dark:text-gray-300"
        >
          Message *
        </label>
        <textarea
          {...register('message')}
          id="message"
          rows={6}
          className="w-full rounded-md border-2 border-black px-4 py-3 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 dark:border-gray-500 dark:bg-gray-800 dark:text-white dark:focus:border-purple-400 dark:focus:ring-purple-400"
          placeholder="Tell me about your project..."
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-md bg-teal-600 px-6 py-4 font-bold text-white transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50 dark:text-gray-900"
      >
        {isSubmitting ? (
          'Sending...'
        ) : (
          <>
            Send Message
            <Send className="h-5 w-5" />
          </>
        )}
      </button>

      {/* Status Messages */}
      {submitStatus.type && (
        <div
          className={`rounded-md border-2 p-4 ${
            submitStatus.type === 'success'
              ? 'border-green-500 bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300'
              : 'border-red-500 bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300'
          }`}
        >
          {submitStatus.message}
        </div>
      )}
    </form>
  )
}
