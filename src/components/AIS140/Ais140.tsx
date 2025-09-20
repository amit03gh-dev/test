// 'use client';

// import Image from 'next/image';
// import { useEffect, useRef, useState } from 'react';

// export default function AIS140() {
//      const [position, setPosition] = useState({ x: 0, y: 0 });
//   const imageRef = useRef<HTMLDivElement>(null);
//   useEffect(() => {
//     const handleMouseMove = (e: MouseEvent) => {
//       if (imageRef.current) {
//         const rect = imageRef.current.getBoundingClientRect();
//         const x = e.clientX - rect.left;
//         const y = e.clientY - rect.top;
//         const moveX = (x - rect.width / 2) / 25;
//         const moveY = (y - rect.height / 2) / 25;
        
//         setPosition({ x: moveX, y: moveY });
//       }
//     };

//     const container = imageRef.current;
//     if (container) {
//       container.addEventListener('mousemove', handleMouseMove);
      
//       return () => {
//         container.removeEventListener('mousemove', handleMouseMove);
//       };
//     }
//   }, []);
//     return (
//         <section className="container py-5" ref={imageRef}>
//             <div className="row align-items-center g-5" >
//                 {/* Left Side: Text */}
//                 <div className="col-lg-6">
//                     <p className="text-primary fw-bold mb-2">OUR FLAGSHIP PRODUCT</p>
//                     <h2 className="fw-bold mb-3">TSINDIA140</h2>
//                     <p className="text-muted text-[#1F2220]">
//                         Introducing TSIndia140, Traxsmart&apos;s flagship AIS140-compliant solution
//                         designed for superior vehicle tracking and fleet management. With IRNSS support,
//                         MFF2 eSIM capability, and adherence to both AIS140 and BIS 16833 standards,
//                         it delivers real-time insights for enhanced safety, reliability, and
//                         operational efficiency in modern transportation.
//                     </p>

//                     {/* Feature List */}
//                     <ul className="list-unstyled mt-4">
//                         {[
//                             'AIS-140 & BIS-16833 compliant',
//                             'IP65 certified',
//                             'IRNSS Ready',
//                             'e-SIM (MFF2) Ready',
//                         ].map((feature, i) => (
//                             <li key={i} className="d-flex align-items-center mb-2">
//                                 <span className="badge bg-light text-success rounded-circle me-2">
//                                     ✓
//                                 </span>
//                                 <span>{feature}</span>
//                             </li>
//                         ))}
//                     </ul>

//                     <button className="btn btn-primary btn-lg px-5 py-3 fw-bold rounded-pill shadow d-flex align-items-center gap-2">
//                         <i className="bi bi-hand-thumbs-up"></i>
//                         Discover more
//                     </button>

//                     <div className="d-flex align-items-center gap-3 mt-2">
//                         {/* Round Icon */}
//                         <div className="bg-white rounded-circle d-flex align-items-center justify-content-center shadow"
//                             style={{ width: "60px", height: "60px" }}>
//                             <i className="bi bi-telephone-fill text-primary fs-4"></i>
//                         </div>

//                         {/* Text + Number */}
//                         <div>
//                             <p className="mb-0 fw-semibold">Have you any question?</p>
//                             <a href="tel:1800123456" className="text-dark fw-bold fs-5 text-decoration-none">
//                                 1800 889 5802
//                             </a>
//                         </div>
//                     </div>





//                 </div>

//                 {/* Right Side: Images */}
//                 <div className="col-lg-6 text-center">
//                     <div className="d-flex flex-column align-items-center position-relative">
//                         <Image
//                             src="https://traxsmart.in/media/ais140.png"
//                             alt="TSINDIA140 Device"
//                             width={250}
//                             height={150}
//                             className="img-fluid rounded shadow-sm mb-3 position-absolute start-0 top-50"
//                             style={{
//                 transform: `translate(${position.x}px, ${position.y}px)`,
//                 transition: 'transform 0.2s ease-out',
//                 zIndex: 10,
                
