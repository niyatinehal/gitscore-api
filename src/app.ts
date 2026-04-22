import express from "express";
import cors from "cors";
import { env } from "./config/env";

import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import scoreRoutes from "./routes/score.routes";
import companyRoutes from "./routes/company.routes";
import testRoutes from "./routes/test.routes";
import applicationRoutes from "./routes/application.routes";
import companyUserRoutes from "./routes/companyUser.routes";

const app = express();

app.use(cors({ origin: env.CLIENT_URL }));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/score", scoreRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api/tests", testRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/company-users", companyUserRoutes);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

export default app;
