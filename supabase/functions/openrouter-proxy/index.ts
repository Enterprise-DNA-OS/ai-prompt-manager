import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface OpenRouterRequest {
  model: string;
  messages: Array<{ role: string; content: string }>;
  max_tokens?: number;
  temperature?: number;
  top_p?: number;
  top_k?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
  repetition_penalty?: number;
  min_p?: number;
  stop?: string[];
  [key: string]: any; // Allow additional OpenRouter parameters
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const requestBody: OpenRouterRequest = await req.json();

    // Validate required fields
    if (!requestBody.model || !requestBody.messages) {
      return new Response(
        JSON.stringify({ error: 'Model and messages are required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Proxying request to OpenRouter - Model: ${requestBody.model}`);

    // Get API key from environment
    const apiKey = Deno.env.get('OPENROUTER_API_KEY');
    if (!apiKey) {
      throw new Error('OPENROUTER_API_KEY not configured');
    }

    // Build the OpenRouter request payload
    const openRouterPayload = {
      ...requestBody,
      // Ensure max_tokens has a reasonable default if not provided
      max_tokens: requestBody.max_tokens || 2000,
    };

    // Call OpenRouter API
    const response = await fetch('https://openrouter.io/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': 'https://promptarray.com',
        'X-Title': 'Prompt Array',
      },
      body: JSON.stringify(openRouterPayload),
    });

    // Check if the response was successful
    if (!response.ok) {
      const errorData = await response.json();
      console.error('OpenRouter API error:', errorData);

      return new Response(
        JSON.stringify({
          error: errorData.error?.message || 'OpenRouter API error',
          status: response.status,
        }),
        { status: response.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();

    console.log(`Successfully proxied to OpenRouter using model: ${requestBody.model}`);

    return new Response(
      JSON.stringify(data),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error in openrouter-proxy function:', error);

    return new Response(
      JSON.stringify({
        error: error.message || 'Internal server error',
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
