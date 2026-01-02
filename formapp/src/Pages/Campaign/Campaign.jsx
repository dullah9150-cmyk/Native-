import React from "react";
import { Button } from "antd";
import "bootstrap/dist/css/bootstrap.min.css";

import img1 from "../../Assets/img1.jpg";
import img2 from "../../Assets/img2.jpg";
import img3 from "../../Assets/img3.jpg";

function Campaign() {
  return (
    <div>

      <section className="text-center bg-light">
        <div className="container py-5">
          <h1 className="display-5 fw-bold mb-3" style={{ color: "#2E6143" }}>
            Celebrating Indigenous Heritage Through Brand Partnerships
          </h1>
          <p className="lead mb-4">
            Join us in celebrating and preserving India's rich cultural heritage
            through purposeful brand storytelling.
          </p>
          <Button
            size="large"
            type="primary"
            style={{
              backgroundColor: "#2E6143",
              borderColor: "#2E6143",
            }}
          >
            Explore Your Campaign
          </Button>
        </div>
      </section>

    {/* IMAGES ROW */}
<div className="container my-5">
  <div className="row g-4 text-center">

    <div className="col-12 col-md-4">
      <img
        src={img1}
        alt="Image 1"
        className="img-fluid rounded"
        style={{ width: "100%", height: "200px", objectFit: "cover" }}
      />
    </div>

    <div className="col-12 col-md-4">
      <img
        src={img2}
        alt="Image 2"
        className="img-fluid rounded"
        style={{ width: "100%", height: "200px", objectFit: "cover" }}
      />
    </div>

    <div className="col-12 col-md-4">
      <img
        src={img3}
        alt="Image 3"
        className="img-fluid rounded"
        style={{ width: "100%", height: "200px", objectFit: "cover" }}
      />
    </div>

  </div>
</div>

      {/* STATS SECTION */}
      <div
  className="w-100 py-5"
  style={{
    backgroundColor: "#1C3B2A",
    color: "white",
  }}
>
  <div className="container" style={{ maxWidth: "800px" }}>
    <div className="row text-center gy-4">

      {/* ITEM 1 */}
      <div className="col-6 col-md-3">
        <div className="fs-2 mb-2">👥</div>
        <h4 className="fw-bold mb-1">300+</h4>
        <p className="mb-0">Brand partnerships</p>
      </div>

      {/* ITEM 2 */}
      <div className="col-6 col-md-3">
        <div className="fs-2 mb-2">📄</div>
        <h4 className="fw-bold mb-1">20000+</h4>
        <p className="mb-0">Brand stories</p>
      </div>

      {/* ITEM 3 */}
      <div className="col-6 col-md-3">
        <div className="fs-2 mb-2">⭐</div>
        <h4 className="fw-bold mb-1">300M</h4>
        <p className="mb-0">Monthly social media reach</p>
      </div>

      {/* ITEM 4 */}
      <div className="col-6 col-md-3">
        <div className="fs-2 mb-2">👁️</div>
        <h4 className="fw-bold mb-1">3B+</h4>
        <p className="mb-0">Yearly video views</p>
      </div>

    </div>
  </div>
</div>
    </div>
  );
}

export default Campaign;
