import React from "react";
import AlarmPanel from "./visuals/AlarmPanel";
import CameraWall from "./visuals/CameraWall";
import ConfigHub from "./visuals/ConfigHub";
import FlowDiagram from "./visuals/FlowDiagram";
import PeopleCounter from "./visuals/PeopleCounter";

const visuals = { people: PeopleCounter, camera: CameraWall, alarm: AlarmPanel, config: ConfigHub };

/** The interactive illustration for a product, or a simple diagram for an academic project. */
export default function ProjectVisual({ project }) {
  const Visual = visuals[project.signal];
  return Visual
    ? <Visual/>
    : <FlowDiagram from={project.flow[0]} core={project.flowCore ?? project.name} to={project.flow[1]}/>;
}
