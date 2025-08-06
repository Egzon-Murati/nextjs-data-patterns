import { getPosts, getUsers, getDetailedAnalytics } from '@/lib/data'
import { Eye, Users, FileText, BarChart3, Clock } from 'lucide-react'
import { Suspense } from 'react'

// Fast component
async function PostsList() {
  const posts = await getPosts()

  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='flex items-center space-x-2 mb-4'>
        <FileText className='h-5 w-5 text-blue-600' />
        <h2 className='text-xl font-semibold text-gray-900'>Posts</h2>
        <span className='text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full'>
          Fast (~1.2s)
        </span>
      </div>
      <div className='space-y-3'>
        {posts.map((post) => (
          <div key={post.id} className='border-l-4 border-blue-500 pl-3 py-2'>
            <h3 className='font-medium text-gray-900 text-sm'>{post.title}</h3>
            <p className='text-xs text-gray-600 mt-1'>
              By {post.author} • {post.likes} likes
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

// Medium speed component
async function UsersList() {
  const users = await getUsers()

  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='flex items-center space-x-2 mb-4'>
        <Users className='h-5 w-5 text-green-600' />
        <h2 className='text-xl font-semibold text-gray-900'>Users</h2>
        <span className='text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full'>
          Medium (~1s)
        </span>
      </div>
      <div className='space-y-3'>
        {users.map((user) => (
          <div key={user.id} className='flex items-center space-x-3 p-2 bg-gray-50 rounded-md'>
            <div className='text-2xl'>{user.avatar}</div>
            <div>
              <h3 className='font-medium text-gray-900 text-sm'>{user.name}</h3>
              <p className='text-xs text-gray-600'>{user.email}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Slow component
async function Analytics() {
  const analytics = await getDetailedAnalytics()

  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='flex items-center space-x-2 mb-4'>
        <BarChart3 className='h-5 w-5 text-purple-600' />
        <h2 className='text-xl font-semibold text-gray-900'>Analytics</h2>
        <span className='text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full'>Slow (~3s)</span>
      </div>
      <div className='grid grid-cols-2 gap-4'>
        <div className='p-4 bg-purple-50 rounded-lg'>
          <h3 className='text-sm font-medium text-purple-900 mb-1'>Total Views</h3>
          <p className='text-2xl font-bold text-purple-700'>{analytics.views.toLocaleString()}</p>
        </div>
        <div className='p-4 bg-purple-50 rounded-lg'>
          <h3 className='text-sm font-medium text-purple-900 mb-1'>Engagement</h3>
          <p className='text-2xl font-bold text-purple-700'>{analytics.engagement}%</p>
        </div>
      </div>
    </div>
  )
}

export default function SuspensePage() {
  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-4'>Suspense Boundaries</h1>
        <p className='text-lg text-gray-600 mb-4'>
          Component-level loading states with React Suspense for granular control over loading
          experiences.
        </p>
        <div className='inline-flex items-center space-x-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm'>
          <Eye className='h-4 w-4' />
          <span>Each component loads independently</span>
        </div>
      </div>

      {/* Code Example */}
      <div className='bg-gray-900 text-gray-100 rounded-lg p-6 mb-8 overflow-x-auto'>
        <h3 className='text-lg font-semibold mb-4 text-white'>Code Example</h3>
        <pre className='text-sm'>
          {`import { Suspense } from 'react'

export default function SuspensePage() {
  return (
    <div>
      {/* Fast component loads first */}
      <Suspense fallback={<PostsSkeleton />}>
        <PostsList />  {/* ~1.2s */}
      </Suspense>
      
      {/* Medium component loads second */}
      <Suspense fallback={<UsersSkeleton />}>
        <UsersList />  {/* ~1s */}
      </Suspense>
      
      {/* Slow component loads last */}
      <Suspense fallback={<AnalyticsSkeleton />}>
        <Analytics />  {/* ~3s */}
      </Suspense>
    </div>
  )
}

// Each component fetches its own data
async function PostsList() {
  const posts = await getPosts()
  return <div>{/* render posts */}</div>
}

// Loading fallbacks
function PostsSkeleton() {
  return <div className="animate-pulse">{/* skeleton UI */}</div>
}`}
        </pre>
      </div>

      {/* Components with individual Suspense boundaries */}
      <div className='space-y-6'>
        {/* Posts - loads fastest */}
        <Suspense fallback={<PostsSkeleton />}>
          <PostsList />
        </Suspense>

        {/* Users - loads medium speed */}
        <Suspense fallback={<UsersSkeleton />}>
          <UsersList />
        </Suspense>

        {/* Analytics - loads slowest */}
        <Suspense fallback={<AnalyticsSkeleton />}>
          <Analytics />
        </Suspense>
      </div>

      {/* Benefits */}
      <div className='mt-8 bg-white rounded-lg shadow-sm border p-6'>
        <h3 className='text-lg font-semibold text-gray-900 mb-4'>Suspense vs Route Loading</h3>
        <div className='grid md:grid-cols-2 gap-6'>
          <div className='p-4 bg-blue-50 rounded-lg'>
            <h4 className='font-medium text-blue-900 mb-3'>Route Loading (loading.js)</h4>
            <ul className='text-sm text-blue-700 space-y-1'>
              <li>• Shows while entire page loads</li>
              <li>• All-or-nothing approach</li>
              <li>• Simpler to implement</li>
              <li>• Good for simple pages</li>
            </ul>
          </div>

          <div className='p-4 bg-green-50 rounded-lg'>
            <h4 className='font-medium text-green-900 mb-3'>Suspense Boundaries</h4>
            <ul className='text-sm text-green-700 space-y-1'>
              <li>• Components load independently</li>
              <li>• Progressive content reveal</li>
              <li>• More complex but flexible</li>
              <li>• Better for complex pages</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Best Practices */}
      <div className='mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-6'>
        <h3 className='text-lg font-semibold text-yellow-900 mb-3'>Suspense Best Practices</h3>
        <div className='grid md:grid-cols-2 gap-4'>
          <div>
            <h4 className='font-medium text-yellow-900 mb-2'>✅ Do:</h4>
            <ul className='text-sm text-yellow-700 space-y-1'>
              <li>• Wrap components that fetch data</li>
              <li>• Use meaningful loading states</li>
              <li>• Consider loading order/priority</li>
              <li>• Keep fallbacks simple</li>
            </ul>
          </div>
          <div>
            <h4 className='font-medium text-yellow-900 mb-2'>❌ Don't:</h4>
            <ul className='text-sm text-yellow-700 space-y-1'>
              <li>• Wrap every small component</li>
              <li>• Use complex animations in fallbacks</li>
              <li>• Forget error boundaries</li>
              <li>• Over-optimize loading states</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

// Loading skeletons for each component
function PostsSkeleton() {
  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='animate-pulse'>
        <div className='flex items-center space-x-2 mb-4'>
          <div className='w-5 h-5 bg-gray-200 rounded'></div>
          <div className='h-6 bg-gray-200 rounded w-1/4'></div>
          <div className='h-5 bg-gray-200 rounded-full w-16'></div>
        </div>
        <div className='space-y-3'>
          {[1, 2, 3].map((i) => (
            <div key={i} className='border-l-4 border-gray-200 pl-3 py-2'>
              <div className='h-4 bg-gray-200 rounded w-3/4 mb-1'></div>
              <div className='h-3 bg-gray-200 rounded w-1/2'></div>
            </div>
          ))}
        </div>
      </div>
      <div className='flex items-center justify-center mt-4 text-gray-500 text-sm'>
        <Clock className='h-4 w-4 animate-pulse mr-2' />
        Loading posts...
      </div>
    </div>
  )
}

function UsersSkeleton() {
  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='animate-pulse'>
        <div className='flex items-center space-x-2 mb-4'>
          <div className='w-5 h-5 bg-gray-200 rounded'></div>
          <div className='h-6 bg-gray-200 rounded w-1/4'></div>
          <div className='h-5 bg-gray-200 rounded-full w-16'></div>
        </div>
        <div className='space-y-3'>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className='flex items-center space-x-3 p-2 bg-gray-50 rounded-md'>
              <div className='w-8 h-8 bg-gray-200 rounded-full'></div>
              <div className='flex-1'>
                <div className='h-4 bg-gray-200 rounded w-2/3 mb-1'></div>
                <div className='h-3 bg-gray-200 rounded w-1/2'></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className='flex items-center justify-center mt-4 text-gray-500 text-sm'>
        <Clock className='h-4 w-4 animate-pulse mr-2' />
        Loading users...
      </div>
    </div>
  )
}

function AnalyticsSkeleton() {
  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='animate-pulse'>
        <div className='flex items-center space-x-2 mb-4'>
          <div className='w-5 h-5 bg-gray-200 rounded'></div>
          <div className='h-6 bg-gray-200 rounded w-1/4'></div>
          <div className='h-5 bg-gray-200 rounded-full w-16'></div>
        </div>
        <div className='grid grid-cols-2 gap-4'>
          <div className='p-4 bg-gray-50 rounded-lg'>
            <div className='h-4 bg-gray-200 rounded w-2/3 mb-2'></div>
            <div className='h-8 bg-gray-200 rounded w-1/2'></div>
          </div>
          <div className='p-4 bg-gray-50 rounded-lg'>
            <div className='h-4 bg-gray-200 rounded w-2/3 mb-2'></div>
            <div className='h-8 bg-gray-200 rounded w-1/2'></div>
          </div>
        </div>
      </div>
      <div className='flex items-center justify-center mt-4 text-gray-500 text-sm'>
        <Clock className='h-4 w-4 animate-pulse mr-2' />
        Loading analytics... (this takes longer)
      </div>
    </div>
  )
}
