# ControlLab 3D — complete course development blueprint

## Mission
Free-to-access, independent learning in control systems engineering for learners worldwide. Original explanations and simulations; no affiliation or institution-specific examination scheme. English-first, plain-language teaching with SI units and explicit prerequisites. No login required. All 40 modules are planned; eight implemented as initial prototypes. Planned modules are not available lessons.

## Instructional contract for every module
1. Start with a realistic problem, a concrete learning outcome and a short prerequisite recap.
2. Ask for a prediction before revealing the simulation; explain what to change, what to hold fixed and what to record.
3. Use physical 3D simulation when it clarifies the concept; use SVG/circuit/block diagrams or plots when those teach better.
4. Derive each equation in small steps with definitions, units, physical meaning, substitution and assumptions. Render original LaTeX with KaTeX; retain text fallback.
5. Obtain plant, reference and disturbance transfer functions when applicable, explaining the actual simulated configuration, initial conditions and model validity.
6. Guide numerical examples and comparisons. Explicitly distinguish analytical solution, numerical prediction and actual hardware validation. Include a misconception and corrective feedback.
7. Finish with 3–5 conceptual questions, at least one numerical problem with a worked solution, and an experiment/challenge with reproducible parameters. Record local progress; let students repeat any step.
8. Include response plots, data export and MATLAB/Octave reference code where relevant. For accessible alternatives use labels, keyboard controls, table/readout equivalents and reduced-motion mode.

## Release quality gate
Each release must have independently checked derivations, correct units, analytic/regression comparison, limits and stability assumptions, responsive layout and keyboard/mobile/browser smoke tests. Pilot with students; label unvalidated prototypes honestly. Avoid claiming accreditation, certification or demonstrated hardware accuracy. Verify CDN dependencies and provide a text/2D fallback. No copied textbook figures or passages. Future localization, offline assets, accessibility audit and permissive licensing require separate review.

## Suggested learning pathway
Chapters are ordered from physical understanding to design. The estimated study times are recommendations, not formal credit hours. Beginners can take modules sequentially; experienced learners can enter through the prerequisite links. References for further study: N. S. Nise, Control Systems Engineering; K. Ogata, Modern Control Engineering; B. C. Kuo and F. Golnaraghi, Automatic Control Systems. Use original examples and verify edition-specific references before adding citations.

## Chapter 1 — Foundations and physical modelling

Start with real engineering problems, feedback and conservation laws.

### 1.1 DC motor speed and feedback

**Status:** Initial lesson implemented; browser/pedagogical refinement pending.  
**Study time / level:** 55 min · Beginner  
**Prerequisites:** None

- **Story and objective:** A loaded factory conveyor must maintain speed.
- **Guided simulation:** Vary voltage and shaft torque; compare open/P/PI, read encoder pulses.
- **Mathematical path:** KVL and rotational Newton law → coupled ODEs → Laplace elimination → voltage and load transfer functions; explain feedforward.
- **Assessment and evidence:** Predict the load response; calculate speed error; compare CSV traces.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 1.2 Water-level control

**Status:** Initial lesson implemented; browser/pedagogical refinement pending.  
**Study time / level:** 50 min · Beginner  
**Prerequisites:** 1.1

- **Story and objective:** Cooling-water demand changes while the tank must stay full.
- **Guided simulation:** Twin tanks: adjust pump flow, outlet opening and level sensor; compare nonlinear and linearised models.
- **Mathematical path:** Volume balance and Torricelli law → equilibrium → Taylor expansion → plant, valve-disturbance and P/PI transfer functions.
- **Assessment and evidence:** Compute equilibrium and feasible pump capacity; explain model mismatch.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 1.3 Temperature control

**Status:** Implemented; analytical and numerical verification, Chromium desktop/mobile lesson smoke tests and Pages deployment passed. Direct live URL inspection pending.  
**Study time / level:** 50 min · Beginner  
**Prerequisites:** 1.1

