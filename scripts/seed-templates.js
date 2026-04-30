import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Supabase client
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing VITE_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Configuration
const dryRun = process.argv.includes('--dry-run');
const templateDir = path.join(__dirname, '../data/templates');

async function getSystemUser() {
  // Get or create system user for templates
  const { data: { users }, error: userError } = await supabase.auth.admin.listUsers();

  if (userError) {
    console.error('Error listing users:', userError);
    throw userError;
  }

  // Try to find an existing system user
  let systemUser = users?.find(u => u.email === 'system@templates.local');

  if (!systemUser) {
    // Create a new system user if it doesn't exist
    const { data, error } = await supabase.auth.admin.createUser({
      email: 'system@templates.local',
      password: Math.random().toString(36).slice(-12),
      email_confirm: true,
    });

    if (error) {
      console.error('Error creating system user:', error);
      throw error;
    }

    systemUser = data.user;
    console.log('Created system user for templates');
  }

  return systemUser.id;
}

async function loadTemplateFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    console.error(`Error loading template file ${filePath}:`, error);
    throw error;
  }
}

async function checkExistingTemplate(title, category) {
  const { data, error } = await supabase
    .from('prompts')
    .select('id')
    .eq('title', title)
    .eq('template_category', category)
    .eq('is_template', true)
    .single();

  if (error && error.code !== 'PGRST116') {
    console.error('Error checking existing template:', error);
    throw error;
  }

  return !!data;
}

async function seedTemplates() {
  try {
    console.log('Starting template seeding...');
    if (dryRun) console.log('DRY RUN MODE - no changes will be made');

    // Get system user ID
    const systemUserId = await getSystemUser();
    console.log(`Using system user: ${systemUserId}`);

    // Load all template files
    const files = fs.readdirSync(templateDir).filter(f => f.endsWith('.json'));
    console.log(`Found ${files.length} template files`);

    let totalInserted = 0;
    let totalSkipped = 0;

    // Process each template file
    for (const file of files) {
      const filePath = path.join(templateDir, file);
      const templateData = await loadTemplateFile(filePath);
      const category = templateData.category;

      console.log(`\nProcessing ${category}...`);

      const templates = templateData.templates || [];

      for (const template of templates) {
        // Check if template already exists
        const exists = await checkExistingTemplate(template.title, category);

        if (exists) {
          totalSkipped++;
          console.log(`  ⊘ Skipped: ${template.title} (already exists)`);
          continue;
        }

        if (!dryRun) {
          // Prepare template data for insertion
          const insertData = {
            title: template.title,
            content: template.content,
            description: template.description || null,
            tags: template.tags || [],
            is_template: true,
            template_category: category,
            is_featured: template.is_featured || false,
            difficulty_level: template.difficulty_level || 'intermediate',
            user_id: systemUserId,
            is_public: true,
            version: 1,
          };

          // Insert template
          const { data, error } = await supabase
            .from('prompts')
            .insert([insertData])
            .select();

          if (error) {
            console.error(`  ✗ Error inserting ${template.title}:`, error);
            throw error;
          }

          totalInserted++;
          console.log(`  ✓ Inserted: ${template.title}`);
        } else {
          totalInserted++;
          console.log(`  ✓ [DRY RUN] Would insert: ${template.title}`);
        }
      }

      console.log(`  Processed ${templates.length} templates from ${category}`);
    }

    // Print summary
    console.log('\n' + '='.repeat(50));
    console.log('Seeding Summary:');
    console.log(`  Total inserted: ${totalInserted}`);
    console.log(`  Total skipped: ${totalSkipped}`);
    console.log(`  Total processed: ${totalInserted + totalSkipped}`);
    if (dryRun) console.log('  DRY RUN - No changes were made');
    console.log('='.repeat(50));

    console.log('\n✓ Template seeding completed successfully!');
  } catch (error) {
    console.error('\n✗ Template seeding failed:', error);
    process.exit(1);
  }
}

// Run seeding
seedTemplates();
