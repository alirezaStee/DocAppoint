// import { useState, useEffect, useRef, Children } from "react";

// interface AddBalanceModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   children: React.ReactNode;
// }

// const SWIPE_THRESHOLD = 100;

// export default function Modal({
//   isOpen,
//   onClose,
//   children,
// }: AddBalanceModalProps) {
//   const [touchStartY, setTouchStartY] = useState(0);
//   const [dragOffset, setDragOffset] = useState(0);
//   const [isDragging, setIsDragging] = useState(false);
//   const [isMounted, setIsMounted] = useState(false);
//   const [animateIn, setAnimateIn] = useState(false);

//   const modalRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     if (isOpen) {
//       setIsMounted(true);
//       setAnimateIn(false);
//       setTimeout(() => {
//         if (modalRef.current) {
//           void modalRef.current.offsetHeight;
//         }
//         setAnimateIn(true);
//       }, 50);
//     } else {
//       setAnimateIn(false);
//       const timer = setTimeout(() => setIsMounted(false), 300);
//       return () => clearTimeout(timer);
//     }
//   }, [isOpen]);

//   const handleTouchStart = (e: React.TouchEvent) => {
//     setTouchStartY(e.touches[0].clientY);
//     setIsDragging(true);
//   };

//   const handleTouchMove = (e: React.TouchEvent) => {
//     if (!isDragging) return;
//     const currentY = e.touches[0].clientY;
//     const delta = currentY - touchStartY;
//     if (delta > 0) {
//       setDragOffset(delta);
//     }
//   };

//   const handleTouchEnd = () => {
//     setIsDragging(false);
//     if (dragOffset > SWIPE_THRESHOLD) {
//       onClose();
//     }
//     setDragOffset(0);
//   };
//   if (!isMounted) return null;
//   return (
//     <div
//       className="fixed inset-0 z-[99999999] bg-gray-900/30 "
//       onClick={onClose}
//     >
//       <div
//         ref={modalRef}
//         className={`absolute overflow-hidden bottom-0 w-full max-w-md transform rounded-t-[40px] bg-white transition-transform duration-300
//           ${isDragging ? "" : "sm:left-1/2 sm:-translate-x-1/2"}
//           ${animateIn ? "translate-y-0" : "translate-y-full"}`}
//         style={isDragging ? { transform: `translateY(${dragOffset}px)` } : {}}
//         onTouchStart={handleTouchStart}
//         onTouchMove={handleTouchMove}
//         onTouchEnd={handleTouchEnd}
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-gray-300 mb-2" />
//         {children}
//       </div>
//     </div>
//   );
// }

import { useState, useEffect, useRef, Children } from "react";

interface AddBalanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
}

const SWIPE_THRESHOLD = 50;
const LG_BREAKPOINT = 1024; // آستانه اندازه lg در Tailwind

export default function Modal({
  isOpen,
  onClose,
  children,
  maxWidth = "max-w-md",
}: AddBalanceModalProps) {
  const [touchStartY, setTouchStartY] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const [isLgScreen, setIsLgScreen] = useState(false);

  // بررسی اندازه صفحه برای تشخیص حالت lg
  useEffect(() => {
    const checkScreenSize = () => {
      setIsLgScreen(window.innerWidth >= LG_BREAKPOINT);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
      setIsMounted(true);
      setAnimateIn(false);
      setTimeout(() => {
        if (modalRef.current) {
          void modalRef.current.offsetHeight;
        }
        setAnimateIn(true);
      }, 50);
    } else {
      document.body.classList.remove("overflow-hidden");
      setAnimateIn(false);
      const timer = setTimeout(() => setIsMounted(false), 300);
      return () => {clearTimeout(timer)  
         document.body.classList.remove("overflow-hidden");};
    }
  }, [isOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isLgScreen) return; // غیرفعال در حالت lg
    setTouchStartY(e.touches[0].clientY);
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isLgScreen || !isDragging) return; // غیرفعال در حالت lg
    const currentY = e.touches[0].clientY;
    const delta = currentY - touchStartY;
    if (delta > 0) {
      setDragOffset(delta);
    }
  };

  const handleTouchEnd = () => {
    if (isLgScreen) return; // غیرفعال در حالت lg
    setIsDragging(false);
    if (dragOffset > SWIPE_THRESHOLD) {
      onClose();
    }
    setDragOffset(0);
  };

  if (!isMounted) return null;

  return (
    <div
      className="fixed inset-0 z-[99999999] bg-gray-900/30 "
      onClick={onClose}
    >
      <div className="flex  w-full justify-center ">
        {" "}
        <div
          ref={modalRef}
          className={`absolute  bottom-0 w-full max-h-screen ${maxWidth} overflow-y-auto  transform rounded-t-[40px] bg-white transition-transform duration-300 

          ${animateIn ? "translate-y-0" : "translate-y-full"}
          /* تغییرات برای حالت lg */
          lg:fixed
          lg:bottom-auto lg:left-1/2
          lg:top-1/2 lg:max-h-[85vh]
          lg:-translate-x-1/2
          lg:-translate-y-1/2
          lg:overflow-y-auto
          lg:rounded-[20px]
          lg:shadow-xl
          ${
            animateIn
              ? "lg:scale-100 lg:opacity-100"
              : "lg:scale-95 lg:opacity-0"
          }
          lg:transition-all lg:duration-300`}
          style={isDragging ? { transform: `translateY(${dragOffset}px)` } : {}}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onClick={(e) => e.stopPropagation()}
        >
          {/* مخفی کردن نوار کشیدنی در حالت lg */}
          <div
            className={`mx-auto mb-2 mt-3 h-1.5 w-12 rounded-full bg-gray-300 ${
              isLgScreen ? "hidden" : "block"
            }`}
          />
          {children}
        </div>
      </div>
    </div>
  );
}
