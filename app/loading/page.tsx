import Link from 'next/link'
import { ArrowRight, Loader, Eye, Clock, Layers } from 'lucide-react'

export default function LoadingStatesPage() {
  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-4'>Loading States & Suspense</h1>
        <p className='text-lg text-gray-600'>
          Learn how to create great loading experiences with React Suspense and loading.js files
        </p>
      </div>

      <div className='grid md:grid-cols-2 gap-6'>
        <ExampleCard
          icon={Loader}
          title='Loading.js Files'
          description='Route-level loading states that show while pages are loading'
          href='/loading/route-loading'
          color='blue'
          features={['Automatic loading UI', 'Route-level boundaries', 'Nested loading states']}
        />

        <ExampleCard
          icon={Eye}
          title='Suspense Boundaries'
          description='Component-level loading states for granular control'
          href='/loading/suspense'
          color='green'
          features={['Component-level control', 'Fallback components', 'Error boundaries']}
        />

        <ExampleCard
          icon={Clock}
          title='Loading Patterns'
          description='Different loading UI patterns and best practices'
          href='/loading/patterns'
          color='purple'
          features={['Skeleton screens', 'Spinner variations', 'Progressive loading']}
        />

        <ExampleCard
          icon={Layers}
          title='Nested Loading'
          description='Complex loading states with multiple data dependencies'
          href='/loading/nested'
          color='orange'
          features={['Hierarchical loading', 'Partial hydration', 'Streaming content']}
        />
      </div>

      <div className='mt-12 bg-white rounded-lg shadow-sm border p-6'>
        <h2 className='text-2xl font-semibold text-gray-900 mb-4'>Loading State Concepts</h2>
        <div className='space-y-4'>
          <ConceptItem
            title='loading.js Files'
            description='Special files that provide loading UI for entire route segments while data is being fetched'
          />
          <ConceptItem
            title='React Suspense'
            description='React feature that lets components wait for something before rendering, showing fallback UI'
          />
          <ConceptItem
            title='Streaming'
            description='Send HTML to the browser progressively, showing content as it becomes available'
          />
          <ConceptItem
            title='Skeleton Screens'
            description='Loading placeholders that mimic the final content structure for better perceived performance'
          />
        </div>
      </div>

      <div className='mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6'>
        <h3 className='text-lg font-semibold text-blue-900 mb-3'>Loading State Hierarchy</h3>
        <div className='space-y-3'>
          <div className='flex items-center space-x-3'>
            <div className='w-3 h-3 bg-blue-500 rounded-full'></div>
            <div>
              <strong className='text-blue-800'>Route Loading (loading.js):</strong>
              <span className='text-blue-700 ml-1'>Shows while entire page/layout is loading</span>
            </div>
          </div>
          <div className='flex items-center space-x-3'>
            <div className='w-3 h-3 bg-green-500 rounded-full'></div>
            <div>
              <strong className='text-blue-800'>Component Loading (Suspense):</strong>
              <span className='text-blue-700 ml-1'>
                Shows while specific components are loading
              </span>
            </div>
          </div>
          <div className='flex items-center space-x-3'>
            <div className='w-3 h-3 bg-purple-500 rounded-full'></div>
            <div>
              <strong className='text-blue-800'>Element Loading (useState):</strong>
              <span className='text-blue-700 ml-1'>
                Shows while individual actions are processing
              </span>
            </div>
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
  color: 'blue' | 'green' | 'purple' | 'orange'
  features: string[]
}

function ExampleCard({ icon: Icon, title, description, href, color, features }: ExampleCardProps) {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 hover:border-blue-300',
    green: 'bg-green-50 border-green-200 hover:border-green-300',
    purple: 'bg-purple-50 border-purple-200 hover:border-purple-300',
    orange: 'bg-orange-50 border-orange-200 hover:border-orange-300',
  }

  const iconClasses = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-purple-600',
    orange: 'text-orange-600',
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
