// 'use client';

// import Image from 'next/image';
// import Link from 'next/link';

// export default function Navbar() {
//   return (
//     <nav className="navbar navbar-expand-lg fixed-top shadow-sm bg-light">
//       <div className="container py-2">
//         {/* Logo */}
//         <Link href="/" className="navbar-brand d-flex align-items-center">
//           <Image
//             src="https://traxsmart.in/media/tx_logo.png"
//             alt="TraxSmart Logo"
//             width={200}
//             height={60}
//             priority
//             className="img-fluid"
//           />
//         </Link>

//         {/* Toggler for mobile */}
//         <button
//           className="navbar-toggler border-0"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarNav"
//           aria-controls="navbarNav"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         {/* Menu Items */}
//         <div className="collapse navbar-collapse" id="navbarNav">
//           <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-3">
//             <li className="nav-item">
//               <Link href="/" className="nav-link fs-5 fw-semibold link-dark link-primary-hover">Home</Link>
//             </li>
//             <li className="nav-item">
//               <Link href="/ais140" className="nav-link fs-5 fw-semibold link-dark link-primary-hover">AIS140</Link>
//             </li>
//             <li className="nav-item">
//               <Link href="/services" className="nav-link fs-5 fw-semibold link-dark link-primary-hover">Services</Link>
//             </li>
//             <li className="nav-item">
//               <Link href="/industries" className="nav-link fs-5 fw-semibold link-dark link-primary-hover">Industries</Link>
//             </li>
//             <li className="nav-item">
//               <Link href="/contact" className="nav-link fs-5 fw-semibold link-dark link-primary-hover">Contact</Link>
//             </li>

//             <li className="nav-item dropdown">
//               <a
//                 className="nav-link fs-5 fw-semibold link-dark link-primary-hover d-flex align-items-center gap-1"
//                 href="#"
//                 id="partnersDropdown"
//                 role="button"
//                 data-bs-toggle="dropdown"
//                 aria-expanded="false"
//               >
//                 Partners
//                 <i className="fa-solid fa-angle-down ms-1"></i>
//               </a>
//               <ul className="dropdown-menu p-0" aria-labelledby="partnersDropdown">
//                 <li>
//                   <Link href="https://vaspinfotech.com/" className="dropdown-item"
//                     target="_blank"
//                     rel="noopener noreferrer">
//                     <i className="fa-solid fa-building me-2"></i>
//                     Vasp Infotech
//                   </Link>
//                 </li>
//                 <li>
//                   <Link href="https://www.ventel.in/" className="dropdown-item"
//                     target="_blank"
//                     rel="noopener noreferrer">
//                     <i className="fa-solid fa-cloud me-2"></i>
//                     Ventel
//                   </Link>
//                 </li>
//               </ul>
//             </li>

//             <li className="nav-item dropdown">
//               <a
//                 className="nav-link fs-5 fw-semibold link-dark link-primary-hover d-flex align-items-center gap-1"
//                 href="#"
//                 id="productsDropdown"
//                 role="button"
//                 data-bs-toggle="dropdown"
//                 aria-expanded="false"
//               >
//                 Products
//                 <i className="fa-solid fa-angle-down ms-1"></i>
//               </a>
//               <ul className="dropdown-menu p-0" aria-labelledby="productsDropdown">
//                 <li>
//                   <Link href="/products/2g-gps" className="dropdown-item">
//                     <i className="fa-solid fa-location-arrow me-2"></i>
//                     2G GPS Trackers
//                   </Link>
//                 </li>
//                 <li>
//                   <Link href="/products/4g-gps" className="dropdown-item">
//                     <i className="fa-solid fa-satellite-dish me-2"></i>
//                     4G GPS Trackers
//                   </Link>
//                 </li>
//               </ul>
//             </li>


//           </ul>

//           {/* Right Button */}
//           <div className="ms-lg-3">
//             <Link
//               href="/contact"
//               className="btn btn-primary rounded-pill px-4 fw-semibold shadow-sm"
//             >
//               Send
//             </Link>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }


