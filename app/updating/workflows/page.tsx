'use client'

import { useState, useActionState } from 'react'
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  User,
  FileText,
  Tag,
  Calendar,
} from 'lucide-react'

// Mock Server Action for demonstration
async function createComplexPost(prevState: any, formData: FormData) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 2000))

  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const author = formData.get('author') as string
  const category = formData.get('category') as string
  const publishDate = formData.get('publishDate') as string
  const tags = formData.get('tags') as string

  // Basic validation
  if (!title || !content || !author) {
    return {
      error: 'Please fill in all required fields',
      data: null,
    }
  }

  if (title.length < 5) {
    return {
      error: 'Title must be at least 5 characters long',
      data: null,
    }
  }

  // Success
  return {
    error: null,
    data: {
      id: Date.now().toString(),
      title,
      content,
      author,
      category,
      publishDate,
      tags: tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    },
  }
}

const steps = [
  { id: 1, name: 'Basic Info', icon: User },
  { id: 2, name: 'Content', icon: FileText },
  { id: 3, name: 'Metadata', icon: Tag },
  { id: 4, name: 'Review', icon: CheckCircle },
]

export default function WorkflowsPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
    category: 'blog',
    publishDate: '',
    tags: '',
  })

  const [state, formAction, isPending] = useActionState(createComplexPost, {
    error: null,
    data: null,
  })

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.author.trim() !== ''
      case 2:
        return formData.title.trim() !== '' && formData.content.trim() !== ''
      case 3:
        return formData.category !== '' && formData.publishDate !== ''
      default:
        return true
    }
  }

  if (state.data) {
    return <SuccessPage post={state.data} />
  }

  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-4'>Complex Workflows</h1>
        <p className='text-lg text-gray-600 mb-4'>
          Handle complex forms with multiple steps, validation, and state management.
        </p>
      </div>

      {/* Code Example */}
      <div className='bg-gray-900 text-gray-100 rounded-lg p-6 mb-8 overflow-x-auto'>
        <h3 className='text-lg font-semibold mb-4 text-white'>Code Example</h3>
        <pre className='text-sm'>
          {`'use client'

import { useState, useActionState } from 'react'

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({ /* form state */ })
  
  // useActionState for server-side validation
  const [state, formAction, isPending] = useActionState(
    createComplexPost, 
    { error: null, data: null }
  )

  const canProceed = () => {
    switch (currentStep) {
      case 1: return formData.author.trim() !== ''
      case 2: return formData.title && formData.content
      case 3: return formData.category && formData.publishDate
      default: return true
    }
  }

  return (
    <div>
      {/* Step indicator */}
      <StepIndicator currentStep={currentStep} />
      
      {/* Form content based on current step */}
      <form action={formAction}>
        {currentStep === 1 && <BasicInfoStep />}
        {currentStep === 2 && <ContentStep />}
        {currentStep === 3 && <MetadataStep />}
        {currentStep === 4 && <ReviewStep />}
        
        {/* Navigation buttons */}
        <div className="flex justify-between">
          <button 
            type="button" 
            onClick={prevStep}
            disabled={currentStep === 1}
          >
            Previous
          </button>
          
          {currentStep < 4 ? (
            <button 
              type="button" 
              onClick={nextStep}
              disabled={!canProceed()}
            >
              Next
            </button>
          ) : (
            <button type="submit" disabled={isPending}>
              {isPending ? 'Creating...' : 'Create Post'}
            </button>
          )}
        </div>
      </form>
    </div>
  )
}`}
        </pre>
      </div>

      {/* Step Indicator */}
      <div className='mb-8'>
        <div className='flex items-center justify-between'>
          {steps.map((step, index) => {
            const Icon = step.icon
            const isActive = currentStep === step.id
            const isCompleted = currentStep > step.id

            return (
              <div key={step.id} className='flex items-center'>
                <div
                  className={`
                  flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors
                  ${
                    isActive
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : isCompleted
                      ? 'bg-green-600 border-green-600 text-white'
                      : 'bg-white border-gray-300 text-gray-400'
                  }
                `}
                >
                  <Icon className='h-5 w-5' />
                </div>
                <div className='ml-3'>
                  <p
                    className={`text-sm font-medium ${
                      isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-500'
                    }`}
                  >
                    {step.name}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`mx-4 h-px w-16 ${isCompleted ? 'bg-green-600' : 'bg-gray-300'}`}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Error Display */}
      {state.error && (
        <div className='mb-6 p-4 bg-red-50 border border-red-200 rounded-lg'>
          <div className='flex items-center space-x-2'>
            <AlertCircle className='h-5 w-5 text-red-600' />
            <p className='text-red-700'>{state.error}</p>
          </div>
        </div>
      )}

      {/* Form */}
      <div className='bg-white rounded-lg shadow-sm border p-6'>
        <form action={formAction}>
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <div className='space-y-4'>
              <h3 className='text-lg font-semibold text-gray-900 mb-4'>Basic Information</h3>

              <div>
                <label htmlFor='author' className='block text-sm font-medium text-gray-700 mb-1'>
                  Author Name *
                </label>
                <input
                  type='text'
                  id='author'
                  name='author'
                  value={formData.author}
                  onChange={(e) => updateFormData('author', e.target.value)}
                  className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                  placeholder='Enter your name...'
                />
              </div>
            </div>
          )}

          {/* Step 2: Content */}
          {currentStep === 2 && (
            <div className='space-y-4'>
              <h3 className='text-lg font-semibold text-gray-900 mb-4'>Content</h3>

              <div>
                <label htmlFor='title' className='block text-sm font-medium text-gray-700 mb-1'>
                  Title *
                </label>
                <input
                  type='text'
                  id='title'
                  name='title'
                  value={formData.title}
                  onChange={(e) => updateFormData('title', e.target.value)}
                  className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                  placeholder='Enter post title...'
                />
              </div>

              <div>
                <label htmlFor='content' className='block text-sm font-medium text-gray-700 mb-1'>
                  Content *
                </label>
                <textarea
                  id='content'
                  name='content'
                  rows={6}
                  value={formData.content}
                  onChange={(e) => updateFormData('content', e.target.value)}
                  className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                  placeholder='Write your post content...'
                />
              </div>
            </div>
          )}

          {/* Step 3: Metadata */}
          {currentStep === 3 && (
            <div className='space-y-4'>
              <h3 className='text-lg font-semibold text-gray-900 mb-4'>Metadata</h3>

              <div className='grid grid-cols-2 gap-4'>
                <div>
                  <label
                    htmlFor='category'
                    className='block text-sm font-medium text-gray-700 mb-1'
                  >
                    Category *
                  </label>
                  <select
                    id='category'
                    name='category'
                    value={formData.category}
                    onChange={(e) => updateFormData('category', e.target.value)}
                    className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                  >
                    <option value='blog'>Blog</option>
                    <option value='news'>News</option>
                    <option value='tutorial'>Tutorial</option>
                    <option value='review'>Review</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor='publishDate'
                    className='block text-sm font-medium text-gray-700 mb-1'
                  >
                    Publish Date *
                  </label>
                  <input
                    type='date'
                    id='publishDate'
                    name='publishDate'
                    value={formData.publishDate}
                    onChange={(e) => updateFormData('publishDate', e.target.value)}
                    className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                  />
                </div>
              </div>

              <div>
                <label htmlFor='tags' className='block text-sm font-medium text-gray-700 mb-1'>
                  Tags
                </label>
                <input
                  type='text'
                  id='tags'
                  name='tags'
                  value={formData.tags}
                  onChange={(e) => updateFormData('tags', e.target.value)}
                  className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                  placeholder='Enter tags separated by commas...'
                />
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {currentStep === 4 && (
            <div className='space-y-4'>
              <h3 className='text-lg font-semibold text-gray-900 mb-4'>Review & Submit</h3>

              <div className='bg-gray-50 rounded-lg p-4 space-y-3'>
                <div>
                  <span className='text-sm font-medium text-gray-600'>Author:</span>
                  <span className='ml-2 text-gray-900'>{formData.author}</span>
                </div>
                <div>
                  <span className='text-sm font-medium text-gray-600'>Title:</span>
                  <span className='ml-2 text-gray-900'>{formData.title}</span>
                </div>
                <div>
                  <span className='text-sm font-medium text-gray-600'>Category:</span>
                  <span className='ml-2 text-gray-900 capitalize'>{formData.category}</span>
                </div>
                <div>
                  <span className='text-sm font-medium text-gray-600'>Publish Date:</span>
                  <span className='ml-2 text-gray-900'>{formData.publishDate}</span>
                </div>
                {formData.tags && (
                  <div>
                    <span className='text-sm font-medium text-gray-600'>Tags:</span>
                    <span className='ml-2 text-gray-900'>{formData.tags}</span>
                  </div>
                )}
                <div>
                  <span className='text-sm font-medium text-gray-600'>Content:</span>
                  <p className='mt-1 text-gray-900 text-sm'>{formData.content}</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className='flex items-center justify-between mt-8 pt-6 border-t border-gray-200'>
            <button
              type='button'
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`
                flex items-center space-x-2 px-4 py-2 rounded-md transition-colors
                ${
                  currentStep === 1
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }
              `}
            >
              <ArrowLeft className='h-4 w-4' />
              <span>Previous</span>
            </button>

            {currentStep < 4 ? (
              <button
                type='button'
                onClick={nextStep}
                disabled={!canProceed()}
                className={`
                  flex items-center space-x-2 px-6 py-2 rounded-md transition-colors
                  ${
                    canProceed()
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }
                `}
              >
                <span>Next</span>
                <ArrowRight className='h-4 w-4' />
              </button>
            ) : (
              <button
                type='submit'
                disabled={isPending}
                className={`
                  flex items-center space-x-2 px-6 py-2 rounded-md transition-colors
                  ${
                    isPending
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }
                `}
              >
                {isPending ? (
                  <>
                    <div className='animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full' />
                    <span>Creating...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className='h-4 w-4' />
                    <span>Create Post</span>
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

function SuccessPage({ post }: { post: any }) {
  return (
    <div className='max-w-2xl mx-auto text-center py-12'>
      <CheckCircle className='h-16 w-16 text-green-600 mx-auto mb-6' />
      <h1 className='text-3xl font-bold text-gray-900 mb-4'>Post Created Successfully!</h1>
      <p className='text-lg text-gray-600 mb-8'>
        Your post "{post.title}" has been created and is ready to publish.
      </p>

      <div className='bg-white rounded-lg shadow-sm border p-6 text-left mb-8'>
        <h3 className='font-semibold text-gray-900 mb-4'>Post Details:</h3>
        <div className='space-y-2 text-sm'>
          <p>
            <strong>ID:</strong> {post.id}
          </p>
          <p>
            <strong>Title:</strong> {post.title}
          </p>
          <p>
            <strong>Author:</strong> {post.author}
          </p>
          <p>
            <strong>Category:</strong> {post.category}
          </p>
          <p>
            <strong>Publish Date:</strong> {post.publishDate}
          </p>
          {post.tags.length > 0 && (
            <p>
              <strong>Tags:</strong> {post.tags.join(', ')}
            </p>
          )}
        </div>
      </div>

      <button
        onClick={() => window.location.reload()}
        className='bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors'
      >
        Create Another Post
      </button>
    </div>
  )
}
