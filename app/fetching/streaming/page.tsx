import { getPosts, getDetailedAnalytics } from '@/lib/data'
import { Waves, FileText, BarChart3, Clock } from 'lucide-react'
import { Suspense } from 'react'

// Fast-loading component
async function PostsList() {
  const posts = await getPosts()

  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='flex items-center space-x-2 mb-4'>
        <FileText className='h-5 w-5 text-green-600' />
        <h2 className='text-xl font-semibold text-gray-900'>Latest Posts</h2>
        <span className='text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full'>
          Fast (~1.2s)
        </span>
      </div>
      <div className='space-y-4'>
        {posts.map((post) => (
          <div key={post.id} className='border-l-4 border-green-500 pl-4'>
            <h3 className='font-medium text-gray-900'>{post.title}</h3>
            <p className='text-sm text-gray-600 mt-1'>{post.content}</p>
            <div className='flex items-center space-x-4 mt-2 text-xs text-gray-500'>
              <span>By {post.author}</span>
              <span>{post.createdAt}</span>
              <span>{post.likes} likes</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Slow-loading component
async function AnalyticsDashboard() {
  const analytics = await getDetailedAnalytics()

  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='flex items-center space-x-2 mb-4'>
        <BarChart3 className='h-5 w-5 text-purple-600' />
        <h2 className='text-xl font-semibold text-gray-900'>Detailed Analytics</h2>
        <span className='text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full'>Slow (~3s)</span>
      </div>
      <div className='grid md:grid-cols-2 gap-4'>
        <div className='p-4 bg-purple-50 rounded-lg'>
          <h3 className='text-sm font-medium text-purple-900 mb-1'>Total Views</h3>
          <p className='text-2xl font-bold text-purple-700'>{analytics.views.toLocaleString()}</p>
        </div>
        <div className='p-4 bg-purple-50 rounded-lg'>
          <h3 className='text-sm font-medium text-purple-900 mb-1'>Engagement Rate</h3>
          <p className='text-2xl font-bold text-purple-700'>{analytics.engagement}%</p>
        </div>
      </div>
      <div className='mt-4 p-3 bg-green-100 rounded-md'>
        <p className='text-sm text-green-700'>
          ✅ This component took 3 seconds to load, but users could see and interact with the posts
          above while waiting for this analytics data.
        </p>
      </div>
    </div>
  )
}

export default function StreamingPage() {
  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-4'>Streaming with Suspense</h1>
        <p className='text-lg text-gray-600 mb-4'>
          Stream content as it becomes available using React Suspense boundaries.
        </p>
        <div className='inline-flex items-center space-x-2 bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm'>
          <Waves className='h-4 w-4' />
          <span>Progressive content loading</span>
        </div>
      </div>

      {/* Code Example */}
      <div className='bg-gray-900 text-gray-100 rounded-lg p-6 mb-8 overflow-x-auto'>
        <h3 className='text-lg font-semibold mb-4 text-white'>Code Example</h3>
        <pre className='text-sm'>
          {`export default function StreamingPage() {
  return (
    <div>
      {/* Fast content loads first */}
      <Suspense fallback={<PostsSkeleton />}>
        <PostsList />  {/* ~1.2s */}
      </Suspense>
      
      {/* Slow content streams in later */}
      <Suspense fallback={<AnalyticsSkeleton />}>
        <AnalyticsDashboard />  {/* ~3s */}
      </Suspense>
    </div>
  );
}

// Each component fetches its own data
async function PostsList() {
  const posts = await getPosts();
  return <div>{/* render posts */}</div>;
}

async function AnalyticsDashboard() {
  const analytics = await getDetailedAnalytics();
  return <div>{/* render analytics */}</div>;
}`}
        </pre>
      </div>

      {/* Content that streams in progressively */}
      <div className='space-y-6'>
        {/* Fast content - appears first */}
        <Suspense fallback={<PostsSkeleton />}>
          <PostsList />
        </Suspense>

        {/* Slow content - streams in later */}
        <Suspense fallback={<AnalyticsSkeleton />}>
          <AnalyticsDashboard />
        </Suspense>
      </div>

      {/* Benefits */}
      <div className='mt-8 bg-purple-50 border border-purple-200 rounded-lg p-6'>
        <h3 className='text-lg font-semibold text-purple-900 mb-3'>Streaming Benefits</h3>
        <div className='space-y-3 text-sm text-purple-800'>
          <div className='flex items-start space-x-2'>
            <div className='flex-shrink-0 w-2 h-2 bg-purple-500 rounded-full mt-2'></div>
            <div>
              <strong>Progressive Loading:</strong> Users see fast content immediately while slow
              content loads in the background.
            </div>
          </div>
          <div className='flex items-start space-x-2'>
            <div className='flex-shrink-0 w-2 h-2 bg-purple-500 rounded-full mt-2'></div>
            <div>
              <strong>Better Perceived Performance:</strong> Page feels faster because users can
              start reading/interacting with available content.
            </div>
          </div>
          <div className='flex items-start space-x-2'>
            <div className='flex-shrink-0 w-2 h-2 bg-purple-500 rounded-full mt-2'></div>
            <div>
              <strong>Resilient to Slow APIs:</strong> One slow API doesn't block the entire page
              from rendering useful content.
            </div>
          </div>
        </div>
      </div>

      {/* How it Works */}
      <div className='mt-6 bg-white rounded-lg shadow-sm border p-6'>
        <h3 className='text-lg font-semibold text-gray-900 mb-4'>How Streaming Works</h3>
        <div className='space-y-4'>
          <div className='flex items-center space-x-4 p-3 bg-green-50 rounded-md'>
            <div className='flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold'>
              1
            </div>
            <div>
              <h4 className='font-medium text-green-900'>Initial HTML Sent</h4>
              <p className='text-sm text-green-700'>
                Server sends HTML with loading skeletons for Suspense boundaries
              </p>
            </div>
          </div>

          <div className='flex items-center space-x-4 p-3 bg-blue-50 rounded-md'>
            <div className='flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold'>
              2
            </div>
            <div>
              <h4 className='font-medium text-blue-900'>Fast Content Streams</h4>
              <p className='text-sm text-blue-700'>
                Posts load in ~1.2s and replace their skeleton
              </p>
            </div>
          </div>

          <div className='flex items-center space-x-4 p-3 bg-purple-50 rounded-md'>
            <div className='flex-shrink-0 w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold'>
              3
            </div>
            <div>
              <h4 className='font-medium text-purple-900'>Slow Content Streams</h4>
              <p className='text-sm text-purple-700'>
                Analytics load in ~3s and replace their skeleton
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Loading skeletons
function PostsSkeleton() {
  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='flex items-center space-x-2 mb-4'>
        <div className='w-5 h-5 bg-gray-200 rounded animate-pulse'></div>
        <div className='w-24 h-6 bg-gray-200 rounded animate-pulse'></div>
        <div className='w-16 h-5 bg-gray-200 rounded-full animate-pulse'></div>
      </div>
      <div className='space-y-4'>
        {[1, 2, 3].map((i) => (
          <div key={i} className='border-l-4 border-gray-200 pl-4'>
            <div className='w-3/4 h-5 bg-gray-200 rounded animate-pulse mb-2'></div>
            <div className='w-full h-4 bg-gray-200 rounded animate-pulse mb-2'></div>
            <div className='flex space-x-4'>
              <div className='w-16 h-3 bg-gray-200 rounded animate-pulse'></div>
              <div className='w-20 h-3 bg-gray-200 rounded animate-pulse'></div>
              <div className='w-12 h-3 bg-gray-200 rounded animate-pulse'></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function AnalyticsSkeleton() {
  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='flex items-center space-x-2 mb-4'>
        <div className='w-5 h-5 bg-gray-200 rounded animate-pulse'></div>
        <div className='w-32 h-6 bg-gray-200 rounded animate-pulse'></div>
        <div className='w-16 h-5 bg-gray-200 rounded-full animate-pulse'></div>
      </div>
      <div className='grid md:grid-cols-2 gap-4 mb-4'>
        <div className='p-4 bg-gray-50 rounded-lg'>
          <div className='w-20 h-4 bg-gray-200 rounded animate-pulse mb-2'></div>
          <div className='w-16 h-8 bg-gray-200 rounded animate-pulse'></div>
        </div>
        <div className='p-4 bg-gray-50 rounded-lg'>
          <div className='w-24 h-4 bg-gray-200 rounded animate-pulse mb-2'></div>
          <div className='w-12 h-8 bg-gray-200 rounded animate-pulse'></div>
        </div>
      </div>
      <div className='flex items-center space-x-2 p-3 bg-gray-50 rounded-md'>
        <Clock className='h-4 w-4 text-gray-400 animate-pulse' />
        <div className='w-48 h-4 bg-gray-200 rounded animate-pulse'></div>
      </div>
    </div>
  )
}
