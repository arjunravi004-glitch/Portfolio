<script setup lang="ts">
import { projects } from '~/data/projects'
import { useMagnetic } from '~/composables/useMagnetic'
const filters = ['All', 'Enterprise', 'Mobile', 'Web']
const activeFilter = ref('All')
const selected = computed(() => projects.filter(p => activeFilter.value === 'All' || p.category === activeFilter.value).slice(0, 6))
const approach = [
  { n:'01', title:'Discover', kicker:'START WITH WHY', glyph:'◎', copy:'Understand the business context, user needs, constraints and the real problem behind the request.' },
  { n:'02', title:'Define', kicker:'FIND THE FOCUS', glyph:'⌗', copy:'Translate requirements into a clear scope, information structure and shared definition of success.' },
  { n:'03', title:'Design', kicker:'MAKE IT TANGIBLE', glyph:'✳', copy:'Explore layouts, map key interactions and build a coherent visual system that supports real tasks.' },
  { n:'04', title:'Validate', kicker:'TEST THE DETAILS', glyph:'◉', copy:'Review prototypes and working builds, check responsive behavior and identify usability or visual gaps.' },
  { n:'05', title:'Deliver', kicker:'MOVE IT FORWARD', glyph:'↗', copy:'Prepare clear handoff, communicate refinements and collaborate with the team through implementation.' }
]
const activeStep = ref(0)
useMagnetic()
</script>

