// "use client"
// import { useUser } from '@clerk/nextjs'
// import React, { useEffect } from 'react'
// import { USER_TABLE } from '../configs/schema';
// import { db } from '../configs/db';
// import { eq } from 'drizzle-orm';
// import axios from 'axios';

// export default function Provider({children}) {

//     const { user, isLoaded } = useUser();

//     useEffect(() => {
//         if (isLoaded && user) {
//             CheckIsNewUser();
//         }
//     }, [user, isLoaded]);

//     //check if usre is allready created or not

//     const CheckIsNewUser =async() => {
//     //     const result=await db.select().from(USER_TABLE)
//     //     .where(eq(USER_TABLE.email,user?.primaryEmailAddress?.emailAddress))

//     //     console.log(result);

//     //     if(result?.length==0){
//     //     //if user is not then add it to DB

//     //     const userResp=await db.insert(USER_TABLE).values({
//     //         name:user?.fullName,
//     //         email:user?.primaryEmailAddress?.emailAddress
//     //     }).returning({id:USER_TABLE.id})

//     //     console.log(userResp);
        
//     // }

//     const resp=await axios.post('/api/create-user',{user:user});
//     console.log(resp.data);
    
    

//     }
//     return (
//     <div>{children}</div>
//     )
// }

//---------------------------------

"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect } from "react";
import axios from "axios";

export default function Provider({ children }) {
  const { user, isLoaded } = useUser();

  useEffect(() => {
    if (!isLoaded || !user) return;

    axios.post("/api/user/create", {
      id: user.id,
      fullName: user.fullName,
      email: user.primaryEmailAddress?.emailAddress,
    }).catch(err => console.log("USER SYNC ERROR →", err));

  }, [user, isLoaded]);

  return <>{children}</>;
}
