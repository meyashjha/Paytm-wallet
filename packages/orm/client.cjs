const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");
const prismaExports = require("./generated/prisma/index.js");
const { PrismaPg } = require("@prisma/adapter-pg");

// Load env from common monorepo locations (app root, repo root, package)
const candidateEnvPaths = [
  path.resolve(process.cwd(), ".env"),
  path.resolve(process.cwd(), ".env.local"),
  path.resolve(process.cwd(), "packages/orm/.env"),
  path.resolve(process.cwd(), "../../packages/orm/.env"),
  path.resolve(__dirname, ".env"),
];

for (const envPath of candidateEnvPaths) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath, override: false });
  }
}

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set. Add it to packages/orm/.env or your app .env file.");
}

// Allow self-signed certificates for Aiven (development only)
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });
const prisma = new prismaExports.PrismaClient({ adapter });

module.exports = {
  ...prismaExports,
  prisma,
  default: prisma,
};
