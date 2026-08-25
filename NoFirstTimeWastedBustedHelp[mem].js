// No First-Time Wasted/Busted Help
// GTA San Andreas Classic 1.0 US + CLEO Redux JavaScript
//
// Removes the hospital and police information pickups associated with the
// first-time WASTED/BUSTED help messages and marks both help messages as shown.
//
// IMPORTANT:
// Keep [mem] in the filename. This script reads and writes GTA SA's main.scm
// globals directly.

/// <reference path=".config/sa.d.ts" />

// GTA SA Classic 1.0 US - CTheScripts::ScriptSpace globals.
//
// CTheScripts::ScriptSpace = 0xA49960
// Global address = ScriptSpace + (globalIndex * 4)
//
// $119 = Help_Wasted_Shown
// $126 = Help_Busted_Shown
// $669 = Pickup_Info_Hospital
// $670 = Pickup_Info_Hospital_2
// $671 = Pickup_Info_Police

const HELP_WASTED_SHOWN_ADDR = 0xA49B3C;
const HELP_BUSTED_SHOWN_ADDR = 0xA49B58;

const PICKUP_INFO_HOSPITAL_ADDR = 0xA4A3D4;
const PICKUP_INFO_HOSPITAL_2_ADDR = 0xA4A3D8;
const PICKUP_INFO_POLICE_ADDR = 0xA4A3DC;

// Re-check periodically so the suppression remains active if main.scm globals
// are restored by loading a save or starting a new game.
const CHECK_INTERVAL_MS = 1000;

function destroyInfoPickup(globalAddress) {
    const pickup = Memory.ReadI32(globalAddress, false);

    if (pickup > 0) {
        native("REMOVE_PICKUP", pickup);

        // Clear the SCM handle after removal so main.scm does not retain a
        // reference to a pickup that no longer exists.
        Memory.WriteI32(globalAddress, 0, false);
    }
}

function suppressFirstTimeHelp() {
    // Mark both tutorial messages as already shown.
    Memory.WriteI32(HELP_WASTED_SHOWN_ADDR, 1, false);
    Memory.WriteI32(HELP_BUSTED_SHOWN_ADDR, 1, false);

    // Remove the hospital and police information pickups used by this help.
    destroyInfoPickup(PICKUP_INFO_HOSPITAL_ADDR);
    destroyInfoPickup(PICKUP_INFO_HOSPITAL_2_ADDR);
    destroyInfoPickup(PICKUP_INFO_POLICE_ADDR);
}

log("[NoFirstTimeWastedBustedHelp] loaded.");

// Allow main.scm to initialize its normal globals and pickups first.
wait(1000);

while (true) {
    suppressFirstTimeHelp();
    wait(CHECK_INTERVAL_MS);
}
