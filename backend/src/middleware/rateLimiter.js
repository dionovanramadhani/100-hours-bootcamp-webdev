import rateLimit from "../config/upstash.js";

export default async function rateLimiter(req, res, next) {
  try {
    const { success } = await rateLimit.limit("my-token");
    if (!success) {
      res.status(429).json({
        status: 429,
        message: "Too many request, please try again later",
      });
    }

    next();
  } catch (error) {
    console.error("Rate limit error: ", error);
    next(error);
  }
}
