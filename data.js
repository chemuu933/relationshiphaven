/**
 * Relationship Haven Organization (RHO)
 * Complete Site Data Store & Dynamic Content Engine
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.RHO_DATA = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var STORAGE_KEY = '_rho_datastore_v2';
  var AUTH_KEY = '_rho_sec_tok_v1';
  var LOCKOUT_KEY = '_rho_lockout_v1';

  var DEFAULT_DATA = {
    // 1. Organization & Contact Details
    organization: {
      name: "Relationship Haven Organization",
      tagline: "Bridging Humanity Gaps",
      email: "relationshiphaven001@gmail.com",
      phone: "", // Set in portal, e.g. "+254 700 000 000"
      location: "Nairobi County, Kenya",
      facebook: "Relationship Haven Organization",
      facebookUrl: "https://www.facebook.com/search/top?q=Relationship%20Haven%20Organization",
      youtubeUrl: "https://www.youtube.com/@beyondthespotlightwithvickie",
      featuredVideoEmbed: "https://www.youtube.com/embed/cAtB_b-ZNaU?si=NCBio01thE7Cdxrv",
      featuredVideoLink: "https://youtu.be/cAtB_b-ZNaU?si=NCBio01thE7Cdxrv",
      featuredVideoTitle: "Featured video from Beyond the Spotlight with Vickie",
      featuredVideoSubtitle: "The role of Yoga in Mental Health",
      registrationNotice: "Registration details to be published once verified."
    },

    // 2. Home Page Content
    home: {
      heroSlogan: "Bridging Humanity Gaps",
      heroTitle: "Peaceful, inclusive and empowered communities start with people who show up for each other.",
      heroLead: "Relationship Haven Organization (RHO) works with young people, women, men and marginalized communities in Nairobi County, Kenya, on mental health, peace, inclusion and opportunity.",
      heroBtn1Text: "Join us as a volunteer",
      heroBtn1Link: "get-involved.html#involved",
      heroBtn2Text: "Learn about our work",
      heroBtn2Link: "programmes.html",
      introSlogan: "A community-based organization in Nairobi",
      introTitle: "Building peaceful, inclusive and empowered communities together.",
      introLead: "Relationship Haven Organization works alongside young people, women, men and marginalized communities to strengthen wellbeing, peace and opportunity.",
      introBtnText: "Get to know RHO",
      introBtnLink: "about.html",
      exploreSlogan: "Explore RHO",
      exploreTitle: "Find the work that matters to you"
    },

    // 3. About Page Content
    about: {
      slogan: "About RHO",
      title: "Who we are",
      p1: "RHO is a community-based organization committed to bridging humanity gaps. We use community programmes, psychosocial support, wellness activities, civic education, peacebuilding and partnerships to strengthen individual and community resilience.",
      p2: "We work alongside community leaders, government structures, civil society, faith-based organizations and other partners.",
      vision: "A peaceful, inclusive and empowered society where every individual can live with dignity, access opportunities, and contribute meaningfully to community development.",
      mission: "To bridge humanity gaps by empowering individuals and communities through mental health and wellness, peacebuilding, inclusion, civic engagement, volunteerism, PCVE and socio-economic empowerment.",
      valuesTitle: "What we stand for",
      values: [
        { title: "Dignity", desc: "Every person deserves respect and the chance to live with dignity." },
        { title: "Inclusion", desc: "Participation and opportunity regardless of circumstances." },
        { title: "Peace", desc: "Dialogue, tolerance and community cohesion." },
        { title: "Compassion", desc: "Empathy and understanding in every challenge we meet." },
        { title: "Integrity", desc: "Accountability, transparency and responsible leadership." },
        { title: "Volunteerism", desc: "Giving time, skills and resources to community development." },
        { title: "Empowerment", desc: "Knowledge, skills and opportunities for all." },
        { title: "Partnership", desc: "Working with communities, government, civil society and the private sector." }
      ]
    },

    // 4. Programme Areas Data
    programmes: [
      {
        id: "prog-1",
        title: "Mental health and wellness",
        shortName: "Mental health",
        items: [
          "Mental health awareness",
          "Psychosocial support",
          "Yoga and physical wellness",
          "Meditation and grounding",
          "Youth mental health",
          "Men's mental health",
          "Women's and maternal mental health awareness",
          "Referral and service linkages"
        ]
      },
      {
        id: "prog-2",
        title: "Peacebuilding and social cohesion",
        shortName: "Peace",
        items: [
          "Community dialogue",
          "Peace education",
          "Youth peace engagement",
          "Interfaith engagement",
          "Conflict prevention",
          "Community cohesion"
        ]
      },
      {
        id: "prog-3",
        title: "Preventing and countering violent extremism (PCVE)",
        shortName: "PCVE",
        items: [
          "Youth engagement",
          "Community awareness",
          "Dialogue",
          "Resilience building",
          "Interfaith engagement",
          "Stakeholder linkages"
        ]
      },
      {
        id: "prog-4",
        title: "Marginalized inclusivity",
        shortName: "Inclusion",
        items: [
          "Equal participation",
          "Dignity",
          "Access to opportunities",
          "Social inclusion",
          "Community support",
          "Rights and service awareness"
        ]
      },
      {
        id: "prog-5",
        title: "Volunteerism for development",
        shortName: "Volunteer",
        items: [
          "Volunteer mobilization",
          "Community development",
          "Mental health awareness",
          "Peacebuilding",
          "Civic engagement",
          "Youth empowerment"
        ]
      },
      {
        id: "prog-6",
        title: "Civic engagement",
        shortName: "Civic",
        items: [
          "Civic education",
          "Governance awareness",
          "Leadership and accountability",
          "Community participation",
          "Rights and responsibilities",
          "Youth participation"
        ]
      },
      {
        id: "prog-7",
        title: "Socio-economic empowerment",
        shortName: "Empower",
        items: [
          "Youth empowerment",
          "Skills and entrepreneurship awareness",
          "Opportunity linkages",
          "Community economic initiatives",
          "Economic literacy"
        ]
      }
    ],

    // 5. Impact Stories
    impactStory: {
      kicker: "Impact story",
      title: "Sometimes, the deepest pain a child carries is not written on their face.",
      image: "img1.jpeg",
      intro: "On this day, our Director, Hon. Francisco Miller, had an encounter with a young boy from one of the schools in Nairobi. What began as a simple conversation turned into a deeply moving moment that reminded us of the invisible struggles many children face in our schools and communities.",
      body: [
        "As they talked, the boy shared a story that touched the heart. Living with his grandmother, he spoke of one simple desire that many children may take for granted: he just wants to see his father.",
        "A child's wish to see their parent may sound ordinary to some, but for this young boy, it carries a weight of longing, unanswered questions, and an emptiness that words can hardly explain.",
        "As he narrated his story through tears, Hon. Miller listened. He was captivated not by the boy's circumstances, but by the child behind the pain—a young soul with dreams, potential, and a future worth fighting for.",
        "In that moment, Hon. Miller saw more than a vulnerable child. He saw a young man who deserves guidance, encouragement, and an opportunity to grow into the great man he has the potential to become. He expressed his desire to mentor the boy and walk alongside him as he navigates life, offering him hope, direction, and the reassurance that his story does not have to end in pain.",
        "Because sometimes, changing a child's life begins with something as simple as listening.",
        "Across our schools, many children are carrying burdens far heavier than their little shoulders should have to bear. Family separation, absent parents, domestic conflict, neglect, poverty, loneliness, and dysfunctional family environments can deeply affect a child's emotional and psychological well-being.",
        "Behind declining academic performance, sudden changes in behaviour, withdrawal from friends, anger, or unexplained sadness, there may be a child silently asking for help.",
        "Mental health among children is a concern we can no longer afford to ignore. When emotional pain goes unnoticed or unsupported, some children may experience severe distress, hopelessness, and even suicidal thoughts.",
        "We must not wait until a child breaks down before we pay attention. We must not dismiss their tears as childish behaviour or assume that providing food, clothing, and school fees is enough. Children also need emotional safety, affection, meaningful conversations, and adults who are willing to listen without judgment.",
        "Every teacher, parent, guardian, community leader, and organisation has a role to play in creating an environment where children feel safe enough to speak about what hurts them.",
        "To every parent who is absent, every guardian raising a child under difficult circumstances, and every adult responsible for a young life: please remember that your presence, words, and actions can shape a child's understanding of themselves and the world around them.",
        "Children do not need perfect parents. They need responsible adults who make an effort to love them, protect them, guide them, and show up when it matters.",
        "And to every child who feels forgotten, rejected, or alone: your circumstances do not define your worth. Your story matters. Your dreams matter. You deserve love, support, and a future filled with possibilities.",
        "At Relationship Haven Organization, this encounter is a reminder that community work must go beyond programmes and public gatherings. We must create spaces where children can express themselves, access psychosocial support, receive mentorship, and find trusted adults who can help them navigate life's challenges.",
        "Hon. Francisco Miller's willingness to mentor this young boy reflects a simple but powerful truth: we may not be able to change every difficult circumstance a child faces, but we can choose to become part of their support system."
      ]
    },

    // 6. News & Announcements (Haven Media)
    news: [
      {
        id: "news-1",
        title: "Haven Media Inaugural Feature: The Role of Yoga in Mental Health",
        category: "Mental Health",
        date: "2026-10-15",
        author: "Hon. Francisco Miller",
        excerpt: "Watch our premiere video feature in collaboration with Beyond the Spotlight with Vickie, exploring somatic grounding, breathwork, and emotional healing.",
        content: "Mental health and psychosocial wellbeing are fundamental to individual resilience and community growth. Through Haven Media, RHO is proud to share our first video discussion exploring how yoga, conscious breathing, and mindful movement relieve trauma, reduce stress, and restore balance in young people and families. We invite everyone to watch and share.",
        image: "r4.jpeg",
        link: "https://youtu.be/cAtB_b-ZNaU?si=NCBio01thE7Cdxrv",
        status: "published"
      }
    ],

    // 7. Projects & Activities
    activities: [
      {
        id: "act-1",
        title: "Community Outreach",
        category: "Community Outreach",
        status: "completed",
        date: "October 2026",
        location: "Nairobi County",
        image: "r3.jpeg",
        description: "Engaging children and caregivers directly within grassroots neighborhoods, offering emotional safety and listening to invisible burdens."
      },
      {
        id: "act-2",
        title: "Wellness and Dialogue",
        category: "Mental Health",
        status: "completed",
        date: "October 2026",
        location: "Nairobi County",
        image: "r4.jpeg",
        description: "Promoting physical wellness, meditation, and structured community dialogues on youth and men's mental health."
      },
      {
        id: "act-3",
        title: "Youth Engagement",
        category: "Youth Empowerment",
        status: "completed",
        date: "October 2026",
        location: "Nairobi County",
        image: "r5.jpeg",
        description: "Mentoring young boys and girls, building life skills, and opening avenues for constructive civic participation."
      },
      {
        id: "act-4",
        title: "Peace and Inclusion",
        category: "Peacebuilding",
        status: "completed",
        date: "October 2026",
        location: "Nairobi County",
        image: "r6.jpeg",
        description: "Facilitating interfaith and cross-community cohesion to overcome marginalization and counter violent extremism."
      },
      {
        id: "act-5",
        title: "Volunteer Support",
        category: "Volunteerism",
        status: "completed",
        date: "October 2026",
        location: "Nairobi County",
        image: "r7.jpeg",
        description: "Mobilizing local volunteers to stand with vulnerable community members and support community development."
      }
    ],

    // 8. Partners
    partners: [
      { id: "p1", name: "M1", logo: "m1 logo.jpeg" },
      { id: "p2", name: "K", logo: "k.logo.jpeg" },
      { id: "p3", name: "G", logo: "glogo.jpeg" },
      { id: "p4", name: "IJL", logo: "IJL LOGO.jpeg" },
      { id: "p5", name: "I", logo: "ILOGO.jpeg" },
      { id: "p6", name: "Inuka", logo: "INUKA LOGO.jpeg" },
      { id: "p7", name: "Fire Frost", logo: "FIRE FROST LOGO.jpeg" },
      { id: "p8", name: "B", logo: "blogo.jpeg" },
      { id: "p9", name: "N", logo: "nlogo.jpeg" }
    ],

    // 9. Pathways (Get Involved)
    pathways: [
      {
        id: "path-1",
        title: "Volunteer",
        topic: "Volunteer",
        desc: "Give your time and skills to community development, wellness, peace and civic projects.",
        btnText: "Express interest →"
      },
      {
        id: "path-2",
        title: "Partner with RHO",
        topic: "Partnership",
        desc: "Collaborate as a government body, civil society group, faith institution, school or funder.",
        btnText: "Start a conversation →"
      },
      {
        id: "path-3",
        title: "Support our programmes",
        topic: "Support",
        desc: "Help us reach more people. Tell us how you would like to contribute.",
        btnText: "Ask how to support →"
      },
      {
        id: "path-4",
        title: "Facilitate or refer",
        topic: "Facilitator or referral",
        desc: "Professional facilitators can offer sessions. For referrals, please contact us directly and do not share personal details publicly.",
        btnText: "Get in touch →"
      }
    ],

    // 10. Privacy Notice
    privacy: {
      p1: "When you use the contact form, RHO asks only for your name, email address and message, so we can reply. We do not publish referral or personal information. Submitted data is kept only as long as needed and then deleted under RHO's retention practice.",
      p2: "Photographs and video involving children or vulnerable people are used only with proper consent and safeguarding. A full privacy policy and terms will be published here before any wider data collection begins."
    },

    availableImages: [
      { label: "Community Outreach (r3.jpeg)", value: "r3.jpeg" },
      { label: "Wellness & Dialogue (r4.jpeg)", value: "r4.jpeg" },
      { label: "Youth Engagement (r5.jpeg)", value: "r5.jpeg" },
      { label: "Peace & Inclusion (r6.jpeg)", value: "r6.jpeg" },
      { label: "Volunteer Support (r7.jpeg)", value: "r7.jpeg" },
      { label: "Child & Mentor Story (img1.jpeg)", value: "img1.jpeg" },
      { label: "Organization Logo (logo.jpg)", value: "logo.jpg" }
    ]
  };

  // Safe Storage wrappers
  var memStore = {};
  function safeGetLocal(key) {
    try {
      if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
    } catch (e) {}
    return memStore[key] || null;
  }

  function safeSetLocal(key, val) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(key, val);
        return true;
      }
    } catch (e) {}
    memStore[key] = val;
    return true;
  }

  function safeRemoveLocal(key) {
    try {
      if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
    } catch (e) {}
    delete memStore[key];
  }

  function safeGetSession(key) {
    try {
      if (typeof sessionStorage !== 'undefined') return sessionStorage.getItem(key);
    } catch (e) {}
    return memStore['__sess_' + key] || null;
  }

  function safeSetSession(key, val) {
    try {
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem(key, val);
        return true;
      }
    } catch (e) {}
    memStore['__sess_' + key] = val;
    return true;
  }

  function safeRemoveSession(key) {
    try {
      if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem(key);
    } catch (e) {}
    delete memStore['__sess_' + key];
  }

  function dispatchUpdate(detail) {
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
      try {
        window.dispatchEvent(new CustomEvent('rho-data-updated', { detail: detail }));
      } catch (e) {}
    }
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function get() {
    try {
      var saved = safeGetLocal(STORAGE_KEY);
      if (saved) {
        var parsed = JSON.parse(saved);
        return Object.assign({}, DEFAULT_DATA, parsed, {
          organization: Object.assign({}, DEFAULT_DATA.organization, parsed.organization || {}),
          home: Object.assign({}, DEFAULT_DATA.home, parsed.home || {}),
          about: Object.assign({}, DEFAULT_DATA.about, parsed.about || {}),
          impactStory: Object.assign({}, DEFAULT_DATA.impactStory, parsed.impactStory || {}),
          privacy: Object.assign({}, DEFAULT_DATA.privacy, parsed.privacy || {}),
          programmes: Array.isArray(parsed.programmes) ? parsed.programmes : DEFAULT_DATA.programmes,
          news: Array.isArray(parsed.news) ? parsed.news : DEFAULT_DATA.news,
          activities: Array.isArray(parsed.activities) ? parsed.activities : DEFAULT_DATA.activities,
          partners: Array.isArray(parsed.partners) ? parsed.partners : DEFAULT_DATA.partners,
          pathways: Array.isArray(parsed.pathways) ? parsed.pathways : DEFAULT_DATA.pathways,
          availableImages: DEFAULT_DATA.availableImages
        });
      }
    } catch (e) {
      console.warn('Could not read stored data:', e);
    }
    return deepClone(DEFAULT_DATA);
  }

  function save(data) {
    try {
      safeSetLocal(STORAGE_KEY, JSON.stringify(data));
      dispatchUpdate(data);
      return true;
    } catch (e) {
      console.error('Error saving data:', e);
      return false;
    }
  }

  function reset() {
    try {
      safeRemoveLocal(STORAGE_KEY);
      dispatchUpdate(deepClone(DEFAULT_DATA));
      return true;
    } catch (e) {
      return false;
    }
  }

  function exportJSON() {
    return JSON.stringify(get(), null, 2);
  }

  function importJSON(jsonStr) {
    try {
      var parsed = JSON.parse(jsonStr);
      if (!parsed || typeof parsed !== 'object') return false;
      save(parsed);
      return true;
    } catch (e) {
      console.error('Invalid JSON input:', e);
      return false;
    }
  }

  function exportDataJs() {
    var data = get();
    return '/**\n * Relationship Haven Organization (RHO) - Exported Site Data\n */\n' +
      'window.RHO_PRELOADED_DATA = ' + JSON.stringify(data, null, 2) + ';\n';
  }

  // Covert Authentication & Brute-force Shield
  var DEFAULT_PASSWORD = 'rho2026';
  var MAX_ATTEMPTS = 5;
  var LOCKOUT_DURATION_MS = 60000; // 60 seconds

  function getLockoutState() {
    var raw = safeGetLocal(LOCKOUT_KEY);
    if (!raw) return { attempts: 0, lockedUntil: 0 };
    try {
      return JSON.parse(raw);
    } catch (e) {
      return { attempts: 0, lockedUntil: 0 };
    }
  }

  function setLockoutState(state) {
    safeSetLocal(LOCKOUT_KEY, JSON.stringify(state));
  }

  function isLockedOut() {
    var st = getLockoutState();
    var now = Date.now();
    if (st.lockedUntil && now < st.lockedUntil) {
      return Math.ceil((st.lockedUntil - now) / 1000);
    }
    return false;
  }

  function recordFailedAttempt() {
    var st = getLockoutState();
    st.attempts = (st.attempts || 0) + 1;
    if (st.attempts >= MAX_ATTEMPTS) {
      st.lockedUntil = Date.now() + LOCKOUT_DURATION_MS;
      st.attempts = 0;
    }
    setLockoutState(st);
  }

  function resetLockout() {
    safeRemoveLocal(LOCKOUT_KEY);
  }

  function verifyPassword(pass) {
    var stored = safeGetLocal(AUTH_KEY) || DEFAULT_PASSWORD;
    return pass === stored;
  }

  function setPassword(newPass) {
    if (!newPass || newPass.length < 4) return false;
    safeSetLocal(AUTH_KEY, newPass);
    return true;
  }

  function isAuthenticated() {
    return safeGetSession('_rho_auth_active') === 'true';
  }

  function login(pass) {
    var lockedSeconds = isLockedOut();
    if (lockedSeconds) {
      return { success: false, locked: true, seconds: lockedSeconds };
    }

    if (verifyPassword(pass)) {
      resetLockout();
      safeSetSession('_rho_auth_active', 'true');
      return { success: true };
    } else {
      recordFailedAttempt();
      var afterLock = isLockedOut();
      return { success: false, locked: Boolean(afterLock), seconds: afterLock || 0 };
    }
  }

  function logout() {
    safeRemoveSession('_rho_auth_active');
  }

  return {
    get: get,
    save: save,
    reset: reset,
    exportJSON: exportJSON,
    importJSON: importJSON,
    exportDataJs: exportDataJs,
    defaults: DEFAULT_DATA,
    auth: {
      verify: verifyPassword,
      setPassword: setPassword,
      isLoggedIn: isAuthenticated,
      login: login,
      logout: logout,
      defaultPassword: DEFAULT_PASSWORD,
      isLockedOut: isLockedOut
    }
  };
});
