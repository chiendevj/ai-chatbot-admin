export default function ConversationItemSkeleton() {
  return (
    <div className="w-full p-2 rounded-xl bg-white flex items-start mb-3 animate-pulse">
      {/* Avatar */}
      <div className="h-12 w-14 rounded-full mr-3 relative bg-gray-200"></div>

      {/* Content */}
      <div className="w-full">
        <div className="flex items-center justify-between">
          {/* Name */}
          <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
          {/* Time */}
          <div className="h-3 w-12 bg-gray-200 rounded mb-2"></div>
        </div>

        <div className="flex items-center justify-between">
          {/* Last message */}
          <div className="h-3 w-40 bg-gray-200 rounded"></div>
          {/* Badge */}
          <div className="h-4 w-4 rounded-full bg-gray-300 ml-auto"></div>
        </div>
      </div>
    </div>
  );
}
