// Data fetching functions using JSONPlaceholder API

export interface User {
  id: string
  name: string
  email: string
  avatar: string
}

export interface Post {
  id: string
  title: string
  content: string
  author: string
  createdAt: string
  likes: number
}

export interface Comment {
  id: string
  postId: string
  author: string
  content: string
  createdAt: string
}

// JSONPlaceholder API interfaces
interface JSONPlaceholderUser {
  id: number
  name: string
  username: string
  email: string
  address: {
    street: string
    suite: string
    city: string
    zipcode: string
    geo: {
      lat: string
      lng: string
    }
  }
  phone: string
  website: string
  company: {
    name: string
    catchPhrase: string
    bs: string
  }
}

interface JSONPlaceholderPost {
  userId: number
  id: number
  title: string
  body: string
}

interface JSONPlaceholderComment {
  postId: number
  id: number
  name: string
  email: string
  body: string
}

const API_BASE = 'https://jsonplaceholder.typicode.com'

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Avatar generator based on user ID
const getAvatar = (id: string) => {
  const avatars = ['👨‍💻', '👩‍🎨', '👨‍🔬', '👩‍💼', '👨‍🎓', '👩‍⚕️', '👨‍🍳', '👩‍🏫', '👨‍🎤', '👩‍💻']
  return avatars[parseInt(id) % avatars.length]
}

// Transform JSONPlaceholder data to our format
const transformUser = (user: JSONPlaceholderUser): User => ({
  id: user.id.toString(),
  name: user.name,
  email: user.email,
  avatar: getAvatar(user.id.toString()),
})

const transformPost = (post: JSONPlaceholderPost, users: JSONPlaceholderUser[]): Post => {
  const author = users.find((u) => u.id === post.userId)?.name || 'Unknown Author'
  return {
    id: post.id.toString(),
    title: post.title,
    content: post.body,
    author,
    createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0], // Random date within last 30 days
    likes: Math.floor(Math.random() * 100), // Random likes
  }
}

const transformComment = (comment: JSONPlaceholderComment): Comment => ({
  id: comment.id.toString(),
  postId: comment.postId.toString(),
  author: comment.name,
  content: comment.body,
  createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0], // Random date within last 7 days
})

// API functions with simulated delays
export async function getUsers(): Promise<User[]> {
  await delay(1000) // Simulate 1s network delay

  try {
    const response = await fetch(`${API_BASE}/users`)
    if (!response.ok) throw new Error('Failed to fetch users')
    const users: JSONPlaceholderUser[] = await response.json()
    return users.map(transformUser)
  } catch (error) {
    console.error('Error fetching users:', error)
    return []
  }
}

export async function getUser(id: string): Promise<User | undefined> {
  await delay(800)

  try {
    const response = await fetch(`${API_BASE}/users/${id}`)
    if (!response.ok) throw new Error('Failed to fetch user')
    const user: JSONPlaceholderUser = await response.json()
    return transformUser(user)
  } catch (error) {
    console.error('Error fetching user:', error)
    return undefined
  }
}

export async function getPosts(): Promise<Post[]> {
  await delay(1200)

  try {
    const [postsResponse, usersResponse] = await Promise.all([
      fetch(`${API_BASE}/posts`),
      fetch(`${API_BASE}/users`),
    ])

    if (!postsResponse.ok || !usersResponse.ok) {
      throw new Error('Failed to fetch posts or users')
    }

    const posts: JSONPlaceholderPost[] = await postsResponse.json()
    const users: JSONPlaceholderUser[] = await usersResponse.json()

    return posts.map((post) => transformPost(post, users))
  } catch (error) {
    console.error('Error fetching posts:', error)
    return []
  }
}

export async function getPost(id: string): Promise<Post | undefined> {
  await delay(900)

  try {
    const [postResponse, usersResponse] = await Promise.all([
      fetch(`${API_BASE}/posts/${id}`),
      fetch(`${API_BASE}/users`),
    ])

    if (!postResponse.ok || !usersResponse.ok) {
      throw new Error('Failed to fetch post or users')
    }

    const post: JSONPlaceholderPost = await postResponse.json()
    const users: JSONPlaceholderUser[] = await usersResponse.json()

    return transformPost(post, users)
  } catch (error) {
    console.error('Error fetching post:', error)
    return undefined
  }
}

export async function getComments(postId: string): Promise<Comment[]> {
  await delay(600)

  try {
    const response = await fetch(`${API_BASE}/posts/${postId}/comments`)
    if (!response.ok) throw new Error('Failed to fetch comments')
    const comments: JSONPlaceholderComment[] = await response.json()
    return comments.map(transformComment)
  } catch (error) {
    console.error('Error fetching comments:', error)
    return []
  }
}

export async function getAllComments(): Promise<Comment[]> {
  await delay(700)

  try {
    const response = await fetch(`${API_BASE}/comments`)
    if (!response.ok) throw new Error('Failed to fetch comments')
    const comments: JSONPlaceholderComment[] = await response.json()
    return comments.map(transformComment)
  } catch (error) {
    console.error('Error fetching comments:', error)
    return []
  }
}

// Fast API call for preloading example
export async function getPopularPosts(): Promise<Post[]> {
  await delay(300)

  try {
    const [postsResponse, usersResponse] = await Promise.all([
      fetch(`${API_BASE}/posts?_limit=10`), // Get fewer posts for better performance
      fetch(`${API_BASE}/users`),
    ])

    if (!postsResponse.ok || !usersResponse.ok) {
      throw new Error('Failed to fetch posts or users')
    }

    const posts: JSONPlaceholderPost[] = await postsResponse.json()
    const users: JSONPlaceholderUser[] = await usersResponse.json()

    return posts
      .map((post) => transformPost(post, users))
      .sort((a, b) => b.likes - a.likes)
      .slice(0, 2)
  } catch (error) {
    console.error('Error fetching popular posts:', error)
    return []
  }
}

// Slow API call for streaming example
export async function getDetailedAnalytics(): Promise<{ views: number; engagement: number }> {
  await delay(3000) // 3 second delay to demonstrate streaming

  // Simulate analytics data based on real posts count
  try {
    const response = await fetch(`${API_BASE}/posts`)
    if (!response.ok) throw new Error('Failed to fetch posts for analytics')
    const posts: JSONPlaceholderPost[] = await response.json()

    return {
      views: posts.length * 154, // Simulate views based on posts count
      engagement: 78.5 + Math.random() * 10, // Random engagement between 78.5-88.5
    }
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return {
      views: 15420,
      engagement: 78.5,
    }
  }
}
