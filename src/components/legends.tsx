export default function Legend() {
  return (
    <div className="absolute bottom-6 left-6 bg-[#0b0f19]/85 p-4 rounded-md border border-gray-700 backdrop-blur">
      <h3 className="text-sm font-semibold text-white mb-2">Legend</h3>

      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-orange-400"></span>
          <span className="text-gray-300">AWS</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-blue-400"></span>
          <span className="text-gray-300">GCP</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-purple-400"></span>
          <span className="text-gray-300">Azure</span>
        </div>
      </div>

      <div className="mt-3 space-y-1 text-xs text-gray-400">
        <p>
          <span className="text-green-400">━</span> Latency &lt; 50ms
        </p>
        <p>
          <span className="text-yellow-300">━</span> Latency &lt; 100ms
        </p>
        <p>
          <span className="text-red-400">━</span> Latency &gt; 100ms
        </p>
      </div>
    </div>
  );
}
