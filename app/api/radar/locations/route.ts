import cloudfareClient from "@/src/services/cloudfare";
import { NextResponse } from "next/server";

export async function GET() {
  const res = await cloudfareClient.radar.entities.locations.list();
  return NextResponse.json(res);
}
