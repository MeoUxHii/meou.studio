window.MEOU_LEGAL.en.apps["meou-magic"] = {
  id: "meou-magic",
  name: "MeoU Magic",
  summary: "Utility and media processing application",
  effectiveDate: "April 1, 2026",
  version: "1.0",

  docs: {
    terms: {
      title: "MeoU Magic Terms of Use",
      lead: "These Terms govern your installation and use of MeoU Magic, a utility and media-processing application developed and published by MeoU Studio.",
      notice: "MeoU Magic is licensed, not sold. By installing or using MeoU Magic, you agree to these Terms alongside the [[#meou-magic/privacy|MeoU Magic Privacy Policy]] and [[#meou-magic/disclaimer|MeoU Magic Disclaimer]].",
      sections: [
        {
          id: "license",
          title: "1. License Grant",
          blocks: [
            {
              type: "p",
              text: "Subject to these Terms, MeoU Studio grants you a limited, non-exclusive, non-transferable, non-sublicensable, and revocable license to install and use MeoU Magic on devices you own or lawfully control for lawful utility, editing, conversion, and workflow tasks."
            },
            {
              type: "p",
              text: "All rights not expressly granted are reserved by MeoU Studio. You must have legal capacity to accept these Terms or have consent from a parent or legal guardian."
            }
          ]
        },
        {
          id: "content-rules",
          title: "2. Input Files and Lawful Processing",
          blocks: [
            {
              type: "list",
              ordered: false,
              items: [
                { lead: "Rights to inputs:", text: "You must own or hold valid rights to every image, document, media file, or asset you import into or transform with MeoU Magic." },
                { lead: "Batch and overwrite actions:", text: "Automated enhancements, conversions, or exports can alter quality, file structure, or metadata. Preserve unmodified backups of source files before running destructive or bulk operations." },
                { lead: "No deceptive or illegal use:", text: "Do not use MeoU Magic to forge official documents, impersonate individuals deceptively, remove copyright-management metadata unlawfully, or produce illegal material." }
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
                "Reverse engineer, decompile, disassemble, or extract source code from proprietary portions of MeoU Magic, except where strictly permitted by mandatory law.",
                "Redistribute, mirror, resell, lease, repackage, or distribute unauthorized or cracked builds of MeoU Magic.",
                "Bypass license verification, usage limits, or technical safeguards.",
                "Remove or alter copyright, trademark, or open-source license notices included in MeoU Magic."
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
              text: "Purchases and subscriptions distributed through third-party stores or payment processors are subject to those platforms' billing, renewal, cancellation, tax, and refund terms as well as mandatory consumer protection laws."
            },
            {
              type: "p",
              text: "MeoU Studio may issue updates, change features, or discontinue MeoU Magic with reasonable notice where practicable. You may terminate use at any time by uninstalling the application; MeoU Studio may revoke your license upon material breach."
            }
          ]
        },
        {
          id: "law",
          title: "5. Indemnification, Governing Law, and Disputes",
          blocks: [
            {
              type: "p",
              text: "To the extent permitted by law, you agree to indemnify MeoU Studio against third-party claims arising from assets you process unlawfully or your breach of these Terms."
            },
            {
              type: "p",
              text: "These Terms are governed by the laws of the Socialist Republic of Vietnam. Disputes shall first be negotiated in good faith for 30 calendar days via [[mailto:legal@meoustudio.com|legal@meoustudio.com]], and otherwise resolved by competent courts in Vietnam."
            }
          ]
        }
      ]
    },

    privacy: {
      title: "MeoU Magic Privacy Policy",
      lead: "How MeoU Magic handles selected files, media assets, and diagnostic information. Published by MeoU Studio.",
      notice: "MeoU Magic processes only what you direct it to handle. MeoU Studio does not sell your files or personal data.",
      sections: [
        {
          id: "file-handling",
          title: "1. Files and Media Handling",
          blocks: [
            {
              type: "table",
              headers: ["Data Category", "Handling"],
              rows: [
                ["Selected files & media", "Accessed strictly to perform the transformation, conversion, or utility action you trigger. Processed locally on your device by default unless an optional external or cloud feature is explicitly enabled."],
                ["Temporary cache files", "Intermediate working files may be created on your device during processing and cleared automatically or when you remove cache/uninstall the app."],
                ["Preferences & presets", "Saved locally on your device to retain your workflow settings."]
              ]
            }
          ]
        },
        {
          id: "support-diagnostics",
          title: "2. Support, Diagnostics, and Optional Services",
          blocks: [
            {
              type: "p",
              text: "Correspondence sent to [[mailto:legal@meoustudio.com|legal@meoustudio.com]] or support channels is used strictly to assist you. Where optional cloud-backed or third-party integrations are used, you will be notified before files leave your device; do not submit confidential third-party data without verifying the applicable provider's privacy terms."
            },
            {
              type: "p",
              text: "Crash reports supplied via operating system or app store tooling contain minimal version and error context used only to fix defects."
            }
          ]
        },
        {
          id: "retention-rights",
          title: "3. Payments, Retention, and Your Rights",
          blocks: [
            {
              type: "p",
              text: "Payment transactions are processed directly by the relevant store or billing partner; MeoU Studio does not collect full card numbers. Local files remain under your control. You may request access to, correction of, or deletion of personal data held by MeoU Studio via [[mailto:legal@meoustudio.com|legal@meoustudio.com]] (30-day response timeframe)."
            }
          ]
        }
      ]
    },

    copyright: {
      title: "MeoU Magic Copyright & IP Notice",
      lead: "Intellectual property rights covering MeoU Magic, user-owned outputs, open-source attributions, and infringement reporting.",
      notice: "© 2026 MeoU Studio. All rights reserved. MeoU Magic code, assets, and branding are owned by MeoU Studio.",
      sections: [
        {
          id: "app-ownership",
          title: "1. Application Ownership",
          blocks: [
            {
              type: "p",
              text: "The software code, processing routines, binaries, visual interface, presets, name, and documentation of **MeoU Magic** are proprietary property of MeoU Studio (or its licensors), protected by copyright and intellectual property laws."
            }
          ]
        },
        {
          id: "user-outputs",
          title: "2. Your Files and Processed Outputs",
          blocks: [
            {
              type: "p",
              text: "As between you and MeoU Studio, you retain ownership of the original files you import and any outputs produced from them. Processing third-party copyrighted material does not grant you new rights to that material."
            }
          ]
        },
        {
          id: "oss",
          title: "3. Open-Source and Third-Party Notices",
          blocks: [
            {
              type: "p",
              text: "Third-party libraries and open-source components included in MeoU Magic remain governed by their respective licenses, listed in *About / Licenses* or release documentation."
            }
          ]
        },
        {
          id: "reporting",
          title: "4. Infringement Notices",
          blocks: [
            {
              type: "p",
              text: "Report alleged intellectual property infringement in MeoU Magic to [[mailto:legal@meoustudio.com|legal@meoustudio.com]] with contact details, ownership proof, version/location, and a good-faith statement."
            }
          ]
        }
      ]
    },

    disclaimer: {
      title: "MeoU Magic Disclaimer & Limitation of Liability",
      lead: "Output fidelity risks, backup obligations, warranty exclusions, and liability limits for MeoU Magic.",
      notice: "MeoU Magic is provided \"AS IS\" and \"AS AVAILABLE\" without warranties of any kind. Always inspect processed files before replacing or distributing originals.",
      sections: [
        {
          id: "processing-risk",
          title: "1. Transformation and Quality Risks",
          blocks: [
            {
              type: "p",
              text: "Automated enhancements, format conversions, compression, resizing, or batch utilities may introduce visual artifacts, color shifts, encoding loss, incompatible structures, or stripped metadata (such as EXIF, color profiles, or rights notices). Verify every output before publishing or delivering to clients."
            }
          ]
        },
        {
          id: "backups",
          title: "2. Backup Responsibility",
          blocks: [
            {
              type: "p",
              text: "Keep untouched backups of original files prior to running conversions, batch actions, or overwrite exports. MeoU Studio is not responsible for corrupted outputs or lost source files."
            }
          ]
        },
        {
          id: "liability",
          title: "3. Warranty Exclusion and Liability Cap",
          blocks: [
            {
              type: "p",
              text: "To the maximum extent allowed by law, MeoU Studio disclaims all implied warranties and excludes liability for indirect, incidental, special, consequential, or punitive damages arising from MeoU Magic."
            },
            {
              type: "p",
              text: "Aggregate cumulative liability shall not exceed the fees you actually paid directly to MeoU Studio for MeoU Magic during the 12 months before the claim (or the statutory minimum for free versions). Mandatory rights regarding fraud, willful misconduct, or non-waivable consumer protections remain unaffected."
            }
          ]
        }
      ]
    }
  }
};
