export default function Loading() {
  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <div className='animate-pulse'>
          <div className='h-8 bg-gray-200 rounded w-1/2 mb-4'></div>
          <div className='h-4 bg-gray-200 rounded w-3/4 mb-4'></div>
          <div className='h-6 bg-gray-200 rounded w-1/3 mb-8'></div>
        </div>
      </div>

      {/* Code Example Skeleton */}
      <div className='bg-gray-800 rounded-lg p-6 mb-8'>
        <div className='animate-pulse'>
          <div className='h-6 bg-gray-700 rounded w-1/3 mb-4'></div>
          <div className='space-y-2'>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className='h-4 bg-gray-700 rounded w-full'></div>
            ))}
          </div>
        </div>
      </div>

      {/* Content Grid Skeleton */}
      <div className='grid md:grid-cols-2 gap-6 mb-8'>
        {/* Posts Skeleton */}
        <div className='bg-white rounded-lg shadow-sm border p-6'>
          <div className='animate-pulse'>
            <div className='flex items-center space-x-2 mb-4'>
              <div className='w-5 h-5 bg-gray-200 rounded'></div>
              <div className='h-6 bg-gray-200 rounded w-1/4'></div>
              <div className='h-5 bg-gray-200 rounded-full w-12'></div>
            </div>
            <div className='space-y-3'>
              {[1, 2, 3].map((i) => (
                <div key={i} className='border-l-4 border-gray-200 pl-3 py-2'>
                  <div className='h-4 bg-gray-200 rounded w-3/4 mb-1'></div>
                  <div className='h-3 bg-gray-200 rounded w-1/2'></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Users Skeleton */}
        <div className='bg-white rounded-lg shadow-sm border p-6'>
          <div className='animate-pulse'>
            <div className='flex items-center space-x-2 mb-4'>
              <div className='w-5 h-5 bg-gray-200 rounded'></div>
              <div className='h-6 bg-gray-200 rounded w-1/4'></div>
              <div className='h-5 bg-gray-200 rounded-full w-12'></div>
            </div>
            <div className='space-y-3'>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className='flex items-center space-x-3 p-2 bg-gray-50 rounded-md'>
                  <div className='w-8 h-8 bg-gray-200 rounded-full'></div>
                  <div className='flex-1'>
                    <div className='h-4 bg-gray-200 rounded w-2/3 mb-1'></div>
                    <div className='h-3 bg-gray-200 rounded w-1/2'></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* How it Works Skeleton */}
      <div className='bg-white rounded-lg shadow-sm border p-6 mb-6'>
        <div className='animate-pulse'>
          <div className='h-6 bg-gray-200 rounded w-1/3 mb-4'></div>
          <div className='space-y-4'>
            {[1, 2, 3].map((i) => (
              <div key={i} className='flex items-start space-x-4 p-3 bg-gray-50 rounded-md'>
                <div className='w-8 h-8 bg-gray-200 rounded-full flex-shrink-0'></div>
                <div className='flex-1'>
                  <div className='h-4 bg-gray-200 rounded w-1/4 mb-2'></div>
                  <div className='h-3 bg-gray-200 rounded w-full'></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Grid Skeleton */}
      <div className='grid md:grid-cols-2 gap-6 mb-6'>
        <div className='bg-gray-50 border border-gray-200 rounded-lg p-6'>
          <div className='animate-pulse'>
            <div className='h-6 bg-gray-200 rounded w-1/4 mb-3'></div>
            <div className='space-y-2'>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className='h-4 bg-gray-200 rounded w-full'></div>
              ))}
            </div>
          </div>
        </div>

        <div className='bg-gray-50 border border-gray-200 rounded-lg p-6'>
          <div className='animate-pulse'>
            <div className='h-6 bg-gray-200 rounded w-1/3 mb-3'></div>
            <div className='space-y-2'>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className='h-4 bg-gray-200 rounded w-full'></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Loading indicator */}
      <div className='text-center py-8'>
        <div className='inline-flex items-center space-x-2 text-gray-500'>
          <div className='animate-spin h-5 w-5 border-2 border-gray-300 border-t-blue-600 rounded-full'></div>
          <span>Loading page content...</span>
        </div>
      </div>
    </div>
  )
}
