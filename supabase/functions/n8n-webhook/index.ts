import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const payload = await req.json();
    console.log("Received n8n webhook payload:", payload);

    const { user_id, contents } = payload;

    if (!user_id) {
      throw new Error("user_id is required");
    }

    if (!contents || !Array.isArray(contents)) {
      throw new Error("contents array is required");
    }

    // Process and insert contents
    const insertPromises = contents.map(async (content: any) => {
      const { data, error } = await supabaseClient
        .from('contents')
        .insert({
          user_id: user_id,
          title: content.title,
          url: content.url,
          summary: content.summary || null,
          category: content.category || null,
          tags: content.tags || null,
          source_type: content.source_type,
          source_name: content.source_name || null,
          published_at: content.published_at || null,
          raw_text: content.raw_text || null,
        });

      if (error) {
        console.error(`Error inserting content ${content.title}:`, error);
        throw error;
      }

      return data;
    });

    await Promise.all(insertPromises);

    console.log(`Successfully processed ${contents.length} contents`);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: `Processed ${contents.length} contents successfully` 
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error: any) {
    console.error("Error in n8n-webhook function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      }
    );
  }
});