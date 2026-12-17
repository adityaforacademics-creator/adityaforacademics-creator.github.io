export const profile = {
  name: 'Aditya Sharma',
  email: 'aditya.for.academics@gmail.com',
  title: 'Aditya Sharma — Curiosity, put into practice',
  description: 'Engineering student at NIT Trichy, exploring software and the physical world through hands-on projects. Meet Aditya Sharma and explore ICE-A Class Hub and HeatSync.',
  introduction: 'I’m Aditya, an engineering student at NIT Trichy. I like understanding how things work — and building things to find out.',
  about: 'I’m studying Instrumentation and Control Engineering at NIT Trichy. My interests take me from software and systems to the physical world. These projects are where I turn that curiosity into something tangible.',
};

export const projects = [
  {
    id: 'class-hub', name: 'ICE-A Class Hub', category: 'Web development',
    description: 'One place for class notices, resources, and the everyday details of college life.',
    tools: ['JavaScript', 'Cloudflare Workers', 'D1'],
    details: [
      { title: 'The idea', text: 'Make useful class information easier to find. A shared home for notices, study resources, and the syllabus for ICE-A at NIT Trichy.' },
      { title: 'My contribution', text: 'I built and maintain the class hub as our class representative, working on the student-facing website and the CR workspace used to manage its content.' },
      { title: 'What it involves', text: 'A web interface, a Cloudflare Workers backend, and D1 storage, with CR sign-in, resource uploads, and access management.' },
    ],
    link: { label: 'Visit Class Hub', url: 'https://ice-a-class-hub-pages.aditya-for-academics.workers.dev/' },
  },
  {
    id: 'heatsync', name: 'HeatSync', category: 'Remote sensing',
    description: 'Exploring a changing campus through satellite imagery, vegetation, and surface temperature.',
    tools: ['Google Earth Engine', 'JavaScript', 'QGIS'],
    details: [
      { title: 'The question', text: 'How has the NIT Trichy campus changed over time, and what can satellite imagery tell us about its vegetation, land use, and surface temperature?' },
      { title: 'My contribution', text: 'I led our Energy and Environmental Engineering project team, developed Earth Engine scripts, worked on vegetation analysis, and participated in the campus infrared survey.' },
      { title: 'What we explored', text: 'Landsat and Sentinel imagery, NDVI for vegetation, land surface temperature, and land-use mapping. A team project connecting remote sensing with observations on campus.' },
    ],
    link: null,
  },
];
