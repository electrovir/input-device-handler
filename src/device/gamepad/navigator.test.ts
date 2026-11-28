import {assert} from '@augment-vir/assert';
import {getObjectTypedKeys} from '@augment-vir/common';
import {describe, it} from '@augment-vir/test';
import {getGamepads} from './navigator.js';

describe(getGamepads.name, () => {
    it('keys gamepads by index with no upper limit and skips empty slots', () => {
        Object.defineProperty(globalThis.navigator, 'getGamepads', {
            configurable: true,
            value() {
                return [
                    {
                        index: 0,
                    },
                    null,
                    {
                        index: 2,
                    },
                    {
                        index: 40,
                    },
                ] satisfies (Partial<Gamepad> | null)[] as (Gamepad | null)[];
            },
        });

        try {
            assert.deepEquals(
                getObjectTypedKeys(getGamepads()).map(Number),
                [
                    0,
                    2,
                    40,
                ],
            );
        } finally {
            /** Removes the own property so the prototype's `getGamepads` shows through again. */
            Reflect.deleteProperty(globalThis.navigator, 'getGamepads');
        }
    });
});
