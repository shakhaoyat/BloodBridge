import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

let cachedAuth;

/**
 * Lazily initializes Better Auth and MongoClient so Next.js can collect
 * route metadata during `next build` without requiring runtime env vars.
 */
export function getAuth() {
      if (cachedAuth) return cachedAuth;

      const mongoUri = process.env.MONGODB_URI;
      if (!mongoUri) {
            throw new Error(
                  "MONGODB_URI environment variable is required to initialize authentication."
            );
      }

      const secret = process.env.BETTER_AUTH_SECRET;
      if (process.env.NODE_ENV === "production" && !secret) {
            throw new Error(
                  "BETTER_AUTH_SECRET environment variable is required in production."
            );
      }

      const client = new MongoClient(mongoUri);
      const db = client.db("BloodBridge");

      const socialProviders =
            process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
                  ? {
                          google: {
                                clientId: process.env.GOOGLE_CLIENT_ID,
                                clientSecret: process.env.GOOGLE_CLIENT_SECRET,
                          },
                    }
                  : undefined;

      cachedAuth = betterAuth({
            ...(secret ? { secret } : {}),
            database: mongodbAdapter(db, {
                  client,
            }),

            // VERCEL_URL is auto-injected by Vercel on every deploy (preview or
            // production) and always matches the deployment's real hostname, so
            // this stays correct without manual updates after every deploy.
            trustedOrigins: [
                  process.env.BETTER_AUTH_URL,
                  process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
                  process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
                  process.env.VERCEL_PROJECT_PRODUCTION_URL
                        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
                        : null,
            ].filter(Boolean),

            emailAndPassword: {
                  enabled: true,
            },

            user: {
                  additionalFields: {
                        role: { defaultValue: "Donor" },
                        status: { defaultValue: "Active" },
                        bloodGroup: { type: "string", required: false },
                        district: { type: "string", required: false },
                        upazila: { type: "string", required: false },
                        phone: { type: "string", required: false },
                        avatarUrl: { type: "string", required: false },
                  },
            },

            ...(socialProviders ? { socialProviders } : {}),
      });

      return cachedAuth;
}
