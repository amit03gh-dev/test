"use client";

import { useState } from "react";
import Image from "next/image";

export default function HeroSection() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="py-5">
      <div className="container">
        <div className="row align-items-stretch">
          {/* Left: Large image with Play Button */}
          <div
            className="col-lg-6 position-relative pe-lg-4 mb-4 mb-lg-0"
            style={{ minHeight: "90vh" }}
          >
            <div style={{ position: "relative", width: "100%", height: "100%" }}>
              <Image
                src="https://manufacturing-today.com/wp-content/uploads/sites/4/2024/05/Electronics-Manufacturing-article-image-800x445.png"
                alt="Electronics Manufacturing"
                fill
                priority
                sizes="(max-width: 992px) 100vw, 50vw"
                style={{ objectFit: "cover", borderRadius: 12 }}
                className="shadow"
              />
            </div>

            {/* Play button with glow/wave */}
            <button
              onClick={() => setShowVideo(true)}
              className="btn btn-light rounded-circle position-absolute shadow-lg d-flex align-items-center justify-content-center play-btn-glow"
              style={{
                width: 96,
                height: 96,
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 3,
              }}
              aria-label="Play demo"
            >
              
              <i className="bi bi-play-fill text-primary" style={{ fontSize: 36 }} />
            </button>
          </div>

          {/* Right: Content */}
          <div className="col-lg-6 d-flex align-items-center">
            <div>
              <p className="text-primary fw-bold small mb-2">
                — ELECTRONICS MANUFACTURING SERVICES
              </p>
              <h1 className="fw-bold display-5 mb-3">
                Innovating Tomorrow&apos;s Technology Today
              </h1>
              <p className="text-muted mb-4">
                TraxSmart specializes in cutting-edge electronics manufacturing
                services, delivering quality and efficiency to power your vision.
              </p>

              <ul className="list-unstyled mb-4">
                <li className="d-flex align-items-center mb-2">
                  <i className="bi bi-check-circle-fill text-primary me-2"></i>
                  <span className="fw-semibold">State-of-the-Art Facilities</span>
                </li>
                <li className="d-flex align-items-center mb-2">
                  <i className="bi bi-check-circle-fill text-primary me-2"></i>
                  <span className="fw-semibold">End-to-End Solutions</span>
                </li>
                <li className="d-flex align-items-center">
                  <i className="bi bi-check-circle-fill text-primary me-2"></i>
                  <span className="fw-semibold">Commitment to Quality</span>
                </li>
              </ul>

              <div className="d-flex flex-wrap align-items-center gap-3">
                <button className="btn btn-primary btn-lg d-flex align-items-center gap-2 px-4 rounded-pill shadow">
                  <i className="bi bi-hand-thumbs-up"></i> Discover more
                </button>

                <div className="d-flex align-items-center gap-2">
                  <div
                    className="d-flex align-items-center justify-content-center bg-white rounded-circle shadow-sm"
                    style={{ width: 56, height: 56 }}
                  >
                    <i className="bi bi-telephone text-primary fs-4"></i>
                  </div>
                  <div>
                    <small className="text-muted">Have any question?</small>
                    <div className="fw-bold fs-5">1800 889 5802</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideo && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75 d-flex align-items-center justify-content-center"
          style={{ zIndex: 1050 }}
          onClick={() => setShowVideo(false)}
        >
          <div
            className="ratio ratio-16x9"
            style={{ maxWidth: "1000px", width: "90%" }}
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Demo Video"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* 🔹 Extra CSS for wave/glow effect */}
      <style jsx>{`
        .play-btn-glow {
          position: relative;
        }
        .play-btn-glow::before,
        .play-btn-glow::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: rgba(0, 123, 255, 0.4);
          z-index: -1;
          animation: pulse 2s infinite;
        }
        .play-btn-glow::after {
          animation-delay: 1s;
        }
        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          100% {
            transform: scale(2.2);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
