import * as migration_20261212_130550_baseline from './20261212_130550_baseline';
import * as migration_20261212_130727_reference_redesign from './20261212_130727_reference_redesign';
import * as migration_20261212_135001_melora_match from './20261212_135001_melora_match';
import * as migration_20261212_150145_menu_card_cta from './20261212_150145_menu_card_cta';
import * as migration_20261212_150213_drop_menu_card_url from './20261212_150213_drop_menu_card_url';
import * as migration_20261212_151429_contact_messages from './20261212_151429_contact_messages';
import * as migration_20261228_092330_checkout_hardening from './20261228_092330_checkout_hardening';
import * as migration_20261229_065046_review_fixes from './20261229_065046_review_fixes';

export const migrations = [
  {
    up: migration_20261212_130550_baseline.up,
    down: migration_20261212_130550_baseline.down,
    name: '20261212_130550_baseline',
  },
  {
    up: migration_20261212_130727_reference_redesign.up,
    down: migration_20261212_130727_reference_redesign.down,
    name: '20261212_130727_reference_redesign',
  },
  {
    up: migration_20261212_135001_melora_match.up,
    down: migration_20261212_135001_melora_match.down,
    name: '20261212_135001_melora_match',
  },
  {
    up: migration_20261212_150145_menu_card_cta.up,
    down: migration_20261212_150145_menu_card_cta.down,
    name: '20261212_150145_menu_card_cta',
  },
  {
    up: migration_20261212_150213_drop_menu_card_url.up,
    down: migration_20261212_150213_drop_menu_card_url.down,
    name: '20261212_150213_drop_menu_card_url',
  },
  {
    up: migration_20261212_151429_contact_messages.up,
    down: migration_20261212_151429_contact_messages.down,
    name: '20261212_151429_contact_messages',
  },
  {
    up: migration_20261228_092330_checkout_hardening.up,
    down: migration_20261228_092330_checkout_hardening.down,
    name: '20261228_092330_checkout_hardening',
  },
  {
    up: migration_20261229_065046_review_fixes.up,
    down: migration_20261229_065046_review_fixes.down,
    name: '20261229_065046_review_fixes'
  },
];