'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Function to handle smooth scrolling to sections
  const scrollToSection = (sectionId:string) => {
    setIsOpen(false); // Close mobile menu after click
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm">
      <div className="container py-3">
        {/* Logo */}
        <Link href="/" className="navbar-brand me-4">
          <Image
            src="https://traxsmart.in/media/tx_logo.png"
            alt="TraxSmart Logo"
            width={200}
            height={60}
            priority
            className="img-fluid"
          />
        </Link>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Items */}
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-3">
            <li className="nav-item">
              <button 
                onClick={() => scrollToSection('home')}
                className="nav-link fs-5 text-dark border-0 bg-transparent fw-semibold"
                onMouseOver={(e) => e.currentTarget.classList.add('text-primary')} 
                onMouseOut={(e) => e.currentTarget.classList.remove('text-primary')}
              >
                Home
              </button>
            </li>
            <li className="nav-item">
              <button 
                onClick={() => scrollToSection('ais140')}
                className="nav-link fs-5 text-dark border-0 bg-transparent fw-semibold"
                onMouseOver={(e) => e.currentTarget.classList.add('text-primary')} 
                onMouseOut={(e) => e.currentTarget.classList.remove('text-primary')}
              >
                AIS140
              </button>
            </li>
            <li className="nav-item">
              <button 
                onClick={() => scrollToSection('services')}
                className="nav-link fs-5 text-dark border-0 bg-transparent fw-semibold"
                onMouseOver={(e) => e.currentTarget.classList.add('text-primary')} 
                onMouseOut={(e) => e.currentTarget.classList.remove('text-primary')}
              >
                Services
              </button>
            </li>
            <li className="nav-item">
              <button 
                onClick={() => scrollToSection('industries')}
                className="nav-link fs-5 text-dark border-0 bg-transparent fw-semibold"
                onMouseOver={(e) => e.currentTarget.classList.add('text-primary')} 
                onMouseOut={(e) => e.currentTarget.classList.remove('text-primary')}
              >
                Industries
              </button>
            </li>
            <li className="nav-item">
              <button 
                onClick={() => scrollToSection('contact')}
                className="nav-link fs-5 text-dark border-0 bg-transparent fw-semibold"
                onMouseOver={(e) => e.currentTarget.classList.add('text-primary')} 
                onMouseOut={(e) => e.currentTarget.classList.remove('text-primary')}
              >
                Contact
              </button>
            </li>

            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle fs-5 text-dark fw-semibold"
                href="#"
                id="partnersDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                onMouseOver={(e) => e.currentTarget.classList.add('text-primary')}
                onMouseOut={(e) => e.currentTarget.classList.remove('text-primary')}
              >
                Partners
              </a>
              <ul className="dropdown-menu p-0" aria-labelledby="partnersDropdown">
                <li>
                  <Link href="https://vaspinfotech.com/" className="dropdown-item" target="_blank" rel="noopener noreferrer">
                    <i className="fas fa-building me-2"></i>
                    Vasp Infotech
                  </Link>
                </li>
                <li>
                  <Link href="https://www.ventel.in/" className="dropdown-item" target="_blank" rel="noopener noreferrer">
                    <i className="fas fa-cloud me-2"></i>
                    Ventel
                  </Link>
                </li>
              </ul>
            </li>

            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle fs-5 text-dark fw-semibold"
                href="#"
                id="productsDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                onMouseOver={(e) => e.currentTarget.classList.add('text-primary')}
                onMouseOut={(e) => e.currentTarget.classList.remove('text-primary')}
              >
                Products
              </a>
              <ul className="dropdown-menu p-0" aria-labelledby="productsDropdown">
                <li>
                  <Link href="/products/2g-gps" className="dropdown-item">
                    <i className="fas fa-location-arrow me-2"></i>
                    2G GPS Trackers
                  </Link>
                </li>
                <li>
                  <Link href="/products/4g-gps" className="dropdown-item">
                    <i className="fas fa-satellite-dish me-2"></i>
                    4G GPS Trackers
                  </Link>
                </li>
              </ul>
            </li>
          </ul>

          {/* Right Button with Call Icon - Bootstrap Only */}
          <div className="d-flex align-items-center">
            {/* <div className="me-3">
              <span className="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-circle p-2">
                <i className="bi bi-telephone-inbound"></i>
              </span>
            </div> */}
            <Link
              href="/contact"
              className="btn btn-primary fw-semibold d-flex align-items-center rounded-pill px-4"
            >
              <i className="fas fa-envelope me-2"></i>
              <span>Send</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}