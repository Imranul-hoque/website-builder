import { db } from "@/lib/db";
import { verifyWebhook } from "@clerk/nextjs/webhooks";
import { UserRole } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const evt = await verifyWebhook(req);
    const { type, data } = evt;

    if (type === "user.created") {
      await db.user.create({
          data: {
          clerkId : data.id,
          email: data.email_addresses[0].email_address,
          username: data.username!,
          image: data.image_url,
          role: UserRole.USER,
        },
      });
      }
      
      if (type === "user.updated") {
          const email = evt.data.email_addresses[0].email_address;
          const username = evt.data.username;
          const imageUrl = evt.data.image_url;
          await db.user.update({
              where: {
                  clerkId : data.id
              },
              data: {
                  email : email,
                  username : username,
                  image : imageUrl
              }
          })
      }

      if (type === "user.deleted") {
          await db.user.delete({
              where: {
                  clerkId : data.id
              }
          })
      }

    return NextResponse.json({ message: "webhook recieved" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error }, { status: 400 });
  }
}
