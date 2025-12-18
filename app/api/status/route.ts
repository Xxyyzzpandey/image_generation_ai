import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "No job id" }, { status: 400 });
  }

  const response = await axios.get(
    `https://stablehorde.net/api/v2/generate/status/${id}`
  );

  const data = response.data;

  if (data.done && data.generations?.length > 0) {
    return NextResponse.json({
      done: true,
      image: data.generations[0].img,
    });
  }

  return NextResponse.json({
    done: false,
    queue: data.queue_position,
    processing: data.processing,
  });
}
