"use strict";

// src/shared/config.ts
var config = {
  garage: {
    x: 1960.8,
    y: 3754.03,
    z: 32.25,
    heading: 131.99
  },
  truck: {
    x: 1976.25,
    y: 3751.6,
    z: 32.18,
    heading: 25.9
  },
  payPerBox: 25
};

// src/server/main.ts
var carryBox = {};
onNet("vlad_loader_ts:requestBox", function() {
  const src = source;
  const playerName = GetPlayerName(String(src));
  if (carryBox[src] === true) {
    console.log(`\u0413\u0440\u0430\u0432\u0435\u0446\u044C ${playerName} \u0437 ID: ${src} \u0432\u0436\u0435 \u043D\u0435\u0441\u0435 \u044F\u0449\u0438\u043A`);
    return;
  }
  const ped = GetPlayerPed(String(src));
  const playerCoord = GetEntityCoords(ped);
  const distance = Math.hypot(
    playerCoord[0] - config.garage.x,
    playerCoord[1] - config.garage.y,
    playerCoord[2] - config.garage.z
  );
  if (distance > 3) {
    console.log(`\u0413\u0440\u0430\u0432\u0435\u0446\u044C ${playerName} \u0437 ID: ${src} \u0434\u0430\u043B\u0435\u043A\u043E`);
    return;
  }
  carryBox[src] = true;
  console.log(`\u0413\u0440\u0430\u0432\u0446\u044E ${playerName} \u0437 ID: ${src} \u0441\u0445\u0432\u0430\u043B\u0435\u043D\u043E \u044F\u0449\u0438\u043A`);
  emitNet("vlad_loader_ts:approveBox", src);
});
onNet("vlad_loader_ts:requestTruck", async function() {
  const src = source;
  const playerName = GetPlayerName(String(src));
  if (!carryBox[src]) {
    console.log(`\u0413\u0440\u0430\u0432\u0435\u0446\u044C ${playerName} \u0437 ID: ${src} \u043D\u0435 \u043D\u0435\u0441\u0435 \u044F\u0449\u0438\u043A`);
    return;
  }
  const ped = GetPlayerPed(String(src));
  const playerCoords = GetEntityCoords(ped);
  const distance = Math.hypot(
    playerCoords[0] - config.truck.x,
    playerCoords[1] - config.truck.y,
    playerCoords[2] - config.truck.z
  );
  if (distance > 3) {
    console.log(`\u0413\u0440\u0430\u0432\u0435\u0446\u044C ${playerName} \u0437 ID: ${src} \u0437\u0430\u0434\u0430\u043B\u0435\u043A\u043E`);
    return;
  }
  carryBox[src] = false;
  console.log(`\u0413\u0440\u0430\u0432\u0435\u0446\u044C ${playerName} \u0437 ID: ${src} \u0437\u0434\u0430\u0432 \u044F\u0449\u0438\u043A`);
  const license = GetPlayerIdentifierByType(String(src), "license");
  const updatedRows = await exports.oxmysql.update_async(
    "UPDATE players SET money = money + ? WHERE license = ?",
    [config.payPerBox, license]
  );
  if (updatedRows) {
    console.log(`\u0413\u0440\u0430\u0432\u0446\u044E ${playerName} \u0437 license: ${license} \u0433\u0440\u043E\u0448\u0456 \u043D\u0430\u0440\u0430\u0445\u043E\u0432\u0430\u043D\u043E`);
  } else {
    console.log(
      `\u0413\u0440\u0430\u0432\u0446\u044E ${playerName} \u0437 license: ${license} \u0433\u0440\u043E\u0448\u0456 \u043D\u0435 \u043D\u0430\u0440\u0430\u0445\u043E\u0432\u0430\u043D\u043E`
    );
  }
  emitNet("vlad_loader_ts:approveTruck", src);
});
on("playerDropped", function() {
  const src = source;
  const playerName = GetPlayerName(String(src));
  console.log(`\u0413\u0440\u0430\u0432\u0435\u0446\u044C ${playerName} \u0437 ID: ${src} \u0432\u0438\u0439\u0448\u043E\u0432 \u0437 \u0433\u0440\u0438`);
  delete carryBox[src];
});
RegisterCommand(
  "tsping_sv",
  function(playerId) {
    const playerName = GetPlayerName(String(playerId));
    console.log(`\u0417\u0430\u0440\u043F\u043B\u0430\u0442\u0430 \u0437\u0430 \u044F\u0449\u0438\u043A: ${config.payPerBox}`);
  },
  false
);
