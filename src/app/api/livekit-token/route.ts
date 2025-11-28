import { NextResponse } from 'next/server';
import { AccessToken } from 'livekit-server-sdk';

export async function POST(request: Request) {
  try {
    const { identity, room, name, metadata } = (await request.json()) as {
      identity?: string;
      room?: string;
      name?: string;
      metadata?: Record<string, unknown>;
    };

    if (!identity || !room) {
      return NextResponse.json({ error: 'identity and room are required' }, { status: 400 });
    }

    const url = process.env.LIVEKIT_URL;
    const apiKey = process.env.LIVEKIT_API_KEY;
    const apiSecret = process.env.LIVEKIT_API_SECRET;

    if (!url || !apiKey || !apiSecret) {
      return NextResponse.json(
        { error: 'LiveKit env vars are missing on the server (LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET)' },
        { status: 500 },
      );
    }

    const token = new AccessToken(apiKey, apiSecret, {
      identity,
      name,
      metadata: metadata ? JSON.stringify(metadata) : undefined,
      ttl: '1h',
    });

    token.addGrant({
      room,
      roomJoin: true,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    });

    const jwt = await token.toJwt();
    return NextResponse.json({ token: jwt, url });
  } catch (error) {
    console.error('LiveKit token error', error);
    return NextResponse.json({ error: 'Unable to create LiveKit token' }, { status: 500 });
  }
}