<template>
  <main id="top">
    <section class="hero-section" aria-labelledby="hero-title">
      <div class="hero-topline"><span class="eyebrow"><i class="live-dot"></i> UI/UX · PRODUCT DESIGN · FRONTEND</span><span class="mono">COIMBATORE, INDIA / 2026</span></div>
      <div class="hero-grid">
        <div class="hero-copy">
          <div class="chapter mono">01 <span>DESIGNING WHAT COMES NEXT</span></div>
          <h1 id="hero-title"><span class="hero-line-wrap"><span class="hero-line">Make</span></span><span class="hero-line-wrap"><span class="hero-line">complexity</span></span><span class="hero-line-wrap"><span class="hero-line hero-accent">feel simple.</span></span></h1>
          <p class="hero-intro" data-reveal>I’m <strong>Srinagaarjun</strong> — a Software Engineer in UI/UX. I turn complex requirements into clear digital products, thoughtful interfaces and useful experiences.</p>
          <div class="hero-actions" data-reveal><NuxtLink to="#work" class="button button-lilac" data-magnetic data-cursor-label="EXPLORE">Explore selected work <span>↓</span></NuxtLink><a class="button button-outline" href="/assets/srinagaarjun_uiux_resume.pdf" target="_blank" rel="noopener" data-magnetic data-cursor-label="RÉSUMÉ">View résumé <span>↗</span></a></div>
        </div>
        <div class="hero-scene-note" data-reveal><span class="scene-orbit-label mono">FIG. 01 / INTERACTIVE STUDY</span><span class="scene-scroll-label mono">MOVE YOUR POINTER<br>SCROLL TO TRANSFORM</span><span class="scene-coordinate mono">11°00' N · 76°58' E</span></div>
      </div>
      <div class="hero-foot"><span class="mono">INDEPENDENT THINKING · COLLABORATIVE DELIVERY</span><a href="#point-of-view" class="scroll-cue"><span>SCROLL TO EXPLORE</span><i></i></a><span class="mono">01 / 09</span></div>
    </section>

    <section id="point-of-view" class="manifesto-section" data-reveal><div class="section-index mono">02 / POINT OF VIEW</div><div class="manifesto-content"><p>Good design makes the complicated <em>feel obvious.</em></p><div class="manifesto-foot"><span class="mono">THOUGHTFUL BY DESIGN. USEFUL BY DEFAULT.</span><span class="asterisk">✳</span></div></div></section>

    <div class="ticker" aria-hidden="true"><div class="ticker-track"><template v-for="n in 2" :key="n"><span>PRODUCT EXPERIENCE</span><b>✳</b><span>ENTERPRISE SYSTEMS</span><b>✳</b><span>MOBILE & WEB</span><b>✳</b><span>DESIGN TO FRONTEND</span><b>✳</b></template></div></div>

    <section id="work" class="work-section section-pad">
      <div class="section-head" data-reveal><div><div class="section-index mono">03 / SELECTED WORK · 2024—2026</div><h2>Work with<br><em>purpose.</em></h2></div><div class="section-aside"><p>A selection of enterprise, mobile and web experiences. Different challenges, one consistent focus: make the experience clearer for the people using it.</p><NuxtLink class="text-link" to="/projects">Explore all projects <span>↗</span></NuxtLink></div></div>
      <div class="filter-bar" role="group" aria-label="Filter selected work"><button v-for="f in filters" :key="f" :class="{active:activeFilter===f}" @click="activeFilter=f">{{ f }} <sup v-if="f==='All'">10</sup></button></div>
      <div class="project-grid" data-stagger>
        <NuxtLink v-for="(project,index) in selected" :key="project.slug" :to="`/work/${project.slug}`" class="project-card" :class="{'project-feature':index===0}" data-stagger-item :data-cursor-label="'VIEW CASE'">
          <div class="project-visual" :style="{'--project-accent':project.accent}">
            <div class="visual-chrome"><span>{{ project.company.toUpperCase() }} / {{ project.category.toUpperCase() }}</span><span>{{ String(projects.indexOf(project)+1).padStart(2,'0') }} — 09</span></div>
            <img v-if="project.image" :src="project.image" :alt="`${project.title} project visual`" loading="lazy">
            <div v-else class="abstract-project"><div class="abstract-window"><div class="abstract-sidebar"><i></i><i></i><i></i><i></i></div><div class="abstract-content"><span></span><span></span><span></span><span></span><span></span></div></div></div>
            <span class="visual-index">{{ String(projects.indexOf(project)+1).padStart(2,'0') }}</span><span class="visual-open">↗</span>
          </div>
          <div class="project-meta"><div><small>{{ project.category.toUpperCase() }} · {{ project.company.toUpperCase() }} · {{ project.year }}</small><h3>{{ project.title }}</h3><p>{{ project.summary }}</p></div><span class="project-arrow">↗</span></div>
        </NuxtLink>
      </div>
      <div class="work-bottom"><span class="mono">A WIDER VIEW OF THE WORK</span><NuxtLink to="/projects" class="button button-outline">View all 10 projects <span>↗</span></NuxtLink></div>
    </section>

    <section class="manifesto-band"><div class="section-index mono" data-reveal>04 / THE PRINCIPLE</div><div class="manifesto-band-content" data-reveal><p>Tools evolve.<br><em>Good judgement endures.</em></p><span class="mono">DESIGN IS THE DECISION. THE INTERFACE IS THE PROOF.</span><div class="tool-cloud"><span v-for="tool in ['Figma','FigJam','Adobe','Claude','ChatGPT','Lovable','Codex','Framer']" :key="tool">{{ tool }}</span></div></div></section>

    <section id="capabilities" class="capabilities-section section-pad"><div class="section-head" data-reveal><div><div class="section-index mono">05 / CAPABILITIES</div><h2>Thinking.<br><em>Making.</em><br>Refining.</h2></div><div class="section-aside"><p>I work across product experience, interface systems and implementation collaboration—connecting the details to the bigger product goal.</p></div></div>
      <div class="capability-list" data-stagger><article v-for="(cap,i) in [{t:'Product experience',d:'Understand user needs, map journeys and turn requirements into a clear product structure.',tags:'DISCOVERY · USER FLOWS · INFORMATION ARCHITECTURE'},{t:'Interface & design systems',d:'Create consistent visual languages, responsive interfaces and reusable components.',tags:'UI DESIGN · FIGMA · DESIGN SYSTEMS · RESPONSIVE UX'},{t:'Design to frontend',d:'Translate approved designs into implementation-ready direction and collaborate on AI-assisted frontend workflows.',tags:'PROTOTYPING · HANDOFF · FRONTEND COLLABORATION'},{t:'Quality & refinement',d:'Review working products, identify usability gaps and communicate precise improvements to delivery teams.',tags:'VISUAL QA · USABILITY REVIEW · ITERATION'}]" :key="cap.t" class="capability-row" data-stagger-item><span class="cap-index mono">0{{i+1}}</span><div><h3>{{cap.t}}</h3><p>{{cap.d}}</p><small>{{cap.tags}}</small></div><b>↗</b></article></div>
    </section>

    <section id="approach" class="approach-section"><div class="section-head" data-reveal><div><div class="section-index mono">06 / APPROACH</div><h2>From brief<br>to <em>better.</em></h2></div><div class="section-aside"><p>A practical, collaborative process. Select a stage to see how I move a project forward.</p></div></div>
      <div class="approach-layout"><div class="approach-display" :key="activeStep"><div class="approach-number mono">{{ approach[activeStep].n }} / 05</div><div class="approach-glyph">{{ approach[activeStep].glyph }}</div><h3>{{ approach[activeStep].title }}</h3><p>{{ approach[activeStep].copy }}</p><span class="mono">{{ approach[activeStep].kicker }}</span></div><div class="approach-steps"><button v-for="(step,i) in approach" :key="step.n" :class="{active:activeStep===i}" @click="activeStep=i"><span>{{step.n}}</span><b>{{step.title}}</b><i>↗</i></button></div></div>
    </section>

    <section class="about-section"><div class="about-portrait" data-reveal><div class="portrait-orbit"></div><img src="/assets/avatar.png" alt="Illustrated portrait of Srinagaarjun" loading="lazy"><span class="mono">THE PERSON BEHIND THE INTERFACE</span></div><div class="about-copy" data-reveal><div class="section-index mono">07 / A LITTLE ABOUT ME</div><h2>Curious by nature.<br><em>Precise by design.</em></h2><p class="about-lede">I’m Srinagaarjun — a Software Engineer in UI/UX who enjoys turning complicated requirements into products people can use with confidence.</p><p>My work sits between user experience, visual design and implementation. I shape journeys in Figma, establish reusable systems, explore AI-assisted frontend workflows and review finished products to make sure the details hold together.</p><div class="about-facts"><div><small>CURRENT ROLE</small><b>Software Engineer · UI/UX</b></div><div><small>BASED IN</small><b>Coimbatore, India</b></div><div><small>FOCUS</small><b>Product · Enterprise · Web</b></div></div><NuxtLink to="/about" class="text-link">More about my journey <span>↗</span></NuxtLink></div></section>

    <section class="experience-section section-pad"><div class="section-head" data-reveal><div><div class="section-index mono">08 / EXPERIENCE</div><h2>Grounded in<br><em>real delivery.</em></h2></div><div class="section-aside"><p>Working across design, collaboration and implementation—bringing clarity to products with real users and real constraints.</p><NuxtLink to="/about" class="text-link">Full experience & education <span>↗</span></NuxtLink></div></div><div class="timeline" data-stagger><article data-stagger-item><span class="mono">JUN 2026 — PRESENT</span><div><h3>Software Engineer — UI/UX</h3><p>Altrocks · Enterprise platforms, e-commerce, CMS, tender and contractor onboarding experiences.</p></div><i></i></article><article data-stagger-item><span class="mono">PREVIOUS · MAY 2026</span><div><h3>UI/UX & Graphic Designer</h3><p>TechSmew · Product design, enterprise applications, websites and visual communication.</p></div><i></i></article><article data-stagger-item><span class="mono">EARLIER EXPERIENCE</span><div><h3>Internships & independent practice</h3><p>UI/UX and graphic design projects across product interfaces, websites and visual communication.</p></div><i></i></article></div></section>

    <section id="contact" class="contact-section"><div class="contact-grid"></div><div class="contact-top mono"><span>09 / HAVE A ROLE, PROJECT OR PROBLEM TO SOLVE?</span><span>COIMBATORE / INDIA</span></div><p class="contact-kicker">THE NEXT GOOD THING STARTS WITH A CONVERSATION.</p><h2>Let’s make<br><em>it matter.</em></h2><div class="contact-bottom"><p>I’m open to thoughtful opportunities and collaborations where design, technology and problem-solving meet.</p><a href="mailto:arjunravi044@gmail.com" data-cursor-label="EMAIL">arjunravi044@gmail.com <span>↗</span></a></div></section>
    <AppFooter />
  </main>
</template>
