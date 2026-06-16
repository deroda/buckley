document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Sticky Header & Active Link Observer
  // ==========================================
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Highlight navigation link corresponding to visible section
  const sectionObserverOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // trigger when section occupies middle screen
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, sectionObserverOptions);

  sections.forEach(section => sectionObserver.observe(section));


  // ==========================================
  // 2. Mobile Menu Toggle
  // ==========================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');

  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when a nav link or CTA button is clicked
  const closeMenuElements = document.querySelectorAll('.nav-link, .nav-btn');
  closeMenuElements.forEach(el => {
    el.addEventListener('click', () => {
      mobileMenuBtn.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });


  // ==========================================
  // 3. Spatial Strategy Interactive Tab Switcher
  // ==========================================
  const strategyData = [
    {
      tag: "Level 0",
      title: "The Ground Floor Plinth",
      desc: "Designed to drive pedestrian footfall and anchor the community. The plinth features highly permeable, rustic red brick, railway-style arched shopfronts that accommodate independent commercial outlets, food and beverage startup spaces, and essential public assets including a modern, relocated public library.",
      bullets: [
        "Permeable, highly glazed brick arches restoring active streetscapes.",
        "Relocated community library and multi-functional civic assets.",
        "Flexible retail incubators with low initial overheads for local traders."
      ]
    },
    {
      tag: "Levels 1 & 2",
      title: "The Mid-Levels",
      desc: "Designed to drive the daytime economy and support local businesses. The mid-levels feature high-specification, flexible office spaces and coworking tech hubs. Large window spans allow natural light to flood the floorplates, creating an inspiring work environment for remote professionals, startups, and public service offices.",
      bullets: [
        "Flexible office floorplates adaptable for single tenants or co-working layouts.",
        "High-speed fiber connectivity and premium digital infrastructure.",
        "Daytime occupancy supporting Ground Floor retail and F&B trade."
      ]
    },
    {
      tag: "Levels 3 to 5",
      title: "The Canopy Apartments",
      desc: "Providing high-density, low-carbon town centre living. The residential canopy is stepped back from Mold Road to respect the street daylight envelope and solar access. It contains 62 modern apartments with integrated green roofs, timber balcony frameworks, and solar energy capture.",
      bullets: [
        "Stepped-back building envelope with private garden terraces.",
        "Highly insulated timber-frame structure with low embodied carbon.",
        "Solar PV arrays offset communal energy demand."
      ]
    },
    {
      tag: "Precinct-Wide",
      title: "Public Realm & SuDS",
      desc: "A comprehensive landscaping design linking Mold Road to the surrounding retail cores. Features wide pedestrian micro-avenues, a central open-air courtyard plaza, and Sustainable Urban Drainage Systems (SuDS) consisting of rain gardens and permeable block paving.",
      bullets: [
        "Integrated rain gardens and swales to naturalise surface water runoff.",
        "Central town square plaza for outdoor markets, exhibitions, and events.",
        "Pedestrian-first zoning with electric vehicle charge points and cycle parking."
      ]
    }
  ];

  const strategyTabButtons = document.querySelectorAll('.strategy-tab');
  const strategyInfoTag = document.getElementById('strategy-info-tag');
  const strategyInfoTitle = document.getElementById('strategy-info-title');
  const strategyInfoDesc = document.getElementById('strategy-info-desc');
  const strategyBulletsContainer = document.getElementById('strategy-bullets');
  const strategyImages = document.querySelectorAll('.strategy-img');

  strategyTabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // 1. Update active tab styling
      strategyTabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const index = parseInt(btn.getAttribute('data-index'), 10);
      const data = strategyData[index];

      // 2. Fade content out, swap text, fade in
      strategyInfoTag.style.opacity = '0';
      strategyInfoTitle.style.opacity = '0';
      strategyInfoDesc.style.opacity = '0';
      strategyBulletsContainer.style.opacity = '0';

      setTimeout(() => {
        strategyInfoTag.textContent = data.tag;
        strategyInfoTitle.textContent = data.title;
        strategyInfoDesc.textContent = data.desc;

        // Build bullet items
        strategyBulletsContainer.innerHTML = '';
        data.bullets.forEach(bulletText => {
          const bulletDiv = document.createElement('div');
          bulletDiv.className = 'strategy-bullet';
          
          const iconSpan = document.createElement('span');
          iconSpan.className = 'strategy-bullet-icon';
          iconSpan.textContent = '✓';
          
          const textSpan = document.createElement('span');
          textSpan.textContent = bulletText;
          
          bulletDiv.appendChild(iconSpan);
          bulletDiv.appendChild(textSpan);
          strategyBulletsContainer.appendChild(bulletDiv);
        });

        // Fade back in
        strategyInfoTag.style.opacity = '1';
        strategyInfoTitle.style.opacity = '1';
        strategyInfoDesc.style.opacity = '1';
        strategyBulletsContainer.style.opacity = '1';
      }, 200);

      // 3. Update active image
      strategyImages.forEach(img => {
        if (parseInt(img.getAttribute('data-index'), 10) === index) {
          img.classList.add('active');
        } else {
          img.classList.remove('active');
        }
      });
    });
  });

  // CSS transition hooks for strategy text fade
  [strategyInfoTag, strategyInfoTitle, strategyInfoDesc, strategyBulletsContainer].forEach(el => {
    el.style.transition = 'opacity 0.2s ease-in-out';
  });


  // ==========================================
  // 3.5 Financials Dashboard Tab Switcher
  // ==========================================
  const financialTabs = document.querySelectorAll('.financial-tab');
  const financialPanels = document.querySelectorAll('.financial-panel');

  financialTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs and panels
      financialTabs.forEach(t => t.classList.remove('active'));
      financialPanels.forEach(p => p.classList.remove('active'));

      // Add active class to clicked tab
      tab.classList.add('active');

      // Add active class to corresponding panel
      const targetTab = tab.getAttribute('data-tab');
      const targetPanel = document.getElementById(`panel-${targetTab}`);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });


  // ==========================================
  // 4. Roadmap Scroll Highlight Observer
  // ==========================================
  const timelineItems = document.querySelectorAll('.timeline-item');
  const timelineObserverOptions = {
    root: null,
    rootMargin: '0px 0px -150px 0px', // highlight as it enters lower middle screen
    threshold: 0.35
  };

  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Highlight active phase
        timelineItems.forEach(item => item.classList.remove('active'));
        entry.target.classList.add('active');
      }
    });
  }, timelineObserverOptions);

  timelineItems.forEach(item => timelineObserver.observe(item));


  // ==========================================
  // 5. Contact Lead-Capture Form Submission
  // ==========================================
  const prospectusForm = document.getElementById('prospectus-form');
  const successModal = document.getElementById('success-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalBtnClose = document.getElementById('modal-btn-close');
  const modalSuccessMsg = document.getElementById('modal-success-msg');

  prospectusForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const email = document.getElementById('email').value;
    const stakeholderType = document.getElementById('stakeholder-type').value;
    const requestBlueprint = document.getElementById('request-blueprint').checked;

    // Simulate saving form registration data
    console.log('Registering stakeholder interest:', {
      firstName,
      lastName,
      email,
      stakeholderType,
      requestBlueprint,
      timestamp: new Date().toISOString()
    });

    // Customise success popup message
    let successMessage = `Thank you, ${firstName} ${lastName}. Your interest in the Buckley Precinct Regeneration project has been successfully registered.`;
    
    if (requestBlueprint) {
      successMessage += ` The Strategic PDF Prospectus and Masterplan Blueprint has been dispatched to <strong>${email}</strong>. Our coordination team will follow up with you directly.`;
    } else {
      successMessage += ` Our coordination team will contact you shortly regarding updates and stakeholder workshops.`;
    }

    modalSuccessMsg.innerHTML = successMessage;

    // Show modal
    successModal.classList.add('active');

    // Reset form fields
    prospectusForm.reset();
  });

  // Modal closure functions
  const closeModal = () => {
    successModal.classList.remove('active');
  };

  modalCloseBtn.addEventListener('click', closeModal);
  modalBtnClose.addEventListener('click', closeModal);
  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      closeModal();
    }
  });

});
