# ControlLab 3D — development and instructional design plan

## Purpose
An independent, self-paced virtual textbook and laboratory for control systems engineering, accessible to learners worldwide. The course uses original explanations and educational models. The DC motor is Module 1.1 within Chapter 1. See [COURSE_PLAN.md](COURSE_PLAN.md) for the complete 40-module development blueprint.

## Learning pattern
Understand → Predict → Experiment → Observe → Analyse → Apply. Each stage provides a short narrative, a concrete manipulation, a question with corrective feedback, and a link to the next stage. Students may revisit any stage; completion requires all ten correct checkpoints. Checkpoints measure conceptual answers, not whether a student actually performed an experiment. No student account or server is needed. Progress is stored locally when browser storage is available.

## Module 1.1 — Why feedback matters (52 minutes estimated)
| Stage | Minutes | Narrative and experiment | Checkpoint |
|---|---:|---|---|
| 1. Conveyor problem | 4 | A conveyor must hold 1000 RPM under variable load. Predict what happens. | Identify the controlled output. |
| 2. Meet the motor | 5 | Voltage produces current and torque; speed increases until torque balance. Vary voltage. | Identify the manipulated variable. |
| 3. Open-loop configuration | 4 | Set the nominal voltage. The driver does not use output speed. | Distinguish measurement for observation from feedback. |
| 4. Disturbance | 6 | Apply 0.12 N·m shaft load to both motors. Compare equilibrium speeds. | Predict open-loop speed reduction. |
| 5. Sensor | 5 | Read encoder frequency; calculate N = 60f/P for P = 20. | Calculate frequency at 1500 RPM. |
| 6. Negative feedback | 6 | Trace reference, comparator, controller, driver, plant and sensor. | Calculate signed error. |
| 7. Proportional feedback | 5 | Disable integral action and vary Kp; note residual error. | Explain steady error under load. |
| 8. Integral action and limits | 6 | Enable Ki; compare error. Demand 2500 RPM with 0.18 N·m load to see saturation. | Recognise actuator limits. |
| 9. Mathematical model | 6 | Read differential equations and export current, voltage, speed and load. | Locate mechanical load in the equations. |
| 10. Engineering application | 5 | Reset and repeat fair comparison. Write a conclusion. | Select an appropriate control architecture. |

## Model and validation
Two identical armature-controlled DC motors; states are current, angular velocity and (closed-loop only) integral of speed error. R=2 Ω, L=0.08 H, Ke=0.08 V·s/rad, Kt=0.08 N·m/A, J=0.002 kg·m², B=0.0002 N·m·s/rad. Example values only. 24 V one-quadrant drive and ideal encoder. Nominal feedforward is calculated using no-load steady state; PI adds error correction. RK4 at 1 ms; conditional integration prevents windup. Mechanical zero-speed stop prevents reverse rotation in the educational model. Visual rotation intentionally slowed. No electromagnetic field or contact physics is simulated. Numerical verification: no load both 1000 RPM; load 0.12 N·m open 662.966 RPM, PI 1000 RPM and 11.901 V; P only 883.070 RPM; 2500 RPM and 0.18 N·m load gives 2190.721 RPM with 24 V saturation. Figures rounded.


## Module 1.2 — Keeping the water level steady (45 minutes)
Ten narrative stages: factory water supply (4), tank and pump (4), open loop (4), demand disturbance (5), hydrostatic sensor (4), negative feedback (5), P control (5), PI and limits (5), nonlinear model (5), engineering challenge (4). Each stage includes an experiment and a checkpoint; local progress is separate from Module 1.1.

Two identical tanks, A = 0.025 m², maximum height 1 m. Outflow Qout = 0.6 v sqrt(h) L/s, where h is in m and v is the valve opening relative to nominal. Inflow capped at 1.2 L/s. RK4 at 20 ms and 10× simulated time. Ideal pressure sensor p = ρgh; optional Three.js 3D view and animated SVG fallback, flow/level/error display, chart and CSV export. At 60 cm and 150% outlet, numerically verified equilibria: open loop 26.6667 cm, P (Kp=1.2 L/s/m) 47.2020 cm, PI (Ki=0.07 L/s/m/s) 60 cm. At 90 cm target and 250% outlet, maximum feasible equilibrium is 64 cm. These are illustrative educational models, not physical test results.

