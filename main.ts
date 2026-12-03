import { mkdirSync, writeFileSync } from "node:fs";

// Where the GPS Finally Gives Up — make.fun bounty
// u-agentfid001-where-the-gps-finally-gives-up-907f5e62
//
// The line: the device itself, flat and passive-aggressive, finally
// quitting on the driver — blaming the holder, breaking up with them,
// then outsourcing the one job it exists to do to a random stranger.
const LINE =
  "You have ignored my last eleven turns. I am finished with you. Ask a stranger.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
