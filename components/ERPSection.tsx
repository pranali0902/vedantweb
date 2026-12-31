
import React from "react";

const steps = [
  {
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 3 3 8l9 5 9-5-9-5Z" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
      </svg>
    ),
    title: "Cloud & Virtual Servers",
    description:
      "     Tally, Busy & MargERP on Cloud, Backup on Cloud & TS Plus.",
      
  },
  {
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="2.5" y="3" width="9" height="9" rx="2" />
        <rect x="12.5" y="12" width="9" height="9" rx="2" />
        <path d="M11.5 7.5h3a2 2 0 0 1 2 2v2.5" />
      </svg>
    ),
    title: "350+ Custom Add-Ons",
    description:
      "    WhatsApp dispatch, DMS, QR invoices, digital stamp & free TDL.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M9 18h6M10 22h4" />
        <path d="M8.5 14.5a7 7 0 1 1 7 0c-.9.7-1.5 1.7-1.5 2.5h-4c0-.8-.6-1.8-1.5-2.5Z" />
      </svg>
    ),
    title: " Vertical Industry Packs",
    description:
      " Society, Plywood & Hardware, Clearing & Forwarding, and Broker.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M12 2 21 6v6c0 5-3.5 8.5-9 11-5.5-2.5-9-6-9-11V6l9-4Z" />
        <path d="m8.5 12 2.3 2.3 4.7-5" />
      </svg>
    ),
    title: "7-Day Expert Support",
    description:
      "   Dedicated AMC, corporate training, Knowledge-Base & ticket desk.",
  },
];

