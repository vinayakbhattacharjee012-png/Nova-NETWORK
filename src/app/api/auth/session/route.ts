import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ user: null });
  }
  return NextResponse.json({
    user: {
      id: user.id,
      discord_id: user.discord_id,
      username: user.username,
      global_name: user.global_name,
      avatar_url: user.avatar_url,
      role: user.role,
    },
  });
}
