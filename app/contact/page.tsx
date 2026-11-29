import ContactForm from '@/components/contact-form'
import SideDoodles from '@/components/scrapbook/SideDoodles'
import React from 'react'

function ContactPage() {
  return (
    <section className='relative min-h-screen pb-24 pt-6 sm:pt-8'>
      <SideDoodles variant='contact' />
      <div className='container relative z-10 max-w-3xl'>
        <div className='mb-8 flex flex-col items-start gap-0.5 sm:flex-row sm:items-baseline sm:gap-3'>
          <h1 className='font-serif text-4xl font-bold text-[#1f1d1a]'>
            Send a Postcard
          </h1>
          <span className='font-hand text-2xl text-[#e05a47]'>
            (let&apos;s build something together)
          </span>
        </div>
        <ContactForm />
      </div>
    </section>
  )
}

export default ContactPage
