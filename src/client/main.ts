import { config, Point } from "../shared/config";

let carryBox = false;
onNet("vlad_loader_ts:approveBox", function () {
  carryBox = true;
  console.log("Ви взяли ящик");
});

onNet("vlad_loader_ts:approveTruck", function () {
  carryBox = false;
  console.log("Ви здали ящик");
});

function drawMarkerAt(point: Point) {
  DrawMarker(
    1,
    point.x,
    point.y,
    point.z - 1.0,
    0.0,
    0.0,
    0.0,
    0.0,
    0.0,
    0.0,
    1.0,
    1.0,
    1.0,
    255,
    200,
    0,
    150,
    false,
    false,
    2,
    true,
    null!,
    null!,
    false,
  );
}

function showHelp(text: string) {
  BeginTextCommandDisplayHelp("STRING");
  AddTextComponentSubstringPlayerName(text);
  EndTextCommandDisplayHelp(0, false, false, -1);
}

function calculateDistance(goal: Point): number {
  const ped = PlayerPedId();
  const playerCoords = GetEntityCoords(ped, true) as [number, number, number];
  const distance = GetDistanceBetweenCoords(
    playerCoords[0],
    playerCoords[1],
    playerCoords[2],
    goal.x,
    goal.y,
    goal.z,
    true,
  );

  return distance;
}

function handleGarage() {
  drawMarkerAt(config.garage);

  const distance = calculateDistance(config.garage);

  if (distance > 2) {
    return;
  }

  showHelp("Натисніть E");

  if (IsControlJustPressed(0, 38)) {
    emitNet("vlad_loader_ts:requestBox");
  }
}

function handleTruck() {
  drawMarkerAt(config.truck);

  const distance = calculateDistance(config.truck);

  if (distance > 2) {
    return;
  }

  showHelp("Натиснiть E, щоб здати ящик");

  if (IsControlJustPressed(0, 38)) {
    emitNet("vlad_loader_ts:requestTruck");
  }
}

setTick(() => {
  if (!carryBox) {
    handleGarage();
  } else {
    handleTruck();
  }
});

RegisterCommand(
  "tsping",
  function () {
    console.log(
      `Координати: x:${config.garage.x}, y:${config.garage.y}, z:${config.garage.z}`,
    );
  },
  false,
);