- **Story and objective:** An oven must hold temperature when its door opens.
- **Guided simulation:** 3D heating chamber with adjustable heater power, ambient temperature, thermal mass and heat loss; compare open/P/PI.
- **Mathematical path:** Energy balance → Cth dT/dt = P − (T−Ta)/Rth → perturbation model → heater and ambient transfer functions.
- **Assessment and evidence:** Calculate thermal time constant, predict disturbance, identify actuator limits.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 1.4 Electrical system modelling

**Status:** Implemented; 97,362 analytical sample comparisons passed after RK4 correction. Electrical-specific Chromium tests added; execution pending.  
**Study time / level:** 55 min · Beginner  
**Prerequisites:** 1.1; basic circuits

- **Story and objective:** A filter must smooth a changing electrical signal.
- **Guided simulation:** Interactive circuit with animated charge/current, RC/RL/RLC selectable topology and component sliders.
- **Mathematical path:** KCL/KVL → capacitor/inductor constitutive laws → first/second-order ODEs → Laplace impedances and input/output transfer functions.
- **Assessment and evidence:** Derive RC output; predict RLC ringing and verify limiting cases.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 1.5 Mechanical system modelling

**Status:** Implemented; independent analytical regression and source checks passed; browser/mobile/deployment verification pending.  
**Study time / level:** 55 min · Beginner  
**Prerequisites:** 1.1; Newton laws

- **Story and objective:** A machine isolator must reduce vibration.
- **Guided simulation:** Animated accessible SVG mass–spring–damper with force, mass, stiffness and damping sliders; translational and rotational coordinate models, P feedback and harmonic probe. A planar sketch is used intentionally in place of WebGL.
- **Mathematical path:** Free-body diagram → Newton law → m ẍ+c ẋ+kx=F → force-to-position/velocity transfer functions.
- **Assessment and evidence:** Predict resonance and damping; derive static displacement.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 1.6 Electromechanical coupling

Implemented: [interactive servo laboratory](electromechanical.html). Analytical default checks passed; owner browser verification pending.

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 55 min · Intermediate  
**Prerequisites:** 1.1, 1.4, 1.5

- **Story and objective:** A servo actuator converts electrical energy into controlled motion.
- **Guided simulation:** Motor, gear train and rotary load; compare gear ratios and reflected inertia.
- **Mathematical path:** Electrical/mechanical energy conversion, torque and back EMF → coupled equations → reflected load → speed and position transfer functions.
- **Assessment and evidence:** Calculate reflected inertia; explain position integrator and gearing.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 1.7 Analogies across physical domains

**Status:** Implemented; not yet a working lesson.  
**Study time / level:** 45 min · Intermediate  
**Prerequisites:** 1.2–1.6

- **Story and objective:** Recognise the same mathematics in a spring, a circuit and a thermal system.
- **Guided simulation:** Side-by-side energy storage and dissipation; match model coefficients and compare normalized responses.
- **Mathematical path:** Force-voltage and force-current analogies; thermal/hydraulic storage and resistance; dimensionless first/second-order forms.
- **Assessment and evidence:** Match components and derive equivalent models without mixing analogy conventions.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

Lesson: [Analogies across physical domains](analogies.html). Analytical comparison passed; owner browser verification pending.

### 1.8 Control design workflow and chapter challenge

Lesson: [Control design workflow](challenge.html). Implemented; owner browser verification pending.

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 50 min · Intermediate  
**Prerequisites:** 1.1–1.7

- **Story and objective:** Select a controller for an industrial process with specifications and limits.
- **Guided simulation:** Choose motor, tank or heater; set tracking, disturbance and actuator constraints; build an evidence-based design report.
- **Mathematical path:** Requirements → model → operating point → controller → validation; distinguish simulation and physical validation.
- **Assessment and evidence:** Submit model, predicted response, measured simulated response, limits and conclusion.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

## Chapter 2 — Transfer functions and system representation

Turn models into interconnected blocks and signal-flow graphs.

### 2.1 Laplace transform and transfer functions

**Status:** Implemented; [open the interactive Laplace lab](laplace.html).
**Study time / level:** 55 min · Beginner  
**Prerequisites:** 1.4–1.6

