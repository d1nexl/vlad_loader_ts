import { config } from "../shared/config";

const carryBox: Record<number, boolean> = {};

onNet("vlad_loader_ts:requestBox", function () {
  const src = source;
  const playerName = GetPlayerName(String(src));

  if (carryBox[src] === true) {
    console.log(`Гравець ${playerName} з ID: ${src} вже несе ящик`);
    return;
  }

  const ped = GetPlayerPed(String(src));
  const playerCoord = GetEntityCoords(ped) as [number, number, number];
  const distance = Math.hypot(
    playerCoord[0] - config.garage.x,
    playerCoord[1] - config.garage.y,
    playerCoord[2] - config.garage.z,
  );

  if (distance > 3) {
    console.log(`Гравець ${playerName} з ID: ${src} далеко`);
    return;
  }

  carryBox[src] = true;
  console.log(`Гравцю ${playerName} з ID: ${src} схвалено ящик`);
  emitNet("vlad_loader_ts:approveBox", src);
});

onNet("vlad_loader_ts:requestTruck", async function () {
  const src = source;
  const playerName = GetPlayerName(String(src));

  if (!carryBox[src]) {
    console.log(`Гравець ${playerName} з ID: ${src} не несе ящик`);
    return;
  }

  const ped = GetPlayerPed(String(src));
  const playerCoords = GetEntityCoords(ped) as [number, number, number];
  const distance = Math.hypot(
    playerCoords[0] - config.truck.x,
    playerCoords[1] - config.truck.y,
    playerCoords[2] - config.truck.z,
  );

  if (distance > 3) {
    console.log(`Гравець ${playerName} з ID: ${src} задалеко`);
    return;
  }

  carryBox[src] = false;
  console.log(`Гравець ${playerName} з ID: ${src} здав ящик`);
  const license = GetPlayerIdentifierByType(String(src), "license");
  const updatedRows = await exports.oxmysql!.update_async!(
    "UPDATE players SET money = money + ? WHERE license = ?",
    [config.payPerBox, license],
  );

  if (updatedRows) {
    console.log(`Гравцю ${playerName} з license: ${license} гроші нараховано`);
  } else {
    console.log(
      `Гравцю ${playerName} з license: ${license} гроші не нараховано`,
    );
  }

  emitNet("vlad_loader_ts:approveTruck", src);
});

on("playerDropped", function () {
  const src = source;
  const playerName = GetPlayerName(String(src));
  console.log(`Гравець ${playerName} з ID: ${src} вийшов з гри`);
  delete carryBox[src];
});

RegisterCommand(
  "tsping_sv",
  function (playerId: number) {
    const playerName = GetPlayerName(String(playerId));
    console.log(`Зарплата за ящик: ${config.payPerBox}`);
  },
  false,
);
