import { getPosts, getUsers } from '@/lib/data'
import { FileText, Users, Loader } from 'lucide-react'

// This page will show the loading.js file while data is being fetched
export default async function RouteLoadingPage() {
  // Simulate slow data loading
  const [posts, users] = await Promise.all([getPosts(), getUsers()])

  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-4'>Route-Level Loading States</h1>
        <p className='text-lg text-gray-600 mb-4'>
          This page uses a loading.js file to show a loading state while the entire page data is
          being fetched.
        </p>
        <div className='inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm'>
          <Loader className='h-4 w-4' />
          <span>Refresh the page to see the loading state</span>
        </div>
      </div>

      {/* Code Example */}
      <div className='bg-gray-900 text-gray-100 rounded-lg p-6 mb-8 overflow-x-auto'>
        <h3 className='text-lg font-semibold mb-4 text-white'>File Structure & Code</h3>
        <pre className='text-sm mb-4'>
          {`app/
├── loading/
│   ├── route-loading/
│   │   ├── loading.tsx    ← Loading UI for this route
│   │   └── page.tsx       ← This page component
│   └── page.tsx`}
        </pre>

        <div className='border-t border-gray-700 pt-4'>
          <h4 className='text-sm font-semibold text-gray-300 mb-2'>loading.tsx:</h4>
          <pre className='text-sm'>
            {`export default function Loading() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-8"></div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border p-6">
            <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-4 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
          {/* More skeleton content... */}
        </div>
      </div>
    </div>
  )
}`}
          </pre>
        </div>
      </div>

      {/* Data Display */}
      <div className='grid md:grid-cols-2 gap-6'>
        {/* Posts */}
        <div className='bg-white rounded-lg shadow-sm border p-6'>
          <div className='flex items-center space-x-2 mb-4'>
            <FileText className='h-5 w-5 text-blue-600' />
            <h2 className='text-xl font-semibold text-gray-900'>Posts</h2>
            <span className='text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full'>
              {posts.length} items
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

        {/* Users */}
        <div className='bg-white rounded-lg shadow-sm border p-6'>
          <div className='flex items-center space-x-2 mb-4'>
            <Users className='h-5 w-5 text-green-600' />
            <h2 className='text-xl font-semibold text-gray-900'>Users</h2>
            <span className='text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full'>
              {users.length} items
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
      </div>

      {/* How it Works */}
      <div className='mt-8 bg-white rounded-lg shadow-sm border p-6'>
        <h3 className='text-lg font-semibold text-gray-900 mb-4'>How Route Loading Works</h3>
        <div className='space-y-4'>
          <div className='flex items-start space-x-4 p-3 bg-blue-50 rounded-md'>
            <div className='flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold'>
              1
            </div>
            <div>
              <h4 className='font-medium text-blue-900'>Navigation Starts</h4>
              <p className='text-sm text-blue-700'>
                User navigates to the route, Next.js immediately shows the loading.js UI
              </p>
            </div>
          </div>

          <div className='flex items-start space-x-4 p-3 bg-green-50 rounded-md'>
            <div className='flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold'>
              2
            </div>
            <div>
              <h4 className='font-medium text-green-900'>Data Fetching</h4>
              <p className='text-sm text-green-700'>
                Server Components fetch data in parallel while loading UI is displayed
              </p>
            </div>
          </div>

          <div className='flex items-start space-x-4 p-3 bg-purple-50 rounded-md'>
            <div className='flex-shrink-0 w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold'>
              3
            </div>
            <div>
              <h4 className='font-medium text-purple-900'>Content Replacement</h4>
              <p className='text-sm text-purple-700'>
                Once data is loaded, loading UI is replaced with the actual page content
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits & Best Practices */}
      <div className='mt-6 grid md:grid-cols-2 gap-6'>
        <div className='bg-green-50 border border-green-200 rounded-lg p-6'>
          <h3 className='text-lg font-semibold text-green-900 mb-3'>Benefits</h3>
          <ul className='text-sm text-green-700 space-y-2'>
            <li>
              • <strong>Instant Feedback:</strong> Users see immediate response to navigation
            </li>
            <li>
              • <strong>Automatic:</strong> Works without additional code in components
            </li>
            <li>
              • <strong>Route-Level:</strong> Perfect for page-level loading states
            </li>
            <li>
              • <strong>SEO Friendly:</strong> Works with server-side rendering
            </li>
          </ul>
        </div>

        <div className='bg-blue-50 border border-blue-200 rounded-lg p-6'>
          <h3 className='text-lg font-semibold text-blue-900 mb-3'>Best Practices</h3>
          <ul className='text-sm text-blue-700 space-y-2'>
            <li>
              • <strong>Match Layout:</strong> Loading UI should match final content structure
            </li>
            <li>
              • <strong>Use Skeletons:</strong> Better than spinners for content preview
            </li>
            <li>
              • <strong>Keep it Simple:</strong> Avoid complex animations that might distract
            </li>
            <li>
              • <strong>Consider Nesting:</strong> Use multiple loading.js files for nested routes
            </li>
          </ul>
        </div>
      </div>

      {/* Refresh Instruction */}
      <div className='mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-6'>
        <h3 className='text-lg font-semibold text-yellow-900 mb-2'>Try It Yourself</h3>
        <p className='text-sm text-yellow-700 mb-3'>
          To see the loading state in action, refresh this page or navigate away and back. The
          loading.js file will show while the data is being fetched.
        </p>
        <button
          onClick={() => window.location.reload()}
          className='bg-yellow-600 text-white px-4 py-2 rounded-md hover:bg-yellow-700 transition-colors text-sm'
        >
          Refresh Page to See Loading State
        </button>
      </div>
    </div>
  )
}