- **Story and objective:** Convert a circuit or mechanism into an algebraic input-output model.
- **Guided simulation:** Time-domain exponential/sinusoid visualiser; transform pair explorer; choose initial conditions.
- **Mathematical path:** Laplace definition, derivative rules, linearity, poles/zeros, properness and zero-state transfer definition.
- **Assessment and evidence:** Transform a first-order ODE and explain the effect of nonzero initial conditions.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 2.2 Block diagrams and interconnections

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 50 min · Intermediate  
**Prerequisites:** 2.1

- **Story and objective:** Assemble a controller, actuator, plant and sensor.
- **Guided simulation:** Drag/connect series, parallel and feedback blocks; trace signals and evaluate response.
- **Mathematical path:** Series products, parallel sums, negative/positive feedback and units; derive general feedback denominator.
- **Assessment and evidence:** Calculate equivalent transfer function and verify a simulated response.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 2.3 Block diagram reduction

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 55 min · Intermediate  
**Prerequisites:** 2.2

- **Story and objective:** Simplify nested loops in a servo architecture.
- **Guided simulation:** Move summing/takeoff points with equivalence rules; animate reduction and compare signals.
- **Mathematical path:** Algebraic node equations, loop reduction and block movement with scaling; preserve input-output equivalence.
- **Assessment and evidence:** Reduce nested loops and check two independent methods.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 2.4 Signal-flow graphs and Mason’s gain formula

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 60 min · Intermediate  
**Prerequisites:** 2.2–2.3

- **Story and objective:** Analyse a network with interacting loops.
- **Guided simulation:** Build directed signal graph; highlight forward paths, loops and non-touching loop sets.
- **Mathematical path:** Derive node relations, Δ and Δk; apply Mason’s formula with consistent signs.
- **Assessment and evidence:** Enumerate loops and calculate overall gain; cross-check block reduction.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 2.5 DC servomotor position control

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 60 min · Intermediate  
**Prerequisites:** 1.6, 2.1–2.4

- **Story and objective:** Position a robotic joint using an encoder.
- **Guided simulation:** 3D servo/arm; choose speed or position feedback, gear ratio and load; compare loop configurations.
- **Mathematical path:** Speed-to-position integration, sensor gain, position plant and closed-loop reference/disturbance transfer functions.
- **Assessment and evidence:** Explain type and position error; derive and test a simple position loop.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

## Chapter 3 — Time-domain response and performance

Read transient behaviour and quantify how well a system tracks.

### 3.1 Standard test signals

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 45 min · Beginner  
**Prerequisites:** 2.1

- **Story and objective:** Probe a system using known test inputs.
- **Guided simulation:** Generate step, impulse approximation, ramp, parabolic and sinusoidal inputs; display time and Laplace forms.
- **Mathematical path:** Linearity, convolution concept, transform pairs and impulse area normalization.
- **Assessment and evidence:** Predict how a chosen test reveals a system property.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 3.2 First-order response

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 50 min · Beginner  
**Prerequisites:** 2.1, 3.1

- **Story and objective:** Heat a body or charge a capacitor.
- **Guided simulation:** Adjust gain and time constant; overlay analytical and numerical step/ramp responses.
- **Mathematical path:** Inverse Laplace partial fractions → exponential response; initial/final values and time constant.
- **Assessment and evidence:** Find 63.2% time and predict settling within a chosen tolerance.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 3.3 Second-order response

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 60 min · Intermediate  
**Prerequisites:** 1.5, 3.2

- **Story and objective:** Make a suspension settle after a bump.
- **Guided simulation:** 3D mass–spring–damper; vary natural frequency and damping ratio; show poles and response.
- **Mathematical path:** Normalize denominator; derive under/critical/overdamped responses and damped frequency.
- **Assessment and evidence:** Classify damping from poles; predict overshoot and verify graph.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 3.4 Transient performance specifications

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 55 min · Intermediate  
**Prerequisites:** 3.3

- **Story and objective:** Meet speed and overshoot limits for a robotic axis.
- **Guided simulation:** Adjust poles and targets; live measurement of rise, peak and settling times with explicit definitions.
- **Mathematical path:** Standard second-order overshoot, peak time and settling approximations; distinguish exact measurements.
- **Assessment and evidence:** Choose damping for an overshoot constraint and compare formula with numerical trace.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 3.5 Steady-state error and system type

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 60 min · Intermediate  
**Prerequisites:** 2.2, 3.1

