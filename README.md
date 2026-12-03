# ControlLab 3D

**Learn. Simulate. Derive. Design.**

An independent, free-to-access educational resource for control systems engineering. Open to students, educators, engineers and self-learners worldwide. Original guided lessons, Three.js physical simulations, mathematical derivations, transfer functions and numerical experiments.

## Start learning

- [Course home](https://parthasarathis.github.io/control-systems-3d/) — eight chapters, 40 planned modules, search, filters and local progress.
- [1.1 DC motor speed and feedback](motor.html) · [mathematics](motor.html#math-lab)
- [1.2 Water-level control](water-tank.html) · [mathematics](water-tank.html#math-lab)
- [1.3 Temperature control](temperature.html) · [mathematics](temperature.html#math-lab)

- [1.4 Electrical system modelling](electrical.html) · [mathematics](electrical.html#math-lab)

- [1.5 Mechanical system modelling](mechanical.html) · [mathematics](mechanical.html#math-lab)

Nine lessons are implemented, including [2.1 Laplace transform and transfer functions](laplace.html). The other 31 are marked planned. See the [complete course development blueprint](COURSE_PLAN.md) and [implementation notes](PLAN.md). Estimated full study time is 2,255 minutes (about 37.6 hours); this is a suggested study pathway, not a formal credit or certification scheme.

## Run locally

Serve this folder with `python3 -m http.server 8000` and visit `http://localhost:8000/`. No build system, login or backend required. Three.js and KaTeX load external libraries; 2D and text fallbacks are included. Progress is stored locally in the browser.

## Verification

Run `node tests/math-lab.test.js` `node tests/thermal.test.js` `node tests/electrical.test.js` and `node tests/mechanical.test.js` for numerical regression tests. Models use illustrative engineering parameters; they do not represent validated commercial hardware. The [Chromium verification run](https://github.com/parthasarathis/control-systems-3d/actions/runs/46367895194) and [Pages deployment](https://github.com/parthasarathis/control-systems-3d/actions/runs/46367895337) passed for the three-module release; screenshots are available in the workflow artifacts while retained. Module 1.4 analytical regression passed; electrical-specific Chromium checks and screenshot capture are now configured in CI; execution remains pending. Module 1.5 analytical regression passed (129,816 response-sample comparisons); browser, mobile, deployment and screenshot verification pending. Direct live URL inspection, comprehensive accessibility testing and classroom evaluation remain pending.

## Contributing

Use GitHub issues to suggest topics, report mathematical errors and propose improvements. The catalogue snapshot in index.html and the machine-readable course-data.js and COURSE_PLAN.md should be kept aligned when adding modules. For the next module, reuse the shared mathematics workshop and original narrative style. Do not publish student personal information or copy copyrighted textbook materials. Free access does not itself grant reuse rights; an explicit content and source-code license should be selected by the repository owner.

## Further reading

Norman S. Nise, *Control Systems Engineering*; Katsuhiko Ogata, *Modern Control Engineering*; Benjamin C. Kuo and Farid Golnaraghi, *Automatic Control Systems*. Independent examples and derivations are provided.

- [1.6 Electromechanical coupling](electromechanical.html): geared servo, position feedback and disturbance rejection.

- [1.8 Control design workflow and chapter challenge](challenge.html): P/PI design, saturation and evidence report.
