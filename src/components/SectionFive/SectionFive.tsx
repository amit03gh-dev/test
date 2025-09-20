"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";

export default function SectionFive() {
  const industries = [
    {
      title: "Logistics",
      img: "https://picsum.photos/id/1011/600/400",
    },
    {
      title: "Agriculture",
      img: "https://picsum.photos/id/1018/600/400",
    },
    {
      title: "Emergency Services",
      img: "https://picsum.photos/id/1025/600/400",
    },
    {
      title: "Smart Waste",
      img: "https://picsum.photos/id/1035/600/400",
    },
    {
      title: "Construction",
      img: "https://picsum.photos/id/1045/600/400",
    },
  ];

  return (
    <section id="industries" className="py-5 bg-white">
      <div
        className="container p-5"
        style={{
          background: "#F4F7FE",
          borderRadius: "20px",
        }}
      >
        {/* Header with text + arrows */}
        <div className="d-flex justify-content-between align-items-start flex-wrap mb-4">
          {/* Left content */}
          <div className="mb-3" style={{ maxWidth: 700 }}>
            <p className="text-primary fw-bold small mb-1">
              OFFERING SERVICES ACROSS
            </p>
            <h2 className="fw-bold display-6 mb-2">15+ Industries</h2>
            <p className="text-muted mb-0">
              We offer advanced GPS tracking technology designed to improve
              visibility and efficiency across multiple domains. Our solutions
              include real-time tracking, route optimization, and asset
              monitoring, enabling businesses to streamline processes, reduce
              costs, and enhance customer satisfaction.
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="d-flex gap-3 mt-3 mt-lg-0">
            <button
              className="btn btn-light rounded-circle shadow nav-prev"
              style={{ width: 48, height: 48 }}
            >
              <i className="bi bi-arrow-left"></i>
            </button>
            <button
              className="btn btn-light rounded-circle shadow nav-next"
              style={{ width: 48, height: 48 }}
            >
              <i className="bi bi-arrow-right"></i>
            </button>
          </div>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={24}
          slidesPerView={3}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          navigation={{
            nextEl: ".nav-next",
            prevEl: ".nav-prev",
          }}
          breakpoints={{
            0: { slidesPerView: 1.2 },
            768: { slidesPerView: 2.2 },
            1200: { slidesPerView: 3.2 },
          }}
        >
          {industries.map((ind, index) => (
            <SwiperSlide key={index}>
              <div
                className="bg-white rounded shadow-sm overflow-hidden h-100"
                style={{ borderRadius: "12px" }}
              >
                <div style={{ position: "relative", width: "100%", height: 200 }}>
                  <Image
                    src={ind.img}
                    alt={ind.title}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className="p-3 text-center fw-semibold">{ind.title}</div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
