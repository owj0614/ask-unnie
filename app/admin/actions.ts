"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase";

function checkToken(token: string) {
  if (token !== process.env.ADMIN_SECRET) {
    throw new Error("Unauthorized");
  }
}

export async function approveProduct(token: string, id: number) {
  checkToken(token);
  await supabase
    .from("trending_products")
    .update({ status: "approved", approved_at: new Date().toISOString() })
    .eq("id", id);
  revalidatePath("/admin");
}

export async function rejectProduct(token: string, id: number) {
  checkToken(token);
  await supabase
    .from("trending_products")
    .update({ status: "rejected" })
    .eq("id", id);
  revalidatePath("/admin");
}

export async function resetToPending(token: string, id: number) {
  checkToken(token);
  await supabase
    .from("trending_products")
    .update({ status: "pending", approved_at: null })
    .eq("id", id);
  revalidatePath("/admin");
}
