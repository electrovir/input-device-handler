import {check} from '@augment-vir/assert';
import {arrayToObject} from '@augment-vir/common';
/** Wrapper for the global navigator object that takes into account browser discrepancies. */

/**
 * A list of Gamepads, with `null` for empty slots, as read by the built-in browser Gamepad API.
 *
 * @category Internal
 */
type GamepadList = Iterable<Gamepad | null>;

interface StandardNavigator extends Omit<Navigator, 'getGamepads'> {
    /** Gets the current gamepads. */
    getGamepads(): GamepadList;
}

interface OldWebkitNavigator extends Omit<Navigator, 'getGamepads'> {
    /** Gets the current gamepads. */
    webkitGetGamepads(): GamepadList;
}

/** Includes different navigator types to support different browsers */
const globalNavigator: OldWebkitNavigator | StandardNavigator | Navigator = window.navigator;

/**
 * Read all gamepads straight from the browser's built-in gamepad API, accounting for different
 * implementations of `window.navigator.getGamepads()`. Keyed by each gamepad's Gamepad API index.
 *
 * @category Internal
 */
export function getGamepads(): Record<number, Gamepad> {
    return arrayToObject(
        Array.from(
            check.hasKey(globalNavigator, 'webkitGetGamepads')
                ? globalNavigator.webkitGetGamepads()
                : check.hasKey(globalNavigator, 'getGamepads')
                  ? globalNavigator.getGamepads()
                  : [],
        ),
        (value) => {
            if (!value) {
                return undefined;
            }

            return {
                key: value.index,
                value,
            };
        },
        {
            useRequired: true,
        },
    );
}