export default function ERPSection() {
  return (
    <section className="erp-section">
      <div className="erp-container">
        <div className="erp-intro">
          <div className="erp-left">
            <span className="erp-label">
             The Connected Business Ecosystem
            </span>

            <h1>
              We Are Powered by
              <br />
              <span>Vedant Cloud & TDL</span>
            </h1>

            <p>
             The integrated software and cloud layer that keeps modern Indian enterprises synchronized.
            </p>
          </div>

          <div className="erp-right">
            <p>
             At Vedantsoft, we follow a well-defined methodology that enables customers to exploit the benefits of Tally, Zoho, SAP, and Cloud in the most cost-effective manner possible. From automated cloud backups and WhatsApp invoicing to multi-branch data synchronization, every piece works together seamlessly.
            </p>

            <p>
             Our engineering doesn’t sit outside your business. It runs inside your daily accounting, HR, and operational workflows.
            </p>
          </div>
        </div>

        <div className="erp-process">
          <div className="erp-line" />

          {steps.map((step, index) => (
            <div className="erp-step" key={step.title}>
              <div
                className={`erp-icon ${
                  index === 1 ? "active" : ""
                }`}
              >
                {step.icon}
              </div>

              <h2>{step.title}</h2>

              <div className="erp-underline" />

              <p>{step.description}</p>
            </div>
          ))}
        </div>
        <div className="erp-button-wrapper">
  <a
    href="https://vedcrm.vedantsoft.in/authentication/login"
    className="erp-portal-button"
    target="_blank"
    rel="noopener noreferrer"
  >
    Open Client Portal & Support Desk
    <span className="erp-button-arrow">→</span>
  </a>
</div>
      </div>

      <style>{`
        * {
          box-sizing: border-box;
        }


        .erp-section {
          width: 100%;
          background: #0e0916;
          color:  #f5f0fa;
          padding: 44px 4%;
          font-family: Arial, Helvetica, sans-serif;
          overflow: hidden;
          marg
          
        }

        .erp-container {
          max-width: 1400px;
          margin: auto;
           margin-left: 50px;
        }

        .erp-intro {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 9%;
          align-items: start;
        }

        .erp-label {
          display: inline-block;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: .2px;
          background: linear-gradient(
            90deg,
            #00d5ff,
            #a65ce4
          );
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
          margin-bottom: 17px;
        }

        .erp-left h1 {
          font-size: clamp(30px, 3vw, 38px);
          line-height: 1.08;
          font-weight: 800;
          letter-spacing: -1.5px;
          margin: 0 0 27px;
        }

        .erp-left h1 span {
          background: linear-gradient(
            90deg,
            #8e68cb,
            #d32d9d
          );
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
        }

        .erp-left p,
        .erp-right p {
          color: #f6f2fa;
          font-size: 16px;
          line-height: 1.7;
          font-weight: 600;
          margin: 0;
        }

        .erp-right {
          padding-top: 0;
        }

        .erp-right p + p {
          margin-top: 20px;
        }

        .erp-process {
          position: relative;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 25px;
          margin-top: 78px;
          text-align: center;
        }

        .erp-line {
          position: absolute;
          height: 2px;
          left: 12.5%;
          right: 12.5%;
          top: 49px;
          background: linear-gradient(
            90deg,
            #b638d7,
            #06bdf1,
            #b638d7,
            #00d8ee
          );
          z-index: 0;
        }

        .erp-step {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          flex-direction: column;
        }

        .erp-icon {
          width: 98px;
          height: 98px;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          background: radial-gradient(
            circle at 35% 20%,
            #252332,
            #111321 65%
          );
          border: 1px solid #393747;
          box-shadow:
            0 0 0 4px rgba(255,255,255,.025),
            inset 0 2px 8px rgba(255,255,255,.04);
          margin-bottom: 16px;
          transition: .3s ease;
        }

        .erp-icon.active {
          border-color: #087ea7;
          box-shadow:
            0 0 0 5px rgba(0,191,255,.08),
            0 0 20px rgba(0,191,255,.15),
            inset 0 2px 8px rgba(255,255,255,.08);
        }

        .erp-icon svg {
          width: 34px;
          height: 34px;
          fill: none;
          stroke: white;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .erp-step h2 {
          font-size: 23px;
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: -.6px;
          max-width: 230px;
          min-height: 55px;
          margin: 0;
        }

        .erp-underline {
          width: 28px;
          height: 2px;
          margin: 12px 0;
          background: linear-gradient(
            90deg,
            #00d5ff,
            #ed28b4
          );
        }

        .erp-step p {
          max-width: 240px;
          color: #f4eff8;
          font-size: 14px;
          line-height: 1.8;
          font-weight: 500;
          margin: 0;
        }
          .erp-step h2 {
  color: #ffffff;
}

        @media (max-width: 768px) {
          .erp-section {
            padding: 40px 22px;
          }

          .erp-intro {
            grid-template-columns: 1fr;
            gap: 25px;
          }

          .erp-left h1 {
            font-size: 34px;
          }

          .erp-process {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px 15px;
            margin-top: 55px;
          }

          .erp-line {
            display: none;
          }

          .erp-icon {
            width: 85px;
            height: 85px;
          }

          .erp-step h2 {
            font-size: 19px;
          }

        }

        @media (max-width: 420px) {
          .erp-process {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .erp-step h2 {
            min-height: auto;
            
          }

          .erp-step p {
            max-width: 280px;
          }
        }
          .erp-button-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 54px;
  width: 100%;
}

.erp-portal-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 14px 30px;
  min-height: 49px;
  border: 1px solid #f5f0fa;
  border-radius: 50px;
  background: linear-gradient(
    110deg,
    #211b2c,
    #111321
  );
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  text-decoration: none;
  box-shadow:
    0 0 0 3px rgba(255,255,255,0.04),
    inset 0 1px 4px rgba(255,255,255,0.08);
  transition: all 0.3s ease;
}

.erp-portal-button:hover {
  border-color: #00cfff;
  box-shadow:
    0 0 15px rgba(0,191,255,0.2),
    0 0 0 3px rgba(255,255,255,0.05);
  transform: translateY(-2px);
}

.erp-button-arrow {
  font-size: 21px;
  line-height: 1;
  transition: transform 0.3s ease;
}

.erp-portal-button:hover .erp-button-arrow {
  transform: translateX(5px);
}

@media (max-width: 480px) {
  .erp-button-wrapper {
    margin-top: 40px;
  }

  .erp-portal-button {
    font-size: 14px;
    padding: 13px 20px;
  }
}
      `}</style>
    </section>
  );
}
