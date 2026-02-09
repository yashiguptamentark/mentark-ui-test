
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing env vars');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function check() {
    console.log('Checking BA Political Science Questions...');

    const qIds = ['BA_POL_Y1_Q1', 'BA_POL_Y2_Q1', 'BA_POL_Y3_Q1'];

    for (const qId of qIds) {
        const { data, error } = await supabase
            .from('questions')
            .select('question_id, text')
            .eq('question_id', qId);

        if (error) {
            console.error(`Error checking ${qId}:`, error.message);
        } else if (data && data.length > 0) {
            console.log(`✅ ${qId} FOUND: ${data[0].text.substring(0, 50)}...`);
        } else {
            console.log(`❌ ${qId} NOT FOUND`);
        }
    }
}

check();
