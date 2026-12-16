import cookieParser from "cookie-parser";
import { Express } from "express";
import { sendAuthenticationUnavailable } from "../helpers/auth/sendAuthenticationUnavailable";
import { createSessionMiddleware } from "../helpers/session/createSessionMiddleware";
import { configureBodyParsersAndSwagger } from "./configureBodyParsersAndSwagger";
import { configureCorsMiddleware } from "./configureCorsMiddleware";

export async function configureRequestMiddleware(app: Express) {
  configureCorsMiddleware(app);
  app.set("trust proxy", 1);
  app.use(cookieParser());
  const sessionMiddleware = await createSessionMiddleware();
  app.use((req, res, next) => {
    sessionMiddleware(req, res, (error?: unknown) => {
      if (error || !req.session) {
        console.warn(JSON.stringify({ type: "lis.session", event: "store.read_unavailable" }));
        sendAuthenticationUnavailable(res);
        return;
      }
      next();
    });
  });
  configureBodyParsersAndSwagger(app);
}
