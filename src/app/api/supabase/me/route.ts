import { withSupabaseUser } from "@/lib/supabase/route-handlers";

export const GET = withSupabaseUser(async (_request, context) => {
  return Response.json({
    authMode: context.authMode,
    user: context.userClaims,
  });
});
