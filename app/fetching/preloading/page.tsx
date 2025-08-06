import { getUser, getPopularPosts } from '@/lib/data'
import { Download, User, TrendingUp, Eye } from 'lucide-react'
import { Suspense } from 'react'

// Preload function - starts the request but doesn't wait for it
export const preloadUser = (id: string) => {
  // void evaluates the expression and returns undefined
  // This starts the request but doesn't block execution
  void getUser(id)
}

export const preloadPopularPosts = () => {
  void getPopularPosts()
}

// Component that uses preloaded data
async function UserProfile({ userId }: { userId: string }) {
  const user = await getUser(userId)

  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='flex items-center space-x-2 mb-4'>
        <User className='h-5 w-5 text-blue-600' />
        <h2 className='text-xl font-semibold text-gray-900'>User Profile</h2>
      </div>
      {user ? (
        <div className='flex items-center space-x-4'>
          <div className='text-3xl'>{user.avatar}</div>
          <div>
            <h3 className='font-medium text-gray-900'>{user.name}</h3>
            <p className='text-gray-600'>{user.email}</p>
          </div>
        </div>
      ) : (
        <p className='text-gray-500'>User not found</p>
      )}
    </div>
  )
}

async function PopularPosts() {
  const posts = await getPopularPosts()

  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='flex items-center space-x-2 mb-4'>
        <TrendingUp className='h-5 w-5 text-green-600' />
        <h2 className='text-xl font-semibold text-gray-900'>Popular Posts</h2>
      </div>
      <div className='space-y-4'>
        {posts.map((post) => (
          <div key={post.id} className='border-l-4 border-green-500 pl-4'>
            <h3 className='font-medium text-gray-900'>{post.title}</h3>
            <p className='text-sm text-gray-600 mt-1'>{post.content}</p>
            <div className='flex items-center space-x-4 mt-2 text-xs text-gray-500'>
              <span>By {post.author}</span>
              <span>{post.createdAt}</span>
              <span className='flex items-center space-x-1'>
                <Eye className='h-3 w-3' />
                <span>{post.likes} likes</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default async function PreloadingPage() {
  // Start preloading data immediately
  preloadUser('1')
  preloadPopularPosts()

  // Simulate some other work that happens before we need the data
  console.log('🔄 Starting preloading example...')
  console.log('📋 Performing other initialization tasks...')

  // By the time we reach the components, the data requests are already in progress

  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-4'>Data Preloading</h1>
        <p className='text-lg text-gray-600 mb-4'>
          Start loading data before it's needed to improve perceived performance.
        </p>
        <div className='inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm'>
          <Download className='h-4 w-4' />
          <span>Data starts loading immediately</span>
        </div>
      </div>

      {/* Code Example */}
      <div className='bg-gray-900 text-gray-100 rounded-lg p-6 mb-8 overflow-x-auto'>
        <h3 className='text-lg font-semibold mb-4 text-white'>Code Example</h3>
        <pre className='text-sm'>
          {`// Preload functions - start requests without waiting
export const preloadUser = (id: string) => {
  void getUser(id); // Starts request immediately
};

export const preloadPopularPosts = () => {
  void getPopularPosts(); // Starts request immediately  
};

export default function PreloadingPage() {
  // ✅ Start preloading immediately
  preloadUser('1');
  preloadPopularPosts();
  
  // Do other work while requests are in progress
  console.log('Performing other tasks...');
  
  return (
    <div>
      {/* By the time these components render, 
          data requests are already in progress */}
      <Suspense fallback={<UserSkeleton />}>
        <UserProfile userId="1" />
      </Suspense>
      <Suspense fallback={<PostsSkeleton />}>
        <PopularPosts />
      </Suspense>
    </div>
  );
}`}
        </pre>
      </div>

      {/* Data Display with Suspense boundaries */}
      <div className='grid gap-6'>
        <Suspense fallback={<UserSkeleton />}>
          <UserProfile userId='1' />
        </Suspense>

        <Suspense fallback={<PostsSkeleton />}>
          <PopularPosts />
        </Suspense>
      </div>

      {/* Benefits */}
      <div className='mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6'>
        <h3 className='text-lg font-semibold text-blue-900 mb-3'>Preloading Benefits</h3>
        <div className='space-y-3 text-sm text-blue-800'>
          <div className='flex items-start space-x-2'>
            <div className='flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
            <div>
              <strong>Improved Perceived Performance:</strong> Users see content faster because data
              loading starts immediately, not when components mount.
            </div>
          </div>
          <div className='flex items-start space-x-2'>
            <div className='flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
            <div>
              <strong>Better Resource Utilization:</strong> Network requests happen in parallel with
              other initialization work.
            </div>
          </div>
          <div className='flex items-start space-x-2'>
            <div className='flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
            <div>
              <strong>Smoother User Experience:</strong> Components render with data already
              available or in progress, reducing loading states.
            </div>
          </div>
        </div>
      </div>

      {/* When to Use */}
      <div className='mt-6 bg-white rounded-lg shadow-sm border p-6'>
        <h3 className='text-lg font-semibold text-gray-900 mb-4'>When to Use Preloading</h3>
        <div className='grid md:grid-cols-2 gap-4'>
          <div className='p-4 bg-green-50 rounded-lg'>
            <h4 className='font-medium text-green-900 mb-2'>✅ Good Use Cases</h4>
            <ul className='space-y-1 text-sm text-green-700'>
              <li>• Critical data needed immediately</li>
              <li>• Data for above-the-fold content</li>
              <li>• Predictable user navigation paths</li>
              <li>• Fast, reliable data sources</li>
            </ul>
          </div>

          <div className='p-4 bg-yellow-50 rounded-lg'>
            <h4 className='font-medium text-yellow-900 mb-2'>⚠️ Consider Carefully</h4>
            <ul className='space-y-1 text-sm text-yellow-700'>
              <li>• Large datasets that might not be needed</li>
              <li>• Expensive API calls with usage limits</li>
              <li>• Highly dynamic data that changes frequently</li>
              <li>• User-specific data before authentication</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

// Loading skeletons
function UserSkeleton() {
  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='flex items-center space-x-2 mb-4'>
        <div className='w-5 h-5 bg-gray-200 rounded animate-pulse'></div>
        <div className='w-24 h-6 bg-gray-200 rounded animate-pulse'></div>
      </div>
      <div className='flex items-center space-x-4'>
        <div className='w-12 h-12 bg-gray-200 rounded-full animate-pulse'></div>
        <div className='space-y-2'>
          <div className='w-32 h-4 bg-gray-200 rounded animate-pulse'></div>
          <div className='w-40 h-3 bg-gray-200 rounded animate-pulse'></div>
        </div>
      </div>
    </div>
  )
}

function PostsSkeleton() {
  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='flex items-center space-x-2 mb-4'>
        <div className='w-5 h-5 bg-gray-200 rounded animate-pulse'></div>
        <div className='w-28 h-6 bg-gray-200 rounded animate-pulse'></div>
      </div>
      <div className='space-y-4'>
        {[1, 2].map((i) => (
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
