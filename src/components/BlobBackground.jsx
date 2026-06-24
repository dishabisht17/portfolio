export default function BlobBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-bgbase">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-violet/30 rounded-full blur-[120px] animate-blob" />
      <div className="absolute top-[20%] right-[-10%] w-[460px] h-[460px] bg-cyanlit/25 rounded-full blur-[120px] animate-blob-slow" />
      <div className="absolute bottom-[-10%] left-[20%] w-[480px] h-[480px] bg-fuchsia/25 rounded-full blur-[120px] animate-blob" />
      <div className="absolute bottom-[10%] right-[15%] w-[360px] h-[360px] bg-bluelit/20 rounded-full blur-[110px] animate-blob-slow" />
      {/* faint grid overlay for texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
    </div>
  )
}
