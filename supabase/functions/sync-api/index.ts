import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js";

Deno.serve(async () => {
  const apiRes = await fetch(
    "https://data.stortinget.no/eksport/allepartier?format=json"
  );
  const data = await apiRes.json();

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );

  await supabase.from("partier").upsert(data);
  return new Response("Sync successful");
});