- **Story and objective:** Track a moving target without accumulating error.
- **Guided simulation:** Compare type 0/1/2 loops under step/ramp/parabolic inputs; show error curves.
- **Mathematical path:** Final value theorem with stability conditions; Kp/Kv/Ka error constants; system type.
- **Assessment and evidence:** Compute errors and identify when final value theorem is invalid.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 3.6 Controller effects and response trade-offs

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 55 min · Intermediate  
**Prerequisites:** 3.2–3.5

- **Story and objective:** Tune an actuator to balance fast response, error and effort.
- **Guided simulation:** P/PI/PD/PID explorer with filter and saturation; compare performance metrics.
- **Mathematical path:** Controller transfer functions, integrator and derivative effects, control effort, anti-windup assumptions.
- **Assessment and evidence:** Select gains against multiple targets; justify trade-offs and identify instability.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

## Chapter 4 — Stability analysis

Understand why some systems settle and others diverge.

### 4.1 Poles and stability fundamentals

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 50 min · Intermediate  
**Prerequisites:** 2.1, 3.3

- **Story and objective:** Explain why a perturbed system returns or diverges.
- **Guided simulation:** Pole placement with exponential modes; stable, unstable and marginal examples.
- **Mathematical path:** Characteristic roots, natural response, continuous-time BIBO versus internal stability and cancellations.
- **Assessment and evidence:** Classify systems including repeated imaginary-axis poles.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 4.2 Routh–Hurwitz criterion

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 60 min · Intermediate  
**Prerequisites:** 4.1

- **Story and objective:** Test a polynomial without explicitly solving every root.
- **Guided simulation:** Build Routh table cell-by-cell; compare sign changes with numerical roots.
- **Mathematical path:** Necessary coefficient conditions, first two rows, recursion and right-half-plane root count.
- **Assessment and evidence:** Complete a cubic and quartic table; cross-check roots.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 4.3 Special cases in the Routh array

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 55 min · Advanced  
**Prerequisites:** 4.2

- **Story and objective:** Handle rows that would otherwise stop the stability algorithm.
- **Guided simulation:** Zero first element and all-zero row cases; epsilon/auxiliary-polynomial explorer.
- **Mathematical path:** Epsilon limit, auxiliary polynomial derivative and symmetric roots; interpret imaginary-axis cases.
- **Assessment and evidence:** Solve one example of each case and explain stability limits.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 4.4 Relative stability and gain ranges

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 60 min · Advanced  
**Prerequisites:** 4.2–4.3

- **Story and objective:** Find how much controller gain a plant can tolerate.
- **Guided simulation:** Change gain and desired pole boundary; Routh table and pole movement.
- **Mathematical path:** Parameter inequalities, shifted s-plane and gain intervals; check endpoints separately.
- **Assessment and evidence:** Derive stable gain interval and verify a point inside and outside.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

## Chapter 5 — Root locus

See how closed-loop poles travel as controller gain changes.

### 5.1 Root locus concepts and conditions

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 50 min · Intermediate  
**Prerequisites:** 4.1, 2.2

- **Story and objective:** Understand why changing gain moves poles.
- **Guided simulation:** Drag open-loop poles and zeros; test points for magnitude and angle.
- **Mathematical path:** Characteristic equation 1+KL(s)=0; angle and magnitude conditions for positive K.
- **Assessment and evidence:** Test candidate points and calculate corresponding gain.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 5.2 Root locus construction rules

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 60 min · Intermediate  
**Prerequisites:** 5.1

- **Story and objective:** Sketch a locus before using software.
- **Guided simulation:** Interactive real-axis segments, asymptotes, centroid and branches.
- **Mathematical path:** Number of branches, odd-number real-axis rule, asymptote angles and centroid.
- **Assessment and evidence:** Sketch a three-pole example and verify computed branches.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 5.3 Breakaway, departure and axis crossings

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 60 min · Advanced  
**Prerequisites:** 5.2, 4.2

