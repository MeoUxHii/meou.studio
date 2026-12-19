window.MEOU_LEGAL = window.MEOU_LEGAL || {};

window.MEOU_LEGAL.en = {
  code: "en",
  label: "EN",
  nativeName: "English",

  meta: {
    entity: "MeoU Studio",
    email: "legal@meoustudio.com",
    address: "QTSC Building 1, QTSC, Trung My Tay Ward, Ho Chi Minh City, Vietnam",
    effectiveDate: "April 1, 2026",
    version: "1.0",
    pageTitle: "MeoU Studio Legal",
    description: "Official legal documentation for MeoU Studio and its applications: MeoU Scan, MeoU Magic, MeoU CLI, and MeoU Assistant."
  },

  ui: {
    skipLink: "Skip to content",
    brandSection: "Legal",
    langAriaLabel: "Language",
    printButton: "Print",
    directoryToggle: "Documents",
    directoryAriaLabel: "Legal directory",
    breadcrumbAriaLabel: "Breadcrumb",
    footerNavAriaLabel: "Studio legal links",
    applicationsLabel: "Applications",
    tocHeading: "Contents",
    effectiveLabel: "Effective",
    versionLabel: "Version",
    appliesLabel: "Applies to",
    studioTableDesc: "Publisher and studio website policies",
    directoryHeaders: ["Entity / Application", "Effective", "Documents"],
    copyrightLine: "© 2026 MeoU Studio. All rights reserved.",
    docFooterContact: "Questions or formal legal notices: [[mailto:legal@meoustudio.com|legal@meoustudio.com]].",
    docNames: {
      overview: "Overview",
      terms: "Terms of Use",
      privacy: "Privacy Policy",
      copyright: "Copyright & IP",
      disclaimer: "Disclaimer"
    },
    docShortNames: {
      terms: "Terms",
      privacy: "Privacy",
      copyright: "Copyright",
      disclaimer: "Disclaimer"
    }
  },

  apps: {},

  docs: {
    overview: {
      title: "Legal Documentation",
      lead: "MeoU Studio is an independent software studio. Each application published by MeoU Studio maintains its own separate set of legal terms, privacy policy, copyright notice, and disclaimer.",
      sections: [
        {
          id: "directory",
          title: "1. Policies by Entity and Application",
          blocks: [
            {
              type: "p",
              text: "Select MeoU Studio for general publisher and website policies, or choose an individual application below to read the standalone legal documents governing that product."
            },
            { type: "directory-table" }
          ]
        },
        {
          id: "precedence",
          title: "2. How Documents Apply",
          blocks: [
            {
              type: "p",
              text: "Studio-level policies govern this website and general correspondence with MeoU Studio. When you install or use an application, that application's own standalone documents govern the product."
            },
            {
              type: "list",
              ordered: true,
              items: [
                { lead: "Mandatory law:", text: "Statutory rights that cannot be waived under the laws of your jurisdiction always prevail." },
                { lead: "Separate agreement or open-source license:", text: "A signed written agreement, or an open-source license bundled with a specific release, overrides conflicting standard terms for the covered files." },
                { lead: "Application documents:", text: "Each application's standalone Terms, Privacy Policy, Copyright Notice, and Disclaimer govern that application." },
                { lead: "Studio documents:", text: "General MeoU Studio policies cover the studio website, branding, and legal correspondence." }
              ]
            }
          ]
        },
        {
          id: "contact",
          title: "3. Publisher Information",
          blocks: [
            {
              type: "p",
              text: "MeoU Studio operates from QTSC Building 1, QTSC, Trung My Tay Ward, Ho Chi Minh City, Vietnam. Direct all legal correspondence, privacy requests, licensing questions, and copyright notices to [[mailto:legal@meoustudio.com|legal@meoustudio.com]], noting the relevant application name and version."
            }
          ]
        }
      ]
    },

    terms: {
      title: "Studio Terms of Use",
      lead: "These Terms govern your access to the MeoU Studio website, documentation, and general studio communications. Individual software applications are governed by their own separate Terms of Use.",
      notice: "By accessing this website or communicating with MeoU Studio, you agree to these Terms. For product terms, open the relevant application in the directory: [[#meou-scan/terms|MeoU Scan]], [[#meou-magic/terms|MeoU Magic]], [[#meou-cli/terms|MeoU CLI]], or [[#meou-assistant/terms|MeoU Assistant]].",
      sections: [
        {
          id: "scope",
          title: "1. Scope",
          blocks: [
            {
              type: "p",
              text: "These Terms constitute an agreement between you and MeoU Studio covering studio-operated websites, legal pages, press information, and non-product communications. They do not replace the standalone terms published for each application."
            }
          ]
        },
        {
          id: "permitted-use",
          title: "2. Permitted Use of Studio Sites",
          blocks: [
            {
              type: "p",
              text: "You may browse, print, or link to MeoU Studio's public web pages and legal documentation for personal, evaluation, or compliance purposes. You may not:"
            },
            {
              type: "list",
              ordered: false,
              items: [
                "Interfere with the availability, integrity, or security of studio infrastructure or websites.",
                "Misrepresent your affiliation with MeoU Studio or republish studio pages under another brand to deceive users.",
                "Use automated scraping or abusive traffic in a way that degrades service availability for others."
              ]
            }
          ]
        },
        {
          id: "links",
          title: "3. Third-Party Links and Distribution Channels",
          blocks: [
            {
              type: "p",
              text: "Studio pages may link to external app stores, code repositories, documentation hosts, or support platforms. Those services are operated independently and are governed by their own terms and privacy policies."
            }
          ]
        },
        {
          id: "changes",
          title: "4. Updates and Availability",
          blocks: [
            {
              type: "p",
              text: "MeoU Studio may revise studio website content and these Terms at any time by posting an updated effective date. Continued use of studio websites after publication constitutes acceptance of the revised Terms."
            }
          ]
        },
        {
          id: "governing-law",
          title: "5. Governing Law and Disputes",
          blocks: [
            {
              type: "p",
              text: "These Terms are governed by the laws of the Socialist Republic of Vietnam, without regard to conflict-of-law principles. Any dispute shall first be addressed through good-faith written negotiation for 30 calendar days via [[mailto:legal@meoustudio.com|legal@meoustudio.com]]. Unresolved disputes shall be submitted to the competent courts in Vietnam."
            },
            {
              type: "p",
              text: "If any provision is found unenforceable, the remaining provisions remain in effect. Failure to enforce a provision does not waive it."
            }
          ]
        }
      ]
    },

    privacy: {
      title: "Studio Privacy Policy",
      lead: "This Policy covers personal data handled through the MeoU Studio website and direct email communications with the studio. Each application has its own separate Privacy Policy.",
      notice: "MeoU Studio minimizes data collection and does not sell personal information to third parties. For app-specific data practices, see [[#meou-scan/privacy|MeoU Scan]], [[#meou-magic/privacy|MeoU Magic]], [[#meou-cli/privacy|MeoU CLI]], or [[#meou-assistant/privacy|MeoU Assistant]].",
      sections: [
        {
          id: "data-collected",
          title: "1. Information Handled at Studio Level",
          blocks: [
            {
              type: "table",
              headers: ["Category", "Details"],
              rows: [
                ["Direct correspondence", "Name, email address, and message contents you send to [[mailto:legal@meoustudio.com|legal@meoustudio.com]] or other published studio addresses."],
                ["Browser preference", "When you switch languages on this site, your choice (`en` or `vi`) is stored locally in your browser's `localStorage` only. It is not sent to MeoU Studio."],
                ["Hosting logs", "Standard technical request metadata (such as IP address, browser user agent, and timestamp) may be logged transiently by the static hosting provider for security and reliability."]
              ]
            }
          ]
        },
        {
          id: "purposes",
          title: "2. How Information Is Used",
          blocks: [
            {
              type: "p",
              text: "Correspondence is used strictly to respond to inquiries, handle licensing or support requests, process privacy or copyright notices, and comply with legal obligations. MeoU Studio does not operate advertising profiles or cross-site tracking on this website."
            }
          ]
        },
        {
          id: "sharing",
          title: "3. Disclosure and Retention",
          blocks: [
            {
              type: "p",
              text: "MeoU Studio discloses studio-level correspondence only to essential infrastructure providers (such as email or hosting services) under confidentiality duties, or where compelled by valid legal authority. Emails are retained only as long as necessary to resolve the matter and satisfy statutory record-keeping requirements."
            }
          ]
        },
        {
          id: "rights",
          title: "4. Your Rights",
          blocks: [
            {
              type: "p",
              text: "Subject to applicable data protection laws in your jurisdiction, you may request access to, correction of, or deletion of personal data you have submitted to MeoU Studio by writing to [[mailto:legal@meoustudio.com|legal@meoustudio.com]]. We will verify your request and respond within 30 calendar days, or sooner where required by law."
            }
          ]
        },
        {
          id: "updates",
          title: "5. Policy Updates",
          blocks: [
            {
              type: "p",
              text: "Updates to this Policy will be published on this page with a revised effective date."
            }
          ]
        }
      ]
    },

    copyright: {
      title: "Studio Copyright & Intellectual Property",
      lead: "Ownership notice for the MeoU Studio name, visual identity, websites, and overarching studio rights, plus instructions for reporting infringement.",
      notice: "© 2026 MeoU Studio. All rights reserved. Each published application also carries its own standalone Copyright & IP notice.",
      sections: [
        {
          id: "ownership",
          title: "1. Studio Ownership",
          blocks: [
            {
              type: "p",
              text: "MeoU Studio owns the brand name **MeoU Studio**, its logo, this Legal Center, website copy, and proprietary assets created by the studio. Proprietary software published under the studio includes [[#meou-scan/copyright|MeoU Scan]], [[#meou-magic/copyright|MeoU Magic]], [[#meou-cli/copyright|MeoU CLI]], and [[#meou-assistant/copyright|MeoU Assistant]], except where specific components are distributed under open-source licenses."
            }
          ]
        },
        {
          id: "brand-use",
          title: "2. Use of Studio Name and Marks",
          blocks: [
            {
              type: "p",
              text: "You may not use the MeoU Studio name, logo, or product marks in a way that suggests official endorsement, sponsorship, or affiliation without prior written permission. Accurate factual reference solely to identify MeoU Studio or its products is permitted."
            }
          ]
        },
        {
          id: "feedback",
          title: "3. Unsolicited Feedback",
          blocks: [
            {
              type: "p",
              text: "If you voluntarily submit ideas, bug reports, or improvement suggestions to MeoU Studio, we may use them without compensation or confidentiality obligation unless a separate written agreement states otherwise."
            }
          ]
        },
        {
          id: "reporting",
          title: "4. Reporting Copyright Infringement",
          blocks: [
            {
              type: "p",
              text: "Send written notices alleging copyright or trademark infringement to [[mailto:legal@meoustudio.com|legal@meoustudio.com]] with:"
            },
            {
              type: "list",
              ordered: true,
              items: [
                "Your full legal name, organization (if applicable), and contact details as rights holder or authorized representative.",
                "A clear description of the protected work and reasonable evidence of ownership.",
                "The exact studio URL or application name and version where the disputed material appears.",
                "A good-faith statement that the disputed use is unauthorized and that your notice is accurate."
              ]
            },
            {
              type: "p",
              text: "Complete notices are reviewed promptly and answered with next steps or corrective action where warranted."
            }
          ]
        }
      ]
    },

    disclaimer: {
      title: "Studio Legal Disclaimer",
      lead: "General warranty exclusion and liability limitations for the MeoU Studio website and studio publications. Each application publishes its own risk disclaimer.",
      notice: "Content on MeoU Studio websites is provided \"AS IS\" and \"AS AVAILABLE\" without warranties of any kind, to the fullest extent permitted by applicable law.",
      sections: [
        {
          id: "general-info",
          title: "1. Informational Purposes Only",
          blocks: [
            {
              type: "p",
              text: "General descriptions, documentation summaries, and announcements on studio pages are provided for informational purposes only and do not constitute formal legal, financial, tax, medical, or engineering advice."
            }
          ]
        },
        {
          id: "warranties",
          title: "2. Disclaimer of Warranties",
          blocks: [
            {
              type: "p",
              text: "To the maximum extent allowed by law, MeoU Studio disclaims all express, implied, and statutory warranties regarding its websites and general materials, including merchantability, fitness for a particular purpose, accuracy, and uninterrupted availability."
            }
          ]
        },
        {
          id: "liability",
          title: "3. Limitation of Liability",
          blocks: [
            {
              type: "p",
              text: "To the maximum extent permitted by applicable law, MeoU Studio is not liable for any indirect, incidental, special, consequential, or punitive damages arising from your access to or reliance on studio websites or publications. Nothing in this Disclaimer limits liability that cannot lawfully be excluded, including fraud, willful misconduct, or mandatory consumer rights."
            }
          ]
        },
        {
          id: "force-majeure",
          title: "4. External Links and Force Majeure",
          blocks: [
            {
              type: "p",
              text: "MeoU Studio is not responsible for the availability, accuracy, or security of third-party websites or platforms linked from studio pages, nor for delays or outages caused by events beyond reasonable control such as natural disasters, infrastructure failures, or governmental orders."
            }
          ]
        }
      ]
    }
  }
};
