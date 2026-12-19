window.MEOU_LEGAL.en.apps["meou-cli"] = {
  id: "meou-cli",
  name: "MeoU CLI",
  summary: "Command-line developer and automation tool",
  effectiveDate: "April 1, 2026",
  version: "1.0",

  docs: {
    terms: {
      title: "MeoU CLI Terms of Use",
      lead: "These Terms govern your download, installation, and execution of MeoU CLI, a command-line interface and automation tool developed and published by MeoU Studio.",
      notice: "MeoU CLI executes directly with your operating system privileges. Review commands, test outside production, and back up files before running scripts.",
      sections: [
        {
          id: "license",
          title: "1. License Grant and Open-Source Precedence",
          blocks: [
            {
              type: "p",
              text: "If a specific release or repository of MeoU CLI includes a `LICENSE` file specifying an open-source license (such as MIT or Apache 2.0), that license governs the covered files and takes precedence over conflicting restrictions below."
            },
            {
              type: "p",
              text: "For proprietary releases or binaries, MeoU Studio grants you a limited, non-exclusive, non-transferable, non-sublicensable, and revocable license to install and run MeoU CLI on systems you own or are authorized to administer for lawful development and automation workflows. Proprietary binaries are licensed, not sold."
            }
          ]
        },
        {
          id: "execution",
          title: "2. Execution Responsibilities",
          blocks: [
            {
              type: "list",
              ordered: false,
              items: [
                { lead: "System privileges:", text: "MeoU CLI operates using the permissions of the user, shell, container, or CI/CD runner invoking it. Commands may read, write, move, overwrite, or delete files, modify configuration, or spawn subprocesses." },
                { lead: "Testing and dry runs:", text: "Before running commands in production, automated pipelines, cron jobs, or wildcard paths, review all flags (use `--dry-run` or preview modes where available), validate in a staging environment, and confirm current backups exist." },
                { lead: "Secrets and credentials:", text: "You are solely responsible for protecting API keys, access tokens, SSH keys, and environment variables passed to MeoU CLI, and preventing accidental exposure in terminal history, CI logs, or source control commits." },
                { lead: "Authorized systems only:", text: "Only run MeoU CLI against files, repositories, hosts, and APIs you own or have explicit permission to access." }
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
                "Reverse engineer or extract source code from proprietary binaries except where strictly allowed by mandatory law or an applicable open-source license.",
                "Distribute tampered binaries, malicious forks masquerading as official MeoU CLI releases, or unauthorized commercial redistributions.",
                "Use MeoU CLI to conduct unauthorized access, denial-of-service, malware deployment, or unlawful scraping."
              ]
            }
          ]
        },
        {
          id: "updates-termination",
          title: "4. Updates, Breaking Changes, and Termination",
          blocks: [
            {
              type: "p",
              text: "MeoU Studio may release patches, deprecate flags, alter CLI output formats, or discontinue versions. Pin specific versions in automated scripts and review release notes before upgrading. You may stop using MeoU CLI at any time by uninstalling it; MeoU Studio may terminate proprietary licenses upon material breach."
            }
          ]
        },
        {
          id: "law",
          title: "5. Indemnification, Governing Law, and Disputes",
          blocks: [
            {
              type: "p",
              text: "To the extent permitted by law, you agree to indemnify MeoU Studio against third-party claims arising from commands, scripts, or automations you execute with MeoU CLI."
            },
            {
              type: "p",
              text: "These Terms are governed by the laws of the Socialist Republic of Vietnam. Disputes shall first be negotiated in good faith for 30 calendar days via [[mailto:legal@meoustudio.com|legal@meoustudio.com]], and otherwise submitted to competent courts in Vietnam."
            }
          ]
        }
      ]
    },

    privacy: {
      title: "MeoU CLI Privacy Policy",
      lead: "How MeoU CLI handles local files, environment variables, command logs, and optional remote calls. Published by MeoU Studio.",
      notice: "MeoU CLI operates locally under your shell account. MeoU Studio does not collect your source code, terminal history, or environment secrets.",
      sections: [
        {
          id: "local-data",
          title: "1. Local Processing and Credentials",
          blocks: [
            {
              type: "table",
              headers: ["Item", "Handling"],
              rows: [
                ["Workspace files & configs", "Read and modified solely on your local machine or CI/CD runner as instructed by the commands and flags you run."],
                ["Environment variables & API keys", "Used strictly in memory or local configuration to execute commands targeting endpoints you configure. Never sent to MeoU Studio."],
                ["Logs and stdout/stderr", "Written locally to your terminal or specified log files. Review CI/CD log retention settings to avoid leaking secrets in build logs."]
              ]
            }
          ]
        },
        {
          id: "network",
          title: "2. Outbound Network Requests",
          blocks: [
            {
              type: "p",
              text: "If you invoke commands that connect to remote registries, APIs, update endpoints, or external services, those requests leave your machine and are governed by the receiving service's privacy policy. If you install MeoU CLI via a third-party package manager, download telemetry is governed by that package registry."
            }
          ]
        },
        {
          id: "support-rights",
          title: "3. Support Correspondence and Your Rights",
          blocks: [
            {
              type: "p",
              text: "When submitting bug reports or emails to [[mailto:legal@meoustudio.com|legal@meoustudio.com]], redact secrets, tokens, private source code, and personal data before attaching logs. You may request access to or deletion of personal data you sent us within 30 calendar days."
            }
          ]
        }
      ]
    },

    copyright: {
      title: "MeoU CLI Copyright & IP Notice",
      lead: "Copyright ownership, open-source license scope, user script ownership, and infringement reporting for MeoU CLI.",
      notice: "© 2026 MeoU Studio. All rights reserved, except for components explicitly released under an applicable open-source license.",
      sections: [
        {
          id: "ownership",
          title: "1. Software and Brand Ownership",
          blocks: [
            {
              type: "p",
              text: "Proprietary source code, prebuilt binaries, branding, documentation, and the name **MeoU CLI** are owned by MeoU Studio (or its licensors). Redistribution of modified versions may not use the MeoU CLI name or MeoU Studio mark in a way that implies official endorsement."
            }
          ]
        },
        {
          id: "user-scripts",
          title: "2. Ownership of Your Code and Scripts",
          blocks: [
            {
              type: "p",
              text: "You retain all intellectual property rights in the repositories, source files, configurations, and automation scripts you manage or invoke using MeoU CLI."
            }
          ]
        },
        {
          id: "oss",
          title: "3. Open-Source Dependencies",
          blocks: [
            {
              type: "p",
              text: "Open-source libraries and license texts bundled with MeoU CLI are documented in the release archive's `LICENSE` and `THIRD_PARTY_NOTICES` files (or via the CLI license command where provided). Nothing in this Notice limits rights granted by those licenses."
            }
          ]
        },
        {
          id: "reporting",
          title: "4. Infringement Notices",
          blocks: [
            {
              type: "p",
              text: "Report alleged intellectual property infringement involving MeoU CLI to [[mailto:legal@meoustudio.com|legal@meoustudio.com]] with your contact details, proof of rights, exact CLI version, and a good-faith statement."
            }
          ]
        }
      ]
    },

    disclaimer: {
      title: "MeoU CLI Disclaimer & Limitation of Liability",
      lead: "Destructive-operation risks, scripting responsibility, warranty exclusions, and liability caps for MeoU CLI.",
      notice: "MeoU CLI is provided \"AS IS\" and \"AS AVAILABLE\". Executed commands may permanently modify or delete files, trigger external API charges, or disrupt production systems.",
      sections: [
        {
          id: "destructive-risk",
          title: "1. System Modification and Automation Risk",
          blocks: [
            {
              type: "p",
              text: "Because MeoU CLI executes directly inside your shell or CI/CD environment, incorrect flags, glob patterns, symlinks, environment variables, version upgrades, or script bugs can overwrite, corrupt, or permanently delete files, alter system state, or consume billable third-party quotas."
            },
            {
              type: "p",
              text: "You are solely responsible for reviewing command behavior, pinning versions in production automation, limiting token/account permissions to least privilege, and verifying backups before execution."
            }
          ]
        },
        {
          id: "warranties-liability",
          title: "2. Warranty Exclusion and Liability Cap",
          blocks: [
            {
              type: "p",
              text: "To the maximum extent permitted by law, MeoU Studio disclaims all warranties (including merchantability, fitness for a particular purpose, non-infringement, and compatibility with every shell, OS, or third-party API) and is not liable for indirect, incidental, consequential, or punitive damages, including downtime, data loss, leaked credentials from user logs, or cloud billing overruns."
            },
            {
              type: "p",
              text: "Cumulative liability relating to MeoU CLI shall not exceed the fees actually paid directly to MeoU Studio for MeoU CLI during the 12 months preceding the claim (or the statutory minimum for free or open-source releases). Mandatory statutory exceptions for fraud, willful misconduct, or non-waivable rights remain unaffected."
            }
          ]
        },
        {
          id: "high-risk",
          title: "3. Safety-Critical Systems",
          blocks: [
            {
              type: "p",
              text: "Do not deploy MeoU CLI to control medical devices, life-support systems, aviation, nuclear facilities, emergency infrastructure, or other fail-safe environments."
            }
          ]
        }
      ]
    }
  }
};
