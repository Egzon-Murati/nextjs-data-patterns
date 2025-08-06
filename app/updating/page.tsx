import Link from 'next/link'
import { ArrowRight, Edit, Trash2, Heart, MessageCircle, Plus } from 'lucide-react'

export default function DataUpdatingPage() {
  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-4'>Data Updating Patterns</h1>
        <p className='text-lg text-gray-600'>
          Explore different data updating strategies using Server Actions in Next.js App Router
        </p>
      </div>

      <div className='grid md:grid-cols-2 gap-6'>
        <ExampleCard
          icon={Plus}
          title='Basic Forms'
          description='Simple form handling with Server Actions and validation'
          href='/updating/forms'
          color='green'
          features={['Form validation', 'Error handling', 'Progressive enhancement']}
        />

        <ExampleCard
          icon={Heart}
          title='Optimistic Updates'
          description='Update UI immediately while the server request is in progress'
          href='/updating/optimistic'
          color='red'
          features={['Instant feedback', 'Better UX', 'Rollback on error']}
        />

        <ExampleCard
          icon={Edit}
          title='Mutations & Revalidation'
          description='Update data and refresh cached content automatically'
          href='/updating/mutations'
          color='blue'
          features={['Cache revalidation', 'Data mutations', 'Real-time updates']}
        />

        <ExampleCard
          icon={MessageCircle}
          title='Complex Workflows'
          description='Handle complex forms with multiple steps and dependencies'
          href='/updating/workflows'
          color='purple'
          features={['Multi-step forms', 'State management', 'Error recovery']}
        />
      </div>

      <div className='mt-12 bg-white rounded-lg shadow-sm border p-6'>
        <h2 className='text-2xl font-semibold text-gray-900 mb-4'>Server Actions Overview</h2>
        <div className='space-y-4'>
          <ConceptItem
            title='Progressive Enhancement'
            description='Forms work even without JavaScript, then enhance with client-side features'
          />
          <ConceptItem
            title='Type Safety'
            description='Full TypeScript support with automatic type inference for form data'
          />
          <ConceptItem
            title='Built-in Security'
            description='CSRF protection, input validation, and secure server execution'
          />
          <ConceptItem
            title='Cache Integration'
            description='Automatic cache revalidation and data synchronization'
          />
        </div>
      </div>

      <div className='mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6'>
        <h3 className='text-lg font-semibold text-blue-900 mb-3'>Key Benefits</h3>
        <div className='grid md:grid-cols-2 gap-4'>
          <div className='space-y-2'>
            <h4 className='font-medium text-blue-800'>Developer Experience</h4>
            <ul className='text-sm text-blue-700 space-y-1'>
              <li>• No API routes needed</li>
              <li>• Type-safe form handling</li>
              <li>• Built-in validation</li>
              <li>• Automatic error handling</li>
            </ul>
          </div>
          <div className='space-y-2'>
            <h4 className='font-medium text-blue-800'>User Experience</h4>
            <ul className='text-sm text-blue-700 space-y-1'>
              <li>• Works without JavaScript</li>
              <li>• Optimistic updates</li>
              <li>• Real-time feedback</li>
              <li>• Seamless navigation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

interface ExampleCardProps {
  icon: any
  title: string
  description: string
  href: string
  color: 'green' | 'red' | 'blue' | 'purple'
  features: string[]
}

function ExampleCard({ icon: Icon, title, description, href, color, features }: ExampleCardProps) {
  const colorClasses = {
    green: 'bg-green-50 border-green-200 hover:border-green-300',
    red: 'bg-red-50 border-red-200 hover:border-red-300',
    blue: 'bg-blue-50 border-blue-200 hover:border-blue-300',
    purple: 'bg-purple-50 border-purple-200 hover:border-purple-300',
  }

  const iconClasses = {
    green: 'text-green-600',
    red: 'text-red-600',
    blue: 'text-blue-600',
    purple: 'text-purple-600',
  }

  return (
    <div className={`p-6 rounded-lg border-2 ${colorClasses[color]}`}>
      <div className='flex items-center justify-between mb-4'>
        <Icon className={`h-8 w-8 ${iconClasses[color]}`} />
        <Link
          href={href}
          className='flex items-center space-x-1 text-sm font-medium text-gray-600 hover:text-gray-900'
        >
          <span>View Example</span>
          <ArrowRight className='h-4 w-4' />
        </Link>
      </div>

      <h3 className='text-lg font-semibold text-gray-900 mb-2'>{title}</h3>
      <p className='text-gray-600 mb-4'>{description}</p>

      <div>
        <h4 className='text-sm font-medium text-gray-700 mb-2'>Features:</h4>
        <ul className='text-sm text-gray-600 space-y-1'>
          {features.map((feature, index) => (
            <li key={index} className='flex items-center space-x-1'>
              <span className='text-green-500'>✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function ConceptItem({ title, description }: { title: string; description: string }) {
  return (
    <div className='flex items-start space-x-3'>
      <div className='flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
      <div>
        <h4 className='font-medium text-gray-900'>{title}</h4>
        <p className='text-sm text-gray-600'>{description}</p>
      </div>
    </div>
  )
}
