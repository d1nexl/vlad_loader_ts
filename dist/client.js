"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // src/shared/config.ts
  var config;
  var init_config = __esm({
    "src/shared/config.ts"() {
      "use strict";
      config = {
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
    }
  });

  // src/client/main.ts
  var require_main = __commonJS({
    "src/client/main.ts"() {
      init_config();
      var carryBox = false;
      onNet("vlad_loader_ts:approveBox", function() {
        carryBox = true;
        console.log("\u0412\u0438 \u0432\u0437\u044F\u043B\u0438 \u044F\u0449\u0438\u043A");
      });
      onNet("vlad_loader_ts:approveTruck", function() {
        carryBox = false;
        console.log("\u0412\u0438 \u0437\u0434\u0430\u043B\u0438 \u044F\u0449\u0438\u043A");
      });
      function drawMarkerAt(point) {
        DrawMarker(
          1,
          point.x,
          point.y,
          point.z - 1,
          0,
          0,
          0,
          0,
          0,
          0,
          1,
          1,
          1,
          255,
          200,
          0,
          150,
          false,
          false,
          2,
          true,
          null,
          null,
          false
        );
      }
      function showHelp(text) {
        BeginTextCommandDisplayHelp("STRING");
        AddTextComponentSubstringPlayerName(text);
        EndTextCommandDisplayHelp(0, false, false, -1);
      }
      function calculateDistance(goal) {
        const ped = PlayerPedId();
        const playerCoords = GetEntityCoords(ped, true);
        const distance = GetDistanceBetweenCoords(
          playerCoords[0],
          playerCoords[1],
          playerCoords[2],
          goal.x,
          goal.y,
          goal.z,
          true
        );
        return distance;
      }
      function handleGarage() {
        drawMarkerAt(config.garage);
        const distance = calculateDistance(config.garage);
        if (distance > 2) {
          return;
        }
        showHelp("\u041D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C E");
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
        showHelp("\u041D\u0430\u0442\u0438\u0441\u043Di\u0442\u044C E, \u0449\u043E\u0431 \u0437\u0434\u0430\u0442\u0438 \u044F\u0449\u0438\u043A");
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
        function() {
          console.log(
            `\u041A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u0438: x:${config.garage.x}, y:${config.garage.y}, z:${config.garage.z}`
          );
        },
        false
      );
    }
  });
  require_main();
})();
