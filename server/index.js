import express from "express";
import cors from "cors";
import { config, missing } from "./config.js";
import {
  createSession,
  requireSession,
  requireRole,
  hashPassword,
  verifyPassword,
} from "./auth.js";
import {
  findOrCreateDemoUser,
  createWallet,
  getWalletForUser,
  creditWallet,
  debitWallet,
  payBill,
  createPickup,
  listPickups,
  estimatePickup,
  releasePickupFunds,
  registerCollector,
  findCollector,
} from "./services/wemaClient.js";
import { answerSustainabilityQuestion } from "./services/geminiService.js";

const app = express();
app.use(cors({ origin: config.clientOrigin }));
app.use(express.json({ limit: "32kb" }));

async function handle(fn, res, success = 200) {
  try {
    res.status(success).json(await fn());
  } catch (error) {
    res
      .status(error.message === "Authentication required." ? 401 : 400)
      .json({ error: error.message });
  }
}

app.get("/api/health", (_req, res) =>
  res.json({
    ok: true,
    service: "reko-api",
    walletMode: config.wema.mock ? "mock" : "live",
  }),
);
app.post("/api/auth/demo", (req, res) => {
  const { name = "User", email } = req.body || {};
  if (!email || !/^\S+@\S+\.\S+$/.test(email))
    return res.status(400).json({ error: "A valid email is required." });
  handle(() => {
    const result = findOrCreateDemoUser({ name, email });
    return { ...result, token: createSession(result.user.id) };
  }, res);
});
app.post("/api/collectors/register", (req, res) => {
  const { name, email, password } = req.body || {};
  if (!email || !password)
    return res
      .status(400)
      .json({ error: "name, email, and password are required." });
  handle(
    () => {
      const collector = registerCollector({
        name,
        email,
        password,
      });
      return { collector, token: createSession(collector.id, "collector") };
    },
    res,
    201,
  );
});
app.post("/api/collectors/login", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password)
    return res.status(400).json({ error: "email and password are required." });
  handle(() => {
    const collector = findCollector(email);
    if (!collector || !verifyPassword(password, collector.password_hash))
      throw new Error("Invalid collector credentials.");
    return {
      collector: {
        id: collector.id,
        name: collector.name,
        email: collector.email,
      },
      token: createSession(collector.id, "collector"),
    };
  }, res);
});
app.post("/api/wallets", requireSession, requireRole("user"), (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email)
    return res.status(400).json({ error: "name and email are required." });
  handle(() => createWallet({ userId: req.userId, name, email }), res, 201);
});
app.get(
  "/api/wallets/:walletId",
  requireSession,
  requireRole("user"),
  (req, res) =>
    handle(
      () => ({ wallet: getWalletForUser(req.params.walletId, req.userId) }),
      res,
    ),
);
app.get(
  "/api/wallets/:walletId/balance",
  requireSession,
  requireRole("user"),
  (req, res) =>
    handle(() => {
      const wallet = getWalletForUser(req.params.walletId, req.userId);
      return {
        walletId: wallet.id,
        balance: wallet.balance,
        currency: wallet.currency,
      };
    }, res),
);
app.post(
  "/api/wallets/:walletId/credit",
  requireSession,
  requireRole("user"),
  (req, res) =>
    handle(() => {
      const wallet = getWalletForUser(req.params.walletId, req.userId);
      return { wallet: creditWallet(wallet.id, req.body || {}) };
    }, res),
);
app.post(
  "/api/wallets/:walletId/debit",
  requireSession,
  requireRole("user"),
  (req, res) =>
    handle(() => {
      const wallet = getWalletForUser(req.params.walletId, req.userId);
      return { wallet: debitWallet(wallet.id, req.body || {}) };
    }, res),
);
app.post(
  "/api/wallets/:walletId/pay-bills",
  requireSession,
  requireRole("user"),
  (req, res) =>
    handle(() => {
      const wallet = getWalletForUser(req.params.walletId, req.userId);
      return { wallet: payBill(wallet.id, req.body || {}) };
    }, res),
);
app.post("/api/pickups", requireSession, requireRole("user"), (req, res) => {
  const { material, weight, location, estimatedPayout } = req.body || {};
  handle(
    () => ({
      pickup: createPickup({
        userId: req.userId,
        material,
        weight: Number(weight),
        location,
        estimatedPayout: Number(estimatedPayout || 0),
      }),
    }),
    res,
    201,
  );
});
app.get(
  "/api/collector/pickups",
  requireSession,
  requireRole("collector"),
  (_req, res) => handle(() => ({ pickups: listPickups() }), res),
);
app.post(
  "/api/collector/pickups/:pickupId/estimate",
  requireSession,
  (req, res) =>
    handle(
      () => ({
        pickup: estimatePickup(req.params.pickupId, Number(req.body?.amount)),
      }),
      res,
    ),
);
app.post(
  "/api/collector/pickups/:pickupId/release",
  requireSession,
  (req, res) =>
    handle(() => ({ pickup: releasePickupFunds(req.params.pickupId) }), res),
);
app.post("/api/chat/sustainability", async (req, res) => {
  const { question } = req.body || {};
  if (!question)
    return res.status(400).json({ error: "question is required." });
  try {
    res.json({ answer: await answerSustainabilityQuestion(question) });
  } catch (error) {
    res.status(503).json({ error: error.message });
  }
});
app.use((_req, res) => res.status(404).json({ error: "Route not found." }));

if (process.env.NODE_ENV !== "test")
  app.listen(config.port, () => {
    const state = config.wema.mock
      ? "mock mode"
      : `live mode (${
          missing([
            ["base URL", config.wema.baseUrl],
            ["path", config.wema.virtualAccountPath],
          ]).join(", ") || "configured"
        })`;
    console.log(
      `REKO API listening on http://localhost:${config.port} — Wema ${state}`,
    );
  });
export { app };
