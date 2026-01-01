export default function Connector() {
  return (
    <div className="relative flex flex-col items-center my-2">
      {/* Vertical line */}
      <div className="w-0.5 h-8 bg-gray-400"></div>
      {/* Arrow point */}
      <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-400"></div>
    </div>
  )
}
