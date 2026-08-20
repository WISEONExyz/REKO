import crypto from "node:crypto";
import { config } from "../config.js";
import db from "../db.js";
import { hashPassword } from "../auth.js";

const id = (prefix) => `${prefix}-${crypto.randomUUID()}`;
const now = () => new Date().toISOString();
const userRow = (row) =>
  row && {
    id: row.id,
    name: row.name,
    email: row.email,
    createdAt: row.created_at,
  };

function walletRow(row) {
  if (!row) throw new Error("Wallet not found.");
  const transactions = db
    .prepare(
      "SELECT * FROM transactions WHERE wallet_id = ? ORDER BY created_at DESC",
    )
    .all(row.id)
    .map((tx) => ({
      id: tx.id,
      type: tx.type,
      amount: tx.amount,
      description: tx.description,
      reference: tx.reference,
      balance: tx.balance,
      createdAt: tx.created_at,
    }));
  return {
    id: row.id,
    userId: row.user_id,
    balance: row.balance,
    currency: row.currency,
    status: row.status,
    createdAt: row.created_at,
    transactions,
  };
}

export function registerCollector({
  name = "REKO Collector",
  email,
  password,
}) {
  if (!email) throw new Error("email is required.");
  const normalizedEmail = email.trim().toLowerCase();
  if (
    db.prepare("SELECT id FROM collectors WHERE email = ?").get(normalizedEmail)
  )
    throw new Error("A collector with this email already exists.");
  const collector = {
    id: id("collector"),
    name: name.trim() || "REKO Collector",
    email: normalizedEmail,
    passwordHash: hashPassword(password),
    createdAt: now(),
  };
  db.prepare(
    "INSERT INTO collectors (id, name, email, password_hash, created_at) VALUES (?, ?, ?, ?, ?)",
  ).run(
    collector.id,
    collector.name,
    collector.email,
    collector.passwordHash,
    collector.createdAt,
  );
  return {
    id: collector.id,
    name: collector.name,
    email: collector.email,
    createdAt: collector.createdAt,
  };
}
export function findCollector(email) {
  return db
    .prepare("SELECT * FROM collectors WHERE email = ?")
    .get(email.trim().toLowerCase());
}
export function findOrCreateDemoUser({ name = "User", email }) {
  if (!email) throw new Error("email is required.");
  const normalizedEmail = email.trim().toLowerCase();
  let user = db
    .prepare("SELECT * FROM users WHERE email = ?")
    .get(normalizedEmail);
  if (!user) {
    const userId = id("user");
    const createdAt = now();
    db.prepare(
      "INSERT INTO users (id, name, email, created_at) VALUES (?, ?, ?, ?)",
    ).run(userId, name.trim() || "User", normalizedEmail, createdAt);
    const walletId = id("wallet");
    db.prepare(
      "INSERT INTO wallets (id, user_id, created_at) VALUES (?, ?, ?)",
    ).run(walletId, userId, createdAt);
    user = db.prepare("SELECT * FROM users WHERE id = ?").get(userId);
  } else if (name && name !== "User") {
    db.prepare("UPDATE users SET name = ? WHERE id = ?").run(
      name.trim(),
      user.id,
    );
    user = db.prepare("SELECT * FROM users WHERE id = ?").get(user.id);
  }
  const wallet = db
    .prepare("SELECT * FROM wallets WHERE user_id = ?")
    .get(user.id);
  return { user: userRow(user), wallet: walletRow(wallet) };
}

export async function createWallet({ userId, name, email }) {
  return findOrCreateDemoUser({ userId, name, email }).wallet;
}
export function getWallet(walletId) {
  return walletRow(
    db.prepare("SELECT * FROM wallets WHERE id = ?").get(walletId),
  );
}
export function getWalletForUser(walletId, userId) {
  return walletRow(
    db
      .prepare("SELECT * FROM wallets WHERE id = ? AND user_id = ?")
      .get(walletId, userId),
  );
}
export function creditWallet(
  walletId,
  { amount, description = "REKO recycling payout", reference = id("credit") },
) {
  return mutateWallet(walletId, amount, "credit", description, reference);
}
export function debitWallet(
  walletId,
  { amount, description = "REKO wallet debit", reference = id("debit") },
) {
  return mutateWallet(walletId, -amount, "debit", description, reference);
}
export const payBill = (walletId, payload) =>
  debitWallet(walletId, {
    ...payload,
    description: `${payload.biller || "Bill"} payment`,
  });

