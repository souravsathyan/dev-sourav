'use client'

import { ContactFormSchema } from '@/lib/schemas'
import React from 'react'
import { z } from 'zod'
import { SubmitHandler, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Button } from './ui/button'
import Link from 'next/link'

import { PaperclipDoodle } from './scrapbook/Doodles'

type Inputs = z.infer<typeof ContactFormSchema>

function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<Inputs>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: ''
    }
  })

  const processForm: SubmitHandler<Inputs> = async data => {
    const result = await fetch('/api/contacts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })

    const response = await result.json()

    if (response.data.result.success === false) {
      toast.error(response.data.result.message)
      return
    }

    toast.success(
      'Thank you for your message. We will get back to you shortly.'
    )

    reset()
  }

  return (
    <div className='paper-card relative rounded-sm p-6 sm:p-8'>
      {/* Airmail top border */}
      <div className='airmail-strip -mx-6 -mt-6 mb-6 h-3 rounded-t-sm sm:-mx-8 sm:-mt-8' />

      <div className='washi-tape absolute -top-3 left-10 h-5 w-24 -rotate-2' />
      <PaperclipDoodle className='absolute -top-5 left-44 hidden h-12 w-7 sm:block' />

      {/* Postcard Header + Stamp */}
      <div className='mb-6 flex items-start justify-between gap-3 border-b border-dashed border-[#d8cfc0] pb-5'>
        <div className='min-w-0'>
          <p className='font-hand text-2xl text-[#1f1d1a]'>
            To: Sourav K Sathyan
          </p>
          <p className='break-all text-xs text-[#6b655d]'>
            Thrissur, Kerala · souravksathyan2@gmail.com
          </p>
        </div>

        <div className='rotate-3 border-2 border-dashed border-[#e05a47] bg-[#fef3c7] px-3 py-2 text-center shadow-sm'>
          <p className='font-mono text-[10px] font-bold uppercase tracking-widest text-[#e05a47]'>
            AIR MAIL
          </p>
          <p className='font-hand text-base font-bold text-[#1f1d1a]'>
            Kerala &apos;26
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(processForm)} noValidate>
        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
          <div>
            <label
              htmlFor='name'
              className='mb-1.5 block font-hand text-lg text-[#3b352d]'
            >
              Your Name
            </label>
            <Input
              id='name'
              type='text'
              placeholder='Jane Doe'
              className='border-[#d8cfc0] bg-[#faf6ee] text-[#1f1d1a] focus-visible:ring-[#e05a47]'
              {...register('name')}
              autoComplete='given-name'
            />
            {errors.name?.message && (
              <p className='ml-1 mt-1.5 text-xs font-medium text-[#e05a47]'>
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor='email'
              className='mb-1.5 block font-hand text-lg text-[#3b352d]'
            >
              Your Email
            </label>
            <Input
              id='email'
              type='text'
              placeholder='jane@example.com'
              className='border-[#d8cfc0] bg-[#faf6ee] text-[#1f1d1a] focus-visible:ring-[#e05a47]'
              {...register('email')}
              autoComplete='given-email'
            />
            {errors.email?.message && (
              <p className='ml-1 mt-1.5 text-xs font-medium text-[#e05a47]'>
                {errors.email.message}
              </p>
            )}
          </div>

          <div className='sm:col-span-2'>
            <label
              htmlFor='message'
              className='mb-1.5 block font-hand text-lg text-[#3b352d]'
            >
              Note / Project Idea
            </label>
            <Textarea
              id='message'
              rows={5}
              placeholder='Write your note here...'
              className='border-[#d8cfc0] bg-[#faf6ee] text-[#1f1d1a] focus-visible:ring-[#e05a47]'
              {...register('message')}
            />
            {errors.message?.message && (
              <p className='ml-1 mt-1.5 text-xs font-medium text-[#e05a47]'>
                {errors.message.message}
              </p>
            )}
          </div>

          <div className='mt-2 sm:col-span-2'>
            <Button
              type='submit'
              disabled={isSubmitting}
              className='w-full rounded-sm border border-[#1f1d1a] bg-[#1f1d1a] py-5 text-sm font-semibold text-[#faf6ee] shadow-[3px_3px_0px_#e05a47] transition-transform hover:-translate-y-0.5 hover:bg-[#1f1d1a] disabled:opacity-50'
            >
              {isSubmitting ? 'Sending Postcard...' : 'Send Postcard'}
            </Button>
          </div>
        </div>

        <p className='mt-4 text-xs text-[#6b655d]'>
          By submitting this form, I agree to the terms and conditions&nbsp;
          <Link
            href='/privacy'
            target='_blank'
            className='font-bold text-[#1f1d1a] underline'
          >
            privacy&nbsp;policy
          </Link>
        </p>
      </form>
    </div>
  )
}

export default ContactForm
