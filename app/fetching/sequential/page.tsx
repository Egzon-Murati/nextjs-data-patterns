import { getUser, getPosts, getComments } from '@/lib/data'
import { Clock, User, FileText, MessageSquare } from 'lucide-react'

// Sequential data fetching - each request waits for the previous one
export default async function SequentialFetchingPage() {
  const startTime = Date.now()

  // This will take ~2.7 seconds total (800ms + 1200ms + 700ms)
  console.log('🔄 Starting sequential fetching...')

  const user = await getUser('1')
  console.log('✅ User loaded')

  const posts = await getPosts()
  console.log('✅ Posts loaded')

  const comments = await getComments('1')
  console.log('✅ Comments loaded')

  const totalTime = Date.now() - startTime
  console.log(`⏱️ Sequential fetching completed in ${totalTime}ms`)

  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-4'>Sequential Data Fetching</h1>
        <p className='text-lg text-gray-600 mb-4'>
          Data is fetched one after another, where each request waits for the previous one to
          complete.
        </p>
        <div className='inline-flex items-center space-x-2 bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm'>
          <Clock className='h-4 w-4' />
          <span>Total loading time: ~2.7 seconds</span>
        </div>
      </div>

      {/* Code Example */}
      <div className='bg-gray-900 text-gray-100 rounded-lg p-6 mb-8 overflow-x-auto'>
        <h3 className='text-lg font-semibold mb-4 text-white'>Code Example</h3>
        <pre className='text-sm'>
          {`export default async function SequentialPage() {
  // ❌ Sequential - each await blocks the next request
  const user = await getUser('1');      // ~800ms
  const posts = await getPosts();       // ~1200ms  
  const comments = await getComments('1'); // ~700ms
  
  // Total time: ~2700ms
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
      <div className='mt-8 bg-red-50 border border-red-200 rounded-lg p-6'>
        <h3 className='text-lg font-semibold text-red-900 mb-3'>Performance Analysis</h3>
        <div className='space-y-2 text-sm text-red-800'>
          <p>
            • <strong>User request:</strong> 800ms
          </p>
          <p>
            • <strong>Posts request:</strong> 1200ms (waits for user)
          </p>
          <p>
            • <strong>Comments request:</strong> 700ms (waits for posts)
          </p>
          <p className='pt-2 font-medium'>
            <strong>Total time:</strong> ~2700ms (all requests executed sequentially)
          </p>
        </div>
        <div className='mt-4 p-3 bg-red-100 rounded-md'>
          <p className='text-sm text-red-700'>
            <strong>Issue:</strong> Even though these requests are independent, they're executed one
            after another, leading to unnecessary delays. This pattern should only be used when
            requests have actual dependencies.
          </p>
        </div>
      </div>
    </div>
  )
}