export function createPickup({
  userId,
  material,
  weight,
  location,
  estimatedPayout,
}) {
  if (!material || !location || !Number.isFinite(weight) || weight <= 0)
    throw new Error("material, location, and a positive weight are required.");
  const pickup = {
    id: id("pickup"),
    userId,
    material,
    weight,
    location,
    estimatedPayout: Number(estimatedPayout || 0),
    collectorEstimate: null,
    status: "requested",
    releasedAt: null,
    createdAt: now(),
  };
  db.prepare(
    "INSERT INTO pickups (id, user_id, material, weight, location, estimated_payout, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
  ).run(
    pickup.id,
    userId,
    material,
    weight,
    location,
    pickup.estimatedPayout,
    pickup.status,
    pickup.createdAt,
  );
  return pickup;
}

function pickupRow(row) {
  if (!row) throw new Error("Pickup not found.");
  return {
    id: row.id,
    userId: row.user_id,
    material: row.material,
    weight: row.weight,
    location: row.location,
    estimatedPayout: row.estimated_payout,
    collectorEstimate: row.collector_estimate,
    status: row.status,
    releasedAt: row.released_at,
    createdAt: row.created_at,
  };
}
export function listPickups() {
  return db
    .prepare("SELECT * FROM pickups ORDER BY created_at DESC")
    .all()
    .map(pickupRow);
}
export function estimatePickup(pickupId, amount) {
  if (!Number.isFinite(amount) || amount <= 0)
    throw new Error("A positive estimate is required.");
  const result = db
    .prepare(
      "UPDATE pickups SET collector_estimate = ?, status = 'estimated' WHERE id = ? AND status != 'released'",
    )
    .run(amount, pickupId);
  if (!result.changes) throw new Error("Pickup not found or already released.");
  return pickupRow(
    db.prepare("SELECT * FROM pickups WHERE id = ?").get(pickupId),
  );
}
export function releasePickupFunds(pickupId) {
  const pickup = pickupRow(
    db.prepare("SELECT * FROM pickups WHERE id = ?").get(pickupId),
  );
  if (pickup.status === "released")
    throw new Error("Funds have already been released.");
  const amount = pickup.collectorEstimate || pickup.estimatedPayout;
  if (!amount || amount <= 0)
    throw new Error("Add an estimate before releasing funds.");
  const wallet = db
    .prepare("SELECT * FROM wallets WHERE user_id = ?")
    .get(pickup.userId);
  if (!wallet) throw new Error("User wallet not found.");
  const releasedAt = now();
  const reference = `pickup-${pickup.id}`;
  const transaction = db.transaction(() => {
    const balance = wallet.balance + amount;
    db.prepare("UPDATE wallets SET balance = ? WHERE id = ?").run(
      balance,
      wallet.id,
    );
    db.prepare(
      "INSERT INTO transactions (id, wallet_id, type, amount, description, reference, balance, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    ).run(
      id("txn"),
      wallet.id,
      "credit",
      amount,
      `Collector payout for ${pickup.material}`,
      reference,
      balance,
      releasedAt,
    );
    db.prepare(
      "UPDATE pickups SET status = 'released', released_at = ? WHERE id = ?",
    ).run(releasedAt, pickup.id);
  });
  transaction();
  return pickupRow(
    db.prepare("SELECT * FROM pickups WHERE id = ?").get(pickup.id),
  );
}
export const getWalletBalance = (walletId) => {
  const wallet = getWallet(walletId);
  return { walletId, balance: wallet.balance, currency: wallet.currency };
};

function mutateWallet(walletId, amount, type, description, reference) {
  if (!Number.isFinite(amount) || amount <= 0)
    throw new Error("amount must be greater than zero.");
  const transaction = db.transaction(() => {
    const wallet = db
      .prepare("SELECT * FROM wallets WHERE id = ?")
      .get(walletId);
    if (!wallet) throw new Error("Wallet not found.");
    const nextBalance =
      type === "debit" ? wallet.balance - amount : wallet.balance + amount;
    if (nextBalance < 0) throw new Error("Insufficient wallet balance.");
    const createdAt = now();
    db.prepare("UPDATE wallets SET balance = ? WHERE id = ?").run(
      nextBalance,
      walletId,
    );
    db.prepare(
      "INSERT INTO transactions (id, wallet_id, type, amount, description, reference, balance, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    ).run(
      id("txn"),
      walletId,
      type,
      amount,
      description,
      reference,
      nextBalance,
      createdAt,
    );
  });
  transaction();
  return getWallet(walletId);
}

export async function createVirtualAccount(payload) {
  if (config.wema.mock)
    return {
      mode: "mock",
      accountNumber: "0900000000",
      accountName: payload.name,
      bankName: "Wema Bank",
      reference: payload.reference,
    };
  if (!config.wema.baseUrl || !config.wema.virtualAccountPath)
    throw new Error("Wema endpoint is not configured.");
  const response = await fetch(
    new URL(config.wema.virtualAccountPath, config.wema.baseUrl),
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    },
  );
  const body = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(`Wema request failed with HTTP ${response.status}`);
  return body;
}
