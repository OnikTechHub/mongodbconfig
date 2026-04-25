import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

const client = new MongoClient(process.env.MONGODB_URI); 
const db = client.db("better_auth_2");

export const auth = betterAuth({
    database: mongodbAdapter(db, {
        // ট্রানজ্যাকশন এরর বন্ধ করার জন্য নিচের লাইনটি যোগ করা হয়েছে
        disableTransactions: true 
    }),
    emailAndPassword: { 
        enabled: true, 
    }
});