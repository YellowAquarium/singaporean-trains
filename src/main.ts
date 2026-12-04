/**
 * SG Trains for Subway Builder
 * Entry point for the mod.
 */

import { trains } from './data/trains';

const MOD_ID = 'singaporean-trains';
const MOD_VERSION = 'v1.5.0';
const TAG = '[Singaporean Trains]';

const api = window.SubwayBuilderAPI;

if (!api) {
  console.error(`${TAG} SubwayBuilderAPI not found.`);
} else {
  console.log(`${TAG} ${MOD_VERSION} | API v${api.version}`);

  let initialized = false;

  // Trains and tracks are registered as soon as the mod loads, before the game restores a save.
  // Registering inside onMapReady (which fires after the save is restored) made a freshly opened save show
  // vanilla track widths, speeds and platform spacing until a track segment was built.
  let registeredCount = 0;
  let earlyDone = false;

  const registerAll = (): void => {
    registeredCount = 0;

    for (const train of trains) {
      api.trains.registerTrainType(train);
      registeredCount++;

      console.log(`${TAG} Registered train: ${train.id}`);
    }
  };

  try {
    registerAll();
    earlyDone = true;
  } catch (err) {
    console.warn(`${TAG} Early registration failed, retrying when the map is ready:`, err);
  }

  api.hooks.onMapReady(() => {
    if (initialized) return;
    initialized = true;

    try {
      if (!earlyDone) registerAll();

      api.ui.showNotification(
        `${TAG} ${registeredCount} train(s) loaded.`,
        'success'
      );

      console.log(`${TAG} Initialized successfully.`);
    } catch (err) {
      console.error(`${TAG} Failed to initialize:`, err);

      api.ui.showNotification(
        `${MOD_ID} failed to load. Check console for details.`,
        'error'
      );
    }
  });
}
