import { createClient } from "@/lib/supabase/server";
import { createPublicClient } from "@/lib/supabase/public";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/env";
import type { Film } from "@/types/database";
import { requireAdminPage } from "@/lib/auth/require-admin";

export async function getPublishedFilms(): Promise<Film[]> {
  if (!isSupabaseConfigured) return [];
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("films")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: false });
  return data ?? [];
}

export async function getAllFilms(): Promise<Film[]> {
  await requireAdminPage();
  if (!isSupabaseConfigured) return [];
  const supabase = createAdminClient();
  const { data } = await supabase
    .from("films")
    .select("*")
    .order("sort_order", { ascending: false });
  return data ?? [];
}

export async function getFilmById(id: string): Promise<Film | null> {
  await requireAdminPage();
  if (!isSupabaseConfigured) return null;
  const supabase = createAdminClient();
  const { data } = await supabase
    .from("films")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  return data;
}

export async function getFilmBySlug(slug: string): Promise<Film | null> {
  if (!isSupabaseConfigured) return null;

  const supabase = createPublicClient();
  const { data } = await supabase
    .from("films")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  return data;
}

export async function getAdjacentFilms(
  currentSortOrder: number,
): Promise<{ prev: Film | null; next: Film | null }> {
  if (!isSupabaseConfigured) return { prev: null, next: null };

  const supabase = createPublicClient();

  const [{ data: prevData }, { data: nextData }] = await Promise.all([
    supabase
      .from("films")
      .select("*")
      .eq("published", true)
      .gt("sort_order", currentSortOrder)
      .order("sort_order", { ascending: true })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("films")
      .select("*")
      .eq("published", true)
      .lt("sort_order", currentSortOrder)
      .order("sort_order", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  return { prev: prevData, next: nextData };
}
