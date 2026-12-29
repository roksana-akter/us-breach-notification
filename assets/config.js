/* Standalone configuration for project 13 */
const APP_CONFIG = {
  "id": 13,
  "slug": "us-breach-notification-reference-explorer",
  "title": "U.S. Breach Notification Reference Explorer",
  "kind": "register",
  "level": "Medium",
  "summary": "Searchable sample risk register with scoring, remediation filtering, import, and CSV export.",
  "terms": [
    "State jurisdiction",
    "Incident classification",
    "Personal information",
    "Notification timing",
    "Regulator obligations",
    "Consumer notices",
    "Legal review",
    "Source verification"
  ],
  "audience": "Small business owners, security teams, risk analysts, and MBA cybersecurity students",
  "records": [
    {
      "id": "SAMPLE-13-01",
      "name": "State jurisdiction",
      "likelihood": 4,
      "impact": 5,
      "exposure": 4,
      "cost": 1350,
      "benefit": 3800,
      "status": "Open",
      "owner": "Operations",
      "confidence": 0.42
    },
    {
      "id": "SAMPLE-13-02",
      "name": "Incident classification",
      "likelihood": 3,
      "impact": 4,
      "exposure": 3,
      "cost": 650,
      "benefit": 1400,
      "status": "In progress",
      "owner": "IT",
      "confidence": 0.92
    },
    {
      "id": "SAMPLE-13-03",
      "name": "Personal information",
      "likelihood": 5,
      "impact": 2,
      "exposure": 4,
      "cost": 2100,
      "benefit": 3200,
      "status": "Review",
      "owner": "Leadership",
      "confidence": 0.77
    },
    {
      "id": "SAMPLE-13-04",
      "name": "Notification timing",
      "likelihood": 2,
      "impact": 3,
      "exposure": 5,
      "cost": 400,
      "benefit": 2300,
      "status": "Closed",
      "owner": "Risk",
      "confidence": 0.35
    },
    {
      "id": "SAMPLE-13-05",
      "name": "Regulator obligations",
      "likelihood": 4,
      "impact": 3,
      "exposure": 4,
      "cost": 850,
      "benefit": 2600,
      "status": "Open",
      "owner": "Operations",
      "confidence": 0.65
    },
    {
      "id": "SAMPLE-13-06",
      "name": "Consumer notices",
      "likelihood": 3,
      "impact": 4,
      "exposure": 3,
      "cost": 1200,
      "benefit": 1700,
      "status": "In progress",
      "owner": "IT",
      "confidence": 0.72
    },
    {
      "id": "SAMPLE-13-07",
      "name": "Legal review",
      "likelihood": 5,
      "impact": 4,
      "exposure": 4,
      "cost": 2000,
      "benefit": 5500,
      "status": "Review",
      "owner": "Leadership",
      "confidence": 0.81
    },
    {
      "id": "SAMPLE-13-08",
      "name": "Source verification",
      "likelihood": 2,
      "impact": 5,
      "exposure": 5,
      "cost": 450,
      "benefit": 4700,
      "status": "Closed",
      "owner": "Risk",
      "confidence": 0.55
    }
  ],
  "sources": [
    {
      "name": "NIST Cybersecurity Framework 2.0",
      "url": "https://www.nist.gov/cyberframework"
    },
    {
      "name": "CISA Cybersecurity Resources for Small Businesses",
      "url": "https://www.cisa.gov/audiences/small-and-medium-businesses"
    }
  ]
};
if (typeof window !== "undefined") window.APP_CONFIG = APP_CONFIG;
if (typeof module !== "undefined" && module.exports) module.exports = APP_CONFIG;
