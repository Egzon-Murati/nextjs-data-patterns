import { getUser, getPosts, getComments } from '@/lib/data'
import { Zap, User, FileText, MessageSquare } from 'lucide-react'

// Parallel data fetching - all requests start simultaneously
export default async function ParallelFetchingPage() {
  const startTime = Date.now()

  console.log('🚀 Starting parallel fetching...')

  // Start all requests simultaneously
  const userPromise = getUser('1')
  const postsPromise = getPosts()
  const commentsPromise = getComments('1')

  // Wait for all requests to complete
  // This will take ~1.2 seconds (the longest request)
  const [user, posts, comments] = await Promise.all([userPromise, postsPromise, commentsPromise])

  const totalTime = Date.now() - startTime
  console.log(`⚡ Parallel fetching completed in ${totalTime}ms`)

  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-4'>Parallel Data Fetching</h1>
        <p className='text-lg text-gray-600 mb-4'>
          All data requests start simultaneously and execute in parallel for optimal performance.
        </p>
        <div className='inline-flex items-center space-x-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm'>
          <Zap className='h-4 w-4' />
          <span>Total loading time: ~1.2 seconds</span>
        </div>
      </div>

      {/* Code Example */}
      <div className='bg-gray-900 text-gray-100 rounded-lg p-6 mb-8 overflow-x-auto'>
        <h3 className='text-lg font-semibold mb-4 text-white'>Code Example</h3>
        <pre className='text-sm'>
          {`export default async function ParallelPage() {
  // ✅ Parallel - all requests start immediately
  const userPromise = getUser('1');         // ~800ms
  const postsPromise = getPosts();          // ~1200ms
  const commentsPromise = getComments('1'); // ~700ms
  
  // Wait for all to complete - takes time of slowest request
  const [user, posts, comments] = await Promise.all([
    userPromise,
    postsPromise, 
    commentsPromise,
  ]);
  
  // Total time: ~1200ms (longest request)
  return (
    <div>
      <UserProfile user={user} />
      <PostsList posts={posts} />
      <CommentsList comments={comments} />
    </div>
  );
}`}
        </pre>
      </div>

      {/* Data Display */}
      <div className='grid gap-6'>
        {/* User Profile */}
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

        {/* Posts */}
        <div className='bg-white rounded-lg shadow-sm border p-6'>
          <div className='flex items-center space-x-2 mb-4'>
            <FileText className='h-5 w-5 text-green-600' />
            <h2 className='text-xl font-semibold text-gray-900'>Latest Posts</h2>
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

        {/* Comments */}
        <div className='bg-white rounded-lg shadow-sm border p-6'>
          <div className='flex items-center space-x-2 mb-4'>
            <MessageSquare className='h-5 w-5 text-purple-600' />
            <h2 className='text-xl font-semibold text-gray-900'>Recent Comments</h2>
          </div>
          <div className='space-y-3'>
            {comments.map((comment) => (
              <div key={comment.id} className='bg-gray-50 rounded-md p-3'>
                <div className='flex items-center justify-between mb-2'>
                  <span className='font-medium text-sm text-gray-900'>{comment.author}</span>
                  <span className='text-xs text-gray-500'>{comment.createdAt}</span>
                </div>
                <p className='text-sm text-gray-700'>{comment.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Analysis */}
      <div className='mt-8 bg-green-50 border border-green-200 rounded-lg p-6'>
        <h3 className='text-lg font-semibold text-green-900 mb-3'>Performance Analysis</h3>
        <div className='space-y-2 text-sm text-green-800'>
          <p>
            • <strong>User request:</strong> 800ms (starts immediately)
          </p>
          <p>
            • <strong>Posts request:</strong> 1200ms (starts immediately)
          </p>
          <p>
            • <strong>Comments request:</strong> 700ms (starts immediately)
          </p>
          <p className='pt-2 font-medium'>
            <strong>Total time:</strong> ~1200ms (time of the slowest request)
          </p>
        </div>
        <div className='mt-4 p-3 bg-green-100 rounded-md'>
          <p className='text-sm text-green-700'>
            <strong>Improvement:</strong> By executing requests in parallel, we reduced the total
            loading time from ~2.7s to ~1.2s - a 55% performance improvement! This is the
            recommended approach when requests are independent of each other.
          </p>
        </div>
      </div>

      {/* Comparison */}
      <div className='mt-6 bg-white rounded-lg shadow-sm border p-6'>
        <h3 className='text-lg font-semibold text-gray-900 mb-4'>
          Sequential vs Parallel Comparison
        </h3>
        <div className='grid md:grid-cols-2 gap-4'>
          <div className='p-4 bg-red-50 rounded-lg'>
            <h4 className='font-medium text-red-900 mb-2'>Sequential (Previous)</h4>
            <div className='space-y-1 text-sm text-red-700'>
              <div className='flex justify-between'>
                <span>User:</span>
                <span>0-800ms</span>
              </div>
              <div className='flex justify-between'>
                <span>Posts:</span>
                <span>800-2000ms</span>
              </div>
              <div className='flex justify-between'>
                <span>Comments:</span>
                <span>2000-2700ms</span>
              </div>
              <div className='flex justify-between font-medium pt-2 border-t border-red-200'>
                <span>Total:</span>
                <span>2700ms</span>
              </div>
            </div>
          </div>

          <div className='p-4 bg-green-50 rounded-lg'>
            <h4 className='font-medium text-green-900 mb-2'>Parallel (Current)</h4>
            <div className='space-y-1 text-sm text-green-700'>
              <div className='flex justify-between'>
                <span>User:</span>
                <span>0-800ms</span>
              </div>
              <div className='flex justify-between'>
                <span>Posts:</span>
                <span>0-1200ms</span>
              </div>
              <div className='flex justify-between'>
                <span>Comments:</span>
                <span>0-700ms</span>
              </div>
              <div className='flex justify-between font-medium pt-2 border-t border-green-200'>
                <span>Total:</span>
                <span>1200ms</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
