export interface Example {
  id: string;
  title: string;
  description: string;
  prompt: string;
  expectedOutput: string;
  explanation: string;
}

export interface Technique {
  id: string;
  slug: string;
  title: string;
  category: 'core' | 'specialized' | 'advanced' | 'domain-specific' | 'optimization';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  whyItWorks: string;
  whenToUse: string[];
  notEffectiveFor: string[];
  commonMistakes: string[];
  tips: string[];
  examples: Example[];
  relatedTechniques: string[];
}

export const techniques: Technique[] = [
  {
    id: '1',
    slug: 'zero-shot-prompting',
    title: 'Zero-Shot Prompting',
    category: 'core',
    difficulty: 'beginner',
    description: 'A direct request to the AI model without providing any examples. The model relies on its pre-trained knowledge to understand and respond to your instruction.',
    whyItWorks: 'Modern language models have learned patterns from vast amounts of text data during training, allowing them to understand and complete tasks based solely on clear instructions without needing examples.',
    whenToUse: [
      'Simple, straightforward tasks the model is likely to understand',
      'When you want quick answers without setup time',
      'General knowledge questions',
      'Common tasks like summarization or translation',
      'When your domain is well-represented in the model\'s training data'
    ],
    notEffectiveFor: [
      'Highly specialized or domain-specific tasks',
      'Tasks requiring very specific output formats',
      'Complex reasoning with multiple steps',
      'Niche domains the model may not have encountered much'
    ],
    commonMistakes: [
      'Being too vague or ambiguous in your request',
      'Assuming the model knows your context without explaining it',
      'Not specifying the desired output format',
      'Using jargon without definition'
    ],
    tips: [
      'Be as clear and specific as possible in your instruction',
      'Include context that helps the model understand your needs',
      'Specify the format you want the output in',
      'Use professional, direct language'
    ],
    examples: [
      {
        id: '1-1',
        title: 'Simple Question',
        description: 'Asking for straightforward information',
        prompt: 'What are the benefits of machine learning?',
        expectedOutput: 'A clear list or explanation of key benefits like automation, pattern recognition, improved decision-making, etc.',
        explanation: 'This is a simple question that the model can answer directly from its general knowledge without needing examples.'
      },
      {
        id: '1-2',
        title: 'Task Request',
        description: 'Requesting a specific task completion',
        prompt: 'Translate "Hello, how are you?" into Spanish.',
        expectedOutput: 'Hola, ¿cómo estás?',
        explanation: 'A straightforward translation task that the model can handle with just the instruction, no examples needed.'
      }
    ],
    relatedTechniques: ['few-shot-prompting', 'chain-of-thought']
  },
  {
    id: '2',
    slug: 'few-shot-prompting',
    title: 'Few-Shot Prompting',
    category: 'core',
    difficulty: 'beginner',
    description: 'Providing a few examples of the desired input-output pattern before asking the model to perform the same task. Helps the model understand the exact format and style you expect.',
    whyItWorks: 'By showing concrete examples of the desired output format and pattern, you "prime" the model to follow that same pattern. The model learns from the examples rather than relying solely on general knowledge.',
    whenToUse: [
      'When you need specific output formatting',
      'For tasks where the pattern isn\'t obvious from description alone',
      'When the desired style or tone is important',
      'For few-label or low-resource domains',
      'When exact output structure matters (lists, JSON, specific categories)'
    ],
    notEffectiveFor: [
      'Very complex tasks (many examples needed might not help)',
      'Tasks where context is too large to fit examples',
      'Adversarial or out-of-distribution tasks'
    ],
    commonMistakes: [
      'Providing too many or too few examples (usually 2-4 is optimal)',
      'Examples that don\'t represent the full diversity of task variations',
      'Including irrelevant information in examples',
      'Not labeling examples clearly'
    ],
    tips: [
      'Start with 2-4 examples; rarely do you need more than 8',
      'Choose examples that cover different scenarios',
      'Make examples concise but complete',
      'Clearly separate input from output in your examples',
      'Order examples from simple to complex when possible'
    ],
    examples: [
      {
        id: '2-1',
        title: 'Sentiment Classification',
        description: 'Teaching the model to classify sentiment with specific labels',
        prompt: `Classify the sentiment of these reviews:

Example 1:
Review: "This product is amazing! I love it."
Sentiment: Positive

Example 2:
Review: "Terrible experience, would not recommend."
Sentiment: Negative

Now classify this:
Review: "It's okay, nothing special but does the job."
Sentiment:`,
        expectedOutput: 'Neutral',
        explanation: 'By providing examples of how to label sentiments, the model knows exactly what format and categories to use for the new review.'
      },
      {
        id: '2-2',
        title: 'JSON Output Format',
        description: 'Teaching the model to output in a specific JSON structure',
        prompt: `Extract information as JSON:

Example 1:
Text: "Sarah works at Google and lives in San Francisco."
Output: {"name": "Sarah", "company": "Google", "city": "San Francisco"}

Example 2:
Text: "John teaches at MIT and is based in Boston."
Output: {"name": "John", "company": "MIT", "city": "Boston"}

Now extract:
Text: "Emma is a manager at Amazon located in Seattle."
Output:`,
        expectedOutput: '{"name": "Emma", "company": "Amazon", "city": "Seattle"}',
        explanation: 'The examples show the exact JSON structure expected, so the model replicates this format precisely.'
      }
    ],
    relatedTechniques: ['zero-shot-prompting', 'chain-of-thought']
  },
  {
    id: '3',
    slug: 'chain-of-thought',
    title: 'Chain-of-Thought (CoT) Prompting',
    category: 'core',
    difficulty: 'intermediate',
    description: 'Asking the model to break down reasoning step-by-step rather than jumping directly to the answer. Leads to more accurate results on complex reasoning tasks.',
    whyItWorks: 'By explicitly asking the model to show its reasoning, it slows down and thinks through each step. This helps catch errors and leads to more coherent solutions, especially for math, logic, and multi-step problems.',
    whenToUse: [
      'Math and arithmetic problems',
      'Logic puzzles and reasoning',
      'Multi-step decision-making',
      'Code debugging and explanation',
      'Complex analysis requiring justification',
      'Tasks where correctness is critical'
    ],
    notEffectiveFor: [
      'Simple factual questions (adds unnecessary length)',
      'Creative tasks where step-by-step might feel rigid',
      'Tasks where speed is critical'
    ],
    commonMistakes: [
      'Not explicitly asking for step-by-step reasoning',
      'Asking for reasoning on simple tasks unnecessarily',
      'Not being clear about what constitutes a "step"',
      'Including too many steps in the prompt itself'
    ],
    tips: [
      'Use phrases like "Let\'s think step by step" or "Explain your reasoning"',
      'Include step-by-step examples in few-shot prompts',
      'Let the model determine natural step boundaries',
      'Review intermediate steps for errors'
    ],
    examples: [
      {
        id: '3-1',
        title: 'Math Problem',
        description: 'Solving a math problem with step-by-step reasoning',
        prompt: 'If a car travels 60 miles in 2 hours, then 120 miles in 4 hours, what is the average speed? Let\'s think step by step.',
        expectedOutput: 'Step 1: Identify what we know - 60 miles in 2 hours, 120 miles in 4 hours. Step 2: Calculate total distance - 60 + 120 = 180 miles. Step 3: Calculate total time - 2 + 4 = 6 hours. Step 4: Calculate average speed - 180 ÷ 6 = 30 miles per hour.',
        explanation: 'By asking for step-by-step reasoning, the model breaks down the problem and shows each calculation, making it easier to verify and less prone to errors.'
      },
      {
        id: '3-2',
        title: 'Logic Puzzle',
        description: 'Solving a logic puzzle with intermediate steps',
        prompt: 'Alice, Bob, and Charlie each have a different colored hat (red, blue, green). Alice doesn\'t have the red hat. Bob doesn\'t have the green hat. Who has which hat? Explain your reasoning step by step.',
        expectedOutput: 'Step 1: List constraints - Alice ≠ red, Bob ≠ green. Step 2: Consider Charlie - Charlie can be red, blue, or green. Step 3: If Charlie is red, then Alice is blue or green, Bob is blue (not green). Step 4: If Alice is blue and Bob is blue, that\'s a conflict. Step 5: So Alice must be green, Bob must be blue, Charlie must be red.',
        explanation: 'Step-by-step reasoning makes the logical deduction process transparent and helps verify each constraint is satisfied.'
      }
    ],
    relatedTechniques: ['zero-shot-prompting', 'few-shot-prompting', 'tree-of-thought']
  },
  {
    id: '4',
    slug: 'tree-of-thought',
    title: 'Tree-of-Thought Prompting',
    category: 'advanced',
    difficulty: 'advanced',
    description: 'Exploring multiple reasoning paths simultaneously rather than following a single linear chain. The model evaluates different approaches and selects the most promising.',
    whyItWorks: 'Complex problems often have multiple valid solution paths. By exploring several possibilities, the model can avoid dead ends and find better solutions. This mirrors human problem-solving where we consider alternatives.',
    whenToUse: [
      'Complex problem-solving with multiple solution paths',
      'Creative brainstorming and ideation',
      'Decision-making with trade-offs',
      'Tasks where initial approaches might be wrong',
      'Exploring different perspectives on an issue'
    ],
    notEffectiveFor: [
      'Simple, straightforward tasks with one obvious answer',
      'Time-sensitive tasks requiring quick responses',
      'Tasks where computational cost is a concern'
    ],
    commonMistakes: [
      'Creating too many branches (slows down processing)',
      'Not clearly marking different thought paths',
      'Failing to evaluate which branch is most promising',
      'Mixing tree-of-thought with insufficient context'
    ],
    tips: [
      'Use clear delimiters or numbering for different thought paths',
      'Limit to 3-5 main branches to keep it manageable',
      'Ask the model to evaluate each path before choosing',
      'Use phrases like "Consider different approaches..."'
    ],
    examples: [
      {
        id: '4-1',
        title: 'Product Strategy Decision',
        description: 'Evaluating multiple strategies for product development',
        prompt: 'We need to improve user retention. Consider three different approaches: (1) adding new features, (2) improving onboarding experience, (3) creating a loyalty rewards program. For each approach, explain the pros, cons, and expected impact. Then recommend which is most effective.',
        expectedOutput: 'Approach 1 pros/cons discussion. Approach 2 pros/cons discussion. Approach 3 pros/cons discussion. Recommendation with reasoning.',
        explanation: 'By exploring multiple paths, the model can compare trade-offs and recommend the most effective strategy based on thorough analysis.'
      }
    ],
    relatedTechniques: ['chain-of-thought', 'self-consistency']
  },
  {
    id: '5',
    slug: 'self-consistency',
    title: 'Self-Consistency Prompting',
    category: 'advanced',
    difficulty: 'advanced',
    description: 'Generating multiple solutions to the same problem and selecting the most consistent or frequently occurring answer. Reduces errors by averaging reasoning paths.',
    whyItWorks: 'If a model generates the same answer through different reasoning paths, it\'s more likely to be correct. Incorrect answers usually result from flawed reasoning and won\'t appear consistently across different solution attempts.',
    whenToUse: [
      'Complex reasoning tasks where confidence is important',
      'Tasks where you want to verify answer correctness',
      'Mathematical or logical problems',
      'When API costs allow for multiple generations'
    ],
    notEffectiveFor: [
      'Real-time applications requiring single response',
      'Simple factual questions',
      'When generating multiple completions is too costly'
    ],
    commonMistakes: [
      'Using too few samples (3-5 minimum recommended)',
      'Not properly aggregating or comparing results',
      'Comparing completely different answer formats',
      'Forgetting to normalize comparison criteria'
    ],
    tips: [
      'Generate 5-10 independent attempts',
      'Look for consensus in the answers',
      'Weight your final answer by consistency',
      'Track the confidence level of your result'
    ],
    examples: [
      {
        id: '5-1',
        title: 'Math Verification',
        description: 'Solving a problem multiple ways to verify the answer',
        prompt: 'What is 17 × 23? Solve it using any method and show your work.',
        expectedOutput: 'Multiple solutions (breaking down multiplication different ways) all arriving at 391',
        explanation: 'If multiple approaches consistently arrive at 391, we have high confidence. If answers diverge, it signals need to reconsider the problem.'
      }
    ],
    relatedTechniques: ['chain-of-thought', 'tree-of-thought']
  },
  {
    id: '6',
    slug: 'prompt-chaining',
    title: 'Prompt Chaining',
    category: 'specialized',
    difficulty: 'intermediate',
    description: 'Breaking a complex task into smaller subtasks and chaining multiple prompts together, with outputs of one prompt serving as inputs to the next.',
    whyItWorks: 'Complex tasks are easier for AI to handle when broken into smaller components. Each prompt can focus on one specific aspect, and the outputs build upon each other systematically.',
    whenToUse: [
      'Complex multi-step workflows',
      'Tasks requiring different types of reasoning in sequence',
      'Content generation pipelines',
      'Analysis followed by synthesis',
      'Sequential decision-making'
    ],
    notEffectiveFor: [
      'Simple single-step tasks (overhead not worth it)',
      'Highly interconnected problems where steps depend on each other'
    ],
    commonMistakes: [
      'Creating too many chains (increases error propagation)',
      'Not validating intermediate outputs',
      'Losing context between chain steps',
      'Chains that don\'t logically flow'
    ],
    tips: [
      'Map out your workflow before building chains',
      'Validate output at each step',
      'Keep previous context available in subsequent prompts',
      'Test each chain step independently first'
    ],
    examples: [
      {
        id: '6-1',
        title: 'Content Creation Pipeline',
        description: 'Creating blog content through multiple chained steps',
        prompt: 'Chain 1: Generate 5 blog post ideas about "productivity tips". Chain 2: For the best idea from Chain 1, create an outline. Chain 3: Write the full blog post based on the outline.',
        expectedOutput: 'Ideas → Selected idea outline → Full blog post',
        explanation: 'Each step builds on the previous one, making the final output better than attempting it all at once.'
      }
    ],
    relatedTechniques: ['few-shot-prompting', 'chain-of-thought']
  },
  {
    id: '7',
    slug: 'role-playing',
    title: 'Role-Playing Prompts',
    category: 'specialized',
    difficulty: 'beginner',
    description: 'Assigning a persona or role to the AI to influence how it responds. Useful for getting specific communication styles, expertise perspectives, or behavioral patterns.',
    whyItWorks: 'Language models learn patterns associated with different roles during training. By explicitly assigning a role, you activate those learned patterns, resulting in responses that match that persona\'s communication style and knowledge.',
    whenToUse: [
      'Getting expert perspective (doctor, lawyer, engineer)',
      'Generating content in specific tones or styles',
      'Customer service simulations',
      'Creative writing with character voices',
      'Teaching from a specific perspective'
    ],
    notEffectiveFor: [
      'Tasks requiring highly specialized, current expertise',
      'Critical professional advice (not a substitute for real experts)',
      'Contexts where role authenticity is legally required'
    ],
    commonMistakes: [
      'Using roles as a substitute for real expertise',
      'Assigning conflicting roles',
      'Not being specific enough about the role',
      'Expecting the model to stay in role across unrelated contexts'
    ],
    tips: [
      'Be specific: "marketing director at a tech startup" not just "marketer"',
      'Include context about their expertise level and background',
      'Establish the role early in the prompt',
      'Reinforce the role if the conversation is long'
    ],
    examples: [
      {
        id: '7-1',
        title: 'Expert Advisor',
        description: 'Getting advice from an expert perspective',
        prompt: 'You are a senior UX designer with 15 years of experience at tech companies like Google and Apple. What are the top 3 mistakes startups make in their product design?',
        expectedOutput: 'Advice grounded in extensive UX design experience, mentioning specific design principles and common pitfalls.',
        explanation: 'The role activates the model\'s knowledge about design expertise, resulting in more authoritative and specific advice.'
      },
      {
        id: '7-2',
        title: 'Creative Voice',
        description: 'Using role to achieve a specific creative tone',
        prompt: 'You are a witty, sarcastic tech journalist known for sharp commentary. Write a 3-sentence review of AI chatbots.',
        expectedOutput: 'A sharply written, witty take on AI chatbots matching the journalist persona.',
        explanation: 'The role guides the tone and style, producing more authentic and character-appropriate content.'
      }
    ],
    relatedTechniques: ['few-shot-prompting']
  },
  {
    id: '8',
    slug: 'template-prompting',
    title: 'Template-Based Prompting',
    category: 'specialized',
    difficulty: 'beginner',
    description: 'Using structured templates or frameworks to organize your prompts. Variables are filled in while the overall structure remains consistent.',
    whyItWorks: 'Structured formats make it easier for models to understand your request and provide consistent outputs. Templates also help ensure you don\'t forget important context or instructions.',
    whenToUse: [
      'Repetitive tasks with slight variations',
      'When you need consistent output formats',
      'Building reusable workflows',
      'Onboarding team members with prompt patterns',
      'Creating prompt libraries'
    ],
    notEffectiveFor: [
      'One-off, unique requests',
      'Tasks requiring very custom approaches'
    ],
    commonMistakes: [
      'Making templates too rigid or complex',
      'Not leaving room for task-specific customization',
      'Overly verbose templates',
      'Templates that don\'t match your actual workflow'
    ],
    tips: [
      'Keep templates modular and flexible',
      'Use clear placeholders (e.g., [TOPIC], [AUDIENCE])',
      'Test templates with different inputs',
      'Document why each section is needed'
    ],
    examples: [
      {
        id: '8-1',
        title: 'Content Outline Template',
        description: 'Reusable template for generating outlines',
        prompt: 'Create an outline for a [LENGTH] article about [TOPIC] for [AUDIENCE]. Structure it with [NUMBER] main sections. Tone should be [TONE].',
        expectedOutput: 'Structured outline matching the template parameters',
        explanation: 'By using a template, you can quickly generate outlines for different topics just by filling in the variables.'
      }
    ],
    relatedTechniques: ['few-shot-prompting', 'prompt-chaining']
  },
  {
    id: '9',
    slug: 'instruction-fine-tuning',
    title: 'Instruction Fine-Tuning',
    category: 'specialized',
    difficulty: 'intermediate',
    description: 'Using detailed system instructions and context setting to fine-tune the model\'s behavior without changing the model itself. Similar to fine-tuning through prompting.',
    whyItWorks: 'Detailed instructions help the model understand your exact requirements and constraints. The more specific you are about how to behave and what to do, the more precisely the model can execute.',
    whenToUse: [
      'When you need very specific behavior',
      'Defining strict output formats or constraints',
      'Setting communication style guidelines',
      'Establishing domain-specific conventions',
      'Creating consistent system personalities'
    ],
    notEffectiveFor: [
      'Simple, straightforward requests',
      'When you need flexibility in output'
    ],
    commonMistakes: [
      'Instructions that are contradictory',
      'Overly long instruction sets that confuse',
      'Forgetting to test if instructions are followed',
      'Instructions that use undefined jargon'
    ],
    tips: [
      'Start with essential instructions, add more only as needed',
      'Use numbered lists for clarity',
      'Include examples of what you DO and DO NOT want',
      'Test instructions with edge cases'
    ],
    examples: [
      {
        id: '9-1',
        title: 'Customer Service Bot',
        description: 'Detailed instructions for consistent customer service behavior',
        prompt: `You are a customer service representative. Your instructions:
1. Always be polite and professional
2. If you don't know an answer, say "I\'ll find out for you"
3. Never make promises about refunds without authorization
4. Keep responses to 2-3 sentences maximum
5. Escalate to a manager if the customer is upset

Customer message: I want a refund!`,
        expectedOutput: 'A professional response acknowledging the concern and properly escalating without making promises.',
        explanation: 'Detailed instructions ensure consistent, safe behavior across all interactions.'
      }
    ],
    relatedTechniques: ['role-playing', 'few-shot-prompting']
  },
  {
    id: '10',
    slug: 'rag-retrieval-augmented-generation',
    title: 'Retrieval-Augmented Generation (RAG)',
    category: 'specialized',
    difficulty: 'advanced',
    description: 'Combining an information retrieval system with text generation. The system retrieves relevant documents or data and includes them in the prompt to ground the response.',
    whyItWorks: 'By providing factual, up-to-date information as context, the model can generate responses based on real data rather than relying solely on training data. This reduces hallucinations and improves factual accuracy.',
    whenToUse: [
      'Answering questions about proprietary or current data',
      'Building chatbots over company documents',
      'Q&A systems that need up-to-date information',
      'Fact-checking and reducing hallucinations',
      'Building knowledge-base applications'
    ],
    notEffectiveFor: [
      'Tasks that don\'t require external information',
      'When retrieval system is inaccurate (garbage in, garbage out)',
      'Real-time applications with latency constraints'
    ],
    commonMistakes: [
      'Retrieving irrelevant documents',
      'Including too much retrieved context',
      'Not validating retrieved information quality',
      'Forgetting to cite sources'
    ],
    tips: [
      'Use semantic search for better relevance',
      'Limit retrieved documents to the most relevant',
      'Always include source citations',
      'Monitor retrieval quality metrics'
    ],
    examples: [
      {
        id: '10-1',
        title: 'Company Documentation Q&A',
        description: 'Using RAG to answer questions about company policies',
        prompt: 'Based on the following company policy documents: [RETRIEVED_DOCS], answer this question: What is the PTO policy for remote employees?',
        expectedOutput: 'Accurate answer based on actual company policy with proper citations.',
        explanation: 'By retrieving and including the actual policy documents, the response is grounded in real company information.'
      }
    ],
    relatedTechniques: ['prompt-chaining', 'instruction-fine-tuning']
  },
  {
    id: '11',
    slug: 'multi-modal-prompting',
    title: 'Multi-Modal Prompting',
    category: 'advanced',
    difficulty: 'intermediate',
    description: 'Combining multiple types of inputs (text, images, documents) in a single prompt to provide richer context and enable more sophisticated analysis.',
    whyItWorks: 'Different types of information communicate different things. Combining text descriptions with images or documents allows the model to perform analysis that neither alone could achieve as effectively.',
    whenToUse: [
      'Analyzing images with textual context',
      'Document processing with supporting images',
      'Chart and graph interpretation',
      'Design feedback combining visuals and text',
      'Complex information extraction from mixed formats'
    ],
    notEffectiveFor: [
      'Text-only tasks',
      'When one modality is clearly sufficient'
    ],
    commonMistakes: [
      'Including irrelevant images or documents',
      'Not describing images thoroughly in text',
      'Using poor quality or unclear visual inputs',
      'Overwhelming the prompt with too much data'
    ],
    tips: [
      'Always include text descriptions of visual content',
      'Use clear, high-quality images',
      'Explicitly reference both text and image elements',
      'Ask for specific analysis of each modality'
    ],
    examples: [
      {
        id: '11-1',
        title: 'Design Review',
        description: 'Analyzing a design with textual requirements',
        prompt: 'Review this design mockup [IMAGE] against these requirements: [TEXT]. Does it meet all requirements? What needs improvement?',
        expectedOutput: 'Detailed feedback on how the design meets or fails to meet each requirement.',
        explanation: 'Combining image with text requirements allows comprehensive design review.'
      }
    ],
    relatedTechniques: ['instruction-fine-tuning']
  },
  {
    id: '12',
    slug: 'iterative-refinement',
    title: 'Iterative Refinement',
    category: 'optimization',
    difficulty: 'intermediate',
    description: 'Improving outputs through multiple rounds of feedback and refinement rather than trying to get it perfect in the first prompt. Each iteration builds on the previous.',
    whyItWorks: 'Iterative processes allow for feedback loops where you can guide the model toward better outputs. Initial attempts may be close but not exactly right; feedback helps steer refinements.',
    whenToUse: [
      'Content creation and editing',
      'Complex problem-solving',
      'Code development and debugging',
      'Creative projects',
      'When you\'re not sure exactly what you want initially'
    ],
    notEffectiveFor: [
      'Tasks with clear, unchanging requirements',
      'When you need immediate results'
    ],
    commonMistakes: [
      'Giving vague feedback ("better")',
      'Changing requirements entirely with each iteration',
      'Not tracking changes between iterations',
      'Too many iterations (diminishing returns)'
    ],
    tips: [
      'Give specific, actionable feedback',
      'Focus on 2-3 improvements per iteration',
      'Keep track of what worked and what didn\'t',
      'Know when to stop refining (usually 3-5 iterations)'
    ],
    examples: [
      {
        id: '12-1',
        title: 'Blog Post Refinement',
        description: 'Iteratively improving a blog post through feedback',
        prompt: 'Iteration 1: Write a blog post about productivity. Iteration 2 feedback: Make it more specific to remote workers. Iteration 3: Add concrete examples from real companies.',
        expectedOutput: 'A progressively more refined and specific blog post with concrete examples.',
        explanation: 'Each iteration adds specificity and value based on feedback, creating a better final product.'
      }
    ],
    relatedTechniques: ['prompt-chaining']
  },
  {
    id: '13',
    slug: 'constrained-generation',
    title: 'Constrained Generation',
    category: 'optimization',
    difficulty: 'intermediate',
    description: 'Limiting the output in specific ways (length, format, vocabulary, tone) to ensure the response meets precise requirements.',
    whyItWorks: 'Clear constraints force the model to prioritize information and stick to requirements. This is especially useful when output will be used in structured systems or has hard limits.',
    whenToUse: [
      'APIs expecting specific output formats',
      'Character/word count limits',
      'Specific vocabulary or technical requirements',
      'Output that must fit in a UI element',
      'Multilingual or accessibility requirements'
    ],
    notEffectiveFor: [
      'When maximum flexibility is needed',
      'Overly restrictive constraints that prevent good output'
    ],
    commonMistakes: [
      'Constraints so tight the model can\'t respond properly',
      'Not testing if constraints are actually followed',
      'Conflicting constraints',
      'Forgetting to specify format constraints clearly'
    ],
    tips: [
      'Use precise numbers for length constraints',
      'Specify format (JSON, CSV, bullet points, etc.)',
      'Test edge cases to ensure constraints work',
      'Be specific about what counts (words vs. characters)'
    ],
    examples: [
      {
        id: '13-1',
        title: 'Tweet Generation',
        description: 'Generating a tweet within strict character and format constraints',
        prompt: 'Write a tweet (max 280 characters) promoting our new product. Include a call-to-action and one emoji.',
        expectedOutput: 'A tweet that is exactly within constraints, includes emoji and CTA.',
        explanation: 'Specific constraints ensure the output is immediately usable as a tweet.'
      },
      {
        id: '13-2',
        title: 'JSON Output',
        description: 'Constraining output to a specific JSON structure',
        prompt: 'Extract the following information into JSON format: {"name": "", "email": "", "phone": ""}. Only provide the JSON, no other text.',
        expectedOutput: '{"name": "John Doe", "email": "john@example.com", "phone": "555-1234"}',
        explanation: 'Format constraints ensure the output can be parsed by downstream systems.'
      }
    ],
    relatedTechniques: ['instruction-fine-tuning', 'template-prompting']
  },
  {
    id: '14',
    slug: 'conditional-logic',
    title: 'Conditional Logic Prompting',
    category: 'optimization',
    difficulty: 'intermediate',
    description: 'Using if-then structures and conditional statements to guide the model through different reasoning paths based on conditions.',
    whyItWorks: 'Conditional logic mirrors how humans make decisions—checking conditions and taking appropriate actions. This structure helps the model understand complex decision-making.',
    whenToUse: [
      'Decision trees and if-then workflows',
      'Diagnostic or troubleshooting tasks',
      'Complex rules that depend on conditions',
      'Tasks with multiple valid paths depending on inputs',
      'Formal logic and constraint satisfaction'
    ],
    notEffectiveFor: [
      'Simple linear tasks',
      'Tasks with unclear or ambiguous conditions'
    ],
    commonMistakes: [
      'Conditions that are vague or overlapping',
      'Too many conditions (becomes too complex)',
      'Not handling edge cases or missing conditions',
      'Unclear consequences of each condition'
    ],
    tips: [
      'Make conditions mutually exclusive when possible',
      'Order conditions from most specific to most general',
      'Include an "else" clause for edge cases',
      'Test with inputs that trigger each condition'
    ],
    examples: [
      {
        id: '14-1',
        title: 'Customer Support Routing',
        description: 'Using conditions to route customer issues correctly',
        prompt: `If customer issue is about billing → escalate to billing department.
If customer is angry or upset → offer immediate callback.
If customer issue is technical → provide troubleshooting steps.
If none of above → collect info and create ticket.

Customer says: "I was charged twice for my subscription!"`,
        expectedOutput: 'Escalate to billing department due to billing issue.',
        explanation: 'Conditional routing ensures the issue reaches the right department.'
      }
    ],
    relatedTechniques: ['chain-of-thought', 'tree-of-thought']
  },
  {
    id: '15',
    slug: 'metacognitive-prompting',
    title: 'Metacognitive Prompting',
    category: 'advanced',
    difficulty: 'advanced',
    description: 'Asking the model to reflect on its own reasoning, evaluate confidence levels, and acknowledge limitations. Gets meta-level thinking about the response.',
    whyItWorks: 'By explicitly asking the model to evaluate its own reasoning, you get better insights into answer quality. Models often catch their own mistakes when asked to reflect.',
    whenToUse: [
      'Critical decisions where confidence matters',
      'Avoiding overconfident wrong answers',
      'Understanding reasoning quality',
      'Finding gaps in the model\'s knowledge',
      'Complex problems requiring self-evaluation'
    ],
    notEffectiveFor: [
      'Simple factual questions',
      'Speed-critical applications'
    ],
    commonMistakes: [
      'Not using the confidence or limitation information',
      'Trusting meta-evaluation too much',
      'Asking for reflection on simple questions',
      'Not following up on identified limitations'
    ],
    tips: [
      'Ask "how confident are you?" and "what could be wrong?"',
      'Use confidence levels to make decisions',
      'Ask for alternative perspectives if confidence is low',
      'Document acknowledged limitations'
    ],
    examples: [
      {
        id: '15-1',
        title: 'Research Quality Assessment',
        description: 'Asking the model to evaluate its own research response',
        prompt: 'Answer this question: How is photosynthesis performed? Then evaluate: How confident are you in this answer (0-100%)? What are potential gaps or errors?',
        expectedOutput: 'Explanation of photosynthesis + confidence rating + acknowledged limitations.',
        explanation: 'Meta-evaluation helps you understand answer quality and when to seek additional sources.'
      }
    ],
    relatedTechniques: ['chain-of-thought']
  },
  {
    id: '16',
    slug: 'summarization',
    title: 'Summarization Prompts',
    category: 'domain-specific',
    difficulty: 'beginner',
    description: 'Techniques for effectively summarizing content while preserving key information and maintaining the appropriate level of detail.',
    whyItWorks: 'Asking the model to summarize helps distill large amounts of information into digestible chunks. Models are trained on many summaries, so they understand what information is important.',
    whenToUse: [
      'Condensing long documents or articles',
      'Creating executive summaries',
      'Extracting key points from meetings',
      'Creating study notes',
      'Generating product descriptions from specifications'
    ],
    notEffectiveFor: [
      'When all details are critical',
      'When nuance is lost in summarization'
    ],
    commonMistakes: [
      'Summarizing too aggressively (losing information)',
      'Not specifying the target audience for the summary',
      'Including subjective opinions in summaries',
      'Not checking summary for accuracy'
    ],
    tips: [
      'Specify the summary length (character, word, or line count)',
      'Identify the key takeaways before summarizing',
      'Ask for summaries in different styles (bullets, paragraph, etc.)',
      'Specify target audience (executive, technical, general)'
    ],
    examples: [
      {
        id: '16-1',
        title: 'Executive Summary',
        description: 'Summarizing a report for busy executives',
        prompt: 'Summarize this quarterly report in 150 words for the executive team, focusing on key metrics and decisions.',
        expectedOutput: 'A concise summary highlighting business outcomes and major decisions.',
        explanation: 'Short, focused summary meets executive needs without overwhelming detail.'
      },
      {
        id: '16-2',
        title: 'Bullet Point Summary',
        description: 'Summarizing in easy-to-scan format',
        prompt: 'Create a bullet-point summary of this article (5-7 key points)',
        expectedOutput: 'Bullet points covering the main ideas and takeaways.',
        explanation: 'Bullet format makes information scannable and memorable.'
      }
    ],
    relatedTechniques: ['constrained-generation']
  },
  {
    id: '17',
    slug: 'translation-localization',
    title: 'Translation & Localization',
    category: 'domain-specific',
    difficulty: 'beginner',
    description: 'Techniques for translating content between languages while preserving meaning, tone, and cultural context.',
    whyItWorks: 'Modern language models are trained on multilingual data and understand both linguistic translation and cultural adaptation. They can produce natural translations rather than word-for-word conversions.',
    whenToUse: [
      'Translating content between languages',
      'Cultural adaptation of content for different markets',
      'Maintaining tone across languages',
      'Quick translations for internal use',
      'Localization of terminology and references'
    ],
    notEffectiveFor: [
      'Critical business or legal documents (use professionals)',
      'Highly specialized or technical domains',
      'When cultural sensitivity is critical'
    ],
    commonMistakes: [
      'Literal translation missing idioms and cultural nuance',
      'Not specifying target audience or formality',
      'Forgetting context about cultural differences',
      'Not proofreading translations',
      'Using translations for critical business documents'
    ],
    tips: [
      'Specify target language, region, and formality level',
      'Ask for cultural adaptation if needed',
      'Provide context about the original audience',
      'Mention if idioms or wordplay should be preserved',
      'Always have a native speaker review if critical'
    ],
    examples: [
      {
        id: '17-1',
        title: 'Business Document Translation',
        description: 'Translating a marketing message for Spanish-speaking market',
        prompt: 'Translate this marketing message to Spanish (for Spain, formal tone): "We\'re excited to announce our new product!"',
        expectedOutput: 'Natural Spanish translation maintaining the excitement and formality level.',
        explanation: 'Regional and formality specifications ensure appropriate localization.'
      }
    ],
    relatedTechniques: ['constrained-generation', 'instruction-fine-tuning']
  },
  {
    id: '18',
    slug: 'code-generation',
    title: 'Code Generation',
    category: 'domain-specific',
    difficulty: 'intermediate',
    description: 'Prompting techniques specifically for generating, debugging, and explaining code across various programming languages.',
    whyItWorks: 'Modern language models are trained on vast amounts of code and understand programming concepts, algorithms, and patterns. They can generate syntactically correct code and explain their reasoning.',
    whenToUse: [
      'Generating boilerplate code',
      'Writing specific functions or algorithms',
      'Converting code between languages',
      'Debugging and explaining errors',
      'Code review and optimization suggestions',
      'Writing tests and documentation'
    ],
    notEffectiveFor: [
      'Complex system design (needs human architect)',
      'Security-critical code (always review)',
      'Performance-critical code (needs optimization review)',
      'Code in niche or rarely-used languages'
    ],
    commonMistakes: [
      'Not specifying the programming language',
      'Forgetting to include relevant context or imports',
      'Not testing generated code',
      'Using generated code without review in production',
      'Expecting perfect code on first try'
    ],
    tips: [
      'Specify language, version, and framework',
      'Ask for code with comments explaining logic',
      'Request error handling and edge cases',
      'Ask for test cases along with the code',
      'Always review and test generated code'
    ],
    examples: [
      {
        id: '18-1',
        title: 'Function Generation',
        description: 'Generating a specific function with requirements',
        prompt: 'Write a JavaScript function that calculates the factorial of a number. Include error handling for negative numbers. Add comments explaining the logic.',
        expectedOutput: 'Complete, well-commented function with error handling.',
        explanation: 'Specific requirements result in usable, production-ready code.'
      },
      {
        id: '18-2',
        title: 'Code Debugging',
        description: 'Getting help debugging code',
        prompt: 'This Python code is returning the wrong results. [CODE]. What\'s the bug and how do I fix it?',
        expectedOutput: 'Explanation of the bug and the corrected code.',
        explanation: 'Models can often spot bugs that humans miss, especially off-by-one errors.'
      }
    ],
    relatedTechniques: ['chain-of-thought', 'instruction-fine-tuning']
  },
  {
    id: '19',
    slug: 'creative-writing',
    title: 'Creative Writing',
    category: 'domain-specific',
    difficulty: 'intermediate',
    description: 'Techniques for generating creative content like stories, poetry, character development, and world-building.',
    whyItWorks: 'Language models learn patterns from literature, storytelling, and creative writing in their training data. They understand narrative structure, character development, and stylistic variations.',
    whenToUse: [
      'Writing short stories or flash fiction',
      'Character development and backstories',
      'Poetry and creative verse',
      'World-building for fantasy/sci-fi',
      'Dialogue writing for scripts',
      'Brainstorming creative ideas'
    ],
    notEffectiveFor: [
      'Deeply personal or autobiographical writing',
      'Commercially valuable original IP (uncertain ownership)',
      'When author\'s unique voice is essential'
    ],
    commonMistakes: [
      'Providing vague prompts without enough detail',
      'Not specifying tone, style, or genre clearly',
      'Expecting first draft to be publication-ready',
      'Not guiding the model toward your vision',
      'Not iterating and refining'
    ],
    tips: [
      'Provide detailed setting and character descriptions',
      'Specify genre, tone, and intended audience',
      'Ask for specific sections first (dialogue, descriptions)',
      'Use examples of writing you like',
      'Iterate and refine iteratively for better results'
    ],
    examples: [
      {
        id: '19-1',
        title: 'Character Development',
        description: 'Creating a detailed character backstory',
        prompt: 'Create a detailed backstory for a character named "Alex" who is a reformed pirate turned merchant sailor. Include their motivation for change and a key event from their past.',
        expectedOutput: 'Rich character backstory with personality, motivations, and defining events.',
        explanation: 'Detailed prompts with context result in rich, usable character backgrounds.'
      },
      {
        id: '19-2',
        title: 'Short Story',
        description: 'Writing a short story with specific parameters',
        prompt: 'Write a 500-word sci-fi short story about a robot learning to feel emotions. Include at least one moment of unexpected tenderness.',
        expectedOutput: 'A complete short story with beginning, middle, and end.',
        explanation: 'Specific constraints and themes guide the creative output.'
      }
    ],
    relatedTechniques: ['role-playing', 'constrained-generation']
  },
  {
    id: '20',
    slug: 'analysis-research',
    title: 'Analysis & Research Prompts',
    category: 'domain-specific',
    difficulty: 'intermediate',
    description: 'Techniques for conducting deep analysis, research, and investigation using prompts to guide thorough exploration of topics.',
    whyItWorks: 'Models can synthesize information from their training and provide comprehensive analysis. When prompted to explore multiple angles and perspectives, they can provide nuanced research.',
    whenToUse: [
      'Market analysis and competitive research',
      'Deep-dive topic exploration',
      'Problem analysis with multiple dimensions',
      'Trend analysis and prediction',
      'Academic research and literature synthesis',
      'Pros/cons analysis and trade-offs'
    ],
    notEffectiveFor: [
      'Current events (training data cutoff)',
      'Niche specialized research',
      'Original research requiring data collection'
    ],
    commonMistakes: [
      'Not asking for multiple perspectives',
      'Forgetting to ask for sources or limitations',
      'Assuming conclusions are up-to-date',
      'Not asking for evidence or examples',
      'Over-relying on analysis without verification'
    ],
    tips: [
      'Ask for analysis from multiple perspectives',
      'Request evidence and examples for claims',
      'Ask for limitations and gaps in analysis',
      'Structure analysis with clear frameworks',
      'Verify findings with external sources'
    ],
    examples: [
      {
        id: '20-1',
        title: 'Competitive Analysis',
        description: 'Analyzing competitive landscape',
        prompt: 'Analyze the competitive landscape for project management tools. Include: market leaders, key differentiators, target audiences, pricing strategies, and gaps in the market.',
        expectedOutput: 'Comprehensive competitive analysis with multiple dimensions covered.',
        explanation: 'Structured request results in thorough, multi-faceted analysis.'
      }
    ],
    relatedTechniques: ['rag-retrieval-augmented-generation', 'chain-of-thought']
  },
  {
    id: '21',
    slug: 'question-answering',
    title: 'Question Answering Optimization',
    category: 'domain-specific',
    difficulty: 'beginner',
    description: 'Techniques for formulating questions to get accurate, relevant answers and optimizing questions for better results.',
    whyItWorks: 'Clear, well-formed questions help models understand what you\'re asking for. Providing context helps the model give relevant answers. Different question structures get different result types.',
    whenToUse: [
      'Factual information retrieval',
      'Learning new topics',
      'Getting explanations',
      'Research and investigation',
      'Homework and study help'
    ],
    notEffectiveFor: [
      'Opinion-based questions without guidance',
      'Highly current information'
    ],
    commonMistakes: [
      'Asking too broad questions ("Tell me about X")',
      'Not providing context for specialized questions',
      'Asking multiple questions in one prompt',
      'Not specifying the format you want answers in',
      'Asking vague yes/no questions'
    ],
    tips: [
      'Be specific and ask one question at a time',
      'Provide context about your knowledge level',
      'Specify the format (bullet points, paragraph, etc.)',
      'Ask follow-up questions to deepen understanding',
      'Rephrase if the answer isn\'t what you expected'
    ],
    examples: [
      {
        id: '21-1',
        title: 'Explanation Question',
        description: 'Getting a clear explanation of a concept',
        prompt: 'Explain how blockchain works in a way a high school student could understand, using an analogy.',
        expectedOutput: 'Clear explanation with a helpful analogy.',
        explanation: 'Specifying audience and format (analogy) results in better explanations.'
      }
    ],
    relatedTechniques: ['instruction-fine-tuning']
  },
  {
    id: '22',
    slug: 'classification-tagging',
    title: 'Classification & Tagging',
    category: 'domain-specific',
    difficulty: 'beginner',
    description: 'Using prompts to categorize, classify, or tag information according to defined categories or criteria.',
    whyItWorks: 'Models can learn classification patterns from examples and apply them consistently. This is useful for organizing information and data processing.',
    whenToUse: [
      'Categorizing customer feedback',
      'Content tagging and organization',
      'Sentiment analysis',
      'Document classification',
      'Data organization and labeling',
      'Spam detection and filtering'
    ],
    notEffectiveFor: [
      'Classifications requiring domain expertise',
      'Edge cases with unclear categorization'
    ],
    commonMistakes: [
      'Categories that are too vague or overlapping',
      'Not providing clear definitions for each category',
      'Using examples that don\'t cover diversity of inputs',
      'Expecting 100% accuracy on ambiguous cases',
      'Not validating classification results'
    ],
    tips: [
      'Define categories clearly with examples',
      'Use few-shot prompting with examples',
      'Make categories mutually exclusive when possible',
      'Include an "other" or "unclear" category',
      'Test classification on edge cases'
    ],
    examples: [
      {
        id: '22-1',
        title: 'Customer Feedback Tagging',
        description: 'Classifying customer feedback by category',
        prompt: `Classify this feedback into one category: Bug, Feature Request, Complaint, or Compliment.

Feedback: "The app crashes when I try to upload large files."
Category:`,
        expectedOutput: 'Bug',
        explanation: 'Clear categories and examples make classification straightforward.'
      },
      {
        id: '22-2',
        title: 'Multi-Label Tagging',
        description: 'Assigning multiple relevant tags to content',
        prompt: 'Tag this article with relevant topics from: Python, Web Development, Machine Learning, Database Design, Performance. Article: [CONTENT]',
        expectedOutput: 'Multiple relevant tags from the provided list.',
        explanation: 'Pre-defined tags ensure consistent, useful categorization.'
      }
    ],
    relatedTechniques: ['few-shot-prompting']
  },
  {
    id: '23',
    slug: 'negative-prompting',
    title: 'Negative Prompting',
    category: 'optimization',
    difficulty: 'beginner',
    description: 'Specifying what you do NOT want the model to do or include. Often more effective than only describing what you want.',
    whyItWorks: 'Models learn patterns for both desired and undesired outputs. Explicitly mentioning what to avoid helps filter out unwanted patterns and improves output quality.',
    whenToUse: [
      'Avoiding common mistakes',
      'Excluding irrelevant information',
      'Preventing certain tones or styles',
      'Removing undesired patterns from output',
      'Safety and content guidelines'
    ],
    notEffectiveFor: [
      'When positive framing is clearer',
      'Very broad negations'
    ],
    commonMistakes: [
      'Excessive negations making prompt confusing',
      'Negating things the model wouldn\'t do anyway',
      'Not balancing negations with positive guidance',
      'Vague negations ("don\'t be bad")'
    ],
    tips: [
      'Use negations to exclude specific undesired patterns',
      'Combine with positive instructions for clarity',
      'Be specific about what to exclude',
      'Focus on 2-3 key things to avoid'
    ],
    examples: [
      {
        id: '23-1',
        title: 'Content Guidelines',
        description: 'Excluding unwanted content types',
        prompt: 'Write a product description for our new coffee maker. Do not: use superlatives like "best," make health claims, or use technical jargon.',
        expectedOutput: 'Clear, professional description without forbidden elements.',
        explanation: 'Negative prompting prevents common mistakes and ensures appropriate content.'
      }
    ],
    relatedTechniques: ['instruction-fine-tuning']
  },
  {
    id: '24',
    slug: 'priming',
    title: 'Priming',
    category: 'optimization',
    difficulty: 'beginner',
    description: 'Setting up context and expectations before making your main request. Getting the model "in the right mindset" for your task.',
    whyItWorks: 'By providing context or examples first, you activate relevant patterns in the model\'s memory. This "primes" it to respond in specific ways to your main request.',
    whenToUse: [
      'Before requesting output in a specific style',
      'Setting expected expertise level',
      'Establishing tone or personality',
      'Activating domain-specific knowledge',
      'Creating context for complex tasks'
    ],
    notEffectiveFor: [
      'Simple, straightforward requests',
      'When priming adds unnecessary length'
    ],
    commonMistakes: [
      'Priming that contradicts the actual request',
      'Over-complicating simple tasks with too much priming',
      'Priming that doesn\'t match the main task',
      'Forgetting to transition clearly from priming to request'
    ],
    tips: [
      'Keep priming focused and relevant',
      'Make clear transition from priming to main request',
      'Use examples as priming',
      'Prime with context the model needs to understand'
    ],
    examples: [
      {
        id: '24-1',
        title: 'Expert Perspective Priming',
        description: 'Priming the model to respond as an expert',
        prompt: 'You are a world-class data scientist with 20 years of experience at leading tech companies. You\'ve published research papers and spoken at major conferences. Given this context, what are the biggest mistakes beginners make when learning machine learning?',
        expectedOutput: 'Expert-level insights drawing on deep experience.',
        explanation: 'Priming establishes the expertise level, resulting in more sophisticated response.'
      }
    ],
    relatedTechniques: ['role-playing']
  },
  {
    id: '25',
    slug: 'delimiter-usage',
    title: 'Delimiter Usage',
    category: 'optimization',
    difficulty: 'beginner',
    description: 'Using clear markers (like quotation marks, dashes, or tags) to separate different parts of your prompt and clarify what is instruction vs. content.',
    whyItWorks: 'Delimiters help the model distinguish between different types of information. This reduces ambiguity and makes it clearer where instructions end and content begins.',
    whenToUse: [
      'Separating instructions from content',
      'Marking multiple examples',
      'Preventing prompt injection',
      'Clarifying structure in complex prompts',
      'Distinguishing different text sections'
    ],
    notEffectiveFor: [
      'Simple prompts with no ambiguity'
    ],
    commonMistakes: [
      'Using delimiters inconsistently',
      'Choosing delimiters that might appear in content',
      'Over-delimiting simple prompts',
      'Not testing if delimiters solve the problem'
    ],
    tips: [
      'Choose clear delimiters: <>, ---, """, ===, ~~~',
      'Use consistent delimiters throughout',
      'Choose delimiters unlikely to appear in content',
      'Clearly label sections (INSTRUCTION, CONTENT, etc.)'
    ],
    examples: [
      {
        id: '25-1',
        title: 'Content Extraction',
        description: 'Using delimiters to separate content from instructions',
        prompt: `Extract the key points from this text:
---
The economy has been growing steadily. Interest rates remain low. Employment is strong.
---
Output format: Bullet points, one per line.`,
        expectedOutput: '• Economy growing steadily\n• Interest rates low\n• Employment strong',
        explanation: 'Delimiters clearly mark where content starts and ends, improving parsing accuracy.'
      }
    ],
    relatedTechniques: ['instruction-fine-tuning']
  },
  {
    id: '26',
    slug: 'example-ordering',
    title: 'Example Ordering',
    category: 'optimization',
    difficulty: 'beginner',
    description: 'Strategic arrangement of examples in few-shot prompts to improve model performance. Order matters more than you might think.',
    whyItWorks: 'Models tend to weight examples they see later more heavily (recency bias) and learn better from examples ordered from simple to complex. This affects what the model learns to do.',
    whenToUse: [
      'Few-shot prompting with multiple examples',
      'When you want to emphasize certain patterns',
      'Training the model toward better outputs',
      'Highlighting complexity progression',
      'Emphasizing important examples'
    ],
    notEffectiveFor: [
      'Zero-shot prompting (no examples)',
      'Single example scenarios'
    ],
    commonMistakes: [
      'Random example ordering',
      'Putting hardest examples first',
      'Not considering example representativeness',
      'Using too many examples',
      'Not testing different orderings'
    ],
    tips: [
      'Order examples from simple to complex',
      'Put most important examples last (recency)',
      'Start with prototypical examples',
      'Vary examples to show diversity',
      'Test different orderings if results aren\'t good'
    ],
    examples: [
      {
        id: '26-1',
        title: 'Classification with Ordered Examples',
        description: 'Ordering examples from simple to complex classification',
        prompt: `Classify sentiment (Positive/Negative/Neutral):

Example 1 (Simple positive):
"I love this!" → Positive

Example 2 (Simple negative):
"This is terrible." → Negative

Example 3 (Complex):
"It\'s good but not great. Better than alternatives but has some flaws." → Mixed

Now classify: "It works as expected, nothing special."`,
        expectedOutput: 'Neutral (or Mixed, depending on ordering emphasis)',
        explanation: 'Progressing from simple to complex examples helps the model handle nuanced cases.'
      }
    ],
    relatedTechniques: ['few-shot-prompting']
  },
  {
    id: '27',
    slug: 'temperature-parameter-tuning',
    title: 'Temperature & Parameter Tuning',
    category: 'optimization',
    difficulty: 'intermediate',
    description: 'Understanding and adjusting model parameters (temperature, top-p, frequency penalty) to control output randomness and quality.',
    whyItWorks: 'Different parameters control different aspects of model behavior. Temperature controls randomness (low = focused, high = creative). Top-p controls diversity. Frequency penalty reduces repetition.',
    whenToUse: [
      'When you need consistent vs. creative output',
      'Reducing hallucinations and errors',
      'Preventing repetitive responses',
      'Tuning for specific use cases',
      'Improving quality for critical tasks'
    ],
    notEffectiveFor: [
      'Tasks where default parameters work well',
      'When you don\'t have ability to change parameters'
    ],
    commonMistakes: [
      'Using high temperature for factual tasks (increases hallucination)',
      'Using low temperature for creative tasks (lacks variety)',
      'Not understanding parameter interactions',
      'Random parameter tuning without testing',
      'Extreme parameter values'
    ],
    tips: [
      'Temperature 0.3-0.5: Focused, consistent (analysis, code)',
      'Temperature 0.7-0.9: Balanced (general use)',
      'Temperature 1.0+: Creative, varied (brainstorming, creative writing)',
      'Top-p 0.9-1.0: More diversity',
      'Frequency penalty 0.5-1.0: Reduce repetition'
    ],
    examples: [
      {
        id: '27-1',
        title: 'Parameter Selection',
        description: 'Choosing parameters for different tasks',
        prompt: 'Generate creative product names (high temperature) vs. extract information from text (low temperature)',
        expectedOutput: 'Examples showing different output styles based on temperature.',
        explanation: 'Different tasks benefit from different temperature settings.'
      }
    ],
    relatedTechniques: ['instruction-fine-tuning']
  }
];

export const techniquesMap = new Map(techniques.map(t => [t.slug, t]));
export const techniquesById = new Map(techniques.map(t => [t.id, t]));

export const categories = [
  { value: 'core', label: 'Core Techniques' },
  { value: 'specialized', label: 'Specialized Techniques' },
  { value: 'advanced', label: 'Advanced Techniques' },
  { value: 'domain-specific', label: 'Domain-Specific' },
  { value: 'optimization', label: 'Optimization'
  }
];

export const difficulties = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' }
];
