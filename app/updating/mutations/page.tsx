import { getAllPosts, deletePost, likePost, addComment, getCommentsForPost } from '@/lib/actions'
import { Edit, Trash2, Heart, MessageSquare, User, Calendar } from 'lucide-react'

export default async function MutationsPage() {
  const posts = await getAllPosts()

  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-4'>Mutations & Revalidation</h1>
        <p className='text-lg text-gray-600 mb-4'>
          Update data and refresh cached content automatically with Server Actions.
        </p>
      </div>

      {/* Code Example */}
      <div className='bg-gray-900 text-gray-100 rounded-lg p-6 mb-8 overflow-x-auto'>
        <h3 className='text-lg font-semibold mb-4 text-white'>Code Example</h3>
        <pre className='text-sm'>
          {`// Server Actions with revalidation
'use server'

import { revalidatePath } from 'next/cache'

export async function deletePost(id: string) {
  // Delete from database
  await db.posts.delete({ where: { id } })
  
  // ✅ Revalidate the cache to show updated data
  revalidatePath('/posts')
}

export async function likePost(id: string) {
  // Update database
  const post = await db.posts.update({
    where: { id },
    data: { likes: { increment: 1 } }
  })
  
  // ✅ Revalidate to show new like count
  revalidatePath('/posts')
  return post.likes
}

// Usage in components
export function PostCard({ post }) {
  return (
    <div>
      <h3>{post.title}</h3>
      
      {/* These forms will trigger revalidation */}
      <form action={likePost.bind(null, post.id)}>
        <button type="submit">❤️ {post.likes}</button>
      </form>
      
      <form action={deletePost.bind(null, post.id)}>
        <button type="submit">🗑️ Delete</button>
      </form>
    </div>
  )
}`}
        </pre>
      </div>

      {/* Posts with Actions */}
      <div className='space-y-6'>
        {posts.length === 0 ? (
          <div className='text-center py-12'>
            <MessageSquare className='h-16 w-16 text-gray-300 mx-auto mb-4' />
            <p className='text-gray-500 text-lg'>No posts available</p>
            <p className='text-gray-400 text-sm'>
              Create some posts in the Forms example to see mutations in action!
            </p>
          </div>
        ) : (
          posts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>

      {/* Revalidation Explanation */}
      <div className='mt-8 bg-white rounded-lg shadow-sm border p-6'>
        <h3 className='text-lg font-semibold text-gray-900 mb-4'>Cache Revalidation Strategies</h3>
        <div className='space-y-4'>
          <div className='p-4 bg-blue-50 rounded-lg'>
            <h4 className='font-medium text-blue-900 mb-2'>revalidatePath()</h4>
            <p className='text-sm text-blue-700 mb-2'>
              Revalidates all data on a specific path. Use when the mutation affects the current
              page.
            </p>
            <code className='text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded'>
              revalidatePath('/posts')
            </code>
          </div>

          <div className='p-4 bg-green-50 rounded-lg'>
            <h4 className='font-medium text-green-900 mb-2'>revalidateTag()</h4>
            <p className='text-sm text-green-700 mb-2'>
              Revalidates specific cached data by tag. More granular control over what gets
              revalidated.
            </p>
            <code className='text-xs bg-green-100 text-green-800 px-2 py-1 rounded'>
              revalidateTag('posts')
            </code>
          </div>

          <div className='p-4 bg-purple-50 rounded-lg'>
            <h4 className='font-medium text-purple-900 mb-2'>Automatic Revalidation</h4>
            <p className='text-sm text-purple-700'>
              Next.js automatically revalidates the page after Server Actions complete, ensuring
              users see fresh data.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

async function PostCard({ post }: { post: any }) {
  const comments = await getCommentsForPost(post.id)

  return (
    <div className='bg-white rounded-lg shadow-sm border p-6'>
      <div className='mb-4'>
        <h3 className='text-lg font-semibold text-gray-900 mb-2'>{post.title}</h3>
        <p className='text-gray-600 mb-3'>{post.content}</p>

        <div className='flex items-center space-x-4 text-sm text-gray-500 mb-4'>
          <div className='flex items-center space-x-1'>
            <User className='h-4 w-4' />
            <span>{post.author}</span>
          </div>
          <div className='flex items-center space-x-1'>
            <Calendar className='h-4 w-4' />
            <span>{post.createdAt}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className='flex items-center justify-between pt-4 border-t border-gray-100 mb-4'>
        <div className='flex items-center space-x-2'>
          <form action={likePost.bind(null, post.id)}>
            <button
              type='submit'
              className='flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 transition-colors'
            >
              <Heart className='h-4 w-4' />
              <span>{post.likes}</span>
            </button>
          </form>

          <span className='flex items-center space-x-1 text-gray-500 text-sm'>
            <MessageSquare className='h-4 w-4' />
            <span>{comments.length} comments</span>
          </span>
        </div>

        <div className='flex items-center space-x-2'>
          <button className='p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors'>
            <Edit className='h-4 w-4' />
          </button>

          <form action={deletePost.bind(null, post.id)}>
            <button
              type='submit'
              className='p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors'
              onClick={(e) => {
                if (!confirm('Are you sure you want to delete this post?')) {
                  e.preventDefault()
                }
              }}
            >
              <Trash2 className='h-4 w-4' />
            </button>
          </form>
        </div>
      </div>

      {/* Comments Section */}
      {comments.length > 0 && (
        <div className='border-t border-gray-100 pt-4'>
          <h4 className='font-medium text-gray-900 mb-3'>Comments</h4>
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
      )}

      {/* Add Comment Form */}
      <div className='border-t border-gray-100 pt-4 mt-4'>
        <h4 className='font-medium text-gray-900 mb-3'>Add a Comment</h4>
        <form action={addComment} className='space-y-3'>
          <input type='hidden' name='postId' value={post.id} />

          <div className='grid grid-cols-2 gap-3'>
            <input
              type='text'
              name='author'
              placeholder='Your name...'
              required
              className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm'
            />
          </div>

          <textarea
            name='content'
            rows={2}
            placeholder='Write your comment...'
            required
            className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm'
          />

          <button
            type='submit'
            className='px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors'
          >
            Add Comment
          </button>
        </form>
      </div>
    </div>
  )
}
