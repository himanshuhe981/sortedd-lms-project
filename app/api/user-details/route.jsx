
// import { db } from "@/configs/db";
// import { USER_TABLE } from "@/configs/schema";
// import { NextResponse } from "next/server";

// export async function GET() {

//   const data = await db.select().from(USER_TABLE);
  
//   return NextResponse.json(data);
// }

// Server-side: currentUser() function



import { db } from "@/configs/db";
import { USER_TABLE } from "@/configs/schema";
import { NextResponse } from "next/server";
// ✅ Correct import for server-side in App Router
import { currentUser } from "@clerk/nextjs/server"; 
import { eq } from "drizzle-orm";

export async function GET() {
  const user = await currentUser();

  // ✅ Handle cases where the user is not authenticated
  if (!user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  // Use the helper on the user object to find the primary email string
  // This is a robust way to find the primary email on the server
  const primaryEmailObject = user.emailAddresses.find(
    (emailObj) => emailObj.id === user.primaryEmailAddressId
  );
  
  if (!primaryEmailObject) {
    // This case should theoretically not happen if the user is authenticated,
    // but it's a safe guard.
    return new NextResponse("User has no primary email address", { status: 400 });
  }

  const email = primaryEmailObject.emailAddress;

  // Query the database
  const data = await db.select().from(USER_TABLE)
    .where(eq(USER_TABLE.email, email));
  
  // Return the data
  return NextResponse.json(data);
}
