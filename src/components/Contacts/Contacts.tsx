"use client";

export default function ContactSection() {
  return (
    <section id="contact" className="py-5">
      <div className="container">
        {/* Header */}
        <div className="row mb-5">
          <div className="col-lg-6">
            <p className="text-primary fw-bold small mb-2">GET IN TOUCH</p>
            <h2 className="fw-bold display-4 mb-3">Connect with us</h2>
            <p className="text-muted">
              For all your GPS tracking inquiries and needs, feel free to
              contact us. Our dedicated team is here to provide support,
              guidance, and personalized solutions.
            </p>
          </div>
        </div>

        {/* Contact Grid */}
        <div className="row g-4">
          {/* Location */}
          <div className="col-md-3">
            <h6 className="fw-semibold d-flex align-items-center mb-2">
              <i className="bi bi-geo-alt me-2"></i> Locations
            </h6>
            <hr className="my-2" />
            <p className="text-muted mb-0">
              3rd Floor, 21 Princep Street <br />
              Kolkata 700072
            </p>
          </div>

          {/* Mail */}
          <div className="col-md-3">
            <h6 className="fw-semibold d-flex align-items-center mb-2">
              <i className="bi bi-envelope me-2"></i> Mail Us
            </h6>
            <hr className="my-2" />
            <p className="text-muted mb-1">info@traxsmart.in</p>
            <p className="text-muted mb-0">info@ventel.in</p>
          </div>

          {/* Phone */}
          <div className="col-md-3">
            <h6 className="fw-semibold d-flex align-items-center mb-2">
              <i className="bi bi-telephone me-2"></i> Call us
            </h6>
            <hr className="my-2" />
            <p className="mb-0">
              <strong>Phone:</strong> 1800 889 5802
            </p>
          </div>

          {/* Careers */}
          <div className="col-md-3">
            <h6 className="fw-semibold d-flex align-items-center mb-2">
              <i className="bi bi-people me-2"></i> Join our team
            </h6>
            <hr className="my-2" />
            <p className="text-muted mb-0">hr@traxsmart.in</p>
          </div>
        </div>
      </div>
    </section>
  );
}
