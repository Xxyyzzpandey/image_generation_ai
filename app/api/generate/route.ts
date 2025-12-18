import { NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const file = form.get("image") as File;

    if (!file) {
      return NextResponse.json({ error: "No image" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const base64 = buffer.toString("base64");

    const response = await axios.post(
      "https://stablehorde.net/api/v2/generate/async",
      {
         prompt :`
Take the face from the uploaded child's photo and transform it into a cute, stylized, child-friendly illustration. 
The face should look cheerful, colorful, and cartoon-like or digital art style. 
Seamlessly place the illustrated face into the provided background illustration without altering the rest of the scene. 
Keep proportions natural and harmonious with the illustration. 
Use soft lighting, vibrant colors, smooth lines, and a playful style suitable for children.
`,
        source_image: base64,
        params: {
          sampler_name: "k_euler",
          steps: 20,
          cfg_scale: 7,
          width: 512,
          height: 512,
        },
        models: ["stable_diffusion"],
      },
      {
        headers: {
          "Content-Type": "application/json",
          apikey: "0000000000", // PUBLIC FREE KEY
        },
      }
    );

    return NextResponse.json({ jobId: response.data.id });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to submit job" },
      { status: 500 }
    );
  }
}
