import { createPost, getAllPosts } from '@/lib/actions'
import { Plus, FileText, User, MessageSquare } from 'lucide-react'

export default async function FormsPage() {
  const posts = await getAllPosts()

  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-4'>Basic Forms with Server Actions</h1>
        <p className='text-lg text-gray-600 mb-4'>
          Simple form handling with validation, error handling, and progressive enhancement.
        </p>
      </div>

      {/* Code Example */}
      <div className='bg-gray-900 text-gray-100 rounded-lg p-6 mb-8 overflow-x-auto'>
        <h3 className='text-lg font-semibold mb-4 text-white'>Code Example</h3>
        <pre className='text-sm'>
          {`// Server Action (lib/actions.ts)
'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

const PostSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
  author: z.string().min(1, 'Author is required'),
})

export async function createPost(formData: FormData) {
  const validatedFields = PostSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'), 
    author: formData.get('author'),
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  // Save to database
  await savePost(validatedFields.data)
  
  revalidatePath('/posts')
  redirect('/posts')
}

// Form Component
export default function CreatePostForm() {
  return (
    <form action={createPost}>
      <input type="text" name="title" required />
      <textarea name="content" required />
      <input type="text" name="author" required />
      <button type="submit">Create Post</button>
    </form>
  )
}`}
        </pre>
      </div>

      <div className='grid lg:grid-cols-2 gap-8'>
        {/* Create Post Form */}
        <div className='bg-white rounded-lg shadow-sm border p-6'>
          <div className='flex items-center space-x-2 mb-6'>
            <Plus className='h-5 w-5 text-green-600' />
            <h2 className='text-xl font-semibold text-gray-900'>Create New Post</h2>
          </div>

          <form action={createPost} className='space-y-4'>
            <div>
              <label htmlFor='title' className='block text-sm font-medium text-gray-700 mb-1'>
                Title
              </label>
              <input
                type='text'
                id='title'
                name='title'
                required
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500'
                placeholder='Enter post title...'
              />
            </div>

            <div>
              <label htmlFor='content' className='block text-sm font-medium text-gray-700 mb-1'>
                Content
              </label>
              <textarea
                id='content'
                name='content'
                rows={4}
                required
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500'
                placeholder='Write your post content...'
              />
            </div>

            <div>
              <label htmlFor='author' className='block text-sm font-medium text-gray-700 mb-1'>
                Author
              </label>
              <input
                type='text'
                id='author'
                name='author'
                required
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500'
                placeholder='Your name...'
              />
            </div>

            <button
              type='submit'
              className='w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors'
            >
              Create Post
            </button>
          </form>

          <div className='mt-6 p-4 bg-green-50 rounded-md'>
            <h4 className='text-sm font-medium text-green-800 mb-2'>Form Features:</h4>
            <ul className='text-sm text-green-700 space-y-1'>
              <li>• ✅ Works without JavaScript (progressive enhancement)</li>
              <li>• ✅ Server-side validation with Zod</li>
              <li>• ✅ Automatic error handling</li>
              <li>• ✅ Cache revalidation after submission</li>
              <li>• ✅ Automatic redirect on success</li>
            </ul>
          </div>
        </div>

        {/* Posts List */}
        <div className='bg-white rounded-lg shadow-sm border p-6'>
          <div className='flex items-center space-x-2 mb-6'>
            <FileText className='h-5 w-5 text-blue-600' />
            <h2 className='text-xl font-semibold text-gray-900'>Recent Posts</h2>
            <span className='text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full'>
              {posts.length} posts
            </span>
          </div>

          <div className='space-y-4'>
            {posts.length === 0 ? (
              <div className='text-center py-8'>
                <MessageSquare className='h-12 w-12 text-gray-300 mx-auto mb-4' />
                <p className='text-gray-500'>No posts yet. Create your first post!</p>
              </div>
            ) : (
              posts.map((post) => (
                <div key={post.id} className='border-l-4 border-blue-500 pl-4 py-2'>
                  <h3 className='font-medium text-gray-900'>{post.title}</h3>
                  <p className='text-sm text-gray-600 mt-1 line-clamp-2'>{post.content}</p>
                  <div className='flex items-center space-x-4 mt-2 text-xs text-gray-500'>
                    <div className='flex items-center space-x-1'>
                      <User className='h-3 w-3' />
                      <span>{post.author}</span>
                    </div>
                    <span>{post.createdAt}</span>
                    <span>{post.likes} likes</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* How it Works */}
      <div className='mt-8 bg-white rounded-lg shadow-sm border p-6'>
        <h3 className='text-lg font-semibold text-gray-900 mb-4'>How Server Actions Work</h3>
        <div className='space-y-4'>
          <div className='flex items-start space-x-4 p-3 bg-blue-50 rounded-md'>
            <div className='flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold'>
              1
            </div>
            <div>
              <h4 className='font-medium text-blue-900'>Form Submission</h4>
              <p className='text-sm text-blue-700'>
                When the form is submitted, Next.js automatically creates a POST request to the
                server
              </p>
            </div>
          </div>

          <div className='flex items-start space-x-4 p-3 bg-green-50 rounded-md'>
            <div className='flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold'>
              2
            </div>
            <div>
              <h4 className='font-medium text-green-900'>Server Processing</h4>
              <p className='text-sm text-green-700'>
                The Server Action runs on the server, validates data, and performs database
                operations
              </p>
            </div>
          </div>

          <div className='flex items-start space-x-4 p-3 bg-purple-50 rounded-md'>
            <div className='flex-shrink-0 w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center text-sm font-bold'>
              3
            </div>
            <div>
              <h4 className='font-medium text-purple-900'>Cache Revalidation</h4>
              <p className='text-sm text-purple-700'>
                revalidatePath() clears the cache and triggers a fresh data fetch for updated
                content
              </p>
            </div>
          </div>

          <div className='flex items-start space-x-4 p-3 bg-orange-50 rounded-md'>
            <div className='flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold'>
              4
            </div>
            <div>
              <h4 className='font-medium text-orange-900'>Navigation</h4>
              <p className='text-sm text-orange-700'>
                redirect() navigates the user to a new page (or refresh current page) with updated
                data
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Progressive Enhancement */}
      <div className='mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-6'>
        <h3 className='text-lg font-semibold text-yellow-900 mb-3'>Progressive Enhancement</h3>
        <p className='text-sm text-yellow-800 mb-3'>
          Server Actions provide progressive enhancement out of the box:
        </p>
        <div className='grid md:grid-cols-2 gap-4'>
          <div>
            <h4 className='font-medium text-yellow-900 mb-2'>Without JavaScript:</h4>
            <ul className='text-sm text-yellow-700 space-y-1'>
              <li>• Form submits via standard HTTP POST</li>
              <li>• Server processes the request</li>
              <li>• Page refreshes with new data</li>
              <li>• Full functionality preserved</li>
            </ul>
          </div>
          <div>
            <h4 className='font-medium text-yellow-900 mb-2'>With JavaScript:</h4>
            <ul className='text-sm text-yellow-700 space-y-1'>
              <li>• Enhanced with loading states</li>
              <li>• Optimistic updates possible</li>
              <li>• Better error handling</li>
              <li>• Smoother user experience</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
