import Cartesia from '@cartesia/cartesia-js';

const client = new Cartesia({ apiKey: process.env['CARTESIA_API_KEY'] });

// This route hands out access tokens to anyone who can reach it. In a real app,
// put it behind your own authentication and rate limiting.
export async function POST() {
  const { token } = await client.accessToken.create({
    grants: { tts: true, stt: true },
    expires_in: 300,
  });
  return Response.json({ token });
}
