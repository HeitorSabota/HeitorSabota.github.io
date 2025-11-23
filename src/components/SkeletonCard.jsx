export default function SkeletonCard(){
  return (
    <div className="bg-white rounded-lg p-4 animate-pulse">
      <div className="skeleton w-full h-36 rounded mb-3"></div>
      <div className="skeleton h-4 w-3/4 rounded mb-2"></div>
      <div className="skeleton h-3 w-1/2 rounded"></div>
    </div>
  )
}
