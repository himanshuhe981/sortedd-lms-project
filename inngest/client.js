// import { Inngest } from "inngest";
// import { GenerateNotes } from "./functions";


// // Create a client to send and receive events
// export const inngest = new Inngest({ id: "sorted-learning" });
// export const functions = [GenerateNotes];

import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "sorted-learning",
  name: "AI Study Generator",
});
