import crypto from "node:crypto";
import db from "../db.js";
import { hashPassword } from "../auth.js";

const id = (prefix) => `${prefix}-${crypto.randomUUID()}`;
const now = () => new Date().toISOString();
const addNotification = ({ userId = null, collectorId = null, pickupId = null, type, title, message }) => {
  db.prepare("INSERT INTO notifications (id, user_id, collector_id, pickup_id, type, title, message, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").run(id("notification"), userId, collectorId, pickupId, type, title, message, now());
};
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
    collectorId: row.collector_id,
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
export function seedDemoAccounts() {
  const customer = findOrCreateDemoUser({
    name: "Test Customer",
    email: "test.customer@reko.local",
  });
  const collectorEmail = "test.collector@reko.local";
  let collector = findCollector(collectorEmail);
  if (!collector) {
    db.prepare(
      "INSERT INTO collectors (id, name, email, password_hash, created_at) VALUES (?, ?, ?, ?, ?)",
    ).run(
      id("collector"),
      "Test Collector",
      collectorEmail,
      hashPassword("collector123"),
      now(),
    );
  } else {
    // Keep the documented hackathon account usable after old local database runs.
    db.prepare("UPDATE collectors SET name = ?, password_hash = ? WHERE email = ?").run(
      "Test Collector",
      hashPassword("collector123"),
      collectorEmail,
    );
  }
  collector = findCollector(collectorEmail);
  return {
    customer: { email: customer.user.email, walletId: customer.wallet.id },
    collector: { email: collector.email },
  };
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

export function createPickup({ userId, material, weight, location, estimatedPayout }) {
  if (!material || !location || !Number.isFinite(weight) || weight <= 0) throw new Error("material, location, and a positive weight are required.");
  const createdAt = now();
  const collector = db.prepare("SELECT id FROM collectors ORDER BY created_at LIMIT 1").get();
  const pickup = { id: id("pickup"), userId, collectorId: collector?.id || null, material, weight, location, estimatedPayout: Number(estimatedPayout || 0), collectorEstimate: null, status: collector ? "collector_assigned" : "requested", releasedAt: null, createdAt };
  db.prepare("INSERT INTO pickups (id, user_id, collector_id, material, weight, location, estimated_payout, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").run(pickup.id, userId, pickup.collectorId, material, weight, location, pickup.estimatedPayout, pickup.status, createdAt);
  if (collector) addNotification({ collectorId: collector.id, pickupId: pickup.id, type: "pickup_request", title: "New pickup request", message: `${material} pickup request received from a customer.` });
  return pickup;
}
function pickupRow(row) {
  if (!row) throw new Error("Pickup not found.");
  return {
    id: row.id,
    userId: row.user_id,
    collectorId: row.collector_id,
    material: row.material,
    weight: row.weight,
    location: row.location,
    estimatedPayout: row.estimated_payout,
    collectorEstimate: row.collector_estimate,
    estimateSubmittedAt: row.estimate_submitted_at,
    estimateApprovedAt: row.estimate_approved_at,
    completedAt: row.completed_at,
    status: row.status,
    releasedAt: row.released_at,
    createdAt: row.created_at,
  };
}
export function listPickups() {
  return db.prepare("SELECT * FROM pickups ORDER BY created_at DESC").all().map(pickupRow);
}
export function listPickupsForCollector(collectorId) {
  return db.prepare("SELECT * FROM pickups WHERE collector_id = ? OR collector_id IS NULL ORDER BY created_at DESC").all(collectorId).map(pickupRow);
}
export function listPickupsForUser(userId) {
  return db.prepare("SELECT * FROM pickups WHERE user_id = ? ORDER BY created_at DESC").all(userId).map(pickupRow);
}
export function estimatePickup(pickupId, amount, collectorId = null) {
  if (!Number.isFinite(amount) || amount <= 0) throw new Error("A positive estimate is required.");
  const pickup = pickupRow(db.prepare("SELECT * FROM pickups WHERE id = ?").get(pickupId));
  if (collectorId && pickup.collectorId && pickup.collectorId !== collectorId) throw new Error("This pickup is assigned to another collector.");
  if (!["requested", "collector_assigned"].includes(pickup.status)) throw new Error("This pickup cannot receive an estimate now.");
  const submittedAt = now();
  db.prepare("UPDATE pickups SET collector_estimate = ?, estimate_submitted_at = ?, status = 'estimate_submitted' WHERE id = ?").run(amount, submittedAt, pickupId);
  addNotification({ userId: pickup.userId, pickupId, type: "incoming_estimate", title: "Incoming estimate", message: `Your ${pickup.material} pickup has a collector estimate of ${String.fromCodePoint(0x20a6)}${amount.toLocaleString("en-NG")}.` });
  return pickupRow(db.prepare("SELECT * FROM pickups WHERE id = ?").get(pickupId));
}
export function approvePickupEstimate(pickupId, collectorId = null) {
  const pickup = pickupRow(db.prepare("SELECT * FROM pickups WHERE id = ?").get(pickupId));
  if (collectorId && pickup.collectorId && pickup.collectorId !== collectorId) throw new Error("This pickup is assigned to another collector.");
  if (pickup.status !== "estimate_submitted") throw new Error("Submit an estimate before approving it.");
  const approvedAt = now();
  db.prepare("UPDATE pickups SET estimate_approved_at = ?, status = 'estimate_approved' WHERE id = ?").run(approvedAt, pickupId);
  addNotification({ userId: pickup.userId, pickupId, type: "estimate_approved", title: "Estimate approved", message: `The collector approved the ${String.fromCodePoint(0x20a6)}${Number(pickup.collectorEstimate).toLocaleString("en-NG")} estimate.` });
  return pickupRow(db.prepare("SELECT * FROM pickups WHERE id = ?").get(pickupId));
}
export function listNotifications({ userId, collectorId }) {
  const rows = userId ? db.prepare("SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC").all(userId) : db.prepare("SELECT * FROM notifications WHERE collector_id = ? ORDER BY created_at DESC").all(collectorId);
  return rows.map((row) => ({ id: row.id, pickupId: row.pickup_id, type: row.type, title: row.title, message: row.message, read: Boolean(row.read), createdAt: row.created_at }));
}
export function markNotificationRead(notificationId, owner) {
  const result = owner.userId ? db.prepare("UPDATE notifications SET read = 1 WHERE id = ? AND user_id = ?").run(notificationId, owner.userId) : db.prepare("UPDATE notifications SET read = 1 WHERE id = ? AND collector_id = ?").run(notificationId, owner.collectorId);
  if (!result.changes) throw new Error("Notification not found.");
  return { ok: true };
}
export function releasePickupFunds(pickupId, collectorId = null) {
  const pickup = pickupRow(db.prepare("SELECT * FROM pickups WHERE id = ?").get(pickupId));
  if (collectorId && pickup.collectorId && pickup.collectorId !== collectorId) throw new Error("This pickup is assigned to another collector.");
  if (pickup.status !== "estimate_approved") throw new Error("Approve the estimate before releasing funds.");
  const amount = pickup.collectorEstimate;
  const wallet = db.prepare("SELECT * FROM wallets WHERE user_id = ?").get(pickup.userId);
  if (!wallet) throw new Error("User wallet not found.");
  const releasedAt = now();
  const reference = `pickup-${pickup.id}`;
  db.transaction(() => {
    const balance = wallet.balance + amount;
    db.prepare("UPDATE wallets SET balance = ? WHERE id = ?").run(balance, wallet.id);
    db.prepare("INSERT INTO transactions (id, wallet_id, type, amount, description, reference, balance, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").run(id("txn"), wallet.id, "credit", amount, `Collector payout for ${pickup.material}`, reference, balance, releasedAt);
    db.prepare("UPDATE pickups SET status = 'completed', released_at = ?, completed_at = ? WHERE id = ? AND status = 'estimate_approved'").run(releasedAt, releasedAt, pickup.id);
    addNotification({ userId: pickup.userId, pickupId: pickup.id, type: "funds_released", title: "Funds released", message: `${String.fromCodePoint(0x20a6)}${Number(amount).toLocaleString("en-NG")} has been added to your wallet.` });
  })();
  return pickupRow(db.prepare("SELECT * FROM pickups WHERE id = ?").get(pickup.id));
}export const getWalletBalance = (walletId) => {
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







