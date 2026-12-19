window.MEOU_LEGAL.en.apps["meou-scan"] = {
  id: "meou-scan",
  name: "MeoU Scan",
  summary: "Document and image scanning application",
  effectiveDate: "April 1, 2026",
  version: "1.0",

  docs: {
    terms: {
      title: "MeoU Scan Terms of Use",
      lead: "These Terms govern your installation and use of MeoU Scan, a document and image scanning application developed and published by MeoU Studio.",
      notice: "MeoU Scan is licensed, not sold. By installing or using MeoU Scan, you agree to these Terms together with the [[#meou-scan/privacy|MeoU Scan Privacy Policy]] and [[#meou-scan/disclaimer|MeoU Scan Disclaimer]].",
      sections: [
        {
          id: "license",
          title: "1. License Grant",
          blocks: [
            {
              type: "p",
              text: "Subject to your compliance with these Terms, MeoU Studio grants you a limited, non-exclusive, non-transferable, non-sublicensable, and revocable license to install and use MeoU Scan on devices you own or lawfully control for lawful document scanning, digitization, formatting, and text extraction (OCR) where provided."
            },
            {
              type: "p",
              text: "All rights not expressly granted are reserved by MeoU Studio. You must hold legal capacity to accept these Terms or have consent from a parent or legal guardian."
            }
          ]
        },
        {
          id: "authorized-documents",
          title: "2. Authorized Documents and User Responsibilities",
          blocks: [
            {
              type: "list",
              ordered: false,
              items: [
                { lead: "Permission to scan:", text: "You must own or possess lawful authority to scan, digitize, store, or extract text from every physical document, identification record, contract, receipt, or image you capture." },
                { lead: "Verification of output:", text: "Automated edge detection, perspective correction, enhancement, and OCR can misread characters, numbers, dates, signatures, or tables. Always compare digital output against the original document before official, legal, tax, or financial use." },
                { lead: "Retaining originals:", text: "Do not discard or destroy original physical records solely on the basis of a scan created with MeoU Scan." }
              ]
            }
          ]
        },
        {
          id: "restrictions",
          title: "3. Prohibited Conduct",
          blocks: [
            {
              type: "list",
              ordered: false,
              items: [
                "Reverse engineer, decompile, disassemble, or attempt to extract source code from MeoU Scan, except where strictly permitted by mandatory law.",
                "Redistribute, mirror, resell, rent, repackage, or publish unofficial or tampered installers of MeoU Scan.",
                "Bypass license controls, feature limits, or technical protections.",
                "Use MeoU Scan to infringe privacy or intellectual property rights, capture confidential records unlawfully, or alter official documents fraudulently."
              ]
            }
          ]
        },
        {
          id: "billing-updates",
          title: "4. Purchases, Updates, and Termination",
          blocks: [
            {
              type: "p",
              text: "If MeoU Scan or optional features are purchased through a third-party app store (such as Apple App Store, Google Play, or Microsoft Store), billing, renewals, cancellations, taxes, and refunds are governed by that platform's terms alongside mandatory consumer laws."
            },
            {
              type: "p",
              text: "MeoU Studio may release bug fixes, security updates, or modifications, or discontinue features with reasonable notice where practicable. You may stop using MeoU Scan at any time by uninstalling it. MeoU Studio may revoke your license immediately upon material breach."
            }
          ]
        },
        {
          id: "law",
          title: "5. Indemnification, Governing Law, and Disputes",
          blocks: [
            {
              type: "p",
              text: "To the extent permitted by law, you agree to indemnify MeoU Studio against third-party claims arising from documents you scan unlawfully or your breach of these Terms."
            },
            {
              type: "p",
              text: "These Terms are governed by the laws of the Socialist Republic of Vietnam. Disputes shall first be negotiated in good faith for 30 calendar days via [[mailto:legal@meoustudio.com|legal@meoustudio.com]] before being submitted to the competent courts in Vietnam."
            }
          ]
        }
      ]
    },

    privacy: {
      title: "MeoU Scan Privacy Policy",
      lead: "How MeoU Scan handles device permissions, scanned documents, and technical data. Published by MeoU Studio.",
      notice: "MeoU Scan is designed around data minimization. MeoU Studio does not sell scanned documents or personal data to third parties.",
      sections: [
        {
          id: "permissions",
          title: "1. Permissions and Scanned Files",
          blocks: [
            {
              type: "table",
              headers: ["Data / Permission", "Purpose and Handling"],
              rows: [
                ["Camera", "Used solely to capture physical pages or images when you initiate a scan."],
                ["Photos / Files", "Used solely to import existing images or documents you select, and to save or export finished scans."],
                ["Scanned documents & OCR text", "Stored locally on your device by default. Files are not transmitted to MeoU Studio servers unless you explicitly use an export, share, or optional cloud feature."]
              ]
            }
          ]
        },
        {
          id: "support-diagnostics",
          title: "2. Support and Diagnostics",
          blocks: [
            {
              type: "p",
              text: "If you email [[mailto:legal@meoustudio.com|legal@meoustudio.com]] or a support channel, we process your contact details and any attachments solely to resolve your request. Where crash diagnostics are provided by your operating system or app store, only minimal version and error metadata is used to improve stability."
            }
          ]
        },
        {
          id: "payments",
          title: "3. Third-Party Stores and Sharing",
          blocks: [
            {
              type: "p",
              text: "Paid purchases are processed directly by the applicable app store or payment processor; MeoU Studio does not receive full payment card numbers. Scanned data is shared externally only when you explicitly initiate an export or share action, or where disclosure is lawfully compelled."
            }
          ]
        },
        {
          id: "retention-rights",
          title: "4. Retention, Security, and Your Rights",
          blocks: [
            {
              type: "p",
              text: "Local scans remain under your control until you delete them or uninstall MeoU Scan. Support correspondence is retained only as long as necessary to address your inquiry and comply with legal obligations. You may request access to, correction of, or deletion of personal data held by MeoU Studio via [[mailto:legal@meoustudio.com|legal@meoustudio.com]]; we respond within 30 calendar days."
            },
            {
              type: "p",
              text: "MeoU Scan is not intentionally directed to children below the applicable age of digital consent without parental approval."
            }
          ]
        }
      ]
    },

    copyright: {
      title: "MeoU Scan Copyright & IP Notice",
      lead: "Ownership of the MeoU Scan application, user ownership of scanned files, third-party licenses, and infringement reporting.",
      notice: "© 2026 MeoU Studio. All rights reserved. MeoU Scan software, interface design, and branding belong exclusively to MeoU Studio.",
      sections: [
        {
          id: "app-ownership",
          title: "1. Application Ownership",
          blocks: [
            {
              type: "p",
              text: "All source code, compiled binaries, scanning pipelines, UI assets, icons, and documentation for **MeoU Scan** are owned by MeoU Studio (or its licensors) and protected under applicable copyright laws and international treaties."
            }
          ]
        },
        {
          id: "user-docs",
          title: "2. Ownership of Your Scanned Documents",
          blocks: [
            {
              type: "p",
              text: "You retain full ownership of the documents, images, and extracted text you scan with MeoU Scan. MeoU Studio claims no copyright or ownership interest in your scanned files."
            }
          ]
        },
        {
          id: "oss",
          title: "3. Third-Party and Open-Source Components",
          blocks: [
            {
              type: "p",
              text: "MeoU Scan may incorporate third-party or open-source libraries governed by their respective licenses. Attributions and license texts are available in the application's *About / Licenses* screen or accompanying release documentation."
            }
          ]
        },
        {
          id: "reporting",
          title: "4. Infringement Notices",
          blocks: [
            {
              type: "p",
              text: "If you believe any component of MeoU Scan infringes your intellectual property rights, email [[mailto:legal@meoustudio.com|legal@meoustudio.com]] with your contact details, proof of ownership, exact MeoU Scan version and location, and a good-faith statement of unauthorized use."
            }
          ]
        }
      ]
    },

    disclaimer: {
      title: "MeoU Scan Disclaimer & Limitation of Liability",
      lead: "Operational accuracy limits, warranty exclusions, and liability caps specifically applicable to MeoU Scan.",
      notice: "MeoU Scan is provided \"AS IS\" and \"AS AVAILABLE\" without warranties of any kind. Always verify scanned images and OCR text against the physical original.",
      sections: [
        {
          id: "ocr-risk",
          title: "1. Scanning and OCR Accuracy Limits",
          blocks: [
            {
              type: "p",
              text: "Optical character recognition (OCR), glare removal, cropping, and image enhancement are automated approximations. They may misread numerals, decimal points, diacritics, dates, signatures, handwriting, barcodes, or low-contrast print. MeoU Scan is not a certified archival, forensic, or notarization tool."
            }
          ]
        },
        {
          id: "backups",
          title: "2. Data Loss and Backup Responsibility",
          blocks: [
            {
              type: "p",
              text: "You remain solely responsible for backing up important scans and retaining original documents. Device failure, app removal, operating system updates, or accidental deletion can permanently destroy locally stored files."
            }
          ]
        },
        {
          id: "warranties-liability",
          title: "3. Warranty Exclusion and Liability Cap",
          blocks: [
            {
              type: "p",
              text: "To the maximum extent permitted by law, MeoU Studio disclaims all implied warranties (including merchantability, fitness for a particular purpose, and error-free operation) and shall not be liable for indirect, incidental, consequential, or punitive damages, including rejected filings, accounting errors, or lost records."
            },
            {
              type: "p",
              text: "Total cumulative liability relating to MeoU Scan shall not exceed the fees you actually paid directly to MeoU Studio for MeoU Scan during the 12 months preceding the claim (or the statutory minimum for free versions). Nothing here excludes liability for fraud, willful misconduct, or non-waivable consumer rights."
            }
          ]
        },
        {
          id: "high-risk",
          title: "4. High-Risk Exclusion",
          blocks: [
            {
              type: "p",
              text: "Do not rely on unverified MeoU Scan output in medical dosing, emergency response, legal deadlines, aviation, or other safety-critical contexts where a transcription error could cause injury, loss of liberty, or severe financial damage."
            }
          ]
        }
      ]
    }
  }
};
