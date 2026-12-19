window.MEOU_LEGAL.en.apps["meou-assistant"] = {
  id: "meou-assistant",
  name: "MeoU Assistant",
  summary: "Interactive automated assistant application",
  effectiveDate: "April 1, 2026",
  version: "1.0",

  docs: {
    terms: {
      title: "MeoU Assistant Terms of Use",
      lead: "These Terms govern your installation, access, and use of MeoU Assistant, an interactive assistant application developed and published by MeoU Studio.",
      notice: "MeoU Assistant produces automated responses that may be inaccurate or incomplete. Verify all outputs independently before acting on them.",
      sections: [
        {
          id: "license",
          title: "1. License Grant",
          blocks: [
            {
              type: "p",
              text: "Subject to these Terms, MeoU Studio grants you a limited, non-exclusive, non-transferable, non-sublicensable, and revocable license to install and use MeoU Assistant on devices you own or lawfully control for lawful personal or internal productivity tasks."
            },
            {
              type: "p",
              text: "MeoU Assistant is licensed, not sold. All rights not expressly granted are reserved by MeoU Studio. You must have legal capacity to enter into these Terms or parental/guardian authorization."
            }
          ]
        },
        {
          id: "automated-outputs",
          title: "2. Automated Outputs and Human Oversight",
          blocks: [
            {
              type: "list",
              ordered: false,
              items: [
                { lead: "Probabilistic behavior:", text: "Responses, drafts, summaries, recommendations, or generated code are produced automatically and may contain factual errors, omissions, outdated information, or subtle bugs." },
                { lead: "Independent review:", text: "You must review and verify every output — especially code, shell commands, legal or contract text, financial figures, medical details, or security guidance — before relying on, running, or publishing it." },
                { lead: "Not professional advice:", text: "MeoU Assistant is a software aid, not a licensed lawyer, doctor, accountant, financial advisor, or security auditor." }
              ]
            }
          ]
        },
        {
          id: "third-party-models",
          title: "3. Third-Party Models and API Keys",
          blocks: [
            {
              type: "p",
              text: "Where MeoU Assistant connects to external AI models, cloud services, or user-supplied API keys (bring-your-own-key), your requests are additionally governed by that provider's terms of service, usage policies, rate limits, pricing, and privacy terms. You are responsible for any usage charges incurred under your own API keys or accounts."
            }
          ]
        },
        {
          id: "acceptable-use",
          title: "4. Prohibited Conduct",
          blocks: [
            {
              type: "list",
              ordered: false,
              items: [
                "Use MeoU Assistant to generate fraud, phishing, malware, spam, harassment, illegal content, or instructions for unauthorized system intrusion.",
                "Submit sensitive third-party personal data, regulated records, or confidential secrets without lawful authority and after reviewing any connected provider's data policies.",
                "Reverse engineer proprietary components, circumvent usage/license controls, or redistribute unauthorized builds of MeoU Assistant."
              ]
            }
          ]
        },
        {
          id: "updates-law",
          title: "5. Billing, Updates, Termination, and Governing Law",
          blocks: [
            {
              type: "p",
              text: "Paid plans or store purchases are governed by the applicable platform's billing, renewal, cancellation, and refund rules alongside mandatory consumer law. MeoU Studio may update, change, or discontinue features or supported integrations as external models and operating systems evolve."
            },
            {
              type: "p",
              text: "These Terms are governed by the laws of the Socialist Republic of Vietnam. Disputes shall first be negotiated in good faith for 30 calendar days via [[mailto:legal@meoustudio.com|legal@meoustudio.com]] before being submitted to competent courts in Vietnam."
            }
          ]
        }
      ]
    },

    privacy: {
      title: "MeoU Assistant Privacy Policy",
      lead: "How MeoU Assistant handles prompts, conversation history, API keys, and optional external model connections. Published by MeoU Studio.",
      notice: "Review whether you are using a local backend or an external model provider. When connected to a third-party API, prompts leave your device.",
      sections: [
        {
          id: "data-categories",
          title: "1. Prompts, Context, and Local History",
          blocks: [
            {
              type: "table",
              headers: ["Data Category", "Handling"],
              rows: [
                ["Prompts & attachments", "Processed solely to generate responses for your request. MeoU Studio does not claim ownership of your prompts or use your private local conversations to sell data."],
                ["Conversation history & settings", "Stored locally on your device by default unless you enable an optional sync or external account feature."],
                ["User-supplied API keys", "Stored locally only to authenticate requests from your device to the external provider you selected."]
              ]
            }
          ]
        },
        {
          id: "third-party-providers",
          title: "2. External Model and API Providers",
          blocks: [
            {
              type: "p",
              text: "If you configure MeoU Assistant to send requests to a third-party model or cloud API (for example, using your own API key), your prompts and attached context are transmitted directly to that provider and may be processed outside Vietnam under that provider's privacy policy, retention schedule, and training opt-out controls. Always check the provider's terms before sending confidential or personal information."
            }
          ]
        },
        {
          id: "retention-rights",
          title: "3. Diagnostics, Retention, and Your Rights",
          blocks: [
            {
              type: "p",
              text: "Local chat history remains under your control until cleared or uninstalled. Emails sent to [[mailto:legal@meoustudio.com|legal@meoustudio.com]] are kept only as long as needed to resolve your inquiry or satisfy legal obligations. You may request access to, correction of, or deletion of personal data held by MeoU Studio within 30 calendar days."
            },
            {
              type: "p",
              text: "MeoU Assistant is not intentionally directed at children below the applicable statutory age of digital consent without parental or guardian approval."
            }
          ]
        }
      ]
    },

    copyright: {
      title: "MeoU Assistant Copyright & IP Notice",
      lead: "Ownership of MeoU Assistant, user rights to inputs and outputs, third-party model terms, and infringement reporting.",
      notice: "© 2026 MeoU Studio. All rights reserved. MeoU Assistant software, interface, shipped workflows, and brand belong to MeoU Studio.",
      sections: [
        {
          id: "ownership",
          title: "1. Application Ownership",
          blocks: [
            {
              type: "p",
              text: "All source code, binaries, user interface design, default workflows, documentation, and brand assets of **MeoU Assistant** are owned by MeoU Studio (or its licensors) and protected by copyright and intellectual property laws."
            }
          ]
        },
        {
          id: "inputs-outputs",
          title: "2. Your Inputs and Generated Outputs",
          blocks: [
            {
              type: "p",
              text: "As between you and MeoU Studio, you retain ownership of the inputs you provide and MeoU Studio makes no ownership claim over outputs generated for you. Because automated outputs may resemble existing works or be subject to separate third-party model terms, you are responsible for checking copyright eligibility and non-infringement before commercial publication."
            }
          ]
        },
        {
          id: "oss-reporting",
          title: "3. Open-Source Notices and Infringement Reporting",
          blocks: [
            {
              type: "p",
              text: "Open-source libraries and third-party notices bundled with MeoU Assistant are listed in *About / Licenses* or release documentation. Report alleged infringement to [[mailto:legal@meoustudio.com|legal@meoustudio.com]] with your contact details, proof of ownership, app version/location, and a good-faith statement."
            }
          ]
        }
      ]
    },

    disclaimer: {
      title: "MeoU Assistant Disclaimer & Limitation of Liability",
      lead: "Accuracy disclaimers for automated responses, absence of professional advice, third-party API risks, and liability caps for MeoU Assistant.",
      notice: "MeoU Assistant outputs are automated suggestions — never verified facts or professional advice. You assume full responsibility for decisions and actions taken based on them.",
      sections: [
        {
          id: "accuracy",
          title: "1. Accuracy and Non-Reliance",
          blocks: [
            {
              type: "p",
              text: "Automated assistant systems can fabricate citations, produce flawed reasoning, omit crucial constraints, generate insecure or non-working code, and reflect bias present in underlying models. Always verify outputs against authoritative primary sources and run automated or manual tests on any generated code or command."
            }
          ]
        },
        {
          id: "no-advice",
          title: "2. No Professional Advice",
          blocks: [
            {
              type: "p",
              text: "Nothing generated by MeoU Assistant constitutes legal, medical, psychological, tax, investment, financial, or cybersecurity advice. Consult qualified licensed professionals before making consequential decisions."
            }
          ]
        },
        {
          id: "third-party-api",
          title: "3. Third-Party Provider Outages and Billing",
          blocks: [
            {
              type: "p",
              text: "MeoU Studio does not control the uptime, output quality, pricing changes, API deprecations, rate limits, or safety filtering of third-party model providers you connect to MeoU Assistant, and is not liable for third-party API charges or service interruptions."
            }
          ]
        },
        {
          id: "liability",
          title: "4. Warranty Exclusion and Liability Cap",
          blocks: [
            {
              type: "p",
              text: "MeoU Assistant is provided \"AS IS\" and \"AS AVAILABLE\". To the maximum extent permitted by law, MeoU Studio disclaims all implied warranties and shall not be liable for indirect, incidental, consequential, or punitive damages arising from reliance on assistant outputs."
            },
            {
              type: "p",
              text: "Cumulative liability relating to MeoU Assistant shall not exceed the fees actually paid directly to MeoU Studio for MeoU Assistant during the 12 months preceding the claim (or the statutory minimum for free versions). Mandatory rights for fraud, willful misconduct, or non-waivable consumer protections remain unaffected."
            }
          ]
        }
      ]
    }
  }
};
