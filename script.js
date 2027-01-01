(function () {
      'use strict';

      /* ================= VERIFIED PORTFOLIO DATA ================= */
      const SKILLS_DATA = [
        {
          category: 'automation',
          title: 'Industrial Automation',
          subtitle: 'Core Specialty',
          icon: 'factory',
          items: ['PLC Programming (Ladder Logic)', 'HMI Design & Configuration', 'SCADA Configuration']
        },
        {
          category: 'automation',
          title: 'PLC Platforms',
          subtitle: 'Multi-Vendor Expertise',
          icon: 'cpu',
          items: ['Siemens (TIA Portal V15, S7-1200)', 'Allen-Bradley (Rockwell Automation)', 'Delta PLC Software']
        },
        {
          category: 'automation',
          title: 'Testing & Integration',
          subtitle: 'Commissioning & R&D',
          icon: 'wrench',
          items: ['PLC/HMI/SCADA Testing', 'Debugging & Troubleshooting', 'Automation System Integration']
        },
        {
          category: 'automation',
          title: 'Data & Control',
          subtitle: 'SCADA to Database',
          icon: 'activity',
          items: ['SQL Server (SSMS)', 'ODBC Integration', 'VB Script', 'PID Control', 'Industrial Networking']
        },
        {
          category: 'hardware',
          title: 'IC Design & Hardware',
          subtitle: 'VLSI & PCB Craft',
          icon: 'microchip',
          items: ['Cadence Virtuoso', '45 nm CMOS Design', 'PCB Layout & Assembly', 'EDA Tools']
        },
        {
          category: 'software',
          title: 'Programming & AI',
          subtitle: 'Scripting & Workflows',
          icon: 'code-2',
          items: ['Basic Python', 'Prompt Engineering']
        },
        {
          category: 'software',
          title: 'Soft Skills',
          subtitle: 'Team & Delivery',
          icon: 'users',
          items: ['Analytical Thinking', 'Problem-Solving', 'Team Collaboration', 'Quick Learner', 'Adaptability']
        }
      ];

      const EXPERIENCE_DATA = [
        {
          id: 'turbo',
          role: 'Testing Automation Engineer Intern',
          company: 'Turbotech Aerospace & Defence',
          period: 'Oct 27, 2026 – Present',
          tag: 'Current Role',
          highlights: [
            'Develop, modify, and test PLC programs for industrial automation applications using Siemens, Allen-Bradley (Rockwell Automation), and Delta PLC programming software.',
            'Log SCADA process data to SQL Server over ODBC, using VB Script for runtime functions.',
            'Design and configure HMI screens for machine operation, monitoring, and control.',
            'Configure SCADA for process monitoring, visualization, and control.',
            'Perform PLC, HMI, and SCADA testing, debugging, and troubleshooting; assist in identifying and resolving programming and control system issues.',
            'Support the development, integration, and testing of automation systems, collaborating with the R&D team to improve machine functionality, performance, and reliability.'
          ]
        },
        {
          id: 'gttc',
          role: 'Automation Intern',
          company: 'GTTC Bangalore',
          period: 'Feb 2 – May 9, 2026',
          tag: 'PLC / SCADA',
          highlights: [
            'Programmed PLCs using ladder logic for sequential control of industrial automation processes including motor control and conveyor systems.',
            'Configured SCADA systems for real-time data acquisition, process monitoring, alarm management, and historical logging of plant operations.',
            'Designed HMI panels with graphical operator interfaces for live visualization of machine states, process variables, and control inputs.',
            'Utilized Siemens TIA Portal V15 to program and configure Siemens S7-1200 PLCs for automation control.'
          ]
        },
        {
          id: 'indus',
          role: 'Electronics Intern',
          company: 'Indus Control & Automation Pvt. Ltd., Bangalore',
          period: 'Apr 4–28, 2022 & Feb 13–Mar 3, 2023',
          tag: 'Process Control',
          highlights: [
            'Studied PLC-based control architectures for industrial automation machinery including relay logic replacement, solenoid valve control, and motor starter circuits.',
            'Gained hands-on exposure to pneumatic actuators and proximity sensor interfacing in automated machines.',
            'Worked on process control instrumentation covering analog/digital I/O modules, sensor signal conditioning, and closed-loop feedback control.'
          ]
        },
        {
          id: 'techies',
          role: 'Electronics Intern',
          company: 'TechiesDesigns Electronics Pvt. Ltd., Bangalore',
          period: 'Nov 8–30, 2021 & Sep 1–23, 2022',
          tag: 'PCB & Assembly',
          highlights: [
            'Designed PCB layouts using EDA tools, performing schematic capture, component placement optimization, trace routing, and design rule checks.',
            'Assembled prototype PCBs using SMD reflow and through-hole soldering following IPC assembly standards.',
            'Generated Gerber files for PCB fabrication and prepared Bill of Materials (BOM) for component procurement.',
            'Conducted functional testing and debugging of assembled boards using oscilloscopes, multimeters, and signal generators.'
          ]
        }
      ];

      const PROJECTS_DATA = [
        {
          id: 'pll-5g',
          category: 'vlsi',
          badge: 'Best Project Award · 45 nm CMOS',
          title: 'CMOS Ring Oscillator-Based PLL for 5G Communication',
          metric: '10.7 GHz @ 26.26 µW',
          summary: 'Ultra-low-power 11-stage 45 nm CMOS ring oscillator and Integer-N Phase-Locked Loop engineered for 5G RF frequency synthesis.',
          bullets: [
            'Designed an 11-stage ring oscillator in 45 nm technology achieving 10.7 GHz oscillation (4.25 ps per-stage delay), surpassing prior 45 nm designs limited to 7 GHz.',
            'Converted the oscillator into a VCO and integrated it into an Integer-N PLL achieving frequency lock near 10 GHz from a 100 MHz reference (divider ratio: 100) at only 26.26 µW.',
            'Awarded Best Project at the JSSATE Open Day Project Exhibition.'
          ],
          components: ['Cadence Virtuoso (45 nm CMOS)', 'PFD', 'Charge Pump', 'Loop Filter', 'VCO', 'Frequency Divider']
        },
        {
          id: 'obstacle-bot',
          category: 'robotics',
          badge: 'Autonomous Robotics',
          title: 'Obstacle Avoiding Robot',
          metric: 'Real-Time Sensor Fusion',
          summary: 'Embedded autonomous rover combining ultrasonic distance ranging and IR detection for dynamic obstacle avoidance.',
          bullets: [
            'Programmed an Arduino Uno (ATmega328P) to process ultrasonic (HC-SR04) and IR sensor data in real time.',
            'Implemented automated path-correction logic driving DC gear motors through an L298N H-bridge motor driver.'
          ],
          components: ['Arduino Uno (ATmega328P)', 'HC-SR04', 'IR Sensors', 'L298N Motor Driver', 'DC Gear Motors', 'Arduino IDE']
        },
        {
          id: 'agro-bot',
          category: 'robotics',
          badge: 'Agri-Automation · Diploma',
          title: 'Agro Bot',
          metric: 'Dual Field Actuation',
          summary: 'Remotely controlled agricultural robot designed during diploma studies to automate repetitive manual farming operations.',
          bullets: [
            'Integrated a weed-cutting blade mechanism and a chemical-spraying pump & tank onto a unified mobile chassis.',
            'Controlled remotely via wireless module and microcontroller to streamline precision field tasks.'
          ],
          components: ['Remote Control Module', 'Weed-Cutting Blade Setup', 'Chemical Spraying Pump & Tank', 'Microcontroller', 'Chassis']
        },
        {
          id: 'street-light',
          category: 'embedded',
          badge: 'State Level Recognition · INSPIRE',
          title: 'Automatic Street Light System',
          metric: 'Dusk-to-Dawn Switching',
          summary: 'Hardware-level optical sensing and relay switching circuit for zero-intervention automated street lighting.',
          bullets: [
            'Built a working prototype using an LDR and LM393 voltage comparator IC with BC547 NPN transistor-driven 5V relay switching.',
            'Automatically turns LED street lights on at dusk and off at dawn for energy conservation.',
            'Earned State Level Recognition at the INSPIRE Science Exhibition (Ministry of Science & Technology, Govt. of India).'
          ],
          components: ['LDR', 'LM393 Voltage Comparator IC', 'BC547 NPN Transistor', '5V Relay Module', 'LED Array']
        }
      ];

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      /* ================= HELPERS & TOAST ================= */
      let toastTimer = null;
      function showToast(msg) {
        const toast = document.getElementById('toast');
        const toastText = document.getElementById('toastText');
        if (!toast || !toastText) return;
        toastText.textContent = msg;
        toast.classList.remove('toast-exit');
        toast.classList.add('toast-enter');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
          toast.classList.remove('toast-enter');
          toast.classList.add('toast-exit');
        }, 2600);
      }

      function copyToClipboard(text, label) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            showToast(label || 'Copied to clipboard');
          }).catch(function () {
            fallbackCopy(text, label);
          });
        } else {
          fallbackCopy(text, label);
        }
      }

      function fallbackCopy(text, label) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          showToast(label || 'Copied to clipboard');
        } catch (e) {
          showToast('Copy unavailable — select text manually');
        }
        document.body.removeChild(ta);
      }

      /* ================= THEME (LIGHT & DARK / AUTO-AMOLED ON AMOLED PHONES) ================= */
      function isAmoledPhone() {
        try {
          var isCoarseMobile = matchMedia('(pointer: coarse)').matches && Math.min(window.screen.width, window.screen.height) <= 900;
          var hasWideGamutOrHdr = matchMedia('(color-gamut: p3)').matches || matchMedia('(dynamic-range: high)').matches;
          var isHighDpiMobile = (window.devicePixelRatio || 1) >= 2.25;
          return isCoarseMobile && (hasWideGamutOrHdr || isHighDpiMobile);
        } catch (e) {
          return false;
        }
      }
      function syncAmoledAttr() {
        var amoled = isAmoledPhone();
        var root = document.documentElement;
        var bgColor = currentTheme === 'light' ? '#ffffff' : (amoled ? '#000000' : '#0f1117');
        var scheme = currentTheme === 'dark' ? 'only dark' : 'only light';
        root.setAttribute('data-amoled', amoled ? 'true' : 'false');
        root.style.backgroundColor = bgColor;
        root.style.colorScheme = scheme;
        var csMeta = document.getElementById('colorSchemeMeta') || document.querySelector('meta[name="color-scheme"]');
        if (csMeta) csMeta.setAttribute('content', scheme);
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', bgColor);
        return amoled;
      }
      let currentTheme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      try { const s = localStorage.getItem('hg-theme'); if (s === 'light' || s === 'dark') currentTheme = s; } catch (e) {}
      function applyTheme(theme) {
        currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        syncAmoledAttr();
        try { localStorage.setItem('hg-theme', theme); } catch (e) {}
      }
      window.addEventListener('resize', syncAmoledAttr);
      document.getElementById('themeToggleBtn').addEventListener('click', function () {
        const next = currentTheme === 'light' ? 'dark' : 'light';
        const swap = function () { applyTheme(next); redraw(); };
        if (document.startViewTransition && !reduced) document.startViewTransition(swap); else swap();
        const amoled = isAmoledPhone();
        showToast(next === 'light' ? 'Light mode on' : (amoled ? 'AMOLED Dark mode on' : 'Dark mode on'));
      });

      /* ================= RENDER SKILLS ================= */
      const skillsGrid = document.getElementById('skillsGrid');
      function renderSkills(filter) {
        if (!skillsGrid) return;
        const filtered = filter === 'all'
          ? SKILLS_DATA
          : SKILLS_DATA.filter(function (s) { return s.category === filter; });

        skillsGrid.innerHTML = filtered.map(function (group) {
          const pills = group.items.map(function (item) {
            return '<span class="px-3 py-1.5 rounded-xl text-xs font-medium border" style="border-color: var(--border-subtle); background: var(--bg-pill); color: var(--text-primary);">' + item + '</span>';
          }).join('');
          return (
            '<div class="ui-card fade-swap rounded-2xl p-5 flex flex-col gap-4">' +
              '<div class="flex items-center gap-3">' +
                '<span class="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center shrink-0">' +
                  '<i data-lucide="' + group.icon + '" class="w-5 h-5"></i>' +
                '</span>' +
                '<div>' +
                  '<h3 class="font-bold text-sm" style="color: var(--text-primary);">' + group.title + '</h3>' +
                  '<div class="text-[11px] font-medium text-blue-600">' + group.subtitle + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="flex flex-wrap gap-2">' + pills + '</div>' +
            '</div>'
          );
        }).join('');
        if (window.lucide) window.lucide.createIcons();
      }

      document.querySelectorAll('.skill-filter-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.querySelectorAll('.skill-filter-btn').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          renderSkills(btn.getAttribute('data-filter'));
        });
      });

      /* ================= RENDER EXPERIENCE ================= */
      let activeExpId = EXPERIENCE_DATA[0].id;
      const expList = document.getElementById('expList');
      const expDetail = document.getElementById('expDetail');

      function renderExperience() {
        if (!expList || !expDetail) return;
        expList.innerHTML = EXPERIENCE_DATA.map(function (item) {
          const isActive = item.id === activeExpId;
          return (
            '<button type="button" data-exp-id="' + item.id + '" aria-pressed="' + isActive + '" class="exp-tab-btn w-full text-left p-4 rounded-2xl border transition-all duration-300 ' + (isActive ? 'shadow-md' : 'hover:-translate-y-0.5') + '" style="background: ' + (isActive ? 'var(--bg-card-solid)' : 'var(--bg-card)') + '; border-color: ' + (isActive ? 'var(--accent-blue)' : 'var(--border-subtle)') + ';">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ' + (isActive ? 'bg-blue-600 text-white' : 'bg-blue-600/10 text-blue-600') + '">' + item.tag + '</span>' +
                '<span class="font-mono-tech text-[10px]" style="color: var(--text-muted);">' + (item.period.includes('&') ? item.period.match(/\d{4}/g).join(' – ') : item.period) + '</span>' +
              '</div>' +
              '<div class="font-bold text-sm mt-2" style="color: var(--text-primary);">' + item.company + '</div>' +
              '<div class="text-xs mt-0.5" style="color: var(--text-secondary);">' + item.role + '</div>' +
            '</button>'
          );
        }).join('');

        const active = EXPERIENCE_DATA.find(function (e) { return e.id === activeExpId; }) || EXPERIENCE_DATA[0];
        expDetail.innerHTML =
          '<div class="fade-swap">' +
            '<div class="flex flex-wrap items-start justify-between gap-3 pb-4 border-b" style="border-color: var(--border-subtle);">' +
              '<div>' +
                '<span class="font-mono-tech text-xs font-semibold text-blue-600">' + active.period + '</span>' +
                '<h3 class="text-xl font-extrabold mt-1">' + active.role + '</h3>' +
                '<p class="text-sm font-medium mt-0.5" style="color: var(--text-secondary);">' + active.company + '</p>' +
              '</div>' +
              '<span class="px-3 py-1 rounded-full text-xs font-semibold bg-blue-600/10 text-blue-600 border border-blue-600/20">' + active.tag + '</span>' +
            '</div>' +
            '<ul class="mt-5 space-y-3">' +
              active.highlights.map(function (h) {
                return (
                  '<li class="flex items-start gap-3 text-sm leading-relaxed" style="color: var(--text-secondary);">' +
                    '<span class="w-2 h-2 rounded-full bg-blue-600 mt-2 shrink-0"></span>' +
                    '<span>' + h + '</span>' +
                  '</li>'
                );
              }).join('') +
            '</ul>' +
          '</div>';

        document.querySelectorAll('.exp-tab-btn').forEach(function (btn) {
          btn.addEventListener('click', function () {
            activeExpId = btn.getAttribute('data-exp-id');
            renderExperience();
            expList.querySelector('[data-exp-id="' + activeExpId + '"]').focus({ preventScroll: true });
          });
        });
      }

      /* ================= RENDER PROJECTS & MODAL ================= */
      const projectsGrid = document.getElementById('projectsGrid');
      const projectModal = document.getElementById('projectModal');

      function openProjectModal(projId) {
        const proj = PROJECTS_DATA.find(function (p) { return p.id === projId; });
        if (!proj || !projectModal) return;
        document.getElementById('modalBadge').textContent = proj.badge;
        document.getElementById('modalTitle').textContent = proj.title;
        document.getElementById('modalSummary').textContent = proj.summary;
        document.getElementById('modalBullets').innerHTML = proj.bullets.map(function (b) {
          return '<li class="flex items-start gap-2.5"><span class="w-2 h-2 rounded-full bg-blue-600 mt-2 shrink-0"></span><span>' + b + '</span></li>';
        }).join('');
        document.getElementById('modalTags').innerHTML = proj.components.map(function (c) {
          return '<span class="px-3 py-1 rounded-xl text-xs font-mono-tech font-medium border" style="border-color: var(--border-subtle); background: var(--bg-pill); color: var(--text-primary);">' + c + '</span>';
        }).join('');
        projectModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      }

      function closeProjectModal() {
        if (!projectModal) return;
        projectModal.classList.add('hidden');
        document.body.style.overflow = '';
      }

      function renderProjects(filter) {
        if (!projectsGrid) return;
        const list = filter === 'all'
          ? PROJECTS_DATA
          : PROJECTS_DATA.filter(function (p) { return p.category === filter; });

        projectsGrid.innerHTML = list.map(function (proj) {
          const tags = proj.components.slice(0, 4).map(function (c) {
            return '<span class="px-2.5 py-1 rounded-lg text-[11px] font-mono-tech border" style="border-color: var(--border-subtle); background: var(--bg-pill); color: var(--text-secondary);">' + c + '</span>';
          }).join('');
          return (
            '<article class="ui-card fade-swap rounded-3xl p-6 flex flex-col justify-between gap-4">' +
              '<div class="space-y-3">' +
                '<div class="flex flex-wrap items-center justify-between gap-2">' +
                  '<span class="text-[11px] font-semibold px-3 py-1 rounded-full bg-blue-600/10 text-blue-600">' + proj.badge + '</span>' +
                  '<span class="font-mono-tech text-xs font-bold text-sky-600">' + proj.metric + '</span>' +
                '</div>' +
                '<h3 class="text-lg font-extrabold leading-snug">' + proj.title + '</h3>' +
                '<p class="text-sm leading-relaxed" style="color: var(--text-secondary);">' + proj.summary + '</p>' +
                '<div class="flex flex-wrap gap-1.5 pt-1">' + tags + '</div>' +
              '</div>' +
              '<div class="pt-3 border-t flex items-center justify-between" style="border-color: var(--border-subtle);">' +
                '<button type="button" data-proj-id="' + proj.id + '" class="proj-detail-btn inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline">' +
                  '<span>View details</span>' +
                  '<i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>' +
                '</button>' +
              '</div>' +
            '</article>'
          );
        }).join('');

        if (window.lucide) window.lucide.createIcons();
        document.querySelectorAll('.proj-detail-btn').forEach(function (btn) {
          btn.addEventListener('click', function () {
            openProjectModal(btn.getAttribute('data-proj-id'));
          });
        });
      }

      document.querySelectorAll('.proj-filter-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.querySelectorAll('.proj-filter-btn').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          renderProjects(btn.getAttribute('data-filter'));
        });
      });

      document.getElementById('closeProjectModalBtn').addEventListener('click', closeProjectModal);
      projectModal.addEventListener('click', function (e) {
        if (e.target === projectModal) closeProjectModal();
      });

      /* ================= RESUME MODAL, PDF VIEWER & BLOB DOWNLOAD ================= */
      const resumeModal = document.getElementById('resumeModal');
      const downloadCvBtn = document.getElementById('downloadCvBtn');
      const openCvBtn = document.getElementById('openCvBtn');
      const cvPdfViewerWrap = document.getElementById('cvPdfViewerWrap');
      const cvPdfFrame = document.getElementById('cvPdfFrame');
      let cachedCvBlobUrl = null;

      function getCvUrl() {
        if (cachedCvBlobUrl) return cachedCvBlobUrl;
        const rawHref = (downloadCvBtn && downloadCvBtn.getAttribute('href')) || 'Hemantha_Gowda_K_CV.pdf';
        if (rawHref.indexOf('data:application/pdf;base64,') === 0) {
          try {
            const b64 = rawHref.split(',')[1];
            const bin = atob(b64);
            const len = bin.length;
            const bytes = new Uint8Array(len);
            for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
            const blob = new Blob([bytes], { type: 'application/pdf' });
            cachedCvBlobUrl = URL.createObjectURL(blob);
            return cachedCvBlobUrl;
          } catch (err) {
            return rawHref;
          }
        }
        return rawHref;
      }

      function loadCvPreview() {
        if (!cvPdfFrame || !cvPdfViewerWrap) return;
        const url = getCvUrl();
        if (url) {
          if (cvPdfFrame.getAttribute('src') !== url) {
            cvPdfFrame.setAttribute('src', url);
          }
          cvPdfViewerWrap.classList.remove('hidden');
        }
      }

      function openResumeModal() {
        resumeModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        loadCvPreview();
      }
      function closeResumeModal() {
        resumeModal.classList.add('hidden');
        document.body.style.overflow = '';
      }

      if (downloadCvBtn) {
        downloadCvBtn.addEventListener('click', function (e) {
          const rawHref = downloadCvBtn.getAttribute('href') || '';
          if (rawHref.indexOf('data:application/pdf;base64,') === 0) {
            e.preventDefault();
            const url = getCvUrl();
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Hemantha_Gowda_K_CV.pdf';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            showToast('Downloading Hemantha_Gowda_K_CV.pdf');
          } else {
            showToast('Downloading Hemantha_Gowda_K_CV.pdf');
          }
        });
      }

      if (openCvBtn) {
        openCvBtn.addEventListener('click', function (e) {
          const rawHref = openCvBtn.getAttribute('href') || '';
          if (rawHref.indexOf('data:application/pdf;base64,') === 0) {
            e.preventDefault();
            const url = getCvUrl();
            loadCvPreview();
            const win = window.open(url, '_blank', 'noopener');
            if (!win && cvPdfViewerWrap) {
              cvPdfViewerWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              showToast('CV opened in preview below');
            }
          }
        });
      }

      document.getElementById('openResumeModalBtn').addEventListener('click', openResumeModal);
      document.getElementById('closeResumeModalBtn').addEventListener('click', closeResumeModal);
      resumeModal.addEventListener('click', function (e) { if (e.target === resumeModal) closeResumeModal(); });

      [projectModal, resumeModal].forEach(function (modal) {
        let opener = null, open = false;
        new MutationObserver(function () {
          const now = !modal.classList.contains('hidden');
          if (now === open) return;
          open = now;
          if (now) { opener = document.activeElement; modal.querySelector('button').focus(); }
          else if (opener && opener.isConnected) opener.focus();
        }).observe(modal, { attributes: true, attributeFilter: ['class'] });
        modal.addEventListener('keydown', function (e) {
          if (e.key !== 'Tab') return;
          const f = modal.querySelectorAll('a[href], button');
          const edge = e.shiftKey ? f[0] : f[f.length - 1];
          if (document.activeElement === edge) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus(); }
        });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { closeProjectModal(); closeResumeModal(); setMenu(false); }
      });

      /* ================= COPY & CONTACT FORM ================= */
      document.getElementById('heroCopyEmailBtn').addEventListener('click', function () {
        copyToClipboard('ghemanth098@gmail.com', 'Email copied: ghemanth098@gmail.com');
      });

      document.querySelectorAll('.copy-trigger').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const val = btn.getAttribute('data-copy');
          copyToClipboard(val, 'Copied: ' + val);
        });
      });

      document.getElementById('contactForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const clean = function (v) { return String(v || '').replace(/[<>]/g, '').trim().slice(0, 1200); };
        const name = clean(document.getElementById('senderName').value);
        const subject = clean(document.getElementById('senderSubject').value);
        const message = clean(document.getElementById('senderMessage').value);
        const body = 'From: ' + name + '\n\n' + message;
        copyToClipboard(body, 'Draft copied & opening mail client...');
        const mailto = 'mailto:ghemanth098@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        window.location.href = mailto;
      });

      /* ================= MOBILE MENU, SCROLL SPY & SMOOTH REVEAL ================= */
      const mobileMenuBtn = document.getElementById('mobileMenuBtn');
      const mobileMenu = document.getElementById('mobileMenu');
      function setMenu(open) {
        mobileMenu.classList.toggle('hidden', !open);
        mobileMenuBtn.setAttribute('aria-expanded', String(open));
        handleNavBg();
      }
      mobileMenuBtn.addEventListener('click', function () { setMenu(mobileMenu.classList.contains('hidden')); });
      mobileMenu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
      function handleNavBg() {
        const solid = window.scrollY > 18 || !mobileMenu.classList.contains('hidden');
        const nav = document.getElementById('navbar');
        nav.style.background = solid ? 'var(--bg-card)' : 'transparent';
        nav.style.borderBottomColor = solid ? 'var(--border-subtle)' : 'transparent';
        nav.style.backdropFilter = solid ? 'blur(16px)' : 'none';
      }

      const scrollProgress = document.getElementById('scrollProgress');
      const navLinks = document.querySelectorAll('.nav-link');
      const sections = ['current-role', 'skills', 'lab', 'experience', 'projects', 'education', 'contact']
        .map(function (id) { return document.getElementById(id); })
        .filter(Boolean);

      function handleScroll() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        scrollProgress.style.width = pct + '%';

        handleNavBg();

        let currentId = '';
        sections.forEach(function (sec) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= 180) currentId = sec.id;
        });
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('data-section') === currentId);
        });
      }
      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();

      if ('IntersectionObserver' in window) {
        const revealEls = document.querySelectorAll('.reveal-section');
        const io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.remove('reveal-pending');
              entry.target.classList.add('reveal-shown');
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

        revealEls.forEach(function (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top > window.innerHeight * 0.95) {
            el.classList.add('reveal-pending');
            io.observe(el);
          } else {
            el.classList.add('reveal-shown');
          }
        });
      }

      /* ================= INTERACTIVE PLL OSCILLOSCOPE CANVAS ================= */
      const scopeCanvas = document.getElementById('pllScopeCanvas');
      const scopeReadout = document.getElementById('scopeReadout');
      let scopeMode = 'vco';
      let scopePhase = 0;
      let scopeRunning = false;
      let scopeVisible = true;

      document.querySelectorAll('.scope-mode-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.querySelectorAll('.scope-mode-btn').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          scopeMode = btn.getAttribute('data-mode');
          redraw();
          if (scopeMode === 'vco') {
            scopeReadout.textContent = 'CH1: 10.7 GHz · 4.25 ps/stage · 26.26 µW';
          } else if (scopeMode === 'ref') {
            scopeReadout.textContent = 'REF: 100 MHz Clock · Integer-N Divider (÷100)';
          } else {
            scopeReadout.textContent = 'CH1: 10.7 GHz (New) vs CH2: 7.0 GHz (Prior 45 nm)';
          }
        });
      });

      function drawOscilloscope() {
        if (!scopeCanvas) return;
        const rect = scopeCanvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        if (scopeCanvas.width !== Math.floor(rect.width * dpr) || scopeCanvas.height !== Math.floor(rect.height * dpr)) {
          scopeCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
          scopeCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
        }
        const ctx = scopeCanvas.getContext('2d');
        const w = scopeCanvas.width;
        const h = scopeCanvas.height;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = currentTheme === 'light' ? 'rgba(115, 115, 115, 0.10)' : 'rgba(163, 163, 163, 0.14)';
        ctx.lineWidth = 1 * dpr;
        for (let i = 1; i < 8; i++) {
          const x = (w / 8) * i;
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let j = 1; j < 4; j++) {
          const y = (h / 4) * j;
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }

        const midY = h * 0.56;
        const amp = h * 0.27;
        const primaryWave = currentTheme === 'light' ? '#171717' : '#e5e5e5';
        const secondaryWave = currentTheme === 'light' ? '#737373' : '#a3a3a3';

        if (scopeMode === 'vco') {
          ctx.strokeStyle = primaryWave;
          ctx.lineWidth = 2.4 * dpr;
          ctx.shadowColor = 'rgba(115, 115, 115, 0.35)';
          ctx.shadowBlur = 8 * dpr;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 2 * dpr) {
            const t = (x / w) * Math.PI * 16 + scopePhase;
            const y = midY + Math.sin(t) * amp;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.shadowBlur = 0;
        } else if (scopeMode === 'ref') {
          ctx.strokeStyle = secondaryWave;
          ctx.lineWidth = 2.4 * dpr;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 2 * dpr) {
            const t = (x / w) * Math.PI * 4 + scopePhase * 0.45;
            const sq = Math.sin(t) >= 0 ? -1 : 1;
            const y = midY + sq * (amp * 0.82);
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        } else {
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.9 * dpr;
          ctx.setLineDash([6 * dpr, 4 * dpr]);
          ctx.beginPath();
          for (let x = 0; x <= w; x += 2 * dpr) {
            const t = (x / w) * Math.PI * 10.5 + scopePhase * 0.72;
            const y = midY + Math.sin(t) * (amp * 0.72);
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.strokeStyle = primaryWave;
          ctx.lineWidth = 2.4 * dpr;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 2 * dpr) {
            const t = (x / w) * Math.PI * 16 + scopePhase;
            const y = midY + Math.sin(t) * amp;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }

        scopeRunning = scopeVisible;
        if (scopeRunning) { scopePhase += 0.055; window.__pllRafId = requestAnimationFrame(drawOscilloscope); }
      }

      /* ================= AMBIENT CIRCUIT NODE CANVAS ================= */
      const bgCanvas = document.getElementById('bgCircuitCanvas');
      const nodes = [];
      function initCircuitNodes() {
        if (!bgCanvas) return;
        bgCanvas.width = window.innerWidth;
        bgCanvas.height = window.innerHeight;
        nodes.length = 0;
        const count = Math.min(90, Math.floor((bgCanvas.width * bgCanvas.height) / 14000));
        for (let i = 0; i < count; i++) {
          nodes.push({
            x: Math.random() * bgCanvas.width,
            y: Math.random() * bgCanvas.height,
            vx: 0,
            vy: -0.08 - Math.random() * 0.22,
            r: 0.5 + Math.random() * 1.1
          });
        }
      }

      function drawCircuitBg() {
        if (!bgCanvas) return;
        const ctx = bgCanvas.getContext('2d');
        const w = bgCanvas.width;
        const h = bgCanvas.height;
        ctx.clearRect(0, 0, w, h);

        const dotColor = currentTheme === 'light' ? 'rgba(115, 115, 115, 0.28)' : 'rgba(163, 163, 163, 0.35)';
        const lineColor = currentTheme === 'light' ? 'rgba(115, 115, 115, 0.08)' : 'rgba(163, 163, 163, 0.10)';

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0) n.y = h;

          ctx.fillStyle = dotColor;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();

          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dist = Math.hypot(n.x - m.x, n.y - m.y);
            if (dist < 0) {
              ctx.strokeStyle = lineColor;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.stroke();
            }
          }
        }
        if (!reduced) requestAnimationFrame(drawCircuitBg);
      }

      function redraw() {
        if (!scopeRunning) drawOscilloscope();
        if (reduced) drawCircuitBg();
      }
      window.addEventListener('resize', function () {
        if (window.innerWidth !== bgCanvas.width) { initCircuitNodes(); redraw(); }
        if (window.innerWidth >= 1024) setMenu(false);
      });
      if ('IntersectionObserver' in window && scopeCanvas) {
        new IntersectionObserver(function (e) {
          scopeVisible = e[0].isIntersecting;
          if (scopeVisible && !scopeRunning) {
            if (window.__pllRafId) cancelAnimationFrame(window.__pllRafId);
            drawOscilloscope();
          }
        }, { threshold: 0.01 }).observe(scopeCanvas);
      }
      if (scopeCanvas && !scopeRunning) {
        scopeVisible = true;
        drawOscilloscope();
      }
      document.addEventListener('click', function (e) {
        if (e.target.closest('.pill-btn')) syncPressed();
      });
      function syncPressed() {
        document.querySelectorAll('.pill-btn').forEach(function (b) { b.setAttribute('aria-pressed', b.classList.contains('active')); });
      }

      /* ================= INIT ================= */
      applyTheme(currentTheme);
      renderSkills('all');
      renderExperience();
      renderProjects('all');
      initCircuitNodes();
      drawCircuitBg();
      drawOscilloscope();
      syncPressed();

      const rig = document.getElementById('rig');
      function setMotor(on) {
        rig.classList.toggle('run', on);
        document.getElementById('rigState').textContent = on ? 'Motor running' : 'Motor stopped';
      }
      document.getElementById('rigStart').addEventListener('click', function () { setMotor(true); });
      document.getElementById('rigStop').addEventListener('click', function () { setMotor(false); });
      if ('IntersectionObserver' in window && rig) {
        const once = new IntersectionObserver(function (e) {
          if (e[0].isIntersecting) { setTimeout(function () { setMotor(true); }, 450); once.disconnect(); }
        }, { threshold: 0.25 });
        once.observe(rig);
      }
      if (!reduced) {
        document.querySelectorAll('#hero .ui-card > div:first-child').forEach(function (el) {
          const text = el.textContent, m = text.match(/^[\d.]+/);
          if (!m) return;
          const end = parseFloat(m[0]), digits = (m[0].split('.')[1] || '').length;
          let start = null;
          requestAnimationFrame(function step(t) {
            start = start || t;
            const k = Math.min(1, (t - start) / 1400);
            el.textContent = k < 1 ? (end * (1 - Math.pow(1 - k, 3))).toFixed(digits) + text.slice(m[0].length) : text;
            if (k < 1) requestAnimationFrame(step);
          });
        });
      }
      if (window.lucide) window.lucide.createIcons();
    })();
