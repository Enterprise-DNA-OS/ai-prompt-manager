import { supabase } from '@/lib/supabase';
import { getAuthenticatedUser } from '@/lib/auth-guard';

export const runDiagnostics = async () => {
  const results = {
    auth: null,
    prompts_table: null,
    rls_test: null,
    version: null,
    errors: []
  };

  try {
    // 1. Test Authentication
    const user = await getAuthenticatedUser();
    results.auth = {
      success: !!user,
      userId: user?.id,
      email: user?.email
    };

    // 2. Test Prompts table existence and structure
    try {
      const { data, error } = await supabase
        .from('prompts')
        .select('*', { count: 'exact', head: true })
        .limit(1);

      results.prompts_table = {
        exists: !error,
        accessible: !error,
        error: error?.message
      };

      if (error) {
        results.errors.push(`Prompts table error: ${error.message}`);
      }
    } catch (e) {
      results.prompts_table = { error: e.message };
      results.errors.push(`Prompts table exception: ${e.message}`);
    }

    // 3. Test RLS by attempting a minimal insert
    try {
      const testData = {
        title: 'TEST_DIAGNOSTIC_' + Date.now(),
        content: 'This is a test prompt for diagnostics',
        user_id: user.id,
        is_public: false,
        group_id: null
      };

      const { data, error } = await supabase
        .from('prompts')
        .insert([testData])
        .select();

      results.rls_test = {
        canInsert: !error && data && data.length > 0,
        error: error ? {
          code: error.code,
          message: error.message,
          hint: error.hint,
          details: error.details
        } : null
      };

      // If insert succeeded, clean it up
      if (data && data.length > 0) {
        await supabase
          .from('prompts')
          .delete()
          .eq('id', data[0].id);
        results.rls_test.cleaned = true;
      }

      if (error) {
        results.errors.push(`RLS/Insert error: ${error.code} - ${error.message}`);
      }
    } catch (e) {
      results.rls_test = { error: e.message };
      results.errors.push(`RLS test exception: ${e.message}`);
    }

    // 4. Test prompt_versions table
    try {
      const { data, error } = await supabase
        .from('prompt_versions')
        .select('*', { count: 'exact', head: true })
        .limit(1);

      results.version = {
        exists: !error,
        accessible: !error,
        error: error?.message
      };

      if (error) {
        results.errors.push(`Prompt versions table error: ${error.message}`);
      }
    } catch (e) {
      results.version = { error: e.message };
      results.errors.push(`Version table exception: ${e.message}`);
    }

  } catch (error) {
    results.errors.push(`Overall diagnostic error: ${error.message}`);
  }

  return results;
};

export const logDiagnostics = async () => {
  const results = await runDiagnostics();
  console.group('Database Diagnostics');
  console.log('Authentication:', results.auth);
  console.log('Prompts Table:', results.prompts_table);
  console.log('RLS Test:', results.rls_test);
  console.log('Versions Table:', results.version);
  if (results.errors.length > 0) {
    console.error('Errors found:', results.errors);
  } else {
    console.log('✅ All diagnostics passed!');
  }
  console.groupEnd();

  return results;
};
