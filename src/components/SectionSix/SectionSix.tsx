"use client";

import { useState } from "react";
import Image from "next/image";

// Define a type for our feature keys
type FeatureKey = "AIS140 VLTD" | "m2m eSIM Solutions" | "Software Solutions" | "Custom Manufacturing";

export default function SectionSix() {
  // Define images and descriptions for each feature with proper typing
  const features: Record<FeatureKey, { image: string; description: string }> = {
    "AIS140 VLTD": {
      image: "https://traxsmart.in/media/ais140stack/1.png",
      description: "Certified AIS140 vehicle tracking devices with advanced GPS technology for real-time monitoring and compliance."
    },
    "m2m eSIM Solutions": {
      image: "https://traxsmart.in/media/ais140stack/2.jpg",
      description: "Seamless connectivity solutions with embedded SIM technology for reliable machine-to-machine communication."
    },
    "Software Solutions": {
      image: "https://traxsmart.in/media/ais140stack/software.png",
      description: "Comprehensive software platforms for fleet management, analytics, and operational efficiency."
    },
    "Custom Manufacturing": {
      image: "https://traxsmart.in/media/ais140stack/4.jpg",
      description: "Tailored hardware solutions designed to meet your specific requirements and use cases."
    }
  };

  // Keep track of selected feature with proper typing
  const [selectedFeature, setSelectedFeature] = useState<FeatureKey>("AIS140 VLTD");

  // Get all feature keys with proper typing
  const featureKeys: FeatureKey[] = Object.keys(features) as FeatureKey[];

  return (
    <section id="services"
      className="py-5 d-flex align-items-center container"
      style={{ minHeight: "100vh" }}
    >
      <div className="w-100">
        <div className="row align-items-center justify-content-between">
          {/* Left content */}
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="mb-4">
              <span className="badge bg-primary bg-opacity-10 text-primary fs-6 px-3 py-2 mb-2">
                AN ONE-STOP SOLUTION FOR ALL YOUR AIS140 NEEDS.
              </span>
              <h1 className="fw-bold display-5 mt-3 mb-3">
                Grow your <span className="text-primary">AIS140</span> business with us
              </h1>
              <p className="text-muted mb-4 fs-5" style={{ maxWidth: "600px" }}>
                Elevate your business with Traxsmart&apos;s AIS140 Stack, the all-in-one
                solution for AIS140-compliant vehicle tracking devices, eSIM
                technology, and expert software and hardware support, empowering you
                to thrive in the passenger commercial vehicle market!
              </p>

            </div>

            {/* Features List */}
            <div className="row g-3">
              {featureKeys.map((feature) => (
                <div key={feature} className="col-12">
                  <div
                    onClick={() => setSelectedFeature(feature)}
                    className={`card border-hover cursor-pointer h-100 ${selectedFeature === feature
                        ? "border-primary bg-primary text-white"
                        : "border-light"
                      }`}
                    style={{
                      transition: "all 0.3s ease",
                      borderWidth: selectedFeature === feature ? "2px" : "1px"
                    }}
                  >
                    <div className="card-body py-3">
                      <div className="d-flex align-items-center">
                        <div className={`rounded-circle p-3 me-3 ${selectedFeature === feature
                            ? "bg-white text-primary"
                            : "bg-light"
                          }`}>
                          <i
                            className={`bi fs-4 ${feature === "AIS140 VLTD"
                                ? "bi-geo-alt"
                                : feature === "m2m eSIM Solutions"
                                  ? "bi-wifi"
                                  : feature === "Software Solutions"
                                    ? "bi-code-slash"
                                    : "bi-gear-fill"
                              }`}
                          ></i>
                        </div>
                        <div>
                          <h5 className="card-title mb-1">{feature}</h5>
                          <p className="card-text small mb-0">
                            {features[feature].description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right content - Full Image Only */}
          <div className="col-lg-6">
            <div className="h-100 d-flex align-items-center justify-content-center">
              <div className="position-relative w-100" style={{ maxWidth: "500px", height: "400px" }}>
                <Image
                  src={features[selectedFeature].image}
                  alt={selectedFeature}
                  fill
                  //   className="img-fluid rounded shadow"
                  className="img-fluid rounded"
                  style={{
                    objectFit: "contain",
                  }}
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}