import type { APIRoute } from "astro";
import { generateResume } from "../utils/generateResume";

export const prerender = true;

export const GET: APIRoute = async () => {
  const pdf = await generateResume();

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'attachment; filename="Robin_Kelsick_Resume.pdf"',
    },
  });
};