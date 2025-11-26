// import { NextResponse } from "next/server";

// let users: any[] = []; // mock DB

// export async function POST(req: Request) {
//   const body = await req.json();

//   const exists = users.find(
//     (u) => u.username === body.username || u.email === body.email
//   );

//   if (exists) {
//     return NextResponse.json(
//       { message: "User already exists" },
//       { status: 400 }
//     );
//   }

//   users.push(body);

//   return NextResponse.json({ message: "Signup successful" });
// }
