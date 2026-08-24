import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const testDb = path.resolve("data", "reko-test-" + process.pid + ".sqlite");
for (const file of [testDb, `${testDb}-shm`, `${testDb}-wal`])
  if (fs.existsSync(file)) fs.rmSync(file);
process.env.REKO_DB_PATH = testDb;
const walletService = await import("./services/walletService.js");

const {
  findOrCreateDemoUser,
  getWalletForUser,
  creditWallet,
  createPickup,
  estimatePickup,
  approvePickupEstimate,
  listNotifications,
  releasePickupFunds,
  registerCollector,
  findCollector,
} = walletService;

test("creates one wallet per user and returns the same wallet on repeat login", () => {
  const first = findOrCreateDemoUser({
    name: "Alice",
    email: "alice-test@example.com",
  });
  const second = findOrCreateDemoUser({
    name: "Alice",
    email: "alice-test@example.com",
  });
  assert.equal(first.wallet.id, second.wallet.id);
  assert.equal(first.user.id, second.user.id);
});

test("keeps balances isolated between users", () => {
  const alice = findOrCreateDemoUser({
    name: "Alice",
    email: "alice-balance@example.com",
  });
  const bob = findOrCreateDemoUser({
    name: "Bob",
    email: "bob-balance@example.com",
  });
  creditWallet(alice.wallet.id, { amount: 1000, description: "Test payout" });
  assert.equal(getWalletForUser(alice.wallet.id, alice.user.id).balance, 1000);
  assert.throws(
    () => getWalletForUser(alice.wallet.id, bob.user.id),
    /Wallet not found/,
  );
});

test("collector estimate release credits the customer wallet", () => {
  const user = findOrCreateDemoUser({
    name: "Pickup User",
    email: "pickup-test@example.com",
  });
  const pickup = createPickup({
    userId: user.user.id,
    material: "Metal",
    weight: 10,
    location: "Ikeja",
    estimatedPayout: 2100,
  });
  estimatePickup(pickup.id, 2500);
  assert.equal(listNotifications({ userId: user.user.id })[0].type, "incoming_estimate");
  approvePickupEstimate(pickup.id);
  const released = releasePickupFunds(pickup.id);
  assert.equal(released.status, "completed");
  assert.equal(getWalletForUser(user.wallet.id, user.user.id).balance, 2500);
});

test("collector records store a password hash rather than plaintext", () => {
  const collector = registerCollector({
    name: "Test Collector",
    email: "collector-test@example.com",
    password: "salt:hashed-password",
  });
  const saved = findCollector(collector.email);
  assert.notEqual(saved.password_hash, "salt:hashed-password");
  assert.ok(saved.password_hash.includes(":"));
});
test.after(() => {
  for (const file of [testDb, `${testDb}-shm`, `${testDb}-wal`])
    if (fs.existsSync(file)) fs.rmSync(file);
});