- **Story and objective:** Locate important points where dynamics change.
- **Guided simulation:** Highlight candidate breakpoints, complex departure angles and imaginary crossings.
- **Mathematical path:** dK/ds=0 candidates with validity tests; angle of departure; Routh crossing.
- **Assessment and evidence:** Calculate breakaway and crossing gain; reject invalid roots.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 5.4 Root locus design exploration

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 55 min · Advanced  
**Prerequisites:** 5.1–5.3, 3.4

- **Story and objective:** Pick gain to meet transient specifications.
- **Guided simulation:** Overlay damping/settling regions; select point and compare step response.
- **Mathematical path:** Dominant-pole approximation and magnitude-based gain; check other modes.
- **Assessment and evidence:** Choose gain, verify full response and report infeasible specifications.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

## Chapter 6 — Frequency-domain analysis

Probe sinusoidal response, margins and robustness.

### 6.1 Sinusoidal steady-state response

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 45 min · Intermediate  
**Prerequisites:** 2.1, 3.1

- **Story and objective:** Measure output amplitude and phase under sinusoidal excitation.
- **Guided simulation:** Motor/circuit sinusoid generator; phasor animation and frequency sweep.
- **Mathematical path:** Evaluate G(jω), magnitude, phase and steady-state assumption; rad/s vs Hz.
- **Assessment and evidence:** Calculate magnitude/phase for RC and confirm simulation.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 6.2 Bode magnitude and phase plots

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 60 min · Intermediate  
**Prerequisites:** 6.1

- **Story and objective:** Understand filtering over many frequency decades.
- **Guided simulation:** Toggle individual poles, zeros and integrators; exact and asymptotic plots.
- **Mathematical path:** Log magnitude in dB, factor contributions, corner frequencies and slopes.
- **Assessment and evidence:** Sketch first/second-order Bode curves and compare exact result.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 6.3 Nyquist plots and stability criterion

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 65 min · Advanced  
**Prerequisites:** 4.1, 6.1

- **Story and objective:** Count encirclements to infer closed-loop stability.
- **Guided simulation:** Animate frequency sweep and contour; mark −1 point; inspect unstable open-loop poles.
- **Mathematical path:** Argument principle; define encirclement convention, P/Z relationship and imaginary-axis detours.
- **Assessment and evidence:** Count encirclements and verify closed-loop roots.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 6.4 Gain margin and phase margin

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 55 min · Intermediate  
**Prerequisites:** 6.2–6.3

- **Story and objective:** Estimate how much gain or delay the loop can tolerate.
- **Guided simulation:** Move gain and delay; identify all crossover frequencies and margins.
- **Mathematical path:** Gain/phase crossover, dB conversion and stability-margin caveats for multiple crossings.
- **Assessment and evidence:** Calculate margins and test a gain perturbation; avoid using margin alone as proof.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 6.5 Frequency response and time response connection

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 55 min · Advanced  
**Prerequisites:** 3.4, 6.2–6.4

- **Story and objective:** Relate bandwidth and resonance to speed and overshoot.
- **Guided simulation:** Compare Bode, Nyquist and step response for matched systems.
- **Mathematical path:** Bandwidth, resonant peak/frequency, damping and sensitivity; validity of second-order approximations.
- **Assessment and evidence:** Compare two plants with similar bandwidth but different overshoot or robustness.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

## Chapter 7 — Controller design using frequency response

Shape the loop to meet tracking and robustness targets.

### 7.1 Frequency-domain design workflow

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 55 min · Advanced  
**Prerequisites:** 6.2–6.5, 3.5

- **Story and objective:** Design a loop for a stated bandwidth and phase-margin target.
- **Guided simulation:** Set specifications, inspect uncompensated plant and adjust gain.
- **Mathematical path:** Loop shaping, crossover and margin targets, sensitivity and control-effort checks.
- **Assessment and evidence:** Assess whether gain alone can satisfy tracking and margin targets.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 7.2 Lead compensation

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 60 min · Advanced  
**Prerequisites:** 7.1

