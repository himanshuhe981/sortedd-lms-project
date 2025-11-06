// 'use client'
// import { useSearchParams } from "next/navigation"
// import { useEffect, useState } from "react"
// import axios from "axios"
// import { CheckCircle } from "lucide-react"
// import Link from "next/link"

// export default function PaymentSuccess() {
//   const searchParams = useSearchParams()
//   const sessionId = searchParams.get("session_id")
//   const [loading, setLoading] = useState(true)
//   const [status, setStatus] = useState(null)

//   useEffect(() => {
//     if (sessionId) verifyPayment()
//   }, [sessionId])

//   const verifyPayment = async () => {
//     try {
//       await axios.post("/api/payment/verify", { sessionId })
//       setStatus("success")
//     } catch (err) {
//       setStatus("failed")
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="flex flex-col justify-center items-center min-h-screen text-center px-6">
//       {loading ? (
//         <h2 className="text-xl font-medium text-gray-600 animate-pulse">
//           Verifying your payment...
//         </h2>
//       ) : status === "success" ? (
//         <>
//           <CheckCircle className="text-green-600" size={70} />
//           <h1 className="text-3xl font-bold mt-4">Payment Successful 🎉</h1>
//           <p className="text-gray-600 mt-2">Your subscription is now active.</p>

//           <Link href="/dashboard">
//             <button className="mt-6 px-6 py-3 bg-primary text-white rounded-lg shadow hover:bg-primary/90 transition">
//               Go to Dashboard
//             </button>
//           </Link>
//         </>
//       ) : (
//         <>
//           <h1 className="text-3xl font-bold text-red-600">Payment Failed ❌</h1>
//           <p className="text-gray-600 mt-2">Something went wrong.</p>
//           <Link href="/dashboard/upgrade">
//             <button className="mt-6 px-6 py-3 bg-gray-800 text-white rounded-lg">
//               Try Again
//             </button>
//           </Link>
//         </>
//       )}
//     </div>
//   )
// }

//----------------


"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

function PaymentSuccessInner() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (sessionId) verifyPayment();
  }, [sessionId]);

  const verifyPayment = async () => {
    try {
      await axios.post("/api/payment/verify", { sessionId });
      setStatus("success");
    } catch (err) {
      setStatus("failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen text-center px-6">
      {loading ? (
        <h2 className="text-xl font-medium text-gray-600 animate-pulse">
          Verifying your payment...
        </h2>
      ) : status === "success" ? (
        <>
          <CheckCircle className="text-green-600" size={70} />
          <h1 className="text-3xl font-bold mt-4">Payment Successful 🎉</h1>
          <p className="text-gray-600 mt-2">Your subscription is now active.</p>

          <Link href="/dashboard">
            <button className="mt-6 px-6 py-3 bg-primary text-white rounded-lg shadow hover:bg-primary/90 transition">
              Go to Dashboard
            </button>
          </Link>
        </>
      ) : (
        <>
          <h1 className="text-3xl font-bold text-red-600">Payment Failed ❌</h1>
          <p className="text-gray-600 mt-2">Something went wrong.</p>
          <Link href="/dashboard/upgrade">
            <button className="mt-6 px-6 py-3 bg-gray-800 text-white rounded-lg">
              Try Again
            </button>
          </Link>
        </>
      )}
    </div>
  );
}

export default function PaymentSuccess() {
  return (
    <Suspense fallback={<div className="p-6 text-center">Loading...</div>}>
      <PaymentSuccessInner />
    </Suspense>
  );
}
