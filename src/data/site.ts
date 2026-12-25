// All text on the site lives here. Photos are in photos.json, which is
// written by scripts/prepare_photos.py in the Photography repo.

export const person = {
  name: "Prathamesh Changde",
  role: "MSc student in astrophysics at LMU Munich",
  intro:
    "I'm exploring options in N-body simulations and large-scale structure: how gravity turns a nearly smooth universe into a web of galaxies.",
  email: "changdeprathamesh@gmail.com",
  github: "https://github.com/pc2468",
  linkedin: "https://www.linkedin.com/in/prathamesh-changde-81bb30217/",
  instagram: "https://instagram.com/pc_2468",
  cv: "/Pc_Msc_Cv.pdf",
};

export const about = [
  "Simulations of the universe have had me hooked since school. It began with a simple why; these days the interesting part is how: how a few equations and a lot of particles end up looking like the sky.",
  "Right now I am learning to use OpenGadget3, to run and understand N-body simulations of large-scale structure. This is personal study, and I am still working out which question to make my own.",
];

export const labs = [
  {
    title: "Halo mass function",
    note: "Winter 2026/27",
    text: "Computed the mass variance with CAMB, implemented the Tinker et al. (2008) mass function, and compared it with IllustrisTNG300-1-Dark and SPTpol cluster counts.",
  },
  {
    title: "Strong lensing",
    note: "Winter 2026/27",
    text: "Modelled the galaxy cluster Cl 0024+1654 from Hubble imaging and estimated its mass within the Einstein radius.",
  },
  {
    title: "Galaxy evolution",
    note: "Winter 2026/27",
    text: "Fitted COSMOS2020 photometry with CIGALE to follow the star-forming main sequence with redshift.",
  },
  {
    title: "N-body galaxy mergers",
    note: "Summer 2026",
    text: "Evolved 20,000-particle disk galaxies with the tree code VINE, followed a merger, and compared the cost of tree and direct summation.",
  },
  {
    title: "Numerical methods",
    note: "Summer 2026",
    text: "Compared Euler, Runge–Kutta and stiff integrators on cosmological models, and wrote a Metropolis–Hastings sampler for galaxy-cluster mass and concentration.",
  },
];

export const projects = [
  {
    title: "Geant4 installer for Linux",
    note: "Python, Bash",
    text: "A script that installs the dependencies, then downloads, configures and builds the Geant4 particle-physics toolkit on the major Linux distributions and WSL.",
    href: "https://github.com/pc2468/Geant4",
  },
  {
    title: "Classifying stars from their spectra",
    note: "Python, SDSS data",
    text: "Sorted SDSS stars into spectral classes from their absorption features and placed reference stars on a Hertzsprung–Russell diagram.",
    href: "https://github.com/pc2468/Stellar-Spectral-Classification",
  },
];

// Hobbies page
export const friend = { name: "Chandra Prakash", href: "https://lunar-photon.github.io/" };

export const figures = [
  { id: "horizons-conformal-time", title: "Horizons in conformal time" },
  { id: "slow-roll-inflation", title: "Slow-roll inflation" },
  { id: "rindler-wedges", title: "Rindler wedges" },
  { id: "embedding-null-cone", title: "Null cone in embedding space" },
  { id: "null-cone-lorentz", title: "Lorentz action on the null cone" },
  { id: "penrose-in-up-out-down", title: "In, up, out and down modes" },
];

export const education = [
  { title: "MSc Astrophysics", place: "LMU Munich", period: "April 2026 – present" },
  { title: "BSc Physics", place: "Savitribai Phule Pune University", period: "2020 – 2023", detail: "CGPA 8.63 / 10" },
];

export const tools = "Python, NumPy, SciPy, Matplotlib, C, C++, CAMB, CIGALE, Geant4, LaTeX, Mathematica, Linux";

export const schools = [
  { name: "3rd DAE-BRNS School on Very High Energy Astrophysics", by: "Mount Abu", date: "Oct 2025" },
  { name: "Gravitational Wave Open Data Workshop", by: "LIGO, Virgo and KAGRA", date: "May 2025" },
  { name: "Quantum Computing Course", by: "CDAC Hyderabad and IIT Roorkee", date: "May 2025" },
  { name: "Summer Conference on High Energy Physics & Astrophysics", by: "University of Tennessee", date: "May 2025" },
  { name: "Early Universe from Home", by: "Online school", date: "Feb 2025" },
  { name: "Quantum Revolution Workshop", by: "Indian Association of Physics Teachers", date: "Feb 2025" },
  { name: "START-2025, space science and technology", by: "IIRS, ISRO", date: "Jan 2025" },
  { name: "AI Winter School", by: "Brown University", date: "Jan 2025" },
  { name: "High Energy Physics Seminar Series", by: "Central University of Karnataka", date: "Aug – Nov 2024" },
  { name: "PyaR, Python in Research", by: "UC Santa Cruz", date: "Jan 2022" },
];
