// import { NextResponse } from "next/server";

// let users: any[] = []; // NOT shared between files, but we can simulate

// export async function POST(req: Request) {
//   const body = await req.json();

//   const user = users.find(
//     (u) => u.username === body.username && u.password === body.password
//   );

//   if (!user) {
//     return NextResponse.json(
//       { message: "Invalid credentials" },
//       { status: 401 }
//     );
//   }

//   return NextResponse.json({
//     access_token: "mock-token-" + Math.random().toString(36).slice(2),
//     role: user.role,
//   });
// }
