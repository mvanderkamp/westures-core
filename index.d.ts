declare namespace WesturesCore {
  type RegionElement = Element | Window | null;
  type Phase = 'start' | 'move' | 'end' | 'cancel';
  type StateKey = 'altKey' | 'ctrlKey' | 'metaKey' | 'shiftKey';
  type GestureResult = object;

  interface GestureOptions {
    enableKeys?: StateKey[];
    disableKeys?: StateKey[];
    minInputs?: number;
    maxInputs?: number;
  }

  interface RegionOptions {
    capture?: boolean;
    preferPointer?: boolean;
    preventDefault?: boolean;
    touchAction?: string;
    headless?: boolean;
  }

  interface GestureData {
    centroid: Point2D | null;
    event: Event;
    phase: Phase;
    type: string;
    target: Element;
  }

  type GestureHandler = (data: GestureData) => void;

  class Point2D {
    x: number;
    y: number;
    constructor(x?: number, y?: number);
    angleTo(point: Point2D): number;
    clone(): Point2D;
    distanceTo(point: Point2D): number;
    minus(point: Point2D): Point2D;
    plus(point: Point2D): Point2D;
    totalDistanceTo(points: Point2D[]): number;
    anglesTo(points: Point2D[]): number[];
    averageDistanceTo(points: Point2D[]): number;
    static centroid(points: Point2D[]): Point2D | null;
    static sum(points: Point2D[]): Point2D;
  }

  class PointerData {
    point: Point2D;
    time: number;
    type: Phase;
    event: Event;
    constructor(event: Event, identifier: number);
  }

  class Input {
    initialElements: WeakSet<Element>;
    initial: PointerData;
    current: PointerData;
    previous: PointerData;
    identifier: number;
    readonly phase: Phase;
    readonly startTime: number;
    readonly elapsedTime: number;
    constructor(
      event: PointerEvent | MouseEvent | TouchEvent,
      identifier: number,
      headless?: boolean,
    );
    totalDistance(): number;
    update(event: Event): void;
  }

  class State {
    element: RegionElement;
    headless: boolean;
    inputs: Input[];
    active: Input[];
    activePoints: Point2D[];
    centroid: Point2D | null;
    event: Event | null;
    constructor(element: RegionElement, headless?: boolean);
    clearEndedInputs(): void;
    getInputsInPhase(phase: Phase): Input[];
    getInputsNotInPhase(phase: Phase): Input[];
    hasNoInputs(): boolean;
  }

  class Gesture {
    static DEFAULTS: Required<GestureOptions>;
    type: string;
    id: string;
    element: Element;
    handler: GestureHandler;
    options: Required<GestureOptions>;
    constructor(
      type: string,
      element: Element,
      handler: GestureHandler,
      options?: GestureOptions,
    );
    isEnabled(state: State): boolean;
    start(state: State): GestureResult | null;
    move(state: State): GestureResult | null;
    end(state: State): GestureResult | null;
    cancel(state: State): GestureResult | null;
    evaluateHook(hook: Phase, state: State): void;
    recognize(hook: Phase, state: State, data: GestureResult): void;
  }

  class Region {
    static DEFAULTS: Required<RegionOptions>;
    gestures: Set<Gesture>;
    activeGestures: Set<Gesture>;
    potentialGestures: Set<Gesture>;
    element: RegionElement;
    options: Required<RegionOptions>;
    state: State;
    constructor(element?: RegionElement, options?: RegionOptions);
    addGesture(gesture: Gesture): void;
    removeGesture(gesture: Gesture): void;
    getGesturesByElement(element: Element): Set<Gesture>;
    removeGesturesByElement(element: Element): void;
    arbitrate(event: Event): void;
    cancel(event: Event): void;
    handleKeyboardEvent(event: KeyboardEvent): void;
  }

  class Smoothable<T = unknown> {
    static DEFAULTS: {
      applySmoothing: boolean;
      identity: number;
    };
    next: (data: T) => T;
    identity: T;
    constructor(options?: {
      applySmoothing?: boolean;
      identity?: T;
    });
    restart(): void;
    average(a: T, b: T): T;
  }

  const CANCEL_EVENTS: string[];
  const KEYBOARD_EVENTS: string[];
  const MOUSE_EVENTS: string[];
  const POINTER_EVENTS: string[];
  const TOUCH_EVENTS: string[];
  const STATE_KEYS: StateKey[];
  const STATE_KEY_STRINGS: string[];
  const CANCEL: 'cancel';
  const END: 'end';
  const MOVE: 'move';
  const START: 'start';
  const PHASE: Record<string, Phase>;
  const PHASES: Phase[];

  function angularDifference(a: number, b: number): number;
  function getPropagationPath(event: Event): EventTarget[];
  function setDifference<T>(left: Set<T>, right: Set<T>): Set<T>;
  function setFilter<T>(set: Set<T>, predicate: (element: T) => boolean): Set<T>;
}

export = WesturesCore;