- **Story and objective:** Increase phase margin while maintaining useful bandwidth.
- **Guided simulation:** Add pole-zero pair; tune separation and location; overlay Bode and step plots.
- **Mathematical path:** Lead form, maximum phase boost, peak frequency, crossover selection and gain correction.
- **Assessment and evidence:** Calculate lead parameters and verify exact margin and response.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 7.3 Lag compensation

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 60 min · Advanced  
**Prerequisites:** 7.1

- **Story and objective:** Improve low-frequency tracking while preserving stability margins.
- **Guided simulation:** Tune lag pole/zero; compare DC error, crossover, response and slow modes.
- **Mathematical path:** Lag form, low-frequency gain ratio, placement below crossover and phase penalty.
- **Assessment and evidence:** Meet steady-state error specification; verify phase margin and settling.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 7.4 Lead–lag compensation and validation

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 65 min · Advanced  
**Prerequisites:** 7.2–7.3

- **Story and objective:** Meet transient and steady-state requirements together.
- **Guided simulation:** Combine lead/lag sections, test disturbances, noise and actuator effort.
- **Mathematical path:** Compensator cascade, iterative loop shaping, sensitivity and implementation limits.
- **Assessment and evidence:** Submit before/after frequency and time plots plus robustness justification.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

## Chapter 8 — Controller design using root locus

Place closed-loop poles through purposeful compensation.

### 8.1 Transient-response design by cascade compensation

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 65 min · Advanced  
**Prerequisites:** 5.4, 3.4

- **Story and objective:** Move a servo’s dominant poles to a target damping region.
- **Guided simulation:** Choose target pole and add compensator zero/pole; calculate gain and simulate.
- **Mathematical path:** Angle deficiency, PD/lead compensation and magnitude condition; dominant-mode checks.
- **Assessment and evidence:** Design for a transient target and verify all poles and actuator constraints.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 8.2 Steady-state accuracy by cascade compensation

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 60 min · Advanced  
**Prerequisites:** 3.5, 5.4

- **Story and objective:** Reduce tracking error without losing transient performance.
- **Guided simulation:** Add PI/lag compensation; compare root locus, error and response.
- **Mathematical path:** System type, error constants, PI/lag placement and effect on nearby poles.
- **Assessment and evidence:** Improve a specified tracking error and verify stability and settling.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 8.3 Feedback compensation and physical implementation

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 65 min · Advanced  
**Prerequisites:** 1.6, 5.4, 8.1–8.2

- **Story and objective:** Compare controller structures for an actual servo.
- **Guided simulation:** Select tachometer/velocity feedback, cascade or filtered derivative; show signal units and limits.
- **Mathematical path:** Inner-loop algebra, sensor scaling, equivalent transfer functions and realizable controller filters.
- **Assessment and evidence:** Compare two configurations and explain sensing, saturation and noise constraints.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

### 8.4 Capstone: design, simulate and verify

**Status:** Planned; not yet a working lesson.  
**Study time / level:** 75 min · Advanced  
**Prerequisites:** 1–8

- **Story and objective:** Complete a defensible control design for a motor, tank, heater or robotic joint.
- **Guided simulation:** Select plant and method; run disturbances, parameter variations and saturation scenarios; export evidence.
- **Mathematical path:** Full model → specifications → stability → compensation → time/frequency validation; articulate assumptions.
- **Assessment and evidence:** Produce reproducible report with equations, gains, plots, requirements table and limitations.
- **Development acceptance:** Provide a step-by-step narrative, a reproducible baseline, parameter and unit labels, at least one prediction/checkpoint before revealing an answer, a worked numerical example, and an independent comparison against the mathematical model. Provide a non-WebGL learning path and keyboard-accessible controls.

## Delivery sequence

- Phase A: foundations (1.3–1.8); consolidate shared mathematical components and regression tests.
- Phase B: Laplace and system representations (2.1–2.5); introduce reusable block/graph editors.
- Phase C: response and stability (3.1–4.4); build standardized performance metrics and Routh tables.
- Phase D: root locus and frequency analysis (5.1–6.5); implement cross-checked numerical solvers and plot engines.
- Phase E: design and capstone (7.1–8.4); add specification-based design, report exports and student pilots.
- Every phase: publish only finished modules, check links and update course progress. Time estimates are planning aids; no delivery date is promised.
