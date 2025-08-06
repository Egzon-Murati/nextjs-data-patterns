'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'

const API_BASE = 'https://jsonplaceholder.typicode.com'

// Types for local storage
interface LocalPost {
  id: string
  title: string
  content: string
  author: string
  createdAt: string
  likes: number
}

interface LocalComment {
  id: string
  postId: string
  author: string
  content: string
  createdAt: string
}

// In-memory storage for demonstration (in a real app, this would be a database)
// Since JSONPlaceholder doesn't persist data, we'll track changes locally for the demo
let localPosts: LocalPost[] = []
const localComments: LocalComment[] = []

// Form validation schemas
const PostSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Title is required').max(100, 'Title must be less than 100 characters'),
  content: z
    .string()
    .min(1, 'Content is required')
    .max(500, 'Content must be less than 500 characters'),
  author: z.string().min(1, 'Author is required'),
})

const CreatePost = PostSchema.omit({ id: true })
const UpdatePost = PostSchema.omit({ id: true })

const CommentSchema = z.object({
  postId: z.string(),
  author: z.string().min(1, 'Author is required'),
  content: z
    .string()
    .min(1, 'Comment is required')
    .max(200, 'Comment must be less than 200 characters'),
})

// Simulate network delay for realistic demo
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Server Actions for Posts
export async function createPost(formData: FormData) {
  await delay(1000) // Simulate network delay

  const validatedFields = CreatePost.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
    author: formData.get('author'),
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { title, content, author } = validatedFields.data

  try {
    // Create new post via JSONPlaceholder API
    const response = await fetch(`${API_BASE}/posts`, {
      method: 'POST',
      body: JSON.stringify({
        title,
        body: content,
        userId: 1, // Default user ID for JSONPlaceholder
      }),
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
      },
    })

    if (!response.ok) throw new Error('Failed to create post')

    const createdPost = await response.json()

    // Store locally for demo purposes
    const newPost = {
      id: createdPost.id.toString(),
      title,
      content,
      author,
      createdAt: new Date().toISOString().split('T')[0],
      likes: 0,
    }

    localPosts.unshift(newPost)

    revalidatePath('/updating')
    redirect('/updating')
  } catch (error) {
    console.error('Error creating post:', error)
    return {
      errors: { general: ['Failed to create post. Please try again.'] },
    }
  }
}

