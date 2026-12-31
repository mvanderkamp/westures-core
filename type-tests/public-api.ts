import {
  Gesture,
  Point2D,
  Region,
  State,
  GestureData,
  angularDifference,
  PHASES,
} from 'westures-core';

class Follow extends Gesture {
  public constructor(element: Element, handler: (data: GestureData) => void) {
    super('follow', element, handler);
  }

  public move(state: State): object {
    return state.centroid ?? {};
  }
}

const point = new Point2D(1, 2);
const region = new Region(null, { headless: true });
const gesture = new Follow(
  document.body,
  data => {
    data.phase;
    data.type;
  },
);

region.addGesture(gesture);
angularDifference(point.angleTo(new Point2D()), 0);
PHASES.includes('start');