Status: Module 1.2 source implemented and committed. Browser and mobile verification pending.


## Mathematics workshop (Modules 1.1 and 1.2)
Implemented shared math-lab.js / math-lab.css. Each lesson includes ten guided derivation steps with individual equation reveal, explanations, checkpoint questions, saved progress, KaTeX 0.16.11 rendered LaTeX (raw TeX fallback), and print-ready complete derivations.
- Motor: KVL, Newton's rotational law, zero-initial-condition Laplace transformation, current elimination, voltage-to-speed plant G, load torque transfer Gd, textbook P/PI and actual nominal feedforward reference response. Example D=0.00016s²+0.004016s+0.0068.
- Tank: volume balance, Torricelli law, equilibrium, Taylor linearisation including valve disturbance, plant G=1/(25s+0.387298) at h0=0.6 m, textbook P/PI and actual local nominal feedforward. Physical comparison uses nonlinear square-root outflow and pump/tank limits.
- Explorer: parameter sliders, import original simulation controller gains, input selection (plant, reference, disturbance), step/ramp-then-hold, open/P/PI, textbook vs feedforward configuration, automatically evaluated numerator/denominator, block representation, poles/zeros, DC gain and linear versus physically limited response. CSV and MATLAB/Octave code exports.
- Physical parameter sliders affect an independent mathematical model, not original Three.js experiment. Linear models assume ideal sensing, zero initial deviations and no actuator saturation; tank models additionally assume small deviations about a positive operating height. 
- Tests: tests/math-lab.test.js, run with node. 18 combinations of plant/reference/disturbance and open/P/PI plus feedforward, Ki=0, small/large tank perturbations and saturation checks. Browser rendering, KaTeX CDN loading, mobile testing and student learning outcome evaluation still pending.
- Future enhancements: animated connection of equation symbols to physical 3D components, impulse-response analysis, voice narration, more accessible diagram explanations and integrated faculty mode. Reuse shared workshop pattern for Module 1.3.


## Module 1.3 — Temperature control (50 minutes)
Implemented temperature.html with ten integrated narrative and mathematical checkpoints, equation reveal, optional Three.js oven view and 2D fallback, live open/P/PI and local linear comparison, adjustable thermal capacitance, conductance, ambient, power and gains, transfer-function selector, poles, CSV and MATLAB/Octave export. Baseline: C=200 J/K, G=2 W/K, ambient 25 °C, target 80 °C, nominal power 110 W, 300 W limit. Door doubles G: open 52.5 °C, P (Kp=5) 67.78 °C, PI (Ki=0.08) 80 °C. At 120 °C requested and G=4, maximum equilibrium 100 °C. Nominal plant 1/(200s+2); actual PI reference (7s+0.08)/(200s²+7s+0.08). Local door perturbation input δG has coefficient −55 W/(W/K); small deviations only. Initial source syntax and numerical equilibrium checks passed; second independent analytical/source pass 100 assertions plus correction of dynamic ID collision. GitHub Actions run 46367895194 passed numerical regression and Chromium smoke checks on source commit 892b8d995d8e0782478250c1c9a184c10d02dc0a, including homepage search/availability, all three lesson routes, temperature checkpoint/equation reveal, door disturbance, transfer-function selection, reset and CSV download, desktop and lesson-mobile overflow checks. Eight real screenshots were captured from a local HTTP server in CI; desktop homepage, temperature experiment, mathematics and mobile captures visually inspected. Pages deployment run 46367895337 succeeded for that same commit. Direct live URL rendering and comprehensive accessibility/classroom evaluation remain unverified. Next: 1.4 Electrical system modelling.

## Implementation phases
1. Working Module 1.1: self-contained HTML/CSS/JS, Three.js motors (pinned CDN), fallback 2D schematic, live chart, controls, quizzes and CSV export.
2. Refine based on student feedback: visual labels, animated signal tracing and encoder pulses, predictor input and measured experiment records, accessible keyboard camera controls, optional offline vendored dependencies, and faculty mode.
3. Chapter 1 extension: water tank, temperature system, electrical RLC and mechanical mass-spring-damper; add system analogies.
4. Chapter 2: transfer functions, block diagram reduction, signal flow graphs and DC servomotor.
5. Chapter 3: time response, steady-state errors, pole/zero connections and performance measures.
6. Chapter 4: stability and Routh–Hurwitz; Chapter 5: root locus; Chapter 6: Bode/Nyquist and margins.
7. Chapters 7–8: lead/lag/lead-lag and root-locus compensator design.
8. Validate numerics against analytical reference solutions and MATLAB/Octave; test browser compatibility, responsiveness, accessibility, and learning outcomes with students.

## Deployment
Public repository `parthasarathis/control-systems-3d`, with GitHub Pages configured by the owner. Course home: https://parthasarathis.github.io/control-systems-3d/. `index.html` is now the course landing page; `motor.html` and `water-tank.html` are separate lessons. `course-data.js` is the machine-readable roadmap used to generate the current static catalogue and `COURSE_PLAN.md`; update the catalogue and status together when releasing a new module. Browser progress keys are unchanged. Legacy home mathematics anchors redirect to the motor mathematics workshop. GitHub Pages deployment and Chromium local-source rendering passed for the three-module release; direct live URL rendering remains unverified. GitHub Pages is public; do not put student personal data into the repository. No build step is required.

## Module 1.4 electrical modelling
Implemented RC, RL and RLC series circuits with ideal proportional feedback, additive source disturbance, RK4 response, SVG circuit and plot, LaTeX derivations, worked example, checkpoints and exports. Numerical nominal cases passed; browser and deployment verification pending. Next: 1.5 Mechanical system modelling; outstanding browser checks tracked independently.

## Module 1.4 verification follow-up
Corrected RK4 handling of the midpoint source disturbance (no premature endpoint forcing), MATLAB/Octave delayed-step export and quiz answer ordering. Independent closed-form comparison: 162 configurations, 97,362 sample assertions, maximum absolute error 1.986e-7 V. Browser and live deployment verification remain pending. Run `node tests/electrical.test.js`.

## Module 1.4 browser verification preparation (30 November 2026)
Re-ran 97,362 analytical comparisons (maximum error 1.986e-7 V). Corrected plot axis alignment, clarified finite-time response, and exposed saved electrical checkpoints on the homepage. Added electrical-specific Chromium checks for topology, feedback, disturbance, CSV, persistence and screenshots; added electrical regression to CI. CI execution and live deployment remain unconfirmed.

## Module 1.5 — Mechanical system modelling (1 December 2026)
Implemented `mechanical.html`, `mechanical.js`, `tests/mechanical.test.js`. Animated accessible SVG, translational and torsional coordinates (symbolic carriage, not literal rotary mechanism), adjustable mass/inertia, damping, stiffness, force/reference, P feedback, additive midpoint disturbance, harmonic probe, stepwise LaTeX derivations, worked challenge, six local checkpoints, CSV and MATLAB/Octave export. No WebGL requirement. Model is ideal, unsaturated, zero initial state. Default m=1 kg, c=4 N·s/m, k=100 N/m: ωn=10 rad/s, ζ=0.2, F=10 N equilibrium x=0.1 m; P feedback Kp=40 N/m, r=0.1 m gives 0.028571 m equilibrium. c=0 does not settle. Independent RK4 versus closed-form checks: 216 configurations, 129,816 response samples (position and velocity), max position error 2.791e-6 generalized position units, max velocity error 6.317e-5 generalized velocity units/s, plus harmonic and energy checks. Source syntax, IDs, catalogue and links checked; browser/mobile/Pages/screenshot pending. Next: 1.6 Electromechanical coupling.

## Independent verification backlog
- 1.1–1.3: prior CI local Chromium and deployment passed for three-module release; direct live rendering remains unverified.
- 1.4 Electrical: 97,362 fresh independent numerical comparisons passed; Chromium execution, mobile rendering, deployment and screenshot evidence outstanding.
- 1.5 Mechanical: independent numerical and source checks passed; browser interaction, mobile layout, live deployment and screenshot evidence outstanding. Retry separately; missing external connectivity alone does not block next module. Do not mark pending checks as passed.


