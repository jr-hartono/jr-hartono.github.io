---
title: Rebar Cage Welding Robot
summary: RGB-D vision pipeline on an ABB CRB 15000 that plans collision-free trajectories to each welding point of a rebar cage.
start: 2026-11
context: Construction Robotics Hackathon, CTRL e.V.
repo: https://github.com/jr-hartono/ctrl_weld
tags: [ROS 2, Point Clouds, Motion Planning, Docker]
---

Won the OpenAI prize for the cleanest code implementation.

An RGB-D vision-guided pipeline on an ABB CRB 15000 for welding rebar cages. Point clouds are matched to the CAD model with iterative closest point (ICP), and collision-free trajectories are planned to each welding point, even after the robot has been repositioned.

The ROS 2 stack runs in Docker, with automated builds and tests.

<!-- TODO: demo video/photos, pipeline diagram, team, results -->
