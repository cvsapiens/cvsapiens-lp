import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "CV Sapiens — Paste the job. Get your resume tailored to it. 22 ATS-tested templates and free PDF download.";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const MATCH_ROWS = [
  { label: "Customer onboarding", status: "Found", found: true },
  { label: "Account management", status: "Synonym", found: true },
  { label: "HubSpot CRM", status: "Found", found: true },
  { label: "Renewals & upsells", status: "Add term", found: false },
];

export default async function OpenGraphImage() {
  const fontsDir = join(process.cwd(), "app", "fonts");
  const [zillaSemiBold, sansMedium, sansSemiBold] = await Promise.all([
    readFile(join(fontsDir, "zilla-slab-600.ttf")),
    readFile(join(fontsDir, "google-sans-flex-500.ttf")),
    readFile(join(fontsDir, "google-sans-flex-600.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#fbf8f5",
          color: "#1e1e1e",
          padding: "54px 64px",
          fontFamily: "Google Sans Flex",
          position: "relative",
        }}
      >
        {/* Top bar: brand mark + domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "999px",
                backgroundColor: "#ffffff",
                border: "2px solid #1e1e1e",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
                <g transform="translate(3 10.3) scale(0.904)">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M28.2156 0.308746C25.5062 0.760962 21.7642 2.1302 19.3927 3.53656C16.9517 4.98423 13.6125 7.97868 12.2697 9.9244L11.3821 11.21L8.85265 11.1933C4.95215 11.1678 2.67544 12.5693 0.760392 16.1757C-0.27059 18.1172 -0.249695 22.3621 0.801862 24.5396C2.12668 27.2829 5.97092 30.2167 8.9851 30.7845C10.2675 31.0259 10.2205 30.9749 13.5588 35.7685C14.6071 37.2737 16.843 39.8992 18.5276 41.6034C23.2854 46.4158 27.5839 48.2883 33.133 47.9645C36.2529 47.7825 38.7781 46.9197 41.6062 45.0698C45.2508 42.6854 49.5856 37.8372 52.3793 33.021C53.4887 31.1089 53.544 31.0663 55.4375 30.6738C57.6647 30.2119 60.7429 28.3065 62.0574 26.576C63.6227 24.5157 64.1538 22.9034 64.1615 20.1911C64.1698 17.187 63.7339 16.0053 61.8623 13.9585C60.0009 11.9231 58.471 11.2601 55.6159 11.2514L53.3325 11.2443L50.1508 8.06712C46.6087 4.52976 43.8115 2.69248 40.0576 1.43751C35.8234 0.0221138 32.0734 -0.335203 28.2156 0.308746ZM27.3875 10.0458C28.287 10.5041 29.7073 11.4037 30.5438 12.0448L32.0644 13.21L33.71 12.0231C36.5776 9.95442 38.3104 9.31337 41.0221 9.31789C43.9993 9.32274 45.5996 9.98896 47.6011 12.057C49.2928 13.8042 50.027 15.8571 50.0164 18.8077C50.0048 21.9842 48.3756 24.7162 45.346 26.638C44.5599 27.1367 43.9163 27.6609 43.916 27.8029C43.9157 27.9446 44.1603 28.5256 44.46 29.0941C45.3151 30.7157 45.2325 34.5775 44.3021 36.4735C42.7195 39.6994 39.4221 42.434 35.618 43.6754C32.8629 44.5747 29.181 44.279 26.4758 42.9414C22.3159 40.8843 19.4525 37.3876 18.9616 33.7657C18.8063 32.6195 18.9397 31.6618 19.4984 29.9168L20.2423 27.5941L19.4608 27.0851C17.7493 25.9708 15.9361 24.018 15.1585 22.4515C14.0259 20.1695 14.004 16.6483 15.1077 14.3107C17.3346 9.59516 22.7875 7.70141 27.3875 10.0458ZM9.25772 14.6422C9.35095 14.7355 9.21593 15.7161 8.95778 16.8209C8.62312 18.2518 8.52764 20.0601 8.62569 23.1065C8.72921 26.3217 8.6662 27.3833 8.37269 27.3833C8.15826 27.3833 7.27902 26.9111 6.41906 26.3343C3.75432 24.5461 2.4054 20.8405 3.43059 18.1243C4.13495 16.2574 6.41295 14.4753 8.09718 14.4734C8.64241 14.4727 9.16481 14.5486 9.25772 14.6422ZM58.7082 15.5211C60.6657 16.8568 61.6292 19.7002 60.9644 22.1791C60.423 24.1978 57.3008 27.3833 55.8635 27.3833C55.685 27.3833 55.6301 25.7178 55.7278 23.2679C55.8548 20.0901 55.7731 18.6869 55.369 17.1089C55.0813 15.9849 54.8457 15.0047 54.8457 14.9301C54.8457 14.8559 55.4751 14.7948 56.2447 14.7948C57.1661 14.7948 58.0074 15.0427 58.7082 15.5211ZM21.6655 16.8487C20.3198 17.8755 20.368 20.5168 21.7459 21.2573C22.6987 21.7692 24.4977 21.6201 25.3069 20.9622C26.3697 20.0981 26.3697 17.8839 25.3069 17.0198C24.4396 16.3145 22.4862 16.2228 21.6655 16.8487ZM28.1967 24.9215C27.7164 25.5025 28.0157 26.2268 28.9415 26.7242C30.5782 27.6038 31.6301 26.5096 30.4107 25.1952C29.6555 24.3815 28.7371 24.2678 28.1967 24.9215ZM23.6622 33.032C22.6955 34.2018 25.1449 35.1927 30.5174 35.8053C33.2526 36.1171 34.2549 36.0962 36.632 35.6769C39.8033 35.1175 41.0606 34.3848 40.2483 33.5694C39.8413 33.1605 39.4398 33.153 37.3331 33.5149C34.3919 34.02 28.7406 33.7815 26.3948 33.0536C24.3945 32.4329 24.1589 32.431 23.6622 33.032Z"
                    fill="#1E1E1E"
                  />
                  <path
                    d="M39.0842 21.2573C37.7063 20.5168 37.6581 17.8755 39.0038 16.8487C39.8245 16.2228 41.7779 16.3145 42.6452 17.0198C43.708 17.8839 43.708 20.0981 42.6452 20.9622C41.836 21.6201 40.037 21.7692 39.0842 21.2573Z"
                    fill="#1E1E1E"
                  />
                  <path
                    d="M33.9546 24.9656C34.7177 24.2438 35.501 24.1867 35.9042 24.8234C36.3577 25.5397 35.9624 26.3744 34.9514 26.8356C33.3186 27.5801 32.6054 26.2414 33.9546 24.9656Z"
                    fill="#1E1E1E"
                  />
                </g>
              </svg>
            </div>
            <span
              style={{
                fontFamily: "Zilla Slab",
                fontWeight: 600,
                fontSize: "34px",
                letterSpacing: "-0.02em",
                color: "#1e1e1e",
              }}
            >
              cv sapiens
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "999px",
              border: "1.5px solid #d8cfc6",
              backgroundColor: "#ffffff",
              fontSize: "20px",
              fontWeight: 600,
              color: "#463f3a",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "#c44100",
              }}
            />
            <span>cvsapiens.com</span>
          </div>
        </div>

        {/* Center: headline + editorial job-match document card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "48px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              maxWidth: "635px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "Zilla Slab",
                fontWeight: 600,
                fontSize: "62px",
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                color: "#1e1e1e",
              }}
            >
              <span>Paste the job.</span>
              <span>Get your resume</span>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <span
                  style={{
                    backgroundColor: "#ffd9c2",
                    padding: "2px 14px 6px",
                    borderRadius: "8px",
                    color: "#1e1e1e",
                  }}
                >
                  tailored
                </span>
                <span>to it.</span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                fontSize: "24px",
                lineHeight: 1.4,
                fontWeight: 500,
                color: "#463f3a",
              }}
            >
              22 ATS-tested templates · Free PDF download
            </div>
          </div>

          {/* Right editorial document card */}
          <div
            style={{
              width: "390px",
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#ffffff",
              border: "2px solid #1e1e1e",
              borderRadius: "10px",
              padding: "26px 28px",
              boxShadow: "10px 12px 0px #e7e0d9",
              position: "relative",
            }}
          >
            {/* Pushpin accent */}
            <div
              style={{
                position: "absolute",
                top: "-11px",
                left: "184px",
                width: "22px",
                height: "22px",
                borderRadius: "999px",
                backgroundColor: "#e46846",
                border: "2px solid #1e1e1e",
              }}
            />

            <div
              style={{
                display: "flex",
                fontSize: "15px",
                fontWeight: 600,
                color: "#6b645e",
                marginBottom: "8px",
              }}
            >
              Job match
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "10px",
                marginBottom: "18px",
              }}
            >
              <span
                style={{
                  fontSize: "40px",
                  fontWeight: 600,
                  lineHeight: 1,
                  color: "#1e1e1e",
                }}
              >
                5
              </span>
              <span style={{ fontSize: "18px", color: "#463f3a", fontWeight: 500 }}>
                of 6 required shown
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {MATCH_ROWS.map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingTop: "10px",
                    borderTop: "1px solid #e7e0d9",
                    fontSize: "16px",
                  }}
                >
                  <span style={{ color: "#1e1e1e", fontWeight: 500 }}>{row.label}</span>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "14px",
                      fontWeight: 600,
                      color: row.found ? "#0f766e" : "#b45309",
                    }}
                  >
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "999px",
                        backgroundColor: row.found ? "#0f766e" : "#b45309",
                      }}
                    />
                    <span>{row.status}</span>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                gap: "8px",
                marginTop: "18px",
                paddingTop: "14px",
                borderTop: "1px solid #e7e0d9",
              }}
            >
              {["PDF", "DOCX", "TXT"].map((format) => (
                <div
                  key={format}
                  style={{
                    display: "flex",
                    padding: "4px 12px",
                    borderRadius: "6px",
                    border: "1px solid #d8cfc6",
                    backgroundColor: "#fbf8f5",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#463f3a",
                  }}
                >
                  {format}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom trust strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "20px",
            borderTop: "1.5px solid #e7e0d9",
            fontSize: "19px",
            fontWeight: 600,
            color: "#463f3a",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "999px",
                  backgroundColor: "#0f766e",
                }}
              />
              <span>No account needed to build</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "999px",
                  backgroundColor: "#c44100",
                }}
              />
              <span>EN · PT-BR · ES</span>
            </div>
          </div>

          <span style={{ color: "#c44100", fontWeight: 600 }}>
            Start free →
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Zilla Slab",
          data: zillaSemiBold,
          weight: 600,
          style: "normal",
        },
        {
          name: "Google Sans Flex",
          data: sansMedium,
          weight: 500,
          style: "normal",
        },
        {
          name: "Google Sans Flex",
          data: sansSemiBold,
          weight: 600,
          style: "normal",
        },
      ],
    },
  );
}