## 1.6 Electromechanical coupling
Implemented electromechanical.html: animated symbolic mechanism, RK4, KaTeX with text fallback, open/closed loop, six persistent checkpoints, CSV and MATLAB/Octave export. Default analytical checks: J=0.003, B=0.0024, critical Kp=74.592, loaded offset=0.02 rad. Browser and full numerical regression not executed. Next 1.7.


## Module 1.7 — Analogies across physical domains
Implemented analogies.html and analogies.js with first/second-order normalized comparisons, symbolic SVG playback, KaTeX, impedance/mobility mapping, worked examples, six persistent checkpoints, CSV and MATLAB/Octave export. Independent RK4 comparison of analytical formula across 15 second-order configurations and 1515 samples: maximum absolute error 1.09e-11. Browser and deployment verification not performed. Next: 1.8.


## 1.8 Control design workflow and chapter challenge
Implemented challenge.html and challenge.js: local first-order motor/tank/heater models, open/P/PI, conditional integration, midpoint solver, tracking and disturbance metrics, CSV/MATLAB plot export, JSON report and six checkpoints. Analytical worked example checked; browser and numerical regression pending. Next: 2.1 Laplace transform and transfer functions.


## Standardization 1.4 — 3 December 2026
Layout upgrade committed at 334cbec6e73ae42b7de430144c3e56d18863df9e. Shared lesson-standard.css, responsive learning pathway and workspace, selectable Three.js component board with output indicator and retained accessible SVG schematic. Original simulation, equations, checkpoints and exports unchanged. Static unique-ID and anchor checks passed; worked example independently recalculated (3.160603 V, closed final 3.333333 V, time constant 0.003333 s, damping 0.25/1.5). New Three.js runtime and CDN loading untested; no browser or deployment inspection. Next standardization: 1.5.


## Standardization 1.5 — 3 December 2026
Lesson commit c865a3cb06762efd1d9be5a9771bab899ba82da3. Shared stylesheet, learning pathway, responsive workspace, next navigation, cursor-driven Three.js carriage and rotary inertia, retained SVG. Original inline simulation unchanged; unique IDs and local anchors checked. Independent default arithmetic: wn=10, zeta=0.2, open equilibrium=0.1 m, closed equilibrium=0.028571 m. New module runtime/CDN and full regression not executed. Next standardization: 1.6.


## Standardization 1.6 — 3 December 2026
Lesson commit a267ac2e0c40890e652b9a78720335dcdc2e890d. Shared stylesheet, responsive workspace, navigation, learning pathway, cursor-driven Three.js servo with retained SVG fallback. Original simulation script byte-identical; unique IDs and internal anchors checked. Default J=0.003, B=0.0024, critical gain=74.592, offset=0.02 rad independently checked. New 3D runtime and full regression not executed; no browser or deployment inspection. Next standardization: 1.7.


## Standardization 1.7 — 3 December 2026
Lesson commit 58ed50e3eea850a80797f0db7af0030f06cbdee7. Shared stylesheet, responsive learning pathway, full navigation, optional Three.js stations driven by existing normalized readouts; SVG retained. Thermal and hydraulic stations hidden in second-order mode. Original simulation blob unchanged. Unique IDs and local anchors checked; independently recalculated tau=2 s, y(tau)=0.63212056, peak=1.813799 s, overshoot=16.303%. New JS runtime, full regression and CDN loading not tested; no browser or deployment inspection. Next standardization: 1.8.


## Standardization 1.8 — 3 December 2026
Lesson commit cc75fd832906894b17b7fc6fc9229d1199f0e7a9. Shared stylesheet, responsive learning pathway, navigation, optional cursor-driven Three.js motor/tank/heater, retained SVG and existing simulation, equations, assessments and exports. Static IDs and anchors checked; independent midpoint worked motor final outputs open/P/PI = 4.000000, 2.000000, 5.000000. New JavaScript runtime and CDN untested; no browser or deployment inspection. All five standardization upgrades recorded. Next: inspect catalogue and implement next unfinished module (2.1 already has a lesson URL).
