'use client';

import Image from "next/image";

export default function IoTSection() {
  return (
    <section className="py-5">
      {/* narrower container */}
      <div className="container-lg" style={{ maxWidth: "1140px" }}>
        {/* Row 1: Single column that contains description + image */}
        <div className="row">
          <div className="col-12">
            <div className="d-flex flex-column flex-lg-row align-items-center gap-4">
              {/* Text block */}
              <div className="flex-grow-1">
                <p className="text-primary fw-bold small mb-2">
                  — INTELLIGENT. SECURE. FLEXIBLE.
                </p>
                <h2 className="fw-bold display-6 mb-3">
                  Ventel - m2m IoT connectivity services
                </h2>
                <p className="text-muted mb-0">
                  Ventel eSIM-enabled M2M connectivity solution revolutionizes IoT
                  services for businesses by optimizing asset control and
                  management. With remote management features and expedited
                  services, our solution prioritizes M2M connectivity and
                  security-by-design for safeguarding customer data.
                </p>
              </div>

              {/* Image block */}
              <div className="flex-shrink-0">
                <Image
                  src="https://traxsmart.in/media/e-sim-blue.png"
                  alt="IoT eSIM"
                  width={360}
                  height={360}
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Features */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4 text-center">
              <div className="col">
                <div className="px-3">
                  <div
                    className="d-inline-flex align-items-center justify-content-center bg-white rounded-circle shadow-sm mb-3 mx-auto"
                    style={{ width: 72, height: 72 }}
                  >
                    <i className="bi bi-arrows-fullscreen text-primary fs-3"></i>
                  </div>
                  <h6 className="fw-semibold">Space-Saving Design</h6>
                  <p className="small text-muted">
                    Sleek and modern, offering more features in a compact form.
                  </p>
                </div>
              </div>

              <div className="col">
                <div className="px-3">
                  <div
                    className="d-inline-flex align-items-center justify-content-center bg-white rounded-circle shadow-sm mb-3 mx-auto"
                    style={{ width: 72, height: 72 }}
                  >
                    <i className="bi bi-shield-check text-primary fs-3"></i>
                  </div>
                  <h6 className="fw-semibold">Enhanced Security</h6>
                  <p className="small text-muted">
                    State-of-the-art security features keep your data safe.
                  </p>
                </div>
              </div>

              <div className="col">
                <div className="px-3">
                  <div
                    className="d-inline-flex align-items-center justify-content-center bg-white rounded-circle shadow-sm mb-3 mx-auto"
                    style={{ width: 72, height: 72 }}
                  >
                    <i className="bi bi-cloud text-primary fs-3"></i>
                  </div>
                  <h6 className="fw-semibold">Remote Provisioning</h6>
                  <p className="small text-muted">
                    Switch carriers & plans remotely — no physical SIM hassle.
                  </p>
                </div>
              </div>

              <div className="col">
                <div className="px-3">
                  <div
                    className="d-inline-flex align-items-center justify-content-center bg-white rounded-circle shadow-sm mb-3 mx-auto"
                    style={{ width: 72, height: 72 }}
                  >
                    <i className="bi bi-award text-primary fs-3"></i>
                  </div>
                  <h6 className="fw-semibold">AIS140 Compliant</h6>
                  <p className="small text-muted">
                    DoT certified M2M eSIMs, suitable for connected vehicle apps.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
