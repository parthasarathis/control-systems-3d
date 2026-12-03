# ControlLab guided lesson standard

The layout reference is [Module 1.8](challenge.html). [Module 2.1](laplace.html) demonstrates the reusable [guided shell CSS](guided-lesson.css) and [stage controller](guided-lesson.js). The original DC motor, tank and oven lessons are teaching references. Use the shared shell for new lessons, or retain an already functioning equivalent.

## Required format

1. Course header with chapter, module number, neighbouring lessons and a mathematics link.
2. Desktop learning-path sidebar that stacks on narrow screens. Use meaningful step titles, saved progress, Previous and Complete & Continue.
3. A prediction prompt with a reveal, followed by an interactive experiment with reachable controls, units and visible numeric readouts.
4. A separate labelled response/results panel. Compare relevant cases, not necessarily open and closed loop. Export numerical evidence when useful.
5. A step-by-step mathematics workshop, worked example and checkpoints. State model limits and keep formulas readable without optional libraries.
6. Preserve existing simulations and assessment state during migration. Use 3D only when it adds meaning, with a 2D/non-WebGL path.

## Reusable shell

Copy the guided shell markup from `laplace.html` (course header, `.guided-layout`, sidebar and guided card). Set the unique `data-guided-lesson` value and replace the JSON in `guided-stage-data` with the lesson's own `title`, `story`, `task`, `answer` and `target` for each stage. Every `target` must refer to a real section ID. Keep the original simulator and give each new lesson topic-specific stages instead of duplicating generic prompts.

## Verification before calling a lesson complete

- Confirm sensible progression and saved progress after reload. The shared guide uses `#steps`, `#prev`, `#next`, `#progressText`, and `#stageMeta`. Use `#response` or `#results` for the standalone response/results panel, and `#math-lab` for the mathematics workshop.
- Exercise a representative control and compare its output with a worked answer, not just a successful page load.
- Check desktop and narrow mobile layouts, Math anchor, and any evidence export.
- Retain screenshots in the course verification workflow. Check the successful Pages deployment for the relevant commit.
