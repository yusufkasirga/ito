import type { Destination } from '../destinationData';
import { bolu } from './bolu';
import { aksaray } from './aksaray';
import { corum } from './corum';
import { isparta } from './isparta';
import { kastamonu } from './kastamonu';
import { kayseri } from './kayseri';
import { mersin } from './mersin';
import { nigde } from './nigde';
import { samsun } from './samsun';
import { sivas } from './sivas';

/**
 * Province and district guides added one file at a time (see docs/destination-pages.md).
 * Each entry carries its own source list and review date.
 */
export const destinationEntries: Destination[] = [kayseri, mersin, sivas, samsun, kastamonu, bolu, isparta, corum, aksaray, nigde];
