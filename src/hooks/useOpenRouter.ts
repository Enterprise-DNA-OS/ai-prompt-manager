import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';

interface OpenRouterMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

interface OpenRouterOptions {
  model: string;
  messages: OpenRouterMessage[];
  max_tokens?: number;
  temperature?: number;
  top_p?: number;
  top_k?: number;
  frequency_penalty?: number;
  presence_penalty?: number;
  repetition_penalty?: number;
  min_p?: number;
  stop?: string[];
  [key: string]: any;
}

interface UseOpenRouterReturn {
  data: any;
  loading: boolean;
  error: string | null;
  send: (options: OpenRouterOptions) => Promise<any>;
  reset: () => void;
}

export const useOpenRouter = (): UseOpenRouterReturn => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const send = useCallback(async (options: OpenRouterOptions) => {
    setLoading(true);
    setError(null);

    try {
      const { data: responseData, error: invokeError } = await supabase.functions.invoke(
        'openrouter-proxy',
        {
          body: options,
        }
      );

      if (invokeError) {
        throw invokeError;
      }

      if (responseData?.error) {
        throw new Error(responseData.error);
      }

      setData(responseData);
      return responseData;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
  }, []);

  return {
    data,
    loading,
    error,
    send,
    reset,
  };
};
