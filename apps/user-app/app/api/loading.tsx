export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg">
        {/* Logo/Header shimmer */}
        <div className="flex justify-center mb-8">
          <div className="h-12 w-32 bg-gray-200 rounded-lg animate-pulse" />
        </div>

        {/* Title shimmer */}
        <div className="h-8 w-48 bg-gray-200 rounded-md mx-auto mb-2 animate-pulse" />
        
        {/* Subtitle shimmer */}
        <div className="h-4 w-64 bg-gray-200 rounded-md mx-auto mb-8 animate-pulse" />

        {/* Input fields shimmer */}
        <div className="space-y-4 mb-6">
          {/* Email/Username field */}
          <div>
            <div className="h-4 w-20 bg-gray-200 rounded mb-2 animate-pulse" />
            <div className="h-12 w-full bg-gray-200 rounded-lg animate-pulse" />
          </div>

          {/* Password field */}
          <div>
            <div className="h-4 w-20 bg-gray-200 rounded mb-2 animate-pulse" />
            <div className="h-12 w-full bg-gray-200 rounded-lg animate-pulse" />
          </div>
        </div>

        {/* Forgot password shimmer */}
        <div className="flex justify-end mb-6">
          <div className="h-4 w-28 bg-gray-200 rounded animate-pulse" />
        </div>

        {/* Submit button shimmer */}
        <div className="h-12 w-full bg-gray-300 rounded-lg mb-6 animate-pulse" />

        {/* Divider shimmer */}
        <div className="flex items-center gap-4 mb-6">
          <div className="h-px flex-1 bg-gray-200" />
          <div className="h-4 w-8 bg-gray-200 rounded animate-pulse" />
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Social login buttons shimmer */}
        <div className="flex gap-4 mb-6">
          <div className="h-12 flex-1 bg-gray-200 rounded-lg animate-pulse" />
          <div className="h-12 flex-1 bg-gray-200 rounded-lg animate-pulse" />
        </div>

        {/* Sign up link shimmer */}
        <div className="flex justify-center gap-2">
          <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 w-16 bg-gray-300 rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
}
