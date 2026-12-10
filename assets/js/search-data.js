// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Publications in reverse chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-research",
          title: "Research",
          description: "Research statement.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-service",
          title: "Service",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/service/";
          },
        },{id: "nav-software",
          title: "Software",
          description: "Open-source software from my research, plus tools I built for everyday work.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/software/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-i-became-the-assistant-director-of-the-texas-tech-site-of-the-nsf-cloud-and-autonomic-computing-center-cac-iucrc",
          title: 'I became the Assistant Director of the Texas Tech site of the NSF...',
          description: "",
          section: "News",},{id: "news-i-started-as-a-research-assistant-professor-in-the-department-of-computer-science-at-texas-tech-university",
          title: 'I started as a Research Assistant Professor in the Department of Computer Science...',
          description: "",
          section: "News",},{id: "news-our-paper-ocean-open-source-cxl-emulation-for-hyperscale-architecture-and-networking-has-been-accepted-to-sc-26",
          title: 'Our paper OCEAN: Open-Source CXL Emulation for Hyperscale Architecture and Networking has been...',
          description: "",
          section: "News",},{id: "news-our-paper-insight-hpc-an-interpretable-system-intelligence-for-global-hpc-telemetry-has-been-accepted-to-ieee-bigdata-26",
          title: 'Our paper INSIGHT-HPC: An Interpretable System Intelligence for Global HPC Telemetry has been...',
          description: "",
          section: "News",},{id: "news-two-of-our-papers-have-been-accepted-to-acm-sigmetrics-27-echo-measurement-driven-cpu-frequency-control-for-energy-efficient-hpc-and-agreement-is-not-enough-hpc-power-measurements-across-paths-and-boundaries",
          title: 'Two of our papers have been accepted to ACM SIGMETRICS’27: ECHO: Measurement-Driven CPU...',
          description: "",
          section: "News",},{id: "projects-disaggregation-aware-scheduler",
          title: 'Disaggregation-Aware Scheduler',
          description: "A simulation framework for job scheduling in HPC systems with disaggregated memory, developed with LBNL.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/disaggregation-scheduler/";
            },},{id: "projects-energy-efficient-ai-infrastructure",
          title: 'Energy-Efficient AI Infrastructure',
          description: "Benchmarking and tuning the power consumption of LLM inference and GPU clusters.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/energy-efficient-ai/";
            },},{id: "projects-secure-amp-autonomous-hpc",
          title: 'Secure &amp;amp; Autonomous HPC',
          description: "AI-driven monitoring, anomaly detection, and layered cyber-defense for open-science infrastructure.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/hpc-security/";
            },},{id: "projects-monster",
          title: 'MonSTer',
          description: "An out-of-the-box monitoring framework for HPC systems, adopted by Dell&#39;s Omnia project.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/monster/";
            },},{id: "projects-repacss",
          title: 'REPACSS',
          description: "Co-designed and built a $12.25M NSF-funded supercomputing facility powered by renewable energy, from rack layout to system software.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/repacss/";
            },},{id: "projects-xbgas-simulation-toolchain",
          title: 'xBGAS Simulation Toolchain',
          description: "Cycle-accurate simulator and runtime for the xBGAS global address space extension to RISC-V.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/xbgas/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/CV_JieLi.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%69%65.%6C%69@%74%74%75.%65%64%75", "_blank");
        },
      },{
        id: 'social-dblp',
        title: 'DBLP',
        section: 'Socials',
        handler: () => {
          window.open("https://dblp.org/pid/17/2703-57.html", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Artlands", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-5311-3012", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scopus',
        title: 'Scopus',
        section: 'Socials',
        handler: () => {
          window.open("https://www.scopus.com/authid/detail.uri?authorId=57210605934", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=G7oDoOcAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
