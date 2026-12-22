// Board outline fixtures for testing
// Pre-defined board outlines for regression testing

import { Polygon } from '../../src/core/geometry/primitives';

export const RECTANGLE_BOARD: Polygon = {
  type: 'RECT',
  segments: [
    { start: { x: 0, y: 0 }, end: { x: 96.5, y: 0 } },
    { start: { x: 96.5, y: 0 }, end: { x: 96.5, y: 49.5 } },
    { start: { x: 96.5, y: 49.5 }, end: { x: 0, y: 49.5 } },
    { start: { x: 0, y: 49.5 }, end: { x: 0, y: 0 } },
  ],
  arcs: [],
  holes: [],
};

export const CIRCULAR_BOARD: Polygon = {
  type: 'CIRCLE',
  segments: [],
  arcs: [],
  holes: [],
};

export const CONCAVE_BOARD: Polygon = {
  type: 'POLYGON',
  segments: [
    { start: { x: 0, y: 0 }, end: { x: 50, y: 0 } },
    { start: { x: 50, y: 0 }, end: { x: 50, y: 30 } },
    { start: { x: 50, y: 30 }, end: { x: 30, y: 30 } },
    { start: { x: 30, y: 30 }, end: { x: 30, y: 10 } },
    { start: { x: 30, y: 10 }, end: { x: 0, y: 10 } },
    { start: { x: 0, y: 10 }, end: { x: 0, y: 0 } },
  ],
  arcs: [],
  holes: [],
};

export const BOARD_WITH_HOLE: Polygon = {
  type: 'POLYGON',
  segments: [
    { start: { x: 0, y: 0 }, end: { x: 96.5, y: 0 } },
    { start: { x: 96.5, y: 0 }, end: { x: 96.5, y: 49.5 } },
    { start: { x: 96.5, y: 49.5 }, end: { x: 0, y: 49.5 } },
    { start: { x: 0, y: 49.5 }, end: { x: 0, y: 0 } },
  ],
  arcs: [],
  holes: [
    {
      type: 'CIRCLE',
      segments: [],
      arcs: [],
      holes: [],
    },
  ],
};