import { DEFAULT_CORN_AMOUNT, DEFAULT_REQ_TIME } from './src/lib/constants';
import { lastReq } from './src/lib/helpers';

let cornLeft = DEFAULT_CORN_AMOUNT;

export function decreaseCorn() {
    cornLeft -= 1;
}

export function getCornLeft() {
    return cornLeft;
}

export { cornLeft, lastReq, DEFAULT_REQ_TIME };
