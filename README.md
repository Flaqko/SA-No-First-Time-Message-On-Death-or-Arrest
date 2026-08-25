# No First-Time Wasted/Busted Help

A small **CLEO Redux JavaScript mod for GTA San Andreas Classic** that removes the first-time **WASTED** and **BUSTED** help messages and their associated hospital/police information pickups.

It is intended for players who already know how GTA San Andreas' death and arrest systems work and do not want the introductory help to appear on a new game or save.

## Features

- Marks the first-time **WASTED** help as already shown.
- Marks the first-time **BUSTED** help as already shown.
- Removes both hospital information pickups used by the help system.
- Removes the police information pickup used by the help system.
- Re-applies the suppression periodically so it remains active after save/new-game state changes.
- Does not alter normal WASTED or BUSTED gameplay, penalties, or respawn behavior.

## Installation

1. Install **CLEO Redux** for GTA San Andreas Classic.
2. Copy `NoFirstTimeWastedBustedHelp[mem].js` into your CLEO directory.
3. Start GTA San Andreas.

No configuration is required.

> **Important:** Keep `[mem]` in the filename. CLEO Redux requires memory permission because this script accesses GTA San Andreas' `main.scm` globals directly.

## What It Changes

GTA San Andreas stores flags indicating whether the first-time WASTED and BUSTED help has already been shown.

This mod keeps those flags set to `1`:

- `$119` — `Help_Wasted_Shown`
- `$126` — `Help_Busted_Shown`

It also removes the three information pickups associated with that help:

- `$669` — `Pickup_Info_Hospital`
- `$670` — `Pickup_Info_Hospital_2`
- `$671` — `Pickup_Info_Police`

The script only targets these help-related globals and pickups.

## Why `[mem]` Is Required

The values above are `main.scm` globals stored inside GTA San Andreas' script space.

For the GTA SA 1.0 US executable:

`CTheScripts::ScriptSpace = 0xA49960`

Quick access to those globals therefore requires CLEO Redux's memory API. CLEO Redux requires the `mem` permission token for memory reads and writes, which is why the script filename contains `[mem]`.

## Compatibility

Designed for:

- **Grand Theft Auto: San Andreas Classic**
- **GTA SA 1.0 US executable / memory layout**
- **CLEO Redux JavaScript**

Because the script uses fixed memory addresses, compatibility should **not** be assumed for other executable versions or **Grand Theft Auto: San Andreas – The Definitive Edition** without adapting the addresses.

## What This Mod Does Not Do

This mod does **not**:

- skip the WASTED screen
- skip the BUSTED screen
- change hospital or police-station respawns
- change death or arrest penalties
- disable unrelated GTA help messages

It only removes the first-time WASTED/BUSTED tutorial help and the corresponding information pickups.

## For Learners

The source is intentionally small and commented.

It demonstrates how a CLEO Redux script can interact with known `main.scm` globals in GTA San Andreas Classic, including:

- calculating/using script-space global addresses
- reading an SCM pickup handle
- calling GTA's normal `REMOVE_PICKUP` command
- clearing a stale SCM handle after removal
- using `[mem]` permission safely for a narrowly scoped purpose

## References

- CLEO Redux memory documentation: https://re.cleo.li/docs/en/using-memory.html
- CLEO Redux permissions documentation: https://re.cleo.li/docs/en/permissions.html
- gta-reversed `CTheScripts` source (SA 1.0 US script-space reference): https://github.com/gta-reversed/gta-reversed/blob/master/source/game_sa/Scripts/TheScripts.cpp
- GTAForums discussion documenting the original WASTED/BUSTED help-pickup removal pattern: https://gtaforums.com/topic/982464-is-there-a-way-to-destroy-pickups-near-coords/

## License

This CLEO Redux implementation is released under the **MIT License**. See the `LICENSE` file for details.
