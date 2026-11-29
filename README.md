# control-systems-3d

## ControlLab 3D

Chapter 1 / Module 1.1 — Why feedback matters: open-loop and closed-loop DC motor speed control.

Open `index.html` in a modern browser or serve this folder with `python3 -m http.server 8000`. The Three.js view requires internet and WebGL; the numerical simulation has a 2D fallback. See [PLAN.md](PLAN.md) for the guided learning sequence.

To reproduce the comparison, reset, allow the motors to reach 1000 RPM, apply 0.12 N·m load and compare open-loop and PI responses. The model uses assumed educational parameters.

GitHub Pages: enable deployment from the main branch / root in repository Settings.


## Chapter 1 modules

- [1.1 DC motor speed control](index.html)
- [1.2 Water-level control](water-tank.html): twin tanks, pressure sensor, adjustable pump and outlet, P/PI control, ten guided stages, CSV export. See PLAN.md for reference equilibria.

Live site (after Pages deployment): https://parthasarathis.github.io/control-systems-3d/
