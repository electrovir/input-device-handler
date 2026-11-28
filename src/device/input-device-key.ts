import {type Values} from '@augment-vir/common';

/**
 * Each supported non-gamepad device key. For now (and likely always), this means just keyboard and
 * mouse.
 *
 * @category Internal
 */
export const NonGamepadInputDeviceKey = {
    Mouse: 'mouse',
    Keyboard: 'keyboard',
} as const;
/**
 * Each supported non-gamepad device key as a type.
 *
 * @category Internal
 */
export type NonGamepadInputDeviceKey = Values<typeof NonGamepadInputDeviceKey>;

/**
 * The non-gamepad input device keys. Gamepads have no entry here: a gamepad's key is its Gamepad
 * API index, so any number of gamepads is supported.
 *
 * @category Internal
 */
export const InputDeviceKey = NonGamepadInputDeviceKey;
/**
 * All possible input device keys: a {@link NonGamepadInputDeviceKey} or a gamepad's Gamepad API
 * index.
 *
 * @category Internal
 */
export type InputDeviceKey = NonGamepadInputDeviceKey | number;
