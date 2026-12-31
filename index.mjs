import GestureModule from './src/Gesture.js';
import InputModule from './src/Input.js';
import Point2DModule from './src/Point2D.js';
import PointerDataModule from './src/PointerData.js';
import RegionModule from './src/Region.js';
import SmoothableModule from './src/Smoothable.js';
import StateModule from './src/State.js';
import constants from './src/constants.js';
import utils from './src/utils.js';

const {
  CANCEL,
  CANCEL_EVENTS,
  END,
  KEYBOARD_EVENTS,
  MOUSE_EVENTS,
  MOVE,
  PHASE,
  PHASES,
  POINTER_EVENTS,
  START,
  STATE_KEYS,
  STATE_KEY_STRINGS,
  TOUCH_EVENTS,
} = constants;

const {
  angularDifference,
  getPropagationPath,
  setDifference,
  setFilter,
} = utils;

const Gesture = GestureModule;
const Input = InputModule;
const Point2D = Point2DModule;
const PointerData = PointerDataModule;
const Region = RegionModule;
const Smoothable = SmoothableModule;
const State = StateModule;

export {
  Gesture,
  Input,
  Point2D,
  PointerData,
  Region,
  Smoothable,
  State,
  CANCEL,
  CANCEL_EVENTS,
  END,
  KEYBOARD_EVENTS,
  MOUSE_EVENTS,
  MOVE,
  PHASE,
  PHASES,
  POINTER_EVENTS,
  START,
  STATE_KEYS,
  STATE_KEY_STRINGS,
  TOUCH_EVENTS,
  angularDifference,
  getPropagationPath,
  setDifference,
  setFilter,
};