//               }}
//                         />
//                         <Image
//                             src="https://traxsmart.in/media/ais1402.png"
//                             alt="Happy Customer"
//                             width={450}
//                             height={300}
//                             className="img-fluid rounded shadow-sm"
//                         />
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }





'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

export default function AIS140() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [scrollPosition, setScrollPosition] = useState(0);
  const imageRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (imageRef.current) {
        const rect = imageRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const moveX = (x - rect.width / 2) / 25;
        const moveY = (y - rect.height / 2) / 25;
        
        setPosition({ x: moveX, y: moveY });
      }
    };

    const handleScroll = () => {
      if (sectionRef.current) {
        const sectionRect = sectionRef.current.getBoundingClientRect();
        const scrollPercent = Math.max(0, Math.min(1, 
          (window.innerHeight - sectionRect.top) / (sectionRect.height + window.innerHeight)
        ));
        
        // Calculate vertical movement based on scroll position (-50 to 50px range)
        const scrollY = (scrollPercent - 0.5) * 100;
        setScrollPosition(scrollY);
      }
    };

    const container = imageRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      
      // Add scroll event listener
      window.addEventListener('scroll', handleScroll);
      // Initial calculation
      handleScroll();
      
      return () => {
        container.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('scroll', handleScroll);
      };
    }
  }, []);

  return (
    <section id="ais140" className="container py-5" ref={sectionRef}>
      <div className="row align-items-center g-5">
        {/* Left Side: Text */}
        <div className="col-lg-6">
          <p className="text-primary fw-bold mb-2">OUR FLAGSHIP PRODUCT</p>
          <h2 className="fw-bold mb-3">TSINDIA140</h2>
          <p className="text-muted text-[#1F2220]">
            Introducing TSIndia140, Traxsmart&apos;s flagship AIS140-compliant solution
            designed for superior vehicle tracking and fleet management. With IRNSS support,
            MFF2 eSIM capability, and adherence to both AIS140 and BIS 16833 standards,
            it delivers real-time insights for enhanced safety, reliability, and
            operational efficiency in modern transportation.
          </p>

          {/* Feature List */}
          <ul className="list-unstyled mt-4">
            {[
              'AIS-140 & BIS-16833 compliant',
              'IP65 certified',
              'IRNSS Ready',
              'e-SIM (MFF2) Ready',
            ].map((feature, i) => (
              <li key={i} className="d-flex align-items-center mb-2">
                <span className="badge bg-light text-success rounded-circle me-2">
                  ✓
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <button className="btn btn-primary btn-lg px-5 py-3 fw-bold rounded-pill shadow d-flex align-items-center gap-2">
            <i className="bi bi-hand-thumbs-up"></i>
            Discover more
          </button>

          <div className="d-flex align-items-center gap-3 mt-2">
            {/* Round Icon */}
            <div className="bg-white rounded-circle d-flex align-items-center justify-content-center shadow"
                 style={{ width: "60px", height: "60px" }}>
              <i className="bi bi-telephone-fill text-primary fs-4"></i>
            </div>

            {/* Text + Number */}
            <div>
              <p className="mb-0 fw-semibold">Have you any question?</p>
              <a href="tel:1800123456" className="text-dark fw-bold fs-5 text-decoration-none">
                1800 889 5802
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Images */}
        <div className="col-lg-6 text-center">
          <div className="d-flex flex-column align-items-center position-relative" ref={imageRef}>
            <Image
              src="https://traxsmart.in/media/ais140.png"
              alt="TSINDIA140 Device"
              width={250}
              height={150}
              className="img-fluid rounded shadow-sm mb-3 position-absolute start-0 top-50"
              style={{
                transform: `translate(${position.x}px, calc(${position.y}px + ${scrollPosition}px))`,
                transition: 'transform 0.2s ease-out',
                zIndex: 10,
              }}
            />
            <Image
              src="https://traxsmart.in/media/ais1402.png"
              alt="Happy Customer"
              width={450}
              height={300}
              className="img-fluid rounded shadow-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
}