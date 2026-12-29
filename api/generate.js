import { Client, handle_file } from "@gradio/client";

export const maxDuration = 300;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  try {
    const { imageBase64, mimeType, prompt, duration } = req.body || {};

    if (!imageBase64 || !prompt) return res.status(400).json({ error: "Image and prompt are required." });

    const space = await Client.connect("zerogpu-aoti/wan2-2-fp8da-aoti-faster");

    const imageBuffer = Buffer.from(imageBase64, "base64");
    const imageFile = handle_file(new Blob([imageBuffer], { type: mimeType || "image/png" }));

    const result = await space.predict("/generate_video", {
      input_image: imageFile,
      prompt,
      steps: 6,
      negative_prompt: "",
      duration_seconds: Math.min(Number(duration) || 3.5, 5),
      guidance_scale: 1,
      guidance_scale_2: 1,
      seed: 42,
      randomize_seed: true
    });

    const video = result.data[0];

    return res.status(200).json({
      success: true,
      videoUrl: video.url || video.path
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
