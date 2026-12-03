/* Single source of truth for the global ControlLab 3D course roadmap. */
window.CONTROLLAB_COURSE = [
  {
    "n": 1,
    "title": "Foundations and physical modelling",
    "desc": "Start with real engineering problems, feedback and conservation laws.",
    "modules": [
      {
        "id": "1.1",
        "title": "DC motor speed and feedback",
        "minutes": 55,
        "level": "Beginner",
        "prereq": "None",
        "story": "A loaded factory conveyor must maintain speed.",
        "lab": "Vary voltage and shaft torque; compare open/P/PI, read encoder pulses.",
        "math": "KVL and rotational Newton law → coupled ODEs → Laplace elimination → voltage and load transfer functions; explain feedforward.",
        "assessment": "Predict the load response; calculate speed error; compare CSV traces.",
        "url": "motor.html"
      },
      {
        "id": "1.2",
        "title": "Water-level control",
        "minutes": 50,
        "level": "Beginner",
        "prereq": "1.1",
        "story": "Cooling-water demand changes while the tank must stay full.",
        "lab": "Twin tanks: adjust pump flow, outlet opening and level sensor; compare nonlinear and linearised models.",
        "math": "Volume balance and Torricelli law → equilibrium → Taylor expansion → plant, valve-disturbance and P/PI transfer functions.",
        "assessment": "Compute equilibrium and feasible pump capacity; explain model mismatch.",
        "url": "water-tank.html"
      },
      {
        "id": "1.3",
        "title": "Temperature control",
        "minutes": 50,
        "level": "Beginner",
        "prereq": "1.1",
        "story": "An oven must hold temperature when its door opens.",
        "lab": "3D heating chamber with adjustable heater power, ambient temperature, thermal mass and heat loss; compare open/P/PI.",
        "math": "Energy balance → Cth dT/dt = P − (T−Ta)/Rth → perturbation model → heater and ambient transfer functions.",
        "assessment": "Calculate thermal time constant, predict disturbance, identify actuator limits.",
        "url": "temperature.html"
      },
      {
        "id": "1.4",
        "title": "Electrical system modelling",
        "minutes": 55,
        "level": "Beginner",
        "prereq": "1.1; basic circuits",
        "story": "A filter must smooth a changing electrical signal.",
        "lab": "Interactive circuit with animated charge/current, RC/RL/RLC selectable topology and component sliders.",
        "math": "KCL/KVL → capacitor/inductor constitutive laws → first/second-order ODEs → Laplace impedances and input/output transfer functions.",
        "assessment": "Derive RC output; predict RLC ringing and verify limiting cases.",
        "url": "electrical.html",
        "verification": "Analytical regression passed; electrical-specific browser tests configured, execution pending"
      },
      {
        "id": "1.5",
        "title": "Mechanical system modelling",
        "minutes": 55,
        "level": "Beginner",
        "prereq": "1.1; Newton laws",
        "story": "A machine isolator must reduce vibration.",
        "lab": "Animated accessible SVG mass–spring–damper, translational and torsional models, force/position feedback and harmonic response.",
        "math": "Free-body diagram → Newton law → m ẍ+c ẋ+kx=F → force-to-position/velocity transfer functions.",
        "assessment": "Predict resonance and damping; derive static displacement.",
        "url": "mechanical.html",
        "verification": "Analytical regression and source checks passed; browser/mobile/deployment verification pending"
      },
      {
        "id": "1.6",
        "title": "Electromechanical coupling",
        "minutes": 55,
        "level": "Intermediate",
        "prereq": "1.1, 1.4, 1.5",
        "story": "A servo actuator converts electrical energy into controlled motion.",
        "lab": "Motor, gear train and rotary load; compare gear ratios and reflected inertia.",
        "math": "Electrical/mechanical energy conversion, torque and back EMF → coupled equations → reflected load → speed and position transfer functions.",
        "assessment": "Calculate reflected inertia; explain position integrator and gearing.",
        "url": "electromechanical.html",
        "verification": "Analytical default checks passed; owner browser verification pending"
      },
      {
        "id": "1.7",
        "title": "Analogies across physical domains",
        "minutes": 45,
        "level": "Intermediate",
        "prereq": "1.2–1.6",
        "story": "Recognise the same mathematics in a spring, a circuit and a thermal system.",
        "lab": "Side-by-side energy storage and dissipation; match model coefficients and compare normalized responses.",
        "math": "Force-voltage and force-current analogies; thermal/hydraulic storage and resistance; dimensionless first/second-order forms.",
        "assessment": "Match components and derive equivalent models without mixing analogy conventions.",
        "url": "analogies.html",
        "verification": "Analytical response compared against independent RK4; owner browser verification pending"
      },
      {
        "id": "1.8",
        "title": "Control design workflow and chapter challenge",
        "minutes": 50,
        "level": "Intermediate",
        "prereq": "1.1–1.7",
        "story": "Select a controller for an industrial process with specifications and limits.",
        "lab": "Choose motor, tank or heater; set tracking, disturbance and actuator constraints; build an evidence-based design report.",
        "math": "Requirements → model → operating point → controller → validation; distinguish simulation and physical validation.",
        "assessment": "Submit model, predicted response, measured simulated response, limits and conclusion.",
        "url": "challenge.html",
        "verification": "Analytical worked example checked; browser verification pending"
      }
    ]
  },
  {
    "n": 2,
    "title": "Transfer functions and system representation",
    "desc": "Turn models into interconnected blocks and signal-flow graphs.",
    "modules": [
      {
        "id": "2.1",
        "title": "Laplace transform and transfer functions",
        "minutes": 55,
        "level": "Beginner",
        "prereq": "1.4–1.6",
        "story": "Convert a circuit or mechanism into an algebraic input-output model.",
        "lab": "Time-domain exponential/sinusoid visualiser; transform pair explorer; choose initial conditions.",
        "math": "Laplace definition, derivative rules, linearity, poles/zeros, properness and zero-state transfer definition.",
        "assessment": "Transform a first-order ODE and explain the effect of nonzero initial conditions.",
        "url": "laplace.html",
        "verification": "RC numerical integration and transform-pair checks passed; see GitHub Actions for browser verification"
      },
      {
        "id": "2.2",
        "title": "Block diagrams and interconnections",
        "minutes": 50,
        "level": "Intermediate",
        "prereq": "2.1",
        "story": "Assemble a controller, actuator, plant and sensor.",
        "lab": "Drag/connect series, parallel and feedback blocks; trace signals and evaluate response.",
        "math": "Series products, parallel sums, negative/positive feedback and units; derive general feedback denominator.",
        "assessment": "Calculate equivalent transfer function and verify a simulated response.",
        "url": null
      },
      {
        "id": "2.3",
        "title": "Block diagram reduction",
        "minutes": 55,
        "level": "Intermediate",
        "prereq": "2.2",
        "story": "Simplify nested loops in a servo architecture.",
        "lab": "Move summing/takeoff points with equivalence rules; animate reduction and compare signals.",
        "math": "Algebraic node equations, loop reduction and block movement with scaling; preserve input-output equivalence.",
        "assessment": "Reduce nested loops and check two independent methods.",
        "url": null
      },
      {
        "id": "2.4",
        "title": "Signal-flow graphs and Mason’s gain formula",
        "minutes": 60,
        "level": "Intermediate",
        "prereq": "2.2–2.3",
        "story": "Analyse a network with interacting loops.",
        "lab": "Build directed signal graph; highlight forward paths, loops and non-touching loop sets.",
        "math": "Derive node relations, Δ and Δk; apply Mason’s formula with consistent signs.",
        "assessment": "Enumerate loops and calculate overall gain; cross-check block reduction.",
        "url": null
      },
      {
        "id": "2.5",
        "title": "DC servomotor position control",
        "minutes": 60,
        "level": "Intermediate",
        "prereq": "1.6, 2.1–2.4",
        "story": "Position a robotic joint using an encoder.",
        "lab": "3D servo/arm; choose speed or position feedback, gear ratio and load; compare loop configurations.",
        "math": "Speed-to-position integration, sensor gain, position plant and closed-loop reference/disturbance transfer functions.",
        "assessment": "Explain type and position error; derive and test a simple position loop.",
        "url": null
      }
    ]
  },
  {
    "n": 3,
    "title": "Time-domain response and performance",
    "desc": "Read transient behaviour and quantify how well a system tracks.",
    "modules": [
      {
        "id": "3.1",
        "title": "Standard test signals",
        "minutes": 45,
        "level": "Beginner",
        "prereq": "2.1",
        "story": "Probe a system using known test inputs.",
        "lab": "Generate step, impulse approximation, ramp, parabolic and sinusoidal inputs; display time and Laplace forms.",
        "math": "Linearity, convolution concept, transform pairs and impulse area normalization.",
        "assessment": "Predict how a chosen test reveals a system property.",
        "url": null
      },
      {
        "id": "3.2",
        "title": "First-order response",
        "minutes": 50,
        "level": "Beginner",
        "prereq": "2.1, 3.1",
        "story": "Heat a body or charge a capacitor.",
        "lab": "Adjust gain and time constant; overlay analytical and numerical step/ramp responses.",
        "math": "Inverse Laplace partial fractions → exponential response; initial/final values and time constant.",
        "assessment": "Find 63.2% time and predict settling within a chosen tolerance.",
        "url": null
      },
      {
        "id": "3.3",
        "title": "Second-order response",
        "minutes": 60,
        "level": "Intermediate",
        "prereq": "1.5, 3.2",
        "story": "Make a suspension settle after a bump.",
        "lab": "3D mass–spring–damper; vary natural frequency and damping ratio; show poles and response.",
        "math": "Normalize denominator; derive under/critical/overdamped responses and damped frequency.",
        "assessment": "Classify damping from poles; predict overshoot and verify graph.",
        "url": null
      },
      {
        "id": "3.4",
        "title": "Transient performance specifications",
        "minutes": 55,
        "level": "Intermediate",
        "prereq": "3.3",
        "story": "Meet speed and overshoot limits for a robotic axis.",
        "lab": "Adjust poles and targets; live measurement of rise, peak and settling times with explicit definitions.",
        "math": "Standard second-order overshoot, peak time and settling approximations; distinguish exact measurements.",
        "assessment": "Choose damping for an overshoot constraint and compare formula with numerical trace.",
        "url": null
      },
      {
        "id": "3.5",
        "title": "Steady-state error and system type",
        "minutes": 60,
        "level": "Intermediate",
        "prereq": "2.2, 3.1",
        "story": "Track a moving target without accumulating error.",
        "lab": "Compare type 0/1/2 loops under step/ramp/parabolic inputs; show error curves.",
        "math": "Final value theorem with stability conditions; Kp/Kv/Ka error constants; system type.",
        "assessment": "Compute errors and identify when final value theorem is invalid.",
        "url": null
      },
      {
        "id": "3.6",
        "title": "Controller effects and response trade-offs",
        "minutes": 55,
        "level": "Intermediate",
        "prereq": "3.2–3.5",
        "story": "Tune an actuator to balance fast response, error and effort.",
        "lab": "P/PI/PD/PID explorer with filter and saturation; compare performance metrics.",
        "math": "Controller transfer functions, integrator and derivative effects, control effort, anti-windup assumptions.",
        "assessment": "Select gains against multiple targets; justify trade-offs and identify instability.",
        "url": null
      }
    ]
  },
  {
    "n": 4,
    "title": "Stability analysis",
    "desc": "Understand why some systems settle and others diverge.",
    "modules": [
      {
        "id": "4.1",
        "title": "Poles and stability fundamentals",
        "minutes": 50,
        "level": "Intermediate",
        "prereq": "2.1, 3.3",
        "story": "Explain why a perturbed system returns or diverges.",
        "lab": "Pole placement with exponential modes; stable, unstable and marginal examples.",
        "math": "Characteristic roots, natural response, continuous-time BIBO versus internal stability and cancellations.",
        "assessment": "Classify systems including repeated imaginary-axis poles.",
        "url": null
      },
      {
        "id": "4.2",
        "title": "Routh–Hurwitz criterion",
        "minutes": 60,
        "level": "Intermediate",
        "prereq": "4.1",
        "story": "Test a polynomial without explicitly solving every root.",
        "lab": "Build Routh table cell-by-cell; compare sign changes with numerical roots.",
        "math": "Necessary coefficient conditions, first two rows, recursion and right-half-plane root count.",
        "assessment": "Complete a cubic and quartic table; cross-check roots.",
        "url": null
      },
      {
        "id": "4.3",
        "title": "Special cases in the Routh array",
        "minutes": 55,
        "level": "Advanced",
        "prereq": "4.2",
        "story": "Handle rows that would otherwise stop the stability algorithm.",
        "lab": "Zero first element and all-zero row cases; epsilon/auxiliary-polynomial explorer.",
        "math": "Epsilon limit, auxiliary polynomial derivative and symmetric roots; interpret imaginary-axis cases.",
        "assessment": "Solve one example of each case and explain stability limits.",
        "url": null
      },
      {
        "id": "4.4",
        "title": "Relative stability and gain ranges",
        "minutes": 60,
        "level": "Advanced",
        "prereq": "4.2–4.3",
        "story": "Find how much controller gain a plant can tolerate.",
        "lab": "Change gain and desired pole boundary; Routh table and pole movement.",
        "math": "Parameter inequalities, shifted s-plane and gain intervals; check endpoints separately.",
        "assessment": "Derive stable gain interval and verify a point inside and outside.",
        "url": null
      }
    ]
  },
  {
    "n": 5,
    "title": "Root locus",
    "desc": "See how closed-loop poles travel as controller gain changes.",
    "modules": [
      {
        "id": "5.1",
        "title": "Root locus concepts and conditions",
        "minutes": 50,
        "level": "Intermediate",
        "prereq": "4.1, 2.2",
        "story": "Understand why changing gain moves poles.",
        "lab": "Drag open-loop poles and zeros; test points for magnitude and angle.",
        "math": "Characteristic equation 1+KL(s)=0; angle and magnitude conditions for positive K.",
        "assessment": "Test candidate points and calculate corresponding gain.",
        "url": null
      },
      {
        "id": "5.2",
        "title": "Root locus construction rules",
        "minutes": 60,
        "level": "Intermediate",
        "prereq": "5.1",
        "story": "Sketch a locus before using software.",
        "lab": "Interactive real-axis segments, asymptotes, centroid and branches.",
        "math": "Number of branches, odd-number real-axis rule, asymptote angles and centroid.",
        "assessment": "Sketch a three-pole example and verify computed branches.",
        "url": null
      },
      {
        "id": "5.3",
        "title": "Breakaway, departure and axis crossings",
        "minutes": 60,
        "level": "Advanced",
        "prereq": "5.2, 4.2",
        "story": "Locate important points where dynamics change.",
        "lab": "Highlight candidate breakpoints, complex departure angles and imaginary crossings.",
        "math": "dK/ds=0 candidates with validity tests; angle of departure; Routh crossing.",
        "assessment": "Calculate breakaway and crossing gain; reject invalid roots.",
        "url": null
      },
      {
        "id": "5.4",
        "title": "Root locus design exploration",
        "minutes": 55,
        "level": "Advanced",
        "prereq": "5.1–5.3, 3.4",
        "story": "Pick gain to meet transient specifications.",
        "lab": "Overlay damping/settling regions; select point and compare step response.",
        "math": "Dominant-pole approximation and magnitude-based gain; check other modes.",
        "assessment": "Choose gain, verify full response and report infeasible specifications.",
        "url": null
      }
    ]
  },
  {
    "n": 6,
    "title": "Frequency-domain analysis",
    "desc": "Probe sinusoidal response, margins and robustness.",
    "modules": [
      {
        "id": "6.1",
        "title": "Sinusoidal steady-state response",
        "minutes": 45,
        "level": "Intermediate",
        "prereq": "2.1, 3.1",
        "story": "Measure output amplitude and phase under sinusoidal excitation.",
        "lab": "Motor/circuit sinusoid generator; phasor animation and frequency sweep.",
        "math": "Evaluate G(jω), magnitude, phase and steady-state assumption; rad/s vs Hz.",
        "assessment": "Calculate magnitude/phase for RC and confirm simulation.",
        "url": null
      },
      {
        "id": "6.2",
        "title": "Bode magnitude and phase plots",
        "minutes": 60,
        "level": "Intermediate",
        "prereq": "6.1",
        "story": "Understand filtering over many frequency decades.",
        "lab": "Toggle individual poles, zeros and integrators; exact and asymptotic plots.",
        "math": "Log magnitude in dB, factor contributions, corner frequencies and slopes.",
        "assessment": "Sketch first/second-order Bode curves and compare exact result.",
        "url": null
      },
      {
        "id": "6.3",
        "title": "Nyquist plots and stability criterion",
        "minutes": 65,
        "level": "Advanced",
        "prereq": "4.1, 6.1",
        "story": "Count encirclements to infer closed-loop stability.",
        "lab": "Animate frequency sweep and contour; mark −1 point; inspect unstable open-loop poles.",
        "math": "Argument principle; define encirclement convention, P/Z relationship and imaginary-axis detours.",
        "assessment": "Count encirclements and verify closed-loop roots.",
        "url": null
      },
      {
        "id": "6.4",
        "title": "Gain margin and phase margin",
        "minutes": 55,
        "level": "Intermediate",
        "prereq": "6.2–6.3",
        "story": "Estimate how much gain or delay the loop can tolerate.",
        "lab": "Move gain and delay; identify all crossover frequencies and margins.",
        "math": "Gain/phase crossover, dB conversion and stability-margin caveats for multiple crossings.",
        "assessment": "Calculate margins and test a gain perturbation; avoid using margin alone as proof.",
        "url": null
      },
      {
        "id": "6.5",
        "title": "Frequency response and time response connection",
        "minutes": 55,
        "level": "Advanced",
        "prereq": "3.4, 6.2–6.4",
        "story": "Relate bandwidth and resonance to speed and overshoot.",
        "lab": "Compare Bode, Nyquist and step response for matched systems.",
        "math": "Bandwidth, resonant peak/frequency, damping and sensitivity; validity of second-order approximations.",
        "assessment": "Compare two plants with similar bandwidth but different overshoot or robustness.",
        "url": null
      }
    ]
  },
  {
    "n": 7,
    "title": "Controller design using frequency response",
    "desc": "Shape the loop to meet tracking and robustness targets.",
    "modules": [
      {
        "id": "7.1",
        "title": "Frequency-domain design workflow",
        "minutes": 55,
        "level": "Advanced",
        "prereq": "6.2–6.5, 3.5",
        "story": "Design a loop for a stated bandwidth and phase-margin target.",
        "lab": "Set specifications, inspect uncompensated plant and adjust gain.",
        "math": "Loop shaping, crossover and margin targets, sensitivity and control-effort checks.",
        "assessment": "Assess whether gain alone can satisfy tracking and margin targets.",
        "url": null
      },
      {
        "id": "7.2",
        "title": "Lead compensation",
        "minutes": 60,
        "level": "Advanced",
        "prereq": "7.1",
        "story": "Increase phase margin while maintaining useful bandwidth.",
        "lab": "Add pole-zero pair; tune separation and location; overlay Bode and step plots.",
        "math": "Lead form, maximum phase boost, peak frequency, crossover selection and gain correction.",
        "assessment": "Calculate lead parameters and verify exact margin and response.",
        "url": null
      },
      {
        "id": "7.3",
        "title": "Lag compensation",
        "minutes": 60,
        "level": "Advanced",
        "prereq": "7.1",
        "story": "Improve low-frequency tracking while preserving stability margins.",
        "lab": "Tune lag pole/zero; compare DC error, crossover, response and slow modes.",
        "math": "Lag form, low-frequency gain ratio, placement below crossover and phase penalty.",
        "assessment": "Meet steady-state error specification; verify phase margin and settling.",
        "url": null
      },
      {
        "id": "7.4",
        "title": "Lead–lag compensation and validation",
        "minutes": 65,
        "level": "Advanced",
        "prereq": "7.2–7.3",
        "story": "Meet transient and steady-state requirements together.",
        "lab": "Combine lead/lag sections, test disturbances, noise and actuator effort.",
        "math": "Compensator cascade, iterative loop shaping, sensitivity and implementation limits.",
        "assessment": "Submit before/after frequency and time plots plus robustness justification.",
        "url": null
      }
    ]
  },
  {
    "n": 8,
    "title": "Controller design using root locus",
    "desc": "Place closed-loop poles through purposeful compensation.",
    "modules": [
      {
        "id": "8.1",
        "title": "Transient-response design by cascade compensation",
        "minutes": 65,
        "level": "Advanced",
        "prereq": "5.4, 3.4",
        "story": "Move a servo’s dominant poles to a target damping region.",
        "lab": "Choose target pole and add compensator zero/pole; calculate gain and simulate.",
        "math": "Angle deficiency, PD/lead compensation and magnitude condition; dominant-mode checks.",
        "assessment": "Design for a transient target and verify all poles and actuator constraints.",
        "url": null
      },
      {
        "id": "8.2",
        "title": "Steady-state accuracy by cascade compensation",
        "minutes": 60,
        "level": "Advanced",
        "prereq": "3.5, 5.4",
        "story": "Reduce tracking error without losing transient performance.",
        "lab": "Add PI/lag compensation; compare root locus, error and response.",
        "math": "System type, error constants, PI/lag placement and effect on nearby poles.",
        "assessment": "Improve a specified tracking error and verify stability and settling.",
        "url": null
      },
      {
        "id": "8.3",
        "title": "Feedback compensation and physical implementation",
        "minutes": 65,
        "level": "Advanced",
        "prereq": "1.6, 5.4, 8.1–8.2",
        "story": "Compare controller structures for an actual servo.",
        "lab": "Select tachometer/velocity feedback, cascade or filtered derivative; show signal units and limits.",
        "math": "Inner-loop algebra, sensor scaling, equivalent transfer functions and realizable controller filters.",
        "assessment": "Compare two configurations and explain sensing, saturation and noise constraints.",
        "url": null
      },
      {
        "id": "8.4",
        "title": "Capstone: design, simulate and verify",
        "minutes": 75,
        "level": "Advanced",
        "prereq": "1–8",
        "story": "Complete a defensible control design for a motor, tank, heater or robotic joint.",
        "lab": "Select plant and method; run disturbances, parameter variations and saturation scenarios; export evidence.",
        "math": "Full model → specifications → stability → compensation → time/frequency validation; articulate assumptions.",
        "assessment": "Produce reproducible report with equations, gains, plots, requirements table and limitations.",
        "url": null
      }
    ]
  }
];
