import {
  withSupabase,
  type SupabaseContext,
  type WithSupabaseConfig,
} from "@supabase/server";

export type SupabaseRouteHandler<Database = unknown> = (
  request: Request,
  context: SupabaseContext<Database>,
) => Promise<Response>;

function createSupabaseRouteHandler<Database = unknown>(
  config: WithSupabaseConfig,
  handler: SupabaseRouteHandler<Database>,
) {
  return withSupabase<Database>(config, handler);
}

export function withSupabaseUser<Database = unknown>(
  handler: SupabaseRouteHandler<Database>,
) {
  return createSupabaseRouteHandler<Database>({ auth: "user" }, handler);
}

export function withSupabasePublishable<Database = unknown>(
  handler: SupabaseRouteHandler<Database>,
) {
  return createSupabaseRouteHandler<Database>({ auth: "publishable" }, handler);
}

export function withSupabaseSecret<Database = unknown>(
  handler: SupabaseRouteHandler<Database>,
) {
  return createSupabaseRouteHandler<Database>({ auth: "secret" }, handler);
}

export function withSupabasePublic<Database = unknown>(
  handler: SupabaseRouteHandler<Database>,
) {
  return createSupabaseRouteHandler<Database>({ auth: "none" }, handler);
}
