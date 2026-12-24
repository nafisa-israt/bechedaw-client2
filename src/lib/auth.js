import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { MongoClient, ObjectId } from "mongodb";

const db = new MongoClient(process.env.MONGODB_URI).db("bechedaw");
const locked = (type, defaultValue) => ({ type, defaultValue, required: false, input: false });

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  user: {
    modelName: "users",
    fields: { image: "profileImage" },
    additionalFields: {
      accountType: { type: "string", required: false },
      role: locked("string", "user"),
      sellerStatus: locked("string"),
      isBanned: locked("boolean", false),
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      const password = ctx.body?.password || "";
      if (!/[a-z]/.test(password) || !/[A-Z]/.test(password))
        throw new APIError("BAD_REQUEST", { message: "Password needs an uppercase and a lowercase letter" });
    }),
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const sells = user.accountType === "sell";
          return { data: { ...user, role: sells ? "seller" : "user", sellerStatus: sells ? "pending" : null } };
        },
        after: async (user) => {
          if (user.role !== "seller") return;
          await db.collection("sellerApplications").insertOne({
            userId: new ObjectId(user.id), status: "pending", createdAt: new Date(),
          });
        },
      },
    },
  },
  plugins: [jwt()],
});