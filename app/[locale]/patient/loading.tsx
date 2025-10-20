export default function Loading() {
  return (
    <>
      <div className="absolute bottom-0 left-0 right-0 top-0 flex h-screen w-full items-center justify-center">
        <div className="relative z-10 flex h-[60px] w-[200px] items-center justify-center">
          {/* Circles */}
          <div className="absolute left-[15%] h-5 w-5 animate-bounce-custom rounded-full bg-mintGreen" />
          <div className="animation-delay-200 absolute left-[45%] h-5 w-5 animate-bounce-custom rounded-full bg-mintGreen" />
          <div className="animation-delay-300 absolute right-[15%] h-5 w-5 animate-bounce-custom rounded-full bg-mintGreen" />

          {/* Shadows */}
          <div className="absolute left-[15%] top-[62px] h-1 w-5 animate-shadow-custom rounded-full bg-black/90 blur-sm" />
          <div className="animation-delay-200 absolute left-[45%] top-[62px] h-1 w-5 animate-shadow-custom rounded-full bg-black/90 blur-sm" />
          <div className="animation-delay-300 absolute right-[15%] top-[62px] h-1 w-5 animate-shadow-custom rounded-full bg-black/90 blur-sm" />
        </div>
      </div>
    </>
  );
}
