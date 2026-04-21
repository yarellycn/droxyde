const { execFileSync } = require("child_process");
const electron = require("electron");

execFileSync(String(electron).trim(), ["dist/main.js"], { stdio: "inherit" });
