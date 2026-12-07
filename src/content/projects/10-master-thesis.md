---
title: "Master's Thesis: Motion Capture for Kinematic Calibration"
summary: Kinematic calibration and online error compensation of an autonomous mobile manipulator using motion capture, improving positioning accuracy by 75%.
start: 2026-04
end: 2026-10
context: Master's thesis, Laboratory for Machine Tools (WZL), RWTH Aachen
tags: [Kinematic Calibration, Motion Capture, EKF, ISO 9283]
---

My master's thesis: "Motion Capture for Calibration and Kinematic Error Compensation of Autonomous Mobile Manipulators in Industrial Applications".

I developed a motion capture–based kinematic calibration process that identifies and compares Denavit–Hartenberg (DH) and product of exponentials (POE) model parameters. The calibrated model improves positioning accuracy by 75% over the nominal model.

On top of that, I implemented an online error compensation method with an extended Kalman filter (EKF). It fuses real-time joint states with motion capture poses to further reduce the end-effector pose error. The results were evaluated with a laser tracker according to ISO 9283.

<!-- TODO: photos of the setup, calibration pipeline diagram, error plots before/after -->
