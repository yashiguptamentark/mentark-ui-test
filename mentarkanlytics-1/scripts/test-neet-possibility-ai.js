/**
 * Test script for NEET Possibility Layer AI Discovery
 * Tests both first-time and repeater flows
 */

const fs = require('fs');
const path = require('path');

// Load env vars from .env.local if it exists
const envPath = path.join(__dirname, '../.env.local');
if (fs.existsSync(envPath)) {
  const envFile = fs.readFileSync(envPath, 'utf8');
  envFile.split('\n').forEach(line => {
    const match = line.match(/^([^=:#]+)=(.*)$/);
    if (match) {
      const key = match[1].trim();
      const value = match[2].trim().replace(/^["']|["']$/g, '');
      if (!process.env[key]) {
        process.env[key] = value;
      }
    }
  });
}

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

console.log('🧪 Testing NEET Possibility Layer AI Discovery\n');
console.log('='.repeat(60));

// Test context for first-time
const firstTimeContext = {
  preparation_profile: {
    endurance_band: 'stable',
    learning_alignment_band: 'developing',
    pressure_band: 'strained',
    execution_band: 'stable'
  },
  subject_engagement: {
    biology_topics: ['Human Physiology', 'Genetics & Inheritance'],
    chemistry_role: 'supporting',
    physics_role: 'neutral'
  },
  orientation: {
    human_facing_level: 3,
    system_facing_level: 1
  },
  financial_band: 'moderate',
  location_constraint: 'open',
  current_status: 'NEET 12th first-time',
  confidence_score: 0.75
};

// Test context for repeater
const repeaterContext = {
  preparation_profile: {
    endurance_band: 'strained',
    learning_alignment_band: 'developing',
    pressure_band: 'fragile',
    execution_band: 'developing'
  },
  subject_engagement: {
    biology_topics: ['Human Physiology'],
    chemistry_role: 'burden',
    physics_role: 'misaligned'
  },
  orientation: {
    human_facing_level: 2,
    system_facing_level: 2
  },
  financial_band: 'moderate',
  location_constraint: 'open',
  current_status: 'NEET repeater (second attempt)',
  confidence_score: 0.65
};

const categoryIds = [
  'clinical_medicine',
  'allied_health_clinical',
  'biology_research_science',
  'pharma_biotech_industry',
  'public_health_community',
  'flexible_transition_medical'
];

async function testOpenAI(context, categoryId, attemptType) {
  if (!OPENAI_API_KEY) {
    return { success: false, error: 'No OpenAI API key' };
  }

  const categoryNames = {
    clinical_medicine: 'Clinical Medicine Paths (MBBS, BDS, etc.)',
    allied_health_clinical: 'Allied Health & Clinical Support',
    biology_research_science: 'Biology-Driven Science & Research',
    pharma_biotech_industry: 'Pharma, Biotech & Health Industry',
    public_health_community: 'Public Health, Policy & Community Care',
    flexible_transition_medical: 'Flexible / Transition Medical Paths',
  };

  const prompt = `You are helping a NEET student understand real medical and healthcare-related paths. 

CRITICAL RULES:
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Explain what this path typically involves, who usually feels comfortable here, what challenges exist, and how it can evolve over time
- Use neutral, factual, non-promotional language
- Avoid salary promises and outcome certainty
- Focus on explaining patterns, not making predictions

STUDENT CONTEXT:
- Preparation Endurance: ${context.preparation_profile.endurance_band}
- Medical Learning Alignment: ${context.preparation_profile.learning_alignment_band}
- Pressure & Identity Load: ${context.preparation_profile.pressure_band}
- Execution Stability: ${context.preparation_profile.execution_band}
- Biology Engagement: ${context.subject_engagement.biology_topics.join(', ')}
- Chemistry Role: ${context.subject_engagement.chemistry_role}
- Physics Role: ${context.subject_engagement.physics_role}
- Human-facing Orientation: ${context.orientation.human_facing_level > 0 ? 'High' : context.orientation.human_facing_level < 0 ? 'Low' : 'Moderate'}
- System-facing Orientation: ${context.orientation.system_facing_level > 0 ? 'High' : context.orientation.system_facing_level < 0 ? 'Low' : 'Moderate'}
- Current Status: ${context.current_status}
- Confidence in Profile: ${Math.round(context.confidence_score * 100)}%

CATEGORY TO EXPLAIN: ${categoryNames[categoryId]}

Return ONLY valid JSON in this format:
{
  "what_this_path_is": ["bullet point 1", "bullet point 2", "bullet point 3"],
  "who_usually_feels_comfortable": ["bullet point 1", "bullet point 2", "bullet point 3"],
  "what_it_typically_demands": ["bullet point 1", "bullet point 2", "bullet point 3"],
  "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
  "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
}`;

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a Medical Path Cartographer helping NEET students understand healthcare career paths. Return ONLY valid JSON, no markdown, no explanations. Be factual and neutral.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      return { success: false, error: `HTTP ${response.status}: ${response.statusText}` };
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    if (!content) {
      return { success: false, error: 'Empty response' };
    }

    let parsed;
    try {
      parsed = typeof content === 'string' ? JSON.parse(content) : content;
    } catch (e) {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        return { success: false, error: 'Invalid JSON format' };
      }
    }

    // Validate structure
    const requiredFields = [
      'what_this_path_is',
      'who_usually_feels_comfortable',
      'what_it_typically_demands',
      'what_to_be_mindful_of',
      'how_it_can_evolve'
    ];

    for (const field of requiredFields) {
      if (!Array.isArray(parsed[field]) || parsed[field].length === 0) {
        return { success: false, error: `Missing or invalid field: ${field}` };
      }
      if (!parsed[field].every(item => typeof item === 'string' && item.trim().length > 0)) {
        return { success: false, error: `Invalid items in field: ${field}` };
      }
    }

    return { 
      success: true, 
      discovery: parsed,
      model: 'gpt-4o-mini',
      tokens: data.usage?.total_tokens || 0
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function testGemini(context, categoryId, attemptType) {
  if (!GEMINI_API_KEY) {
    return { success: false, error: 'No Gemini API key' };
  }

  const categoryNames = {
    clinical_medicine: 'Clinical Medicine Paths (MBBS, BDS, etc.)',
    allied_health_clinical: 'Allied Health & Clinical Support',
    biology_research_science: 'Biology-Driven Science & Research',
    pharma_biotech_industry: 'Pharma, Biotech & Health Industry',
    public_health_community: 'Public Health, Policy & Community Care',
    flexible_transition_medical: 'Flexible / Transition Medical Paths',
  };

  const prompt = `You are helping a NEET student understand real medical and healthcare-related paths. 

CRITICAL RULES:
- Do NOT recommend, predict outcomes, rank options, or guarantee success
- Explain what this path typically involves, who usually feels comfortable here, what challenges exist, and how it can evolve over time
- Use neutral, factual, non-promotional language
- Avoid salary promises and outcome certainty
- Focus on explaining patterns, not making predictions

STUDENT CONTEXT:
- Preparation Endurance: ${context.preparation_profile.endurance_band}
- Medical Learning Alignment: ${context.preparation_profile.learning_alignment_band}
- Pressure & Identity Load: ${context.preparation_profile.pressure_band}
- Execution Stability: ${context.preparation_profile.execution_band}
- Biology Engagement: ${context.subject_engagement.biology_topics.join(', ')}
- Chemistry Role: ${context.subject_engagement.chemistry_role}
- Physics Role: ${context.subject_engagement.physics_role}
- Human-facing Orientation: ${context.orientation.human_facing_level > 0 ? 'High' : context.orientation.human_facing_level < 0 ? 'Low' : 'Moderate'}
- System-facing Orientation: ${context.orientation.system_facing_level > 0 ? 'High' : context.orientation.system_facing_level < 0 ? 'Low' : 'Moderate'}
- Current Status: ${context.current_status}
- Confidence in Profile: ${Math.round(context.confidence_score * 100)}%

CATEGORY TO EXPLAIN: ${categoryNames[categoryId]}

Return ONLY valid JSON in this format:
{
  "what_this_path_is": ["bullet point 1", "bullet point 2", "bullet point 3"],
  "who_usually_feels_comfortable": ["bullet point 1", "bullet point 2", "bullet point 3"],
  "what_it_typically_demands": ["bullet point 1", "bullet point 2", "bullet point 3"],
  "what_to_be_mindful_of": ["bullet point 1", "bullet point 2", "bullet point 3"],
  "how_it_can_evolve": ["bullet point 1", "bullet point 2", "bullet point 3"]
}`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ 
            parts: [{ text: prompt + '\n\nRemember: Return ONLY valid JSON, no markdown formatting.' }] 
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2000,
            responseMimeType: 'application/json'
          }
        })
      }
    );

    if (!response.ok) {
      return { success: false, error: `HTTP ${response.status}: ${response.statusText}` };
    }

    const data = await response.json();
    const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!content) {
      return { success: false, error: 'Empty response' };
    }

    let parsed;
    try {
      parsed = typeof content === 'string' ? JSON.parse(content) : content;
    } catch (e) {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[0]);
      } else {
        return { success: false, error: 'Invalid JSON format' };
      }
    }

    // Validate structure
    const requiredFields = [
      'what_this_path_is',
      'who_usually_feels_comfortable',
      'what_it_typically_demands',
      'what_to_be_mindful_of',
      'how_it_can_evolve'
    ];

    for (const field of requiredFields) {
      if (!Array.isArray(parsed[field]) || parsed[field].length === 0) {
        return { success: false, error: `Missing or invalid field: ${field}` };
      }
      if (!parsed[field].every(item => typeof item === 'string' && item.trim().length > 0)) {
        return { success: false, error: `Invalid items in field: ${field}` };
      }
    }

    return { 
      success: true, 
      discovery: parsed,
      model: 'gemini-1.5-flash'
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

async function testCategory(context, categoryId, attemptType) {
  console.log(`\n📋 Testing: ${categoryId} (${attemptType})`);
  console.log('-'.repeat(60));

  // Test OpenAI
  console.log(`  🔵 Testing OpenAI...`);
  const openaiResult = await testOpenAI(context, categoryId, attemptType);
  if (openaiResult.success) {
    console.log(`  ✅ OpenAI: SUCCESS (${openaiResult.model}, ${openaiResult.tokens} tokens)`);
    console.log(`     - Sections generated: ${Object.keys(openaiResult.discovery).length}`);
    console.log(`     - Items per section: ${Object.values(openaiResult.discovery).map(arr => arr.length).join(', ')}`);
    return { provider: 'OpenAI', ...openaiResult };
  } else {
    console.log(`  ❌ OpenAI: FAILED - ${openaiResult.error}`);
  }

  // Test Gemini fallback
  console.log(`  🟢 Testing Gemini (fallback)...`);
  const geminiResult = await testGemini(context, categoryId, attemptType);
  if (geminiResult.success) {
    console.log(`  ✅ Gemini: SUCCESS (${geminiResult.model})`);
    console.log(`     - Sections generated: ${Object.keys(geminiResult.discovery).length}`);
    console.log(`     - Items per section: ${Object.values(geminiResult.discovery).map(arr => arr.length).join(', ')}`);
    return { provider: 'Gemini', ...geminiResult };
  } else {
    console.log(`  ❌ Gemini: FAILED - ${geminiResult.error}`);
  }

  return { success: false, error: 'Both providers failed' };
}

async function runTests() {
  console.log('\n🔍 Checking API Keys...');
  console.log(`  OpenAI: ${OPENAI_API_KEY ? '✅ Found' : '❌ Missing'}`);
  console.log(`  Gemini: ${GEMINI_API_KEY ? '✅ Found' : '❌ Missing'}`);

  if (!OPENAI_API_KEY && !GEMINI_API_KEY) {
    console.log('\n❌ ERROR: No API keys found!');
    console.log('Please set OPENAI_API_KEY and/or GEMINI_API_KEY in .env.local');
    process.exit(1);
  }

  const results = {
    firstTime: {},
    repeater: {}
  };

  // Test FIRST-TIME flow
  console.log('\n' + '='.repeat(60));
  console.log('🧑‍🎓 TESTING FIRST-TIME FLOW');
  console.log('='.repeat(60));

  for (const categoryId of categoryIds.slice(0, 2)) { // Test 2 categories for speed
    const result = await testCategory(firstTimeContext, categoryId, 'first_time');
    results.firstTime[categoryId] = result;
    
    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // Test REPEATER flow
  console.log('\n' + '='.repeat(60));
  console.log('🔄 TESTING REPEATER FLOW');
  console.log('='.repeat(60));

  for (const categoryId of categoryIds.slice(0, 2)) { // Test 2 categories for speed
    const result = await testCategory(repeaterContext, categoryId, 'repeater');
    results.repeater[categoryId] = result;
    
    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('📊 TEST SUMMARY');
  console.log('='.repeat(60));

  const firstTimeSuccess = Object.values(results.firstTime).filter(r => r.success).length;
  const repeaterSuccess = Object.values(results.repeater).filter(r => r.success).length;

  console.log(`\n✅ First-Time Flow: ${firstTimeSuccess}/${Object.keys(results.firstTime).length} categories successful`);
  console.log(`✅ Repeater Flow: ${repeaterSuccess}/${Object.keys(results.repeater).length} categories successful`);

  if (firstTimeSuccess > 0 && repeaterSuccess > 0) {
    console.log('\n🎉 SUCCESS: AI Discovery Layer is working for both flows!');
    console.log('\nYou can now test the full flow:');
    console.log('  1. Go to /neet/possibility');
    console.log('  2. Select attempt type (first-time or repeater)');
    console.log('  3. Fill user info');
    console.log('  4. Complete questions');
    console.log('  5. On results page, expand a category to see AI-generated content');
  } else {
    console.log('\n⚠️  Some tests failed. Check API keys and network connection.');
  }

  console.log('\n');
}

runTests().catch(error => {
  console.error('\n❌ Test failed:', error);
  process.exit(1);
});

