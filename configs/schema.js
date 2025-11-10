import { pgTable, serial, varchar, boolean, json, text, integer, PgTable } from "drizzle-orm/pg-core";



export const USER_TABLE = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  isMember: boolean("is_member").default(false),
  customerId:varchar()
});

export const STUDY_MATERIAL_TABLE = pgTable('studyMaterial',{
  id:serial().primaryKey(),
  courseId:varchar().notNull(),
  courseType:varchar().notNull(),
  topic:varchar().notNull(),
  difficultyLevel:varchar().default('Easy'),
  courseLayout:json(),
  createdBy:varchar().notNull(),
  status:varchar().default('Generating'),
  progress: integer('progress').default(0) //--added this new
})

export const CHAPTER_NOTES_TABLE=pgTable('chapterNotes',{
  id:serial().primaryKey(),
  courseId:varchar().notNull(),
  chapterId:integer().notNull(),
  notes:text(),
  readStatus: json('readStatus').default({})
  
})

export const STUDY_TYPE_CONTENT_TABLE=pgTable('studyTypeContent',{
  id:serial().primaryKey(),
  courseId:varchar().notNull(),
  content:json(),
  type:varchar().notNull(),
  status:varchar().default('Generating')
})

export const PAYMENT_RECORD_TABLE=pgTable('paymentRecord',{
  id:serial().primaryKey(),
  customerId:varchar(),
  sessionId:varchar(),
})