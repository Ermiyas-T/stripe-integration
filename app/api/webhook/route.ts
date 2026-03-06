import Stripe from "stripe";
import { NextRequest, NextResponse } from "next/server";

const secretKey = process.env.STRIPE_SECRET_KEY!;
const webhookSecretKey = process.env.STRIPE_WEBHOOK_SECRETKEY!;
const stripeClient = new Stripe(secretKey);

export async function POST(req: NextRequest, res: NextResponse) {
  //get request body
  const payload = await req.text();
  //parse payload
  const response = JSON.parse(payload);
  //verify signature
  const signature = req.headers.get("Stripe-Signature")!;
  const dateTime = new Date(response?.created * 1000).toLocaleDateString();
  const timeString = new Date(response?.created * 1000).toLocaleDateString();

  try {
    //verify event
    const event = stripeClient.webhooks.constructEvent(
      payload,
      signature,
      webhookSecretKey,
    );
    console.log("event type : ", event.type);
    // //handle event
    // switch (event.type) {
    //   case "payment_intent.succeeded":
    //     break;
    //   case "":
    //     break;
    //   case "":
    //     break;
    //   case "":
    //     break;
    //   default:
    //     break;
    // }
    // return response with status 200
    return NextResponse.json({ status: "success", event: event.type });
  } catch (error) {
    console.error("error-occured:", error);
    return NextResponse.json({ received: false }, { status: 400 });
  }
}
