import { defineConfig } from "drizzle-kit";


export default defineConfig({
  dialect: "postgresql",
  schema: "./configs/schema.js",

  dbCredentials:{
    url:'postgresql://neondb_owner:npg_S1UkAFjI9Yrf@ep-super-water-ahg6r4fy.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require'
  }
});
