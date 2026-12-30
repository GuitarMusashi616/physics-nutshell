export type Lesson = [youtubeId: string, title: string, details: string]

export const videos: Record<string, Lesson[]> = {

  'math-tools/functions': [
    ["JrWJnwCMlP0", "Precalculus Introduction, Basic Overview, Graphing Parent Functions, Transformations, Domain & Range", "The Organic Chemistry Tutor · 59:02"],
  ],
  'math-tools/trigonometry': [
    ["PUB0TaZ7bhA", "Trigonometry For Beginners!", "The Organic Chemistry Tutor · 21:52"],
  ],
  'math-tools/vectors': [
    ["fNk_zzaMoSs", "Vectors | Chapter 1, Essence of linear algebra", "3Blue1Brown · 9:52"],
    ["Ej3ZVxljJfo", "Everything You Need to Know About VECTORS", "FloatyMonkey · 17:42"],
  ],
  'math-tools/exponentials': [
    ["oqHJ5xQYTEI", "Logarithms Review - Exponential Form - Graphing Functions & Solving Equations - Algebra", "The Organic Chemistry Tutor · 80:06"],
  ],
  'math-tools/derivatives': [
    ["9vKqVkMQHKk", "The paradox of the derivative | Chapter 2, Essence of calculus", "3Blue1Brown · 16:50"],
    ["S0_qX4VJhMQ", "Derivative formulas through geometry | Chapter 3, Essence of calculus", "3Blue1Brown · 17:34"],
  ],
  'math-tools/integrals': [
    ["rfG8ce4nNh0", "Integration and the fundamental theorem of calculus | Chapter 8, Essence of calculus", "3Blue1Brown · 20:46"],
  ],
  'math-tools/taylor-series': [
    ["3d6DsjIBzJ4", "Taylor series | Chapter 11, Essence of calculus", "3Blue1Brown · 22:20"],
  ],
  'math-tools/probability': [
    ["0ZsSRx0o0zE", "Theoretical Probability, Permutations and Combinations", "Professor Dave Explains · 15:52"],
    ["OvTEhNL96v0", "Expected Value and Variance of Discrete Random Variables", "jbstatistics · 7:57"],
    ["HZGCoVF3YvM", "Bayes theorem, the geometry of changing beliefs", "3Blue1Brown · 15:11"],
  ],

  'mechanics/units': [
    ["nuMT4V2OYzI", "Dimensional Analysis: Units and Measurement Standards | Physics 1", "Full Course Lab · 11:05"],
    ["AZSFrvW3aFQ", "orders of magnitude explained", "PhysicsHigh · 3:30"],
  ],
  'mechanics/kinematics': [
    ["ZM8ECpBuQYE", "Motion in a Straight Line: Crash Course Physics #1", "CrashCourse · 10:40"],
    ["w3BhzYI6zXU", "Vectors and 2D Motion: Crash Course Physics #4", "CrashCourse · 10:06"],
  ],
  'mechanics/newtons-laws': [
    ["g550H4e5FCY", "Newton's Law of Motion - First, Second & Third - Physics", "The Organic Chemistry Tutor · 38:23"],
  ],
  'mechanics/friction-drag': [
    ["iWgbhbwwbPk", "Understanding the Tension Force", "Flipping Physics · 3:52"],
    ["3EbUa5ZDybg", "Frictional Forces: Static and Kinetic", "Professor Dave Explains · 7:37"],
    ["O-Yb9eDviHI", "Friction, Drag & Terminal Velocity | Stopping Distance Explained | O Level & AP Physics", "The Hidden Philosophy · 6:09"],
  ],
  'mechanics/circular-motion': [
    ["y2FmgoOht7Y", "Understanding Circular Motion", "PhysicsHigh · 15:36"],
  ],
  'mechanics/work-energy': [
    ["w4QFJb9a8vo", "Work, Energy, and Power: Crash Course Physics #9", "CrashCourse · 9:55"],
  ],
  'mechanics/momentum': [
    ["E13h1E_Pc00", "Impulse and Momentum", "Professor Dave Explains · 5:15"],
    ["Y-QOfc2XqOk", "Collisions: Crash Course Physics #10", "CrashCourse · 9:21"],
    ["9YRgHikdcqs", "Conservation of Momentum In Two Dimensions - 2D Elastic & Inelastic Collisions - Physics Problems", "The Organic Chemistry Tutor · 10:25"],
  ],
  'mechanics/rotation': [
    ["WQ9AH2S8B6Y", "Rotational Motion Physics, Basic Introduction, Angular Velocity & Tangential Acceleration", "The Organic Chemistry Tutor · 11:28"],
    ["b-HZ1SZPaQw", "Torque: Crash Course Physics #12", "CrashCourse · 8:03"],
  ],
  'mechanics/angular-momentum': [
    ["WzjIMuf-yuo", "Angular Momentum - Basic Introduction, Torque, Inertia, Conservation of Angular Momentum", "The Organic Chemistry Tutor · 6:20"],
    ["MULe4xv3lVk", "Angular Momentum", "Bozeman Science · 7:28"],
  ],
  'mechanics/gravitation': [
    ["7gf6YpdvtE0", "Newtonian Gravity: Crash Course Physics #8", "CrashCourse · 9:20"],
  ],
  'mechanics/oscillations': [
    ["jxstE6A_CYQ", "Simple Harmonic Motion: Crash Course Physics #16", "CrashCourse · 9:11"],
  ],
  'mechanics/fluids': [
    ["b5SqYuWT4-4", "Fluids at Rest: Crash Course Physics #14", "CrashCourse · 9:59"],
    ["fJefjG3xhW0", "Fluids in Motion: Crash Course Physics #15", "CrashCourse · 9:47"],
  ],

  'heat-waves-light/heat-transfer': [
    ["tuSC0ObB-qY", "The Physics of Heat: Crash Course Physics #22", "CrashCourse · 9:16"],
  ],
  'heat-waves-light/ideal-gas': [
    ["robEY-idcLU", "Kinetic Molecular Theory and the Ideal Gas Laws", "Professor Dave Explains · 5:11"],
    ["WOEvvHbc240", "Kinetic Theory and Phase Changes: Crash Course Physics #21", "CrashCourse · 9:09"],
  ],
  'heat-waves-light/laws-of-thermo': [
    ["fSEFfWf2au0", "The First & Zeroth Laws of Thermodynamics: Crash Course Engineering #9", "CrashCourse · 10:05"],
    ["4i1MUWJoI0U", "Thermodynamics: Crash Course Physics #23", "CrashCourse · 10:04"],
  ],
  'heat-waves-light/entropy-engines': [
    ["DxL2HoqLbyA", "The Most Misunderstood Concept in Physics", "Veritasium · 27:15"],
  ],
  'heat-waves-light/mechanical-waves': [
    ["_Y28V2NamJg", "Wave Mechanics", "Professor Dave Explains · 6:07"],
    ["qm1hDJrIYwE", "Mechanical Waves Physics Practice Problems - Basic Introduction", "The Organic Chemistry Tutor · 12:50"],
  ],
  'heat-waves-light/sound': [
    ["qV4lR9EWGlY", "Sound: Crash Course Physics #18", "CrashCourse · 9:39"],
    ["DfU5WATKGI0", "Introduction to the Doppler effect: animations with sound, Doppler effect derivations and examples.", "Zak's Lab · 15:40"],
  ],
  'heat-waves-light/reflection-refraction': [
    ["Oh4m8Ees-3Q", "Geometric Optics: Crash Course Physics #38", "CrashCourse · 9:40"],
    ["ON1QGqB6vxg", "Refraction of Light", "The Organic Chemistry Tutor · 11:10"],
  ],
  'heat-waves-light/lenses': [
    ["HY9n1DQHtpM", "MCAT Physics: Your Guide to Mirrors and Lenses", "The Brem Method · 14:01"],
    ["vkNF8tb3Guc", "Concave Mirrors and Convex Mirrors Ray Diagram - Equations / Formulas & Practice Problems", "The Organic Chemistry Tutor · 23:22"],
  ],
  'heat-waves-light/interference': [
    ["eW5VGGJuWtQ", "Interference, Reflection, and Diffraction", "Professor Dave Explains · 6:18"],
    ["VmN3i4HW5l0", "Diffraction and interference of light | Physics | Khan Academy", "Khan Academy · 14:38"],
  ],

  'solar-system/night-sky': [
    ["n_UeZ0-XDdU", "Astronomy 101:  Motion of the Celestial Sphere", "Skynet University · 23:43"],
    ["3ncrEEiwlvc", "Astronomy 101:  Solar vs. Sidereal Time", "Skynet University · 16:43"],
  ],
  'solar-system/telescopes': [
    ["jjy-eqWM38g", "Light: Crash Course Astronomy #24", "CrashCourse · 10:34"],
    ["mYhy7eaazIk", "Telescopes: Crash Course Astronomy #6", "CrashCourse · 12:00"],
  ],
  'solar-system/keplers-laws': [
    ["9wDAm-dlht4", "8.01x - Lect 22 - Kepler's Laws, Elliptical Orbits, Satellites, Orbital Changes", "Lectures by Walter Lewin. They will make you ♥ Physics. · 49:09"],
  ],
  'solar-system/spaceflight': [
    ["Ht8qEKwfcb8", "Rocket equation (Tsiolkovsky or delta-v equation)", "Aliya Burkit · 12:32"],
    ["KdHI5Fn9Fu8", "Hohmann Transfers Explained Using BASIC Physics | Find Both Delta V's", "INTEGRAL PHYSICS · 11:52"],
  ],
  'solar-system/rocky-worlds': [
    ["kzNuDkI8xB8", "General Astronomy: Lecture 14 - An Introduction to Planetary Atmospheres", "Spahn's Science Lectures · 25:07"],
    ["AntPDnK3KGk", "General Astronomy: Lecture 16 - Atmospheres of the Terrestrial Planets", "Spahn's Science Lectures · 30:36"],
  ],
  'solar-system/giant-planets': [
    ["InRhgchcCkQ", "The Jovian Planets: Earth Science Lecture 43", "Planet Peterson · 19:48"],
    ["r7kYjdnbf8w", "Jovian Moons, Rings, and Plutoids: Planetary Rings", "David Farina · 9:52"],
  ],
  'solar-system/small-bodies': [
    ["xuJTzCZ23d8", "Order from Chaos: The Birth of the Solar System", "University of California Television (UCTV) · 44:25"],
    ["39AO5hvg4rw", "Chapter 13 — Asteroids and Comets", "Trevor Gonzalinajec · 44:20"],
  ],
  'solar-system/sun-and-stars': [
    ["b22HKFMIfWo", "The Sun: Crash Course Astronomy #10", "CrashCourse · 12:04"],
    ["ld75W1dz-h0", "Stars: Crash Course Astronomy #26", "CrashCourse · 10:41"],
  ],

  'chemistry/atomic-structure': [
    ["OH-aSu-rWgk", "Chemistry - Atomic Structure - EXPLAINED!", "The Organic Chemistry Tutor · 11:45"],
    ["Aoi4j8es4gQ", "Quantum Numbers, Atomic Orbitals, and Electron Configurations", "Professor Dave Explains · 8:42"],
  ],
  'chemistry/periodic-trends': [
    ["0RRVV4Diomg", "The Periodic Table: Crash Course Chemistry #4", "CrashCourse · 11:22"],
    ["hePb00CqvP0", "The Periodic Table: Atomic Radius, Ionization Energy, and Electronegativity", "Professor Dave Explains · 7:53"],
  ],
  'chemistry/chemical-bonds': [
    ["YPUosyliWNo", "Chemical Bonding Explained: Ionic, Covalent & Metallic | IGCSE Chemistry Made Easy!", "The Learning Curve · 11:11"],
  ],
  'chemistry/molecular-geometry': [
    ["Q9-JjyAEqnU", "VSEPR Theory and Molecular Geometry", "Professor Dave Explains · 6:31"],
    ["PVL24HAesnc", "Polar & Non-Polar Molecules: Crash Course Chemistry #23", "CrashCourse · 10:46"],
  ],
  'chemistry/intermolecular-forces': [
    ["08kGgrqaZXA", "Intermolecular Forces and Boiling Points", "Professor Dave Explains · 10:54"],
  ],
  'chemistry/stoichiometry': [
    ["UL1jmJaUkaQ", "Stoichiometry - Chemistry for Massive Creatures: Crash Course Chemistry #6", "CrashCourse · 12:47"],
    ["7Cfq0ilw7ps", "Stoichiometry Basic Introduction, Mole to Mole, Grams to Grams, Mole Ratio Practice Problems", "The Organic Chemistry Tutor · 25:16"],
  ],
  'chemistry/solutions-gases': [
    ["BxUS1K7xu30", "The Ideal Gas Law: Crash Course Chemistry #12", "CrashCourse · 9:03"],
    ["vQrj9GI4taM", "Molarity, Solution Stoichiometry and Dilution Problem", "Melissa Maribel · 10:25"],
  ],
  'chemistry/thermochemistry': [
    ["FcWNGIqzeu8", "AP Chem Unit 6 Review - Thermochemistry in 10 Minutes!", "Jeremy Krug (krugslist) · 10:03"],
    ["LsqKL3pBVMA", "Thermochemistry Equations & Formulas - Lecture Review & Practice Problems", "The Organic Chemistry Tutor · 21:17"],
  ],
  'chemistry/kinetics': [
    ["7qOFtL3VEBc", "Kinetics: Chemistry's Demolition Derby - Crash Course Chemistry #32", "CrashCourse · 9:57"],
    ["wYqQCojggyM", "Kinetics: Initial Rates and Integrated Rate Laws", "Professor Dave Explains · 9:10"],
  ],
  'chemistry/equilibrium': [
    ["g5wNg_dKsYY", "Equilibrium: Crash Course Chemistry #28", "CrashCourse · 10:56"],
    ["1GiZzCzmO5Q", "Chemical Equilibria and Reaction Quotients", "Professor Dave Explains · 6:48"],
  ],
  'chemistry/acids-bases': [
    ["-kseXPCn1Ho", "Acids, Bases, and Buffers", "Dr Matt & Dr Mike · 25:39"],
    ["8Fdt5WnYn1k", "Buffers, the Acid Rain Slayer: Crash Course Chemistry #31", "CrashCourse · 11:41"],
  ],
  'chemistry/electrochemistry': [
    ["OjhZYx1FbhI", "16. Thermodynamics: Gibbs Free Energy and Entropy", "MIT OpenCourseWare · 32:01"],
    ["LqAfREfwt1Y", "Cell Potential & Gibbs Free Energy, Standard Reduction Potentials, Electrochemistry Problems", "The Organic Chemistry Tutor · 11:02"],
  ],

  'electricity-magnetism/electric-charge': [
    ["TFlVWf8JX4A", "Electric Charge: Crash Course Physics #25", "CrashCourse · 9:42"],
  ],
  'electricity-magnetism/electric-field': [
    ["mdulzEfQXDE", "Electric Fields: Crash Course Physics #26", "CrashCourse · 9:57"],
    ["bt46cqO1epw", "Charge density & continuous charge distribution | Electric charges & fields | Physics | Khan Academy", "Khan Academy India - English · 11:54"],
  ],
  'electricity-magnetism/gauss-law': [
    ["q1eor6oIuUo", "Electric Flux, Gauss's Law & Electric Fields, Through a Cube, Sphere, & Disk, Physics Problems", "The Organic Chemistry Tutor · 12:52"],
  ],
  'electricity-magnetism/electric-potential': [
    ["j3GrOKre__0", "What is an Electric Potential ?", "Physics Made Easy · 8:35"],
  ],
  'electricity-magnetism/capacitors': [
    ["BimpNou0orc", "Capacitors - Basic Introduction - Physics", "The Organic Chemistry Tutor · 28:18"],
    ["rkntp3_cZl4", "Dielectrics in capacitors | Circuits | Physics | Khan Academy", "khanacademymedicine · 6:27"],
  ],
  'electricity-magnetism/dc-circuits': [
    ["r-SCyD7f_zI", "Electric Current & Circuits Explained, Ohm's Law, Charge, Power, Physics Problems, Basic Electricity", "The Organic Chemistry Tutor · 18:10"],
    ["-w-VTw0tQlE", "Circuit Analysis: Crash Course Physics #30", "CrashCourse · 10:56"],
  ],
  'electricity-magnetism/magnetic-force': [
    ["s94suB5uLWw", "Magnetism: Crash Course Physics #32", "CrashCourse · 9:47"],
    ["dFT7-_s0jh0", "Magnetic Force", "Bozeman Science · 8:31"],
  ],
  'electricity-magnetism/magnetic-sources': [
    ["gSsp6NQqvmk", "Biot-Savart and Ampere's Laws - Review for AP Physics C: Electricity and Magnetism", "Flipping Physics · 25:53"],
  ],
  'electricity-magnetism/induction': [
    ["pQp6bmJPU_0", "Induction - An Introduction: Crash Course Physics #34", "CrashCourse · 9:49"],
    ["LDOa7UdfcMQ", "Faraday's Law of Electromagnetic Induction, Magnetic Flux & Induced EMF - Physics & Electromagnetism", "The Organic Chemistry Tutor · 11:53"],
  ],
  'electricity-magnetism/ac-circuits': [
    ["DO3bH8eTLKs", "What Are First-Order Circuits? RC and RL Circuits Explained", "CircuitBread · 6:38"],
    ["PLQrPqYlPmI", "RC Circuits Physics Problems, Time Constant Explained, Capacitor Charging and Discharging", "The Organic Chemistry Tutor · 17:32"],
    ["2GvqQvohP2k", "Series RLC Circuits, Resonant Frequency, Inductive Reactance & Capacitive Reactance - AC Circuits", "The Organic Chemistry Tutor · 10:45"],
  ],
  'electricity-magnetism/em-waves': [
    ["yGWEuxaaMNw", "Nobody Explained Maxwell's Equations Like THIS!", "Animated Physics · 19:27"],
  ],

  'math-methods/multivariable': [
    ["AXH9Xm6Rbfc", "Partial Derivatives and the Gradient of a Function", "Professor Dave Explains · 10:57"],
  ],
  'math-methods/vector-calculus': [
    ["rB83DpBJQsE", "Divergence and curl:  The language of Maxwell's equations, fluid flow, and more", "3Blue1Brown · 15:42"],
    ["PIoqMNL7tV0", "A unified view of Vector Calculus (Stoke's Theorem, Divergence Theorem & Green's Theorem)", "Dr. Trefor Bazett · 8:18"],
  ],
  'math-methods/complex-numbers': [
    ["81jxfxLg9tg", "Introduction to Complex Numbers: Lecture 1 - Oxford Mathematics 1st Year Student Lecture", "Oxford Mathematics · 46:06"],
  ],
  'math-methods/linear-algebra': [
    ["J7DzL2_Na80", "1. The Geometry of Linear Equations", "MIT OpenCourseWare · 39:49"],
    ["PFDu9oVAE-g", "Eigenvectors and eigenvalues | Chapter 14, Essence of linear algebra", "3Blue1Brown · 17:16"],
  ],
  'math-methods/differential-equations': [
    ["DL-ozRGDlkY", "Separable differential equations introduction | First order differential equations | Khan Academy", "Khan Academy · 9:05"],
    ["0mGAh2GlD6I", "Differential Equations 1: An Introduction - Oxford Mathematics 2nd Year Student Lecture", "Oxford Mathematics · 51:08"],
  ],
  'math-methods/fourier': [
    ["wmCIrpLBFds", "Intro to FOURIER SERIES: The Big Idea", "Dr. Trefor Bazett · 10:44"],
    ["spUNpyF58BY", "But what is the Fourier Transform?  A visual introduction.", "3Blue1Brown · 19:42"],
  ],
  'math-methods/partial-differential-equations': [
    ["ly4S0oi3Yz8", "But what is a partial differential equation?  | DE2", "3Blue1Brown · 17:39"],
    ["rUWbJ5AbL0U", "Heat Equation: Finite Differences Example I", "J.P. McCarthy · 10:48"],
  ],
  'math-methods/special-functions': [
    ["djlUmwbPw20", "Intro to Legendre Polynomials", "Physics and Math Lectures · 7:02"],
    ["I4ZggGRA69w", "An Introduction to the Bessel functions", "HyperComplexe · 8:55"],
    ["H2jYEmQ8ldM", "Linear ODEs & Special Functions: Hermite, Bessel, Laguerre, Legendre | Math Methods of Physics", "Mye Physics · 33:47"],
  ],
  'math-methods/tensors': [
    ["upFz2lKgzFA", "Index Notation (Tensor Notation) Algebra", "Professor Ricardo Explains · 33:44"],
    ["TiHHz3sKDbY", "2. Introduction to tensors.", "MIT OpenCourseWare · 79:10"],
  ],

  'lab-computation/uncertainty': [
    ["R5XYH9LAwAY", "IB Physics - Topic 1.2 - Uncertainty and Measurement - Lesson 2", "Ryan Van Loh · 14:12"],
    ["V0ZRvvHfF0E", "Propagation of Errors", "GlacierFilm, LLC. · 7:04"],
  ],
  'lab-computation/data-fitting': [
    ["PaFPbb66DxQ", "The Main Ideas of Fitting a Line to Data (The Main Ideas of Least Squares and Linear Regression.)", "StatQuest with Josh Starmer · 9:22"],
    ["ikNy2XL95h0", "Chi Squared", "Paul Francis · 6:57"],
  ],
  'lab-computation/numerical-odes': [
    ["wI2TaXm_e88", "Euler vs. Runge-Kutta (RK4): Simulating Smooth Motion", "LearningB1t0 · 3:49"],
    ["g55QvpAev0I", "Verlet Integration", "Leios · 2:51"],
  ],
  'lab-computation/monte-carlo': [
    ["OgO1gpXSUzU", "6. Monte Carlo Simulation", "MIT OpenCourseWare · 50:05"],
  ],
  'lab-computation/simulating-fields': [
    ["rUWbJ5AbL0U", "Heat Equation: Finite Differences Example I", "J.P. McCarthy · 10:48"],
  ],
  'lab-computation/electronics': [
    ["fKaZeD70p8I", "9. Frequency Response", "MIT OpenCourseWare · 50:43"],
  ],

  'modern-physics/special-relativity': [
    ["AInCqm5nCzw", "Special Relativity: Crash Course Physics #42", "CrashCourse · 8:59"],
    ["HIQ5hnm61LQ", "Introduction to the Lorentz transformation | Special relativity | Physics | Khan Academy", "Khan Academy · 8:20"],
  ],
  'modern-physics/relativistic-energy': [
    ["msLSb8g2Zy4", "Relativistic Energy", "UNSW Physics · 14:58"],
    ["5imqEuaz-48", "Relativity 104f: Special Relativity - Relativistic Dynamics and 4-Vectors (E=mc^2)", "eigenchris · 35:10"],
  ],
  'modern-physics/blackbody': [
    ["7BXvc9W97iU", "Quantization of Energy Part 1: Blackbody Radiation and the Ultraviolet Catastrophe", "Professor Dave Explains · 6:43"],
  ],
  'modern-physics/photons': [
    ["H-FyOpURPXI", "Photoelectric Effect Explained in Simple Words for Beginners", "Science ABC · 4:23"],
    ["hzwykQ7KSRE", "Compton Effect and Compton Wavelength", "The Organic Chemistry Tutor · 16:39"],
    ["OjO65KTznG8", "Photoelectric vs Compton effect | Visual Explanation", "Dr. Paulien Moyaert · 5:00"],
  ],
  'modern-physics/matter-waves': [
    ["tPTf-JCeDGI", "Grade 12 University Physics 4.7 - Matter Waves and The Uncertainty Principle", "Physics Teacher · 10:35"],
    ["6TXvaWX5OFk", "I finally understood why quantum particles are uncertain! (My mind is blown)", "FloatHeadPhysics · 21:23"],
  ],
  'modern-physics/bohr-atom': [
    ["au2HCVn9IJI", "Bohr Model of the Hydrogen Atom", "Professor Dave Explains · 4:50"],
    ["N0lBsW3ZzN8", "Atomic spectra | Physics | Khan Academy", "Khan Academy · 14:43"],
  ],
  'modern-physics/schrodinger-intro': [
    ["O6g-7rUgrdg", "Quantum Mechanics and the Schrödinger Equation", "Professor Dave Explains · 6:28"],
  ],
  'modern-physics/many-electron-atoms': [
    ["EK_6OzZAh5k", "How Electron Spin Makes Matter Possible", "PBS Space Time · 19:29"],
    ["C6afrc1QS6Y", "Aufbau's Principle, Hund's Rule & Pauli's Exclusion Principle - Electron Configuration - Chemistry", "The Organic Chemistry Tutor · 5:24"],
  ],
  'modern-physics/nuclear-intro': [
    ["fES21E0qebw", "Nuclear Reactions, Radioactivity, Fission and Fusion", "Professor Dave Explains · 14:12"],
    ["wvgT52mwM3Y", "GCSE Physics - Radioactive Decay & Half-life | How to Calculate Activity & Half-life (2027/28 exams)", "Cognito · 6:48"],
  ],
  'modern-physics/particles-intro': [
    ["-L5OQp2J46g", "All Fundamental Forces and Particles Explained Simply | Elementary particles", "Klonusk · 19:13"],
  ],

  'classical-mechanics/vector-dynamics': [
    ["MlNmlY_yoZ0", "Velocity, Acceleration in Polar Coordinates", "For the Love of Physics · 23:41"],
  ],
  'classical-mechanics/conservative-forces': [
    ["KSUegWyIcz4", "Conservative forces, potential energy functions, and the gradient", "Craig W Looney · 8:12"],
  ],
  'classical-mechanics/driven-oscillators': [
    ["Y_DmzZcQR7A", "8.03 - Lect 3 - Driven Oscillations With Damping, Steady State Solutions, Resonance", "Lectures by Walter Lewin. They will make you ♥ Physics. · 69:05"],
  ],
  'classical-mechanics/calculus-of-variations': [
    ["VCHFCXgYdvY", "Introduction to Variational Calculus - Deriving the Euler-Lagrange Equation", "Good Vibrations with Freeball · 25:23"],
  ],
  'classical-mechanics/lagrangian': [
    ["zhk9xLjrmi4", "15. Introduction to Lagrange With Examples", "MIT OpenCourseWare · 81:17"],
  ],
  'classical-mechanics/central-forces': [
    ["7gWu7s2QZ1U", "Orbits and Central Forces - Let's Learn Classical Physics - Goldstein Chapter 3", "Science & Sci-Fi with Chris Horst · 23:15"],
  ],
  'classical-mechanics/noninertial-frames': [
    ["pD9NxA1aV7E", "To Master Physics, First Master The Rotating Coordinate System", "Dialect · 23:37"],
  ],
  'classical-mechanics/rigid-bodies': [
    ["IHKpldycrxw", "Classical Mechanics: The Inertia Tensor", "Foundations of Physics Problems · 20:09"],
  ],
  'classical-mechanics/normal-modes': [
    ["BX4QPdP7fT8", "4. Coupled Oscillators, Normal Modes", "MIT OpenCourseWare · 77:39"],
  ],
  'classical-mechanics/hamiltonian': [
    ["IVQRfHAgLxk", "Phase Space: the geometry of Hamiltonian mechanics", "Dr. Jorge S. Diaz · 22:21"],
  ],

  'chaos/flows': [
    ["Mcqrn9V7_YI", "Graphical Analysis of 1D Nonlinear ODEs: Fixed Points & Stability (Strogatz Ch. 2)", "Dr. Shane Ross · 31:51"],
  ],
  'chaos/bifurcations': [
    ["BBd68_q3Dgg", "Saddle-Node Bifurcation Explained (Strogatz Ch. 3) | Bifurcations Part 1", "Dr. Shane Ross · 34:17"],
    ["W8rnh14bChA", "Pitchfork Bifurcation: Buckling Beams & Symmetry Breaking", "Dr. Shane Ross · 7:49"],
  ],
  'chaos/phase-plane': [
    ["UO_dgXa5szg", "Phase portraits of linear systems | Lecture 42 | Differential Equations for Engineers", "Jeffrey Chasnov · 7:27"],
    ["U4IM7HFzcuY", "Phase Portrait Explained: The Pendulum Example (Strogatz Ch. 6)", "Dr. Shane Ross · 9:33"],
  ],
  'chaos/limit-cycles': [
    ["9rVscJwDpBo", "What Is a Limit Cycle? Introduction with Examples (Strogatz Ch. 7) | Part 1", "Dr. Shane Ross · 22:08"],
  ],
  'chaos/lorenz': [
    ["0Rpy-xSsAo8", "The Lorenz Equations - Dynamical Systems | Lecture 27", "Jason Bramburger · 41:15"],
  ],
  'chaos/maps': [
    ["ovJcsL7vyrk", "This equation will change how you see the world (the logistic map)", "Veritasium · 18:39"],
  ],
  'chaos/fractals': [
    ["gB9n2gHsHN4", "Fractals are typically not self-similar", "3Blue1Brown · 19:55"],
    ["aAJkLh76QnM", "Chaos | Chapter 7 : Strange Attractors - The butterfly effect", "It's so blatant · 13:22"],
  ],

  'electrodynamics/electrostatics': [
    ["bt46cqO1epw", "Charge density & continuous charge distribution | Electric charges & fields | Physics | Khan Academy", "Khan Academy India - English · 11:54"],
    ["-AcRHvV6Z44", "Electrodynamics: Griffiths Chapter 2 Summary-Electrostatics", "Dot Physics · 13:22"],
  ],
  'electrodynamics/boundary-value': [
    ["-D4GDdxJrpg", "Laplace Equation", "MIT OpenCourseWare · 13:17"],
    ["jippPv6Gz14", "EE3310 Lecture 11: The Method of Images", "Christopher Trampel · 12:51"],
  ],
  'electrodynamics/multipoles': [
    ["g4qa1KCyGfc", "Spherical Harmonics and the Multipole Expansion", "The Gravity Hub · 34:36"],
  ],
  'electrodynamics/dielectrics': [
    ["4eFLQdbsoUw", "L35.1 Electric fields in matter - polarization 1/2", "SAYPhysics · 14:51"],
  ],
  'electrodynamics/magnetostatics': [
    ["ra1BUT4p654", "EE3310 Lecture 14: Magnetic Scalar and Vector Potentials", "Christopher Trampel · 38:25"],
  ],
  'electrodynamics/magnetic-matter': [
    ["64vXSqT6Z8A", "Magnetic Matter: How to Levitate a Frog | Electrodynamics Lecture 14", "LightCone Lectures · 25:56"],
    ["DSgCCZxvabA", "6.2.1 Bound Currents", "Real Physics · 7:05"],
  ],
  'electrodynamics/maxwell-equations': [
    ["yINtzw63Knc", "14. Maxwell's Equations and Electromagnetic Waves I", "YaleCourses · 69:47"],
  ],
  'electrodynamics/field-energy': [
    ["kH4vNutzbGA", "Lec 28: Poynting Vector, Oscillating Charges, Polarization, Radiation Pressure [CC]", "Michael Williams · 51:19"],
  ],
  'electrodynamics/waves-in-matter': [
    ["8kcvyoHsXrw", "12. Maxwell's Equation, Electromagnetic Waves", "MIT OpenCourseWare · 75:29"],
    ["uyaqKw33mAE", "YNM 9B2  EM Waves Dielectric", "Yashowanta N Mohapatra · 41:18"],
  ],
  'electrodynamics/radiation': [
    ["G4MdRbV-bgU", "9 Electromagnetic Radiation / 9.1 Dipole Radiation / 9.1.1 Retarded Potential (1/3)", "Real Physics · 10:44"],
    ["kH4vNutzbGA", "Lec 28: Poynting Vector, Oscillating Charges, Polarization, Radiation Pressure [CC]", "Michael Williams · 51:19"],
  ],
  'electrodynamics/relativistic-electrodynamics': [
    ["Ii7rgIQawko", "How Special Relativity Fixed Electromagnetism", "The Science Asylum · 9:25"],
    ["2fyBKUlWgWs", "Relativistic Electrodynamics- Electromagnetic field tensor", "Advanced Physics · 59:50"],
  ],

  'thermal-statistical/thermal-energy': [
    ["kisWns4O8pw", "1.4 Heat and Work (Thermal Physics) (Schroeder)", "Real Physics · 15:25"],
    ["K6qvm1a1BkM", "1.5 Compression Work (1 of 2) (Thermal Physics) (Schroeder)", "Real Physics · 9:50"],
  ],
  'thermal-statistical/multiplicity': [
    ["71fk3n88t48", "2.2 The Einstein Model of a Solid (Thermal Physics) (Schroeder)", "Real Physics · 11:55"],
    ["PKIJrzcdbqw", "Multiplicity of Einstein solid", "Don Mathewson · 22:31"],
  ],
  'thermal-statistical/temperature': [
    ["o6PHMCpCGj4", "3.1 Temperature (Thermal Physics) (Schroeder)", "Real Physics · 22:52"],
  ],
  'thermal-statistical/free-energy': [
    ["OjhZYx1FbhI", "16. Thermodynamics: Gibbs Free Energy and Entropy", "MIT OpenCourseWare · 32:01"],
    ["8OVNRM2lCFY", "Why is the partition function so important?", "Jonathon Riddell · 8:59"],
  ],
  'thermal-statistical/boltzmann': [
    ["Se7XkrVJUxc", "Lecture - Boltzmann Distribution (Part 1 of 3)", "Physics with Todd Springer · 12:21"],
  ],
  'thermal-statistical/partition-function': [
    ["8OVNRM2lCFY", "Why is the partition function so important?", "Jonathon Riddell · 8:59"],
    ["zFAxiRAiM24", "Teach Yourself Statistical Mechanics In One Video", "Physics Daemon · 52:39"],
  ],
  'thermal-statistical/quantum-statistics': [
    ["83vR9omSahs", "Fermions Vs. Bosons Explained with Statistical Mechanics!", "PBS Space Time · 15:52"],
    ["2wF_CVuWyEg", "Fermi-Dirac and Bose-Einstein statistics - basic introduction", "DrPhysicsA · 40:00"],
  ],
  'thermal-statistical/photon-phonon-gases': [
    ["eeAGCdWofyQ", "03. Blackbody radiation, thermodynamics of a photon gas, Wien's law, Planck's radiation law", "Sander Konijnenberg · 59:47"],
    ["apUSSmfO-38", "Mini-Lesson 17: Debye Model", "Daniel Dougherty · 28:59"],
  ],
  'thermal-statistical/phase-transitions': [
    ["itRV2jEtV8Q", "Simulating and understanding phase change | Guest video by Vilas Winstein", "3Blue1Brown and Spectral Collective · 41:03"],
    ["1e4E1HqFKVE", "The Landau free energy", "Jonathon Riddell · 15:00"],
  ],
  'thermal-statistical/ising': [
    ["7jyj2XU8-kk", "2020 09 04 Ising model", "Jonathan Selinger · 56:25"],
  ],

  'quantum-mechanics/wave-function': [
    ["Ei8CFin00PY", "Lecture 3: The Wave Function", "MIT OpenCourseWare · 77:55"],
  ],
  'quantum-mechanics/stationary-states': [
    ["gMHkf-107Sw", "Infinite square well energy eigenstates", "MIT OpenCourseWare · 13:13"],
    ["EMq_QbyghMU", "The Quantum Barrier Potential Part 1: Quantum Tunneling", "Professor Dave Explains · 21:35"],
  ],
  'quantum-mechanics/harmonic-oscillator': [
    ["qu-jyrwW6hw", "Lecture 8: Quantum Harmonic Oscillator", "MIT OpenCourseWare · 81:00"],
  ],
  'quantum-mechanics/formalism': [
    ["r2NMWEsNcTs", "9. Dirac's Bra and Ket Notation", "MIT OpenCourseWare · 80:53"],
  ],
  'quantum-mechanics/hydrogen-atom': [
    ["-Y0XL-K0jy0", "The Hydrogen Atom, Part 1 of 3: Intro to Quantum Physics", "Richard Behiel · 18:35"],
    ["V-RPM3e8Ws0", "6. Hydrogen Atom Wavefunctions (Orbitals)", "MIT OpenCourseWare · 60:39"],
  ],
  'quantum-mechanics/spin': [
    ["V7DcOXbVY70", "Particle Physics 3: Angular Momentum and Spin", "DrPhysicsA · 56:50"],
  ],
  'quantum-mechanics/identical-particles': [
    ["9lX2FENOe4o", "Lecture 19: Identical Particles", "MIT OpenCourseWare · 83:01"],
  ],
  'quantum-mechanics/symmetries': [
    ["jII9fzFgDx8", "Quantum Mechanics: Symmetry Conservation laws", "Dr. S. Bagvanth Reddy · 6:14"],
    ["kYONfDjakwQ", "Symmetries and Conservational Principles in Quantum Mechanics", "NPTEL IIT Guwahati · 32:04"],
  ],
  'quantum-mechanics/perturbation-theory': [
    ["_OZXEb8FxZQ", "L1.1 General problem.  Non-degenerate perturbation theory", "MIT OpenCourseWare · 22:56"],
  ],
  'quantum-mechanics/variational-wkb': [
    ["l7n8gQHHFyg", "Quantum Chemistry 8.1 - Variational Principle", "TMP Chem · 4:58"],
    ["7Y5me3mwXpA", "L7.1 The WKB approximation scheme", "MIT OpenCourseWare · 22:51"],
  ],
  'quantum-mechanics/time-dependent': [
    ["WpGaQMlT_AY", "Time-dependent perturbation theory: Introduction", "Mark Van Raamsdonk · 12:58"],
    ["J2yHpZPV1rA", "Time dependent perturbation theory example solution", "Mark Van Raamsdonk · 12:40"],
  ],
  'quantum-mechanics/scattering': [
    ["papfq4sdC3w", "L19.3 Differential and total cross section", "MIT OpenCourseWare · 20:21"],
    ["8Uh0qSp_Vck", "L22.2 First Born Approximation.  Calculation of the scattering amplitude", "MIT OpenCourseWare · 13:03"],
  ],
  'quantum-mechanics/entanglement': [
    ["MzRCDLre1b4", "Some light quantum mechanics (with minutephysics)", "3Blue1Brown and minutephysics · 22:22"],
    ["UZiwtfrisTQ", "Your Daily Equation #21: Bell's Theorem and the Non-locality of the Universe", "World Science Festival · 50:34"],
  ],

  'optics/light-at-interfaces': [
    ["zEblls7TxI8", "The Fresnel Equations - Electromagnetism", "Pazzy Boardman · 30:11"],
  ],
  'optics/ray-matrices': [
    ["Tgaxdna1ZNw", "MOp Lecture 01 Ray Matrices", "ViaScience Engineering · 64:11"],
  ],
  'optics/polarization': [
    ["TjxR7lAwWhI", "17. Polarization, Polarizer", "MIT OpenCourseWare · 73:25"],
  ],
  'optics/interferometry': [
    ["nN0r8BIyhDw", "Basics of Optical interferometry - II", "SWAYAM Prabha IIT Madras Channels · 45:50"],
    ["TRZSp2UcROU", "04. Coherence (temporal and spatial coherence, Van Cittert-Zernike)", "Sander Konijnenberg · 33:35"],
  ],
  'optics/fourier-optics': [
    ["VmN3i4HW5l0", "Diffraction and interference of light | Physics | Khan Academy", "Khan Academy · 14:38"],
    ["wcRB3TWIAXE", "Intro to Fourier Optics and the 4F correlator", "Applied Science · 13:32"],
  ],
  'optics/lasers': [
    ["saVE7pMhaxk", "Laser Fundamentals I | MIT Understanding Lasers and Fiberoptics", "MIT OpenCourseWare · 58:14"],
  ],
  'optics/quantum-light': [
    ["TTHythvd-kU", "Minicourse on Quantum Optics by CAMOST - Day 8 (Photon Statistics)", "IISER Tirupati · 67:36"],
  ],

  'quantum-chemistry/molecular-orbitals': [
    ["O192jrR80oo", "13. Molecular Orbital Theory", "MIT OpenCourseWare · 65:37"],
  ],
  'quantum-chemistry/molecular-spectroscopy': [
    ["9NCaMHlKzOU", "Introduction to Molecular Spectroscopy (Explaining Vibrations, Rotations, & Electronic States)", "Prof Melko · 22:42"],
    ["Xeqi1nzYAHE", "Molecular Spectroscopy", "Oxford Academic (Oxford University Press) · 13:11"],
  ],
  'quantum-chemistry/statistical-chemistry': [
    ["8OVNRM2lCFY", "Why is the partition function so important?", "Jonathon Riddell · 8:59"],
    ["iZ9vXdRdKsU", "Molecular Partition Function (Rotation and Vibration) 4449 L4 2020", "Physical Chemistry (PCHEM) at Sam · 47:56"],
  ],
  'quantum-chemistry/reaction-dynamics': [
    ["fEXq_RvnYgI", "Energy Diagrams, Catalysts, and Reaction Mechanisms", "Professor Dave Explains · 5:23"],
    ["hHv4M-Lm_fw", "Transition state theory", "Oxford Academic (Oxford University Press) · 9:00"],
  ],
  'quantum-chemistry/electronic-structure': [
    ["srL6i7zwzu4", "Intro to Electronic Structure Theory Part 1", "David Sherrill · 25:17"],
    ["BOryXuUMjI0", "28. Modern Electronic Structure Theory: Basis Sets", "MIT OpenCourseWare · 50:06"],
  ],
  'quantum-chemistry/surfaces-catalysis': [
    ["evBiIO6fuHI", "Principles of Heterogeneous Catalysis", "Professor Dave Explains · 8:48"],
  ],

  'astrophysics/stellar-spectra': [
    ["Y5VU3Mp6abI", "Classification of Stars: Spectral Analysis and the H-R Diagram", "Professor Dave Explains · 7:05"],
    ["ld75W1dz-h0", "Stars: Crash Course Astronomy #26", "CrashCourse · 10:41"],
  ],
  'astrophysics/stellar-structure': [
    ["Za4CK4h0CWw", "Stellar Physics 3a: Hydrostatic Equilibrium", "Physics Almanac · 10:38"],
    ["1g-Fp_UIkGs", "Stellar Structure (Condt.)", "Ch-18 Mathematics, Physics, Metallurgy subjects · 49:55"],
  ],
  'astrophysics/stellar-fusion': [
    ["wgUIB4tD0cM", "The Surprising Origin of All the Elements in the Universe?", "Arvin Ash · 15:24"],
  ],
  'astrophysics/stellar-evolution': [
    ["4xIQGbYur9Q", "The Life and Death of Stars: White Dwarfs, Supernovae, Neutron Stars, and Black Holes", "Professor Dave Explains · 16:36"],
  ],
  'astrophysics/compact-objects': [
    ["Mj06h8BeeOA", "White Dwarfs & Planetary Nebulae: Crash Course Astronomy #30", "CrashCourse · 11:10"],
    ["RrMvUL8HFlM", "Neutron Stars: Crash Course Astronomy #32", "CrashCourse · 12:57"],
  ],
  'astrophysics/black-holes': [
    ["e-P5IFTqB98", "Black Holes Explained – From Birth to Death", "Kurzgesagt – In a Nutshell · 5:56"],
    ["qZWPBKULkdQ", "Black Holes: Crash Course Astronomy #33", "CrashCourse · 12:26"],
  ],
  'astrophysics/galaxies': [
    ["I82ADyJC7wE", "Galaxies, part 1: Crash Course Astronomy #38", "CrashCourse · 12:06"],
    ["_O2sg-PGhEg", "Galaxies, part 2: Crash Course Astronomy #39", "CrashCourse · 15:35"],
  ],
  'astrophysics/dark-matter': [
    ["97NtbrTfP3Y", "What Is Dark Matter? An Astrophysicist Explains | Edge Of Knowledge | Ars Technica", "Ars Technica · 14:36"],
  ],
  'astrophysics/expanding-universe': [
    ["9DrBQg_n2Uo", "What Actually Expands In An Expanding Universe?", "Veritasium · 12:28"],
  ],
  'astrophysics/early-universe': [
    ["wNDGgL73ihY", "The Beginning of Everything -- The Big Bang", "Kurzgesagt – In a Nutshell · 5:55"],
    ["3tCMd1ytvWg", "Cosmic Microwave Background Explained", "PBS Space Time · 7:10"],
  ],

  'general-relativity/equivalence': [
    ["AB1S5cSWNmI", "Neil deGrasse Tyson Explains The Equivalence Principle", "StarTalk · 18:39"],
  ],
  'general-relativity/metrics': [
    ["Hf-BxbtCg_A", "Demystifying The Metric Tensor in General Relativity", "Dialect · 14:29"],
  ],
  'general-relativity/geodesics': [
    ["m6WY6VtPYrk", "The Nature of Geodesics", "Dialect · 14:13"],
  ],
  'general-relativity/einstein-equation': [
    ["4g1xZNKw2cc", "Relativity 107f: General Relativity Basics - Einstein Field Equation Derivation (w/ sign convention)", "eigenchris · 36:51"],
  ],
  'general-relativity/schwarzschild': [
    ["3NFqXgH-4tg", "Relativity 108a: Schwarzschild Metric - Derivation", "eigenchris · 30:48"],
  ],
  'general-relativity/gravitational-waves': [
    ["gw-i_VKd6Wo", "LIGO's First Detection of Gravitational Waves!", "PBS Space Time · 9:32"],
  ],
  'general-relativity/relativistic-cosmology': [
    ["yIKye8SJcBc", "Relativity 110f: Cosmology - Friedmann Equations Derivation + Universe Evolution Models (FINALE)", "eigenchris · 40:09"],
  ],

  'nuclear-particle/nuclear-models': [
    ["ach9JLGs2Yc", "Visualizing the Nucleus", "MIT Department of Physics · 9:46"],
    ["BLUlTsdPEwY", "Do We ACTUALLY Know What’s Inside the Nucleus?", "Physics Explained · 47:42"],
  ],
  'nuclear-particle/decays': [
    ["cPRFF-eCGT8", "Alpha Particles, Beta Particles, Gamma Rays, Positrons, Electrons, Protons, and Neutrons", "The Organic Chemistry Tutor · 10:25"],
    ["wvgT52mwM3Y", "GCSE Physics - Radioactive Decay & Half-life | How to Calculate Activity & Half-life (2027/28 exams)", "Cognito · 6:48"],
  ],
  'nuclear-particle/fission-fusion': [
    ["3nvkHjn1ETU", "Nuclear Fission v Nuclear Fusion: Differences and Similarities Explained", "Science ABC · 4:47"],
    ["fES21E0qebw", "Nuclear Reactions, Radioactivity, Fission and Fusion", "Professor Dave Explains · 14:12"],
  ],
  'nuclear-particle/accelerators': [
    ["euExbVnBh24", "Accelerators & detectors: Nuclear and Particle: Edexcel A-level Physics", "Nutshell Physics · 28:31"],
  ],
  'nuclear-particle/quarks-leptons': [
    ["LraNu_78sCw", "Quarks Explained in Four Minutes - Physics Girl", "Physics Girl · 4:19"],
    ["-L5OQp2J46g", "All Fundamental Forces and Particles Explained Simply | Elementary particles", "Klonusk · 19:13"],
  ],
  'nuclear-particle/particle-symmetries': [
    ["AX0DzYxzSig", "Symmetries in Particle Physics", "Professor Dave Explains · 10:46"],
  ],
  'nuclear-particle/standard-model': [
    ["mYcLuWHzfmE", "The Map of Particle Physics | The Standard Model Explained", "Domain of Science · 31:48"],
  ],
  'nuclear-particle/neutrinos': [
    ["mYcLuWHzfmE", "The Map of Particle Physics | The Standard Model Explained", "Domain of Science · 31:48"],
    ["eBT1-dV1BTM", "How do neutrino oscillations work? | Even Bananas 10", "Fermilab · 7:56"],
  ],

  'quantum-information/qubits': [
    ["AYGHS9hXgyw", "Bloch Sphere | Visualizing Qubits and Spin | Quantum Information", "Pretty Much Physics · 5:05"],
  ],
  'quantum-information/gates-circuits': [
    ["HHV-P4_Xp1E", "How Quantum Computers Compute - Quantum Gates", "Physics but Awesome · 10:52"],
  ],
  'quantum-information/teleportation': [
    ["rqmIVeheTVU", "Quantum Entanglement Explained | Perimeter Institute for Theoretical Physics", "Perimeter Institute for Theoretical Physics · 4:53"],
    ["oqXBgdjC3Kc", "Quantum Teleportation Is a Trick of Description", "See the Pattern · 13:47"],
  ],
  'quantum-information/decoherence': [
    ["79vH_Laok-8", "Quantum Mechanics 27 : Density Matrix  The Pure States, Mixtures, and Quantum Coherence", "DR. WOON KAI LIN · 7:16"],
    ["U15Zxcf1mPc", "L24 Applications of the density matrix : Introduction to quantum computing course 2021", "NYU Quantum Technology Lab · 30:12"],
  ],
  'quantum-information/algorithms': [
    ["RQWpF2Gb-gU", "But what is quantum computing?  (Grover's Algorithm)", "3Blue1Brown · 36:54"],
  ],
  'quantum-information/error-correction': [
    ["uD69GCYF9Zg", "Steve Girvin - Introduction to Quantum Error Correction", "Yale University · 40:36"],
  ],
  'quantum-information/hardware': [
    ["yqIa7xhb3ds", "Quantum Computing Hardware and Platforms | Superconducting Qubits, Trapped Ions, Majorana", "Anastasia Marchenkova · 15:07"],
  ],
  'quantum-information/quantum-sensing': [
    ["2ZdAGDQwVUo", "What is a quantum sensor? | Quantum science at Fermilab", "Fermilab · 4:52"],
    ["oqXBgdjC3Kc", "Quantum Teleportation Is a Trick of Description", "See the Pattern · 13:47"],
  ],

  'condensed-matter/crystal-structure': [
    ["R0sw85RkKCY", "18. Introduction to Crystallography (Intro to Solid-State Chemistry)", "MIT OpenCourseWare · 48:06"],
    ["Tj3Hpf_HMk4", "Student Video: Real and Reciprocal Space in 2D and 3D", "MIT OpenCourseWare · 7:18"],
    ["QHMzFUo0NL8", "What is X-ray Diffraction?", "Bruker · 4:08"],
  ],
  'condensed-matter/phonons': [
    ["_axrpVnGHpk", "This is a SOUND PARTICLE - Phonon and Quasiparticle Physics Explained by Parth G", "Parth G · 8:22"],
    ["SEUrum2Fl-0", "Solid State Physics in a Nutshell: Topic 5-1: Introduction to Phonons", "Solid State Physics in a Nutshell · 6:12"],
  ],
  'condensed-matter/free-electrons': [
    ["lENrp2YrG4M", "Drude Model | Free Electrons", "Pretty Much Physics · 3:58"],
    ["a9xuajFkfSk", "03.1 Sommerfeld model", "Maurits Haverkort · 11:31"],
  ],
  'condensed-matter/band-structure': [
    ["zdmEaXnB-5Q", "Band theory (semiconductors) explained", "PhysicsHigh · 11:42"],
  ],
  'condensed-matter/semiconductors': [
    ["ethnHSgVbHs", "Semiconductors, Insulators & Conductors, Basic Introduction, N type vs P type Semiconductor", "The Organic Chemistry Tutor · 12:44"],
    ["Fwj_d3uO5g8", "Diodes Explained - The basics how diodes work working principle pn junction", "The Engineering Mindset · 11:32"],
  ],
  'condensed-matter/magnetism': [
    ["hFAOXdXZ5TM", "MAGNETS: How Do They Work?", "minutephysics · 6:26"],
    ["8a2IZZdIeXw", "Ferromagnetism & curie temperature | Magnetism & matter | Physics | Khan Academy", "Khan Academy India - English · 9:23"],
  ],
  'condensed-matter/superconductivity': [
    ["vruYFOlM1-Q", "How do Superconductors work at the Quantum level?", "Arvin Ash · 13:50"],
  ],
  'condensed-matter/topological-matter': [
    ["UF8r9zdC9Ko", "Topological Insulators in a Nutshell - Theory and Experiment", "Condensed Matter Cat · 12:56"],
  ],

  'quantum-fields/dirac-equation': [
    ["hYkaahzFWfo", "Anti-Matter and Quantum Relativity", "PBS Space Time · 16:12"],
  ],
  'quantum-fields/classical-fields': [
    ["B-dtMvEauiM", "Noether's Theorem Explained (Part 1/6) - Introduction", "NoahExplainsPhysics · 19:17"],
  ],
  'quantum-fields/quantizing-fields': [
    ["ryATZC_2ytw", "Lecture 4: Canonical Quantization of a Free Scalar Field Theory", "MIT OpenCourseWare · 78:32"],
  ],
  'quantum-fields/feynman-diagrams': [
    ["X-FEU4mQWtE", "Quantum Electrodynamics and Feynman Diagrams", "ScienceClic English · 15:33"],
  ],
  'quantum-fields/gauge-theory': [
    ["V5kgruUjVBs", "Quantum Invariance & The Origin of The Standard Model", "PBS Space Time · 13:04"],
    ["y1px8hBl7zg", "What Makes The Strong Force Strong?", "PBS Space Time · 21:37"],
  ],
  'quantum-fields/higgs': [
    ["G0Q4UAiKacw", "How the Higgs Mechanism Give Things Mass", "PBS Space Time · 18:04"],
  ],
  'quantum-fields/renormalization': [
    ["0OQ7BhlfAJY", "Renormalization: The Art of Erasing Infinity", "ZAP Physics · 20:55"],
  ],
  'quantum-fields/beyond': [
    ["3jKPJa-f3cQ", "String theory vs Loop quantum gravity: Wild hunt for Quantum Gravity:", "Arvin Ash · 16:46"],
  ],
}
