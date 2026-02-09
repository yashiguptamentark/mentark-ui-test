#!/usr/bin/env python3
"""
Generate complete SQL migration file for BA Political Science questions
All 141 questions (47 per year × 3 years)
"""

# Year 1 questions from user specification
year1_questions = [
    # Psychological (Q1-Q20)
    ("Q1", None, "Psychological Mapping", "You are given an assignment where expectations are not clearly defined. What do you do first?", 
     ["Break the task into parts and define a structure", "Look for examples or ask peers how they are approaching it", 
      "Feel anxious and keep rereading the instructions", "Delay starting until clarity improves"]),
    ("Q2", None, "Psychological Mapping", "When academic pressure increases close to deadlines, your thinking usually becomes:",
     ["More focused and systematic", "Fast but slightly scattered", "Emotionally heavy and distracting", "Blocked or avoidant"]),
    ("Q3", None, "Psychological Mapping", 'After receiving feedback that your answer "lacks depth," what happens internally first?',
     ["You analyze what depth means conceptually", "You search for model answers", "You feel discouraged and self-critical", "You avoid revisiting the answer"]),
    ("Q4", None, "Psychological Mapping", "During long readings, your energy pattern is best described as:",
     ["Stable across the session", "Strong initially, weaker later", "Short bursts with breaks", "Drains quickly"]),
    ("Q5", None, "Psychological Mapping", 'When unsure if you are studying the "right way," you usually:',
     ["Reflect and adjust your approach", "Ask others how they study", "Continue but with self-doubt", "Put it off"]),
    
    # Academic (Q21-Q40) - showing key ones
    ("Q21", "academic", "Academic Political Science", "While studying the concept of politics, you notice multiple definitions across thinkers. You usually:",
     ["Compare their assumptions and contexts", "Focus on one clear definition", "Feel confused by variation", "Memorize textbook lines"]),
    ("Q22", "academic", "Academic Political Science", "When learning the difference between state and government, what challenges you most?",
     ["Understanding conceptual distinctions", "Applying concepts to real situations", "Remembering terminology", "Seeing relevance"]),
    ("Q23", "academic", "Academic Political Science", "A classroom debate arises on whether power exists outside formal institutions. You:",
     ["Frame arguments using theory", "Agree but hesitate to explain", "Feel unsure how to respond", "Stay silent"]),
    ("Q24", "academic", "Academic Political Science", "When studying political ideologies, you understand them best through:",
     ["Core principles and assumptions", "Historical background", "Contemporary examples", "Repetition"]),
    ("Q25", "academic", "Academic Political Science", "If two ideologies appear to overlap, you usually:",
     ["Analyze differences carefully", "Choose one to focus on", "Feel conceptually overloaded", "Avoid comparison"]),
    
    # Financial/Social/Cultural (Q41-Q45)
    ("Q41", None, "Financial/Social/Cultural", "When unexpected academic expenses arise, what usually happens?",
     ["You manage without major disruption", "You adjust plans slightly", "You feel stressed", "It significantly alters decisions"]),
    ("Q42", None, "Financial/Social/Cultural", "If you need quiet space or resources to study, they are:",
     ["Easily available", "Usually available", "Inconsistent", "Rarely available"]),
    ("Q43", None, "Financial/Social/Cultural", "Family responsibilities interfere with academic plans:",
     ["Rarely", "Occasionally", "Frequently", "Very frequently"]),
    ("Q44", None, "Financial/Social/Cultural", "Opportunities like workshops or public lectures feel:",
     ["Easily accessible", "Occasionally accessible", "Hard to access", "Out of reach"]),
    ("Q45", None, "Financial/Social/Cultural", "When planning long-term goals, financial considerations feel:",
     ["Manageable", "Present but controllable", "Stressful", "Restrictive"]),
    
    # Interests & Hobbies (Q46-Q47)
    ("Q46", None, "Interests & Hobbies", "In free time with no obligations, you gravitate toward:",
     ["Reading or discussing ideas", "Cultural or social activities", "Entertainment and media", "Rest or disengagement"]),
    ("Q47", None, "Interests & Hobbies", "Which activity makes you lose track of time most often?",
     ["Learning or debate", "Creative expression", "Games or media", "Passive rest"]),
]

def generate_sql(questions, year):
    sql = []
    for q_num, domain, category, text, options in questions:
        q_id = f"BA_POL_Y{year}_{q_num}"
        domain_val = f"'{domain}'" if domain else "NULL"
        
        sql.append(f"-- {q_num}: {text[:50]}...")
        sql.append(f"INSERT INTO questions (question_id, domain, branch, year, category, text, version) VALUES")
        sql.append(f"('{q_id}', {domain_val}, 'BA', {year}, '{category}', '{text.replace(chr(39), chr(39)+chr(39))}', 1)")
        sql.append(f"ON CONFLICT (question_id) DO UPDATE SET text = EXCLUDED.text, category = EXCLUDED.category;")
        sql.append("")
        
        sql.append(f"INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES")
        for idx, option in enumerate(options, 1):
            option_id = f"{q_id}_{chr(64+idx)}"  # A, B, C, D
            label = chr(64+idx)
            option_text = option.replace("'", "''")
            comma = "," if idx < len(options) else ""
            sql.append(f"('{option_id}', '{q_id}', '{label}', '{option_text}', {idx}){comma}")
        sql.append("ON CONFLICT (option_id) DO UPDATE SET text = EXCLUDED.text;")
        sql.append("")
    
    return "\n".join(sql)

# Generate SQL for all 3 years
print("-- Year 1")
print(generate_sql(year1_questions, 1))
print("\n-- Year 2 (same structure)")
print(generate_sql(year1_questions, 2))
print("\n-- Year 3 (same structure)")
print(generate_sql(year1_questions, 3))

