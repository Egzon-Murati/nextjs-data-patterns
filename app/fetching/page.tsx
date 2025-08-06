import Link from 'next/link'
import { ArrowRight, Clock, Zap, Download, Waves } from 'lucide-react'

export default function DataFetchingPage() {
  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-4'>Data Fetching Patterns</h1>
        <p className='text-lg text-gray-600'>
          Explore different data fetching strategies in Next.js App Router
        </p>
      </div>

      <div className='grid md:grid-cols-2 gap-6'>
        <ExampleCard
          icon={Clock}
          title='Sequential Fetching'
          description='Fetch data one after another, where each request depends on the previous one'
          href='/fetching/sequential'
          color='red'
          pros={['Simple to understand', 'Clear dependencies']}
          cons={['Slower overall load time', 'Blocks subsequent requests']}
        />

        <ExampleCard
          icon={Zap}
          title='Parallel Fetching'
          description='Fetch multiple data sources simultaneously for faster loading'
          href='/fetching/parallel'
          color='green'
          pros={['Faster overall load time', 'Better performance']}
          cons={['More complex error handling']}
        />

        <ExampleCard
          icon={Download}
          title='Preloading Data'
          description="Start loading data before it's needed to improve perceived performance"
          href='/fetching/preloading'
          color='blue'
          pros={['Improved perceived performance', 'Smooth user experience']}
          cons={['May load unnecessary data']}
        />

        <ExampleCard
          icon={Waves}
          title='Streaming with Suspense'
          description='Stream content as it becomes available using React Suspense'
          href='/fetching/streaming'
          color='purple'
          pros={['Progressive loading', 'Better UX for slow requests']}
          cons={['Complex component structure']}
        />
      </div>

      <div className='mt-12 bg-white rounded-lg shadow-sm border p-6'>
        <h2 className='text-2xl font-semibold text-gray-900 mb-4'>Key Concepts</h2>
        <div className='space-y-4'>
          <ConceptItem
            title='Server Components'
            description='Components that run on the server and can fetch data directly'
          />
          <ConceptItem
            title='Promise.all()'
            description='Execute multiple async operations in parallel for better performance'
          />
          <ConceptItem
            title='React Suspense'
            description='Handle loading states declaratively and enable streaming'
          />
          <ConceptItem
            title='Data Preloading'
            description='Start data requests early to improve perceived performance'
          />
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
  color: 'red' | 'green' | 'blue' | 'purple'
  pros: string[]
  cons: string[]
}

function ExampleCard({
  icon: Icon,
  title,
  description,
  href,
  color,
  pros,
  cons,
}: ExampleCardProps) {
  const colorClasses = {
    red: 'bg-red-50 border-red-200 hover:border-red-300',
    green: 'bg-green-50 border-green-200 hover:border-green-300',
    blue: 'bg-blue-50 border-blue-200 hover:border-blue-300',
    purple: 'bg-purple-50 border-purple-200 hover:border-purple-300',
  }

  const iconClasses = {
    red: 'text-red-600',
    green: 'text-green-600',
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

      <div className='space-y-3'>
        <div>
          <h4 className='text-sm font-medium text-green-700 mb-1'>Pros:</h4>
          <ul className='text-sm text-green-600 space-y-1'>
            {pros.map((pro, index) => (
              <li key={index} className='flex items-center space-x-1'>
                <span className='text-green-500'>✓</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className='text-sm font-medium text-red-700 mb-1'>Cons:</h4>
          <ul className='text-sm text-red-600 space-y-1'>
            {cons.map((con, index) => (
              <li key={index} className='flex items-center space-x-1'>
                <span className='text-red-500'>✗</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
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
