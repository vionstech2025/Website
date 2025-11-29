import React from "react";
import "../App.css"; 

const FeatureGrid = () => {
  return (
    <section className="container py-4" >
      <div className="row g-4">
        {/* Card 1 */}
        <div className="col-12 col-sm-6 col-lg-3">
          <div
            className="card h-100 shadow-sm"
            style={{ background: "var(--card)", borderColor: "var(--cardborder)" }}
          >
            <div className="card-body">
              <div
                className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
                style={{
                  width: 48,
                  height: 48,
                  background: "var(--primary)",
                  color: "var(--canvas)",
                }}
              >
                {/* Microchip Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M9 9h6v6H9zM4 9h1m14 0h1M4 15h1m14 0h1M9 4v1m6-1v1M9 19v1m6-1v1M7 7h10v10H7z" />
                </svg>
              </div>
              <h5 className="card-title mb-2" style={{ color: "var(--secondarytext)" }}>
                Product Engineering
              </h5>
              <p className="card-text" style={{ color: "var(--secondarytext)" }}>
                From microcontrollers to sensors and rapid prototypes.
              </p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-12 col-sm-6 col-lg-3">
          <div
            className="card h-100 shadow-sm"
            style={{ background: "var(--card)", borderColor: "var(--cardborder)" }}
          >
            <div className="card-body">
              <div
                className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
                style={{
                  width: 48,
                  height: 48,
                  background: "var(--secondary)",
                  color: "var(--canvas)",
                }}
              >
                {/* Factory Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 21h18M3 10l6-3v4h6V7l6 3v11H3z" />
                </svg>
              </div>
              <h5 className="card-title mb-2" style={{ color: "var(--secondarytext)" }}>
                Manufacturing
              </h5>
              <p className="card-text" style={{ color: "var(--secondarytext)" }}>
                Smart energy devices, IoT gateways, smart sensors, Smart Facility Monitoring System.
              </p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-12 col-sm-6 col-lg-3">
          <div
            className="card h-100 shadow-sm"
            style={{ background: "var(--card)", borderColor: "var(--cardborder)" }}
          >
            <div className="card-body">
              <div
                className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
                style={{
                  width: 48,
                  height: 48,
                  background: "var(--accent)",
                  color: "var(--canvas)",
                }}
              >
                {/* Cog Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M11.983 13.983A2 2 0 1113.984 12a2 2 0 01-2.001 1.983zM19.428 15.428a8 8 0 01-14.856 0M4.572 8.572a8 8 0 0114.856 0" />
                </svg>
              </div>
              <h5 className="card-title mb-2" style={{ color: "var(--secondarytext)" }}>
                Components Supply
              </h5>
              <p className="card-text" style={{ color: "var(--secondarytext)" }}>
                IR filters, sensors, solenoids, MOSFETs &amp; more.
              </p>
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="col-12 col-sm-6 col-lg-3">
          <div
            className="card h-100 shadow-sm"
            style={{ background: "var(--card)", borderColor: "var(--cardborder)" }}
          >
            <div className="card-body">
              <div
                className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
                style={{
                  width: 48,
                  height: 48,
                  background: "var(--chip)",
                  color: "var(--chiptext)",
                }}
              >
                {/* Lightbulb Icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 2a7 7 0 00-7 7c0 3.866 3.134 7 7 7v4h2v-4a7 7 0 000-14z" />
                </svg>
              </div>
              <h5 className="card-title mb-2" style={{ color: "var(--secondarytext)" }}>
                Innovation &amp; R&amp;D
              </h5>
              <p className="card-text" style={{ color: "var(--secondarytext)" }}>
                Compliance, testing, and sustainable designs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
