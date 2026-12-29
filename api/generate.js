export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Only POST requests are allowed."
    });
  }

  const { prompt, ratio, duration, mode } = req.body || {};

  if (!prompt || !prompt.trim()) {
    return res.status(400).json({
      error: "Please enter a video prompt."
    });
  }

  return res.status(200).json({
    success: true,
    message: "SAIM AI STUDIO backend is connected!",
    prompt,
    ratio,
    duration,
    mode
  });
}
