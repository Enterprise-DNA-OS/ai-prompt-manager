#!/usr/bin/env node
/**
 * Image Generation Script
 * 
 * Generates images using DALL-E 3 or Replicate (Stable Diffusion)
 * 
 * Usage:
 *   node generate-image.js "prompt" [options]
 * 
 * Options:
 *   --provider=dalle|replicate   Provider to use (default: dalle)
 *   --size=1024x1024             Image size (default: 1024x1024)
 *   --style=vivid|natural        DALL-E style (default: vivid)
 *   --output=filename.png        Output filename
 *   --quality=standard|hd        DALL-E quality (default: standard)
 * 
 * Environment Variables:
 *   OPENAI_API_KEY              Required for DALL-E
 *   REPLICATE_API_TOKEN         Required for Replicate
 * 
 * Examples:
 *   node generate-image.js "A serene mountain landscape at sunset"
 *   node generate-image.js "App icon, minimal, blue gradient" --size=512x512
 *   node generate-image.js "Product mockup" --provider=replicate
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// Parse arguments
function parseArgs(args) {
  const result = {
    prompt: '',
    provider: 'dalle',
    size: '1024x1024',
    style: 'vivid',
    quality: 'standard',
    output: null,
  };

  for (const arg of args) {
    if (arg.startsWith('--provider=')) {
      result.provider = arg.split('=')[1];
    } else if (arg.startsWith('--size=')) {
      result.size = arg.split('=')[1];
    } else if (arg.startsWith('--style=')) {
      result.style = arg.split('=')[1];
    } else if (arg.startsWith('--quality=')) {
      result.quality = arg.split('=')[1];
    } else if (arg.startsWith('--output=')) {
      result.output = arg.split('=')[1];
    } else if (!arg.startsWith('--')) {
      result.prompt = arg;
    }
  }

  return result;
}

// Generate with DALL-E 3
async function generateWithDalle(prompt, options) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY environment variable not set');
  }

  const requestBody = JSON.stringify({
    model: 'dall-e-3',
    prompt: prompt,
    n: 1,
    size: options.size,
    style: options.style,
    quality: options.quality,
    response_format: 'url',
  });

  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: 'api.openai.com',
      path: '/v1/images/generations',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          if (response.error) {
            reject(new Error(response.error.message));
          } else {
            resolve(response.data[0]);
          }
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on('error', reject);
    req.write(requestBody);
    req.end();
  });
}

// Generate with Replicate (Stable Diffusion)
async function generateWithReplicate(prompt, options) {
  const apiToken = process.env.REPLICATE_API_TOKEN;
  if (!apiToken) {
    throw new Error('REPLICATE_API_TOKEN environment variable not set');
  }

  // Using SDXL model
  const requestBody = JSON.stringify({
    version: 'stability-ai/sdxl:latest',
    input: {
      prompt: prompt,
      width: parseInt(options.size.split('x')[0]),
      height: parseInt(options.size.split('x')[1]),
    },
  });

  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: 'api.replicate.com',
      path: '/v1/predictions',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Token ${apiToken}`,
      },
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', async () => {
        try {
          const response = JSON.parse(data);
          if (response.error) {
            reject(new Error(response.error));
          } else {
            // Poll for completion
            const result = await pollReplicate(response.urls.get, apiToken);
            resolve({ url: result.output[0], revised_prompt: prompt });
          }
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on('error', reject);
    req.write(requestBody);
    req.end();
  });
}

// Poll Replicate for completion
async function pollReplicate(url, token) {
  return new Promise((resolve, reject) => {
    const poll = () => {
      const parsedUrl = new URL(url);
      const req = https.request({
        hostname: parsedUrl.hostname,
        path: parsedUrl.pathname,
        method: 'GET',
        headers: {
          'Authorization': `Token ${token}`,
        },
      }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          const response = JSON.parse(data);
          if (response.status === 'succeeded') {
            resolve(response);
          } else if (response.status === 'failed') {
            reject(new Error('Generation failed'));
          } else {
            setTimeout(poll, 1000);
          }
        });
      });
      req.on('error', reject);
      req.end();
    };
    poll();
  });
}

// Download image from URL
async function downloadImage(url, outputPath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(outputPath);
    https.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve(outputPath);
      });
    }).on('error', (err) => {
      fs.unlink(outputPath, () => {});
      reject(err);
    });
  });
}

// Main
async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0 || args.includes('--help')) {
    console.log(`
Image Generation Script

Usage:
  node generate-image.js "prompt" [options]

Options:
  --provider=dalle|replicate   Provider (default: dalle)
  --size=1024x1024             Size (default: 1024x1024)
  --style=vivid|natural        DALL-E style (default: vivid)
  --quality=standard|hd        DALL-E quality (default: standard)
  --output=filename.png        Output filename

Environment:
  OPENAI_API_KEY               For DALL-E
  REPLICATE_API_TOKEN          For Replicate
`);
    return;
  }

  const options = parseArgs(args);

  if (!options.prompt) {
    console.error('❌ Error: Prompt is required');
    process.exit(1);
  }

  console.log(`🎨 Generating image with ${options.provider}...`);
  console.log(`   Prompt: "${options.prompt.substring(0, 50)}..."`);

  try {
    let result;
    if (options.provider === 'replicate') {
      result = await generateWithReplicate(options.prompt, options);
    } else {
      result = await generateWithDalle(options.prompt, options);
    }

    // Create output directory
    const outputDir = path.join(process.cwd(), 'generated');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    // Download image
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const outputFilename = options.output || `image-${timestamp}.png`;
    const outputPath = path.join(outputDir, outputFilename);

    await downloadImage(result.url, outputPath);

    console.log(`✅ Image saved: ${outputPath}`);
    if (result.revised_prompt && result.revised_prompt !== options.prompt) {
      console.log(`📝 Revised prompt: ${result.revised_prompt}`);
    }

  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
}

main();

