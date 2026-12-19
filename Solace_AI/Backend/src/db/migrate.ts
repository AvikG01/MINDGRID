import { config } from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { fileURLToPath } from "url";
import path from "path";
import User from "../Models/User.js";

// Load environment variables from .env
config();

export interface MigrationOptions {
  /** If true, removes existing users before inserting sample data. Default: false */
  dropExisting?: boolean;
  /** Whether to close the mongoose connection when finished. Default: true when run as script */
  disconnectAfter?: boolean;
}

export const sampleUsers = [
  {
    name: "Demo User",
    email: "demo@solace.ai",
    rawPassword: "Password123!",
    chats: [
      {
        role: "user",
        content: "Hi Solace, I've been feeling overwhelmed with work lately and can't seem to focus.",
      },
      {
        role: "assistant",
        content:
          "Hello! I hear you, and I am really glad you reached out. It is completely normal to feel overwhelmed when tasks pile up. Remember that your worth is not defined by how much you achieve in a day. Let's take a slow, gentle breath together—in for four, hold for four, and release for four. How does your body feel right now?",
      },
      {
        role: "user",
        content: "My chest felt a little tight, but taking that deep breath helped ease the tension slightly.",
      },
      {
        role: "assistant",
        content:
          "Noticing where you hold tension is a wonderful mindful practice. Gently drop your shoulders away from your ears and soften your jaw. We don't have to tackle everything today. What is one small, manageable thing you can do or set aside right now to give yourself space to rest?",
      },
      {
        role: "user",
        content: "I think I will step outside for a 10-minute walk and get some fresh air.",
      },
      {
        role: "assistant",
        content:
          "That sounds like a wonderful and caring choice for yourself. Step outside, feel the breeze, and allow your mind to wander without pressure. I'll be right here whenever you want to check back in. You're doing great.",
      },
    ],
  },
  {
    name: "Alex Rivera",
    email: "alex@solace.ai",
    rawPassword: "Password123!",
    chats: [
      {
        role: "user",
        content: "I've been having trouble sleeping because my mind races as soon as my head hits the pillow.",
      },
      {
        role: "assistant",
        content:
          "Racing thoughts at bedtime can be deeply frustrating when all your body wants is rest. Often, our minds hold onto unfinished thoughts because they fear forgetting them. Have you ever tried doing a quick 'brain dump' on a notepad next to your bed before turning off the lights?",
      },
      {
        role: "user",
        content: "I haven't, but I usually stay on my phone instead which probably makes it worse.",
      },
      {
        role: "assistant",
        content:
          "The blue light and stimulation from our phones can trick our brains into thinking it's still daytime. Tonight, try setting your phone across the room 30 minutes before sleep, and jot down any lingering thoughts on paper. Be gentle with yourself—building a soothing wind-down routine is a gradual practice.",
      },
    ],
  },
];

/**
 * Migrates and seeds the MongoDB database with initial sample users and chat records
 * to allow immediate testing and running of the Solace AI frontend.
 */
export async function migrateDatabase(options: MigrationOptions = {}) {
  const { dropExisting = false, disconnectAfter = true } = options;
  const mongoUrl = process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/solace_ai";

  console.log("==================================================");
  console.log(" Starting Solace AI Database Migration & Seed");
  console.log("==================================================");
  console.log(`Connecting to MongoDB at: ${mongoUrl}`);

  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(mongoUrl);
  }

  console.log("Connected to MongoDB successfully.\n");

  if (dropExisting) {
    console.log("Clearing existing users collection...");
    await User.deleteMany({});
    console.log("Existing users cleared.\n");
  }

  const seededUsers: Array<{ name: string; email: string; password: string; chatsCount: number }> = [];

  for (const sample of sampleUsers) {
    const hashedPassword = await bcrypt.hash(sample.rawPassword, 10);
    const existing = await User.findOne({ email: sample.email });

    if (existing) {
      console.log(`User already exists: ${sample.email} -> Updating sample chats & password.`);
      existing.name = sample.name;
      existing.password = hashedPassword;
      existing.chats = sample.chats as any;
      await existing.save();
      seededUsers.push({
        name: existing.name,
        email: existing.email,
        password: sample.rawPassword,
        chatsCount: existing.chats.length,
      });
    } else {
      console.log(`Creating sample user: ${sample.email}`);
      const newUser = new User({
        name: sample.name,
        email: sample.email,
        password: hashedPassword,
        chats: sample.chats,
      });
      await newUser.save();
      seededUsers.push({
        name: newUser.name,
        email: newUser.email,
        password: sample.rawPassword,
        chatsCount: newUser.chats.length,
      });
    }
  }

  console.log("\nMigration & Seeding Completed Successfully!");
  console.log("--------------------------------------------------");
  console.log("Sample User Accounts Available For Frontend Login:");
  console.log("--------------------------------------------------");
  seededUsers.forEach((u, i) => {
    console.log(`${i + 1}. Name:     ${u.name}`);
    console.log(`   Email:    ${u.email}`);
    console.log(`   Password: ${u.password}`);
    console.log(`   Chats:    ${u.chatsCount} messages loaded`);
    console.log("--------------------------------------------------");
  });

  if (disconnectAfter && mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
  }

  return seededUsers;
}

// Auto-run if executed directly via CLI
const currentFilePath = fileURLToPath(import.meta.url);
const isDirectExecution =
  process.argv[1] &&
  path.resolve(process.argv[1]).replace(/\\/g, "/") === path.resolve(currentFilePath).replace(/\\/g, "/");

if (isDirectExecution) {
  const dropExisting = process.argv.includes("--drop") || process.argv.includes("--clean");
  migrateDatabase({ dropExisting, disconnectAfter: true })
    .then(() => {
      console.log("Migration script finished.");
      process.exit(0);
    })
    .catch((error) => {
      console.error("Migration error:", error);
      process.exit(1);
    });
}