export async function updatePost(id: string, formData: FormData) {
  await delay(800)

  const validatedFields = UpdatePost.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
    author: formData.get('author'),
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { title, content, author } = validatedFields.data

  try {
    // Update post via JSONPlaceholder API
    const response = await fetch(`${API_BASE}/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify({
        id: parseInt(id),
        title,
        body: content,
        userId: 1,
      }),
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
      },
    })

    if (!response.ok) throw new Error('Failed to update post')

    // Update locally for demo purposes
    const postIndex = localPosts.findIndex((post) => post.id === id)
    if (postIndex !== -1) {
      localPosts[postIndex] = {
        ...localPosts[postIndex],
        title,
        content,
        author,
      }
    }

    revalidatePath('/updating')
    redirect('/updating')
  } catch (error) {
    console.error('Error updating post:', error)
    return {
      errors: { general: ['Failed to update post. Please try again.'] },
    }
  }
}

export async function deletePost(id: string) {
  await delay(500)

  try {
    // Delete post via JSONPlaceholder API
    const response = await fetch(`${API_BASE}/posts/${id}`, {
      method: 'DELETE',
    })

    if (!response.ok) throw new Error('Failed to delete post')

    // Remove locally for demo purposes
    localPosts = localPosts.filter((post) => post.id !== id)

    revalidatePath('/updating')
  } catch (error) {
    console.error('Error deleting post:', error)
    throw new Error('Failed to delete post')
  }
}

export async function likePost(id: string) {
  await delay(300)

  try {
    // In a real app, you'd have a likes endpoint
    // For JSONPlaceholder demo, we'll simulate the like action

    // Find locally first, then fall back to fetching from API
    let post = localPosts.find((post) => post.id === id)

    if (!post) {
      // Fetch from API if not found locally
      const response = await fetch(`${API_BASE}/posts/${id}`)
      if (response.ok) {
        const apiPost = await response.json()
        post = {
          id: apiPost.id.toString(),
          title: apiPost.title,
          content: apiPost.body,
          author: 'Unknown Author',
          createdAt: new Date().toISOString().split('T')[0],
          likes: Math.floor(Math.random() * 100),
        }
        localPosts.push(post)
      }
    }

    if (post) {
      post.likes += 1
      revalidatePath('/updating')
      return post.likes
    }

    return 0
  } catch (error) {
    console.error('Error liking post:', error)
    return 0
  }
}

// Server Actions for Comments
export async function addComment(formData: FormData) {
  await delay(600)

  const validatedFields = CommentSchema.safeParse({
    postId: formData.get('postId'),
    author: formData.get('author'),
    content: formData.get('content'),
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { postId, author, content } = validatedFields.data

  try {
    // Create comment via JSONPlaceholder API
    const response = await fetch(`${API_BASE}/comments`, {
      method: 'POST',
      body: JSON.stringify({
        postId: parseInt(postId),
        name: author,
        email: 'user@example.com', // JSONPlaceholder expects email
        body: content,
      }),
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
      },
    })

    if (!response.ok) throw new Error('Failed to create comment')

    const createdComment = await response.json()

    // Store locally for demo purposes
    const newComment = {
      id: createdComment.id.toString(),
      postId,
      author,
      content,
      createdAt: new Date().toISOString().split('T')[0],
    }

    localComments.push(newComment)

    revalidatePath('/updating')
  } catch (error) {
    console.error('Error creating comment:', error)
    return {
      errors: { general: ['Failed to add comment. Please try again.'] },
    }
  }
}

// Optimistic update example
export async function optimisticLikePost(id: string) {
  await delay(1000) // Simulate slower network

  try {
    // Find locally first, then fall back to fetching from API
    let post = localPosts.find((post) => post.id === id)

    if (!post) {
      // Fetch from API if not found locally
      const response = await fetch(`${API_BASE}/posts/${id}`)
      if (response.ok) {
        const apiPost = await response.json()
        post = {
          id: apiPost.id.toString(),
          title: apiPost.title,
          content: apiPost.body,
          author: 'Unknown Author',
          createdAt: new Date().toISOString().split('T')[0],
          likes: Math.floor(Math.random() * 100),
        }
        localPosts.push(post)
      }
    }

    if (post) {
      post.likes += 1
      revalidatePath('/updating')
      return post.likes
    }

    return 0
  } catch (error) {
    console.error('Error optimistically liking post:', error)
    return 0
  }
}

// Get data functions (for display)
export async function getAllPosts() {
  try {
    // Combine local posts with API posts for demo
    const response = await fetch(`${API_BASE}/posts?_limit=10`)
    if (response.ok) {
      const apiPosts = await response.json()
      const usersResponse = await fetch(`${API_BASE}/users`)
      const users = usersResponse.ok ? await usersResponse.json() : []

      const transformedPosts = apiPosts.map(
        (post: { id: number; title: string; body: string; userId: number }) => {
          const author =
            users.find((u: { id: number; name: string }) => u.id === post.userId)?.name ||
            'Unknown Author'
          return {
            id: post.id.toString(),
            title: post.title,
            content: post.body,
            author,
            createdAt: new Date().toISOString().split('T')[0],
            likes: Math.floor(Math.random() * 100),
          }
        }
      )

      return [...localPosts, ...transformedPosts]
    }
  } catch (error) {
    console.error('Error fetching posts:', error)
  }

  return localPosts
}

export async function getPostById(id: string) {
  // Check local posts first
  const localPost = localPosts.find((post) => post.id === id)
  if (localPost) return localPost

  try {
    // Fetch from API
    const [postResponse, usersResponse] = await Promise.all([
      fetch(`${API_BASE}/posts/${id}`),
      fetch(`${API_BASE}/users`),
    ])

    if (postResponse.ok && usersResponse.ok) {
      const post = await postResponse.json()
      const users = await usersResponse.json()
      const author =
        users.find((u: { id: number; name: string }) => u.id === post.userId)?.name ||
        'Unknown Author'

      return {
        id: post.id.toString(),
        title: post.title,
        content: post.body,
        author,
        createdAt: new Date().toISOString().split('T')[0],
        likes: Math.floor(Math.random() * 100),
      }
    }
  } catch (error) {
    console.error('Error fetching post:', error)
  }

  return undefined
}

export async function getCommentsForPost(postId: string) {
  // Check local comments first
  const localCommentsForPost = localComments.filter((comment) => comment.postId === postId)

  try {
    // Fetch from API
    const response = await fetch(`${API_BASE}/posts/${postId}/comments`)
    if (response.ok) {
      const apiComments = await response.json()
      const transformedComments = apiComments.map(
        (comment: { id: number; postId: number; name: string; body: string }) => ({
          id: comment.id.toString(),
          postId: comment.postId.toString(),
          author: comment.name,
          content: comment.body,
          createdAt: new Date().toISOString().split('T')[0],
        })
      )

      return [...localCommentsForPost, ...transformedComments]
    }
  } catch (error) {
    console.error('Error fetching comments:', error)
  }

  return localCommentsForPost
}
