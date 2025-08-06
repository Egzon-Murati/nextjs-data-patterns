import Link from 'next/link'
import { ArrowRight, Database, RefreshCw, Loader, Code2 } from 'lucide-react'

export default function HomePage() {
  return (
    <div className='max-w-4xl mx-auto'>
      {/* Hero Section */}
      <div className='text-center mb-12'>
        <h1 className='text-4xl font-bold text-gray-900 mb-4'>Next.js Data Fetching & Updating</h1>
        <p className='text-xl text-gray-600 mb-8'>
          A comprehensive showcase of modern data patterns in Next.js App Router
        </p>
        <div className='inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full'>
          <Code2 className='h-4 w-4' />
          <span className='text-sm font-medium'>Built with App Router & Server Components</span>
        </div>
      </div>

      {/* Features Grid */}
      <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12'>
        <FeatureCard
          icon={Database}
          title='Data Fetching'
          description='Sequential, parallel, preloading, and streaming patterns'
          href='/fetching'
          color='blue'
        />
        <FeatureCard
          icon={RefreshCw}
          title='Data Updating'
          description='Server Actions, forms, mutations, and revalidation'
          href='/updating'
          color='green'
        />
        <FeatureCard
          icon={Loader}
          title='Loading States'
          description='Suspense boundaries, streaming, and loading UIs'
          href='/loading'
          color='purple'
        />
      </div>

      {/* Documentation Links */}
      <div className='bg-white rounded-lg shadow-sm border p-6'>
        <h2 className='text-2xl font-semibold text-gray-900 mb-4'>Learn More</h2>
        <div className='space-y-3'>
          <DocLink
            title='Fetching Data'
            description='Learn about data fetching patterns in Next.js'
            href='https://nextjs.org/docs/app/getting-started/fetching-data'
          />
          <DocLink
            title='Updating Data'
            description='Understand Server Actions and data mutations'
            href='https://nextjs.org/docs/app/getting-started/updating-data'
          />
          <DocLink
            title='Server Actions'
            description='Deep dive into Server Actions and forms'
            href='https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations'
          />
        </div>
      </div>
    </div>
  )
}

interface FeatureCardProps {
  icon: any
  title: string
  description: string
  href: string
  color: 'blue' | 'green' | 'purple'
}

function FeatureCard({ icon: Icon, title, description, href, color }: FeatureCardProps) {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 hover:border-blue-300',
    green: 'bg-green-50 border-green-200 hover:border-green-300',
    purple: 'bg-purple-50 border-purple-200 hover:border-purple-300',
  }

  const iconClasses = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
  }

  return (
    <Link
      href={href}
      className={`block p-6 rounded-lg border-2 transition-all hover:shadow-md ${colorClasses[color]}`}
    >
      <div className='flex items-center justify-between mb-3'>
        <Icon className={`h-8 w-8 ${iconClasses[color]}`} />
        <ArrowRight className='h-5 w-5 text-gray-400' />
      </div>
      <h3 className='text-lg font-semibold text-gray-900 mb-2'>{title}</h3>
      <p className='text-gray-600'>{description}</p>
    </Link>
  )
}

interface DocLinkProps {
  title: string
  description: string
  href: string
}

function DocLink({ title, description, href }: DocLinkProps) {
  return (
    <a
      href={href}
      target='_blank'
      rel='noopener noreferrer'
      className='flex items-center justify-between p-3 rounded-md hover:bg-gray-50 transition-colors'
    >
      <div>
        <h4 className='font-medium text-gray-900'>{title}</h4>
        <p className='text-sm text-gray-600'>{description}</p>
      </div>
      <ArrowRight className='h-4 w-4 text-gray-400' />
    </a>
  )
}
