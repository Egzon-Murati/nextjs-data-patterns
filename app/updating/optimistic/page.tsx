'use client'

import { useState, useOptimistic, useTransition } from 'react'
import { Heart, MessageSquare, User, Clock } from 'lucide-react'
import { optimisticLikePost } from '@/lib/actions'

// Mock data for the demo
const initialPosts = [
  {
    id: '1',
    title: 'Understanding Optimistic Updates',
    content:
      'Optimistic updates provide instant feedback to users by updating the UI immediately...',
    author: 'John Doe',
    createdAt: '2024-01-15',
    likes: 42,
  },
  {
    id: '2',
    title: 'React useOptimistic Hook',
    content:
      'The useOptimistic hook allows you to show a different state while an async action is underway...',
    author: 'Jane Smith',
    createdAt: '2024-01-14',
    likes: 38,
  },
]

export default function OptimisticUpdatesPage() {
  const [posts, setPosts] = useState(initialPosts)
  const [optimisticPosts, addOptimisticLike] = useOptimistic(
    posts,
    (state, { postId, increment }: { postId: string; increment: number }) =>
      state.map((post) => (post.id === postId ? { ...post, likes: post.likes + increment } : post))
  )
  const [isPending, startTransition] = useTransition()

  const handleLike = async (postId: string) => {
    startTransition(async () => {
      // Optimistically update the UI
      addOptimisticLike({ postId, increment: 1 })

      try {
        // Make the actual server request
        const newLikes = await optimisticLikePost(postId)

        // Update the real state with server response
        setPosts((prev) =>
          prev.map((post) => (post.id === postId ? { ...post, likes: newLikes } : post))
        )
      } catch (error) {
        // In case of error, the optimistic update will be rolled back automatically
        console.error('Failed to like post:', error)
      }
    })
  }

  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-4'>Optimistic Updates</h1>
        <p className='text-lg text-gray-600 mb-4'>
          Update the UI immediately while the server request is in progress for better user
          experience.
        </p>
        <div className='inline-flex items-center space-x-2 bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm'>
          <Heart className='h-4 w-4' />
          <span>Click the heart buttons to see optimistic updates in action</span>
        </div>
      </div>

      {/* Code Example */}
      <div className='bg-gray-900 text-gray-100 rounded-lg p-6 mb-8 overflow-x-auto'>
        <h3 className='text-lg font-semibold mb-4 text-white'>Code Example</h3>
        <pre className='text-sm'>
          {`'use client'

import { useOptimistic, useTransition } from 'react'

export default function OptimisticExample() {
  const [posts, setPosts] = useState(initialPosts)
  
  // useOptimistic for instant UI updates
  const [optimisticPosts, addOptimisticLike] = useOptimistic(
    posts,
    (state, { postId, increment }) =>
      state.map(post =>
        post.id === postId
          ? { ...post, likes: post.likes + increment }
          : post
      )
  )
  
  const [isPending, startTransition] = useTransition()

  const handleLike = async (postId: string) => {
    startTransition(async () => {
      // ✅ Update UI immediately (optimistic)
      addOptimisticLike({ postId, increment: 1 })
      
      try {
        // Make server request
        const newLikes = await likePost(postId)
        
        // Update real state with server response
        setPosts(prev => prev.map(post =>
          post.id === postId ? { ...post, likes: newLikes } : post
        ))
      } catch (error) {
        // Optimistic update rolls back automatically on error
        console.error('Failed to like post:', error)
      }
    })
  }

  return (
    <div>
      {optimisticPosts.map(post => (
        <PostCard 
          key={post.id} 
          post={post} 
          onLike={() => handleLike(post.id)}
          isPending={isPending}
        />
      ))}
    </div>
  )
}`}
        </pre>
      </div>

      {/* Status Indicator */}
      {isPending && (
        <div className='mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg'>
          <div className='flex items-center space-x-2'>
            <Clock className='h-4 w-4 text-yellow-600 animate-spin' />
            <span className='text-sm text-yellow-700'>
              Server request in progress... (UI updated optimistically)
            </span>
          </div>
        </div>
      )}

      {/* Posts */}
      <div className='space-y-6'>
        {optimisticPosts.map((post) => (
          <div key={post.id} className='bg-white rounded-lg shadow-sm border p-6'>
            <div className='flex items-start justify-between mb-4'>
              <div className='flex-1'>
                <h3 className='text-lg font-semibold text-gray-900 mb-2'>{post.title}</h3>
                <p className='text-gray-600 mb-3'>{post.content}</p>

                <div className='flex items-center space-x-4 text-sm text-gray-500'>
                  <div className='flex items-center space-x-1'>
                    <User className='h-4 w-4' />
                    <span>{post.author}</span>
                  </div>
                  <span>{post.createdAt}</span>
                </div>
              </div>
            </div>

            <div className='flex items-center justify-between pt-4 border-t border-gray-100'>
              <div className='flex items-center space-x-4'>
                <button
                  onClick={() => handleLike(post.id)}
                  disabled={isPending}
                  className={`
                    flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium transition-all
                    ${
                      isPending
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700'
                    }
                  `}
                >
                  <Heart className={`h-4 w-4 ${isPending ? '' : 'hover:fill-current'}`} />
                  <span>{post.likes}</span>
                </button>

                <div className='flex items-center space-x-1 text-gray-500'>
                  <MessageSquare className='h-4 w-4' />
                  <span className='text-sm'>Comments</span>
                </div>
              </div>

              {isPending && (
                <span className='text-xs text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full'>
                  Updating...
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* How it Works */}
      <div className='mt-8 bg-white rounded-lg shadow-sm border p-6'>
        <h3 className='text-lg font-semibold text-gray-900 mb-4'>How Optimistic Updates Work</h3>
        <div className='space-y-4'>
          <div className='flex items-start space-x-4 p-3 bg-blue-50 rounded-md'>
            <div className='flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold'>
              1
            </div>
            <div>
              <h4 className='font-medium text-blue-900'>User Action</h4>
              <p className='text-sm text-blue-700'>
                User clicks the like button, triggering the optimistic update
              </p>
            </div>
          </div>

          <div className='flex items-start space-x-4 p-3 bg-green-50 rounded-md'>
            <div className='flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold'>
              2
            </div>
            <div>
              <h4 className='font-medium text-green-900'>Immediate UI Update</h4>
              <p className='text-sm text-green-700'>
                useOptimistic immediately updates the UI with the expected result (like count +1)
              </p>
            </div>
          </div>

          <div className='flex items-start space-x-4 p-3 bg-purple-50 rounded-md'>
            <div className='flex-shrink-0 w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold'>
              3
            </div>
            <div>
              <h4 className='font-medium text-purple-900'>Server Request</h4>
              <p className='text-sm text-purple-700'>
                Server Action executes in the background (simulated 1s delay)
              </p>
            </div>
          </div>

          <div className='flex items-start space-x-4 p-3 bg-orange-50 rounded-md'>
            <div className='flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold'>
              4
            </div>
            <div>
              <h4 className='font-medium text-orange-900'>Reconciliation</h4>
              <p className='text-sm text-orange-700'>
                When server responds, the real state is updated. If there's an error, the optimistic
                update is rolled back
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits & Considerations */}
      <div className='mt-6 grid md:grid-cols-2 gap-6'>
        <div className='bg-green-50 border border-green-200 rounded-lg p-6'>
          <h3 className='text-lg font-semibold text-green-900 mb-3'>Benefits</h3>
          <ul className='text-sm text-green-700 space-y-2'>
            <li>
              • <strong>Instant Feedback:</strong> Users see results immediately
            </li>
            <li>
              • <strong>Better UX:</strong> No waiting for server responses
            </li>
            <li>
              • <strong>Perceived Performance:</strong> App feels faster and more responsive
            </li>
            <li>
              • <strong>Automatic Rollback:</strong> Errors are handled gracefully
            </li>
          </ul>
        </div>

        <div className='bg-yellow-50 border border-yellow-200 rounded-lg p-6'>
          <h3 className='text-lg font-semibold text-yellow-900 mb-3'>Considerations</h3>
          <ul className='text-sm text-yellow-700 space-y-2'>
            <li>
              • <strong>Client-Side Only:</strong> Requires JavaScript to work
            </li>
            <li>
              • <strong>State Complexity:</strong> More complex state management
            </li>
            <li>
              • <strong>Error Handling:</strong> Need to handle rollback scenarios
            </li>
            <li>
              • <strong>Best for Simple Actions:</strong> Works well for likes, votes, toggles
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
