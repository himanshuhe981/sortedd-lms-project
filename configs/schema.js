import { pgTable, serial, varchar, boolean,json } from "drizzle-orm/pg-core";
import { text } from "drizzle-orm/gel-core";
import { integer } from "drizzle-orm/gel-core";

export const USER_TABLE = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  isMember: boolean("is_member").default(false),
});

export const STUDY_MATERIAL_TABLE = pgTable('studyMaterial',{
  id:serial().primaryKey(),
  courseId:varchar().notNull(),
  courseType:varchar().notNull(),
  topic:varchar().notNull(),
  difficultyLevel:varchar().default('Easy'),
  courseLayout:json(),
  createdBy:varchar().notNull(),
  status:varchar().default('Generating')
})

export const CHAPTER_NOTES_TABLE=pgTable('chapterNotes',{
  id:serial().primaryKey(),
  courseId:varchar().notNull(),
  chapterId:integer().notNull(),
  notes:text()
  
})