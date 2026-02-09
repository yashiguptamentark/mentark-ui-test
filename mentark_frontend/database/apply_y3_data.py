"""Apply BSc Physics Y3 options and mappings from original migration files."""
import re

def extract_and_convert_options(content):
    """Extract options from legacy format and convert to canonical."""
    # Pattern: INSERT INTO question_options (option_id, question_id, option_text, option_order) VALUES (...)
    pattern = re.compile(
        r"INSERT INTO question_options\s*\(option_id,\s*question_id,\s*option_text,\s*option_order\)\s*VALUES\s*((?:\([^)]+\)(?:,\s*)?)+)",
        re.MULTILINE | re.DOTALL
    )
    
    value_pattern = re.compile(
        r"\(\s*'([^']*)'\s*,\s*'([^']*)'\s*,\s*'((?:[^']|'')*)'\s*,\s*(\d+)\s*\)"
    )
    
    converted = []
    for match in pattern.finditer(content):
        values_block = match.group(1)
        for val_match in value_pattern.finditer(values_block):
            option_id = val_match.group(1)
            question_id = val_match.group(2)
            text = val_match.group(3)
            display_order = int(val_match.group(4))
            label = chr(64 + display_order)  # 1->A, 2->B, etc.
            
            converted.append(
                f"('{option_id}', '{question_id}', '{label}', '{text}', {display_order})"
            )
    
    return converted

def extract_and_convert_mappings(content):
    """Extract mappings from legacy format and convert to canonical."""
    # Pattern: INSERT INTO question_signal_mappings (question_id, option_id, signal_id, signal_strength) VALUES
    pattern = re.compile(
        r"\(\s*'[^']+'\s*,\s*'([^']+)'\s*,\s*'([^']+)'\s*,\s*([\d.]+)\s*\)"
    )
    
    converted = []
    for match in pattern.finditer(content):
        option_id = match.group(1)
        signal_name = match.group(2)
        signal_strength = float(match.group(3))
        
        delta = 1 if signal_strength >= 0.5 else -1
        weight = signal_strength
        
        converted.append(
            f"INSERT INTO option_signal_map (option_id, signal_id, delta, weight, version)\n"
            f"SELECT '{option_id}', id, {delta}, {weight}, 1 FROM signal_definitions WHERE signal_name = '{signal_name}' AND domain = 'academic'\n"
            f"ON CONFLICT (option_id, signal_id, version) DO NOTHING;"
        )
    
    return converted

# Read original files
with open('migrations/064_insert_bsc_physics_y3_questions.sql', 'r', encoding='utf-8') as f:
    questions_content = f.read()

with open('migrations/066_insert_bsc_physics_y3_signal_mappings.sql', 'r', encoding='utf-8') as f:
    mappings_content = f.read()

# Convert
options = extract_and_convert_options(questions_content)
mappings = extract_and_convert_mappings(mappings_content)

print(f"Converted {len(options)} options")
print(f"Converted {len(mappings)} mappings")

# Write options in batches
chunk_size = 50
for i in range(0, len(options), chunk_size):
    chunk = options[i:i+chunk_size]
    sql = "INSERT INTO question_options (option_id, question_id, label, text, display_order) VALUES\n" + ",\n".join(chunk) + "\nON CONFLICT (option_id) DO NOTHING;"
    
    with open(f'chunks/bsc_physics/y3/options_batch_{i//chunk_size + 1}.sql', 'w', encoding='utf-8') as f:
        f.write(sql)

# Write mappings in batches  
chunk_size = 50
for i in range(0, len(mappings), chunk_size):
    chunk = mappings[i:i+chunk_size]
    sql = "\n\n".join(chunk)
    
    with open(f'chunks/bsc_physics/y3/mappings_batch_{i//chunk_size + 1}.sql', 'w', encoding='utf-8') as f:
        f.write(sql)

print(f"\nCreated option batches: {(len(options) + chunk_size - 1) // chunk_size}")
print(f"Created mapping batches: {(len(mappings) + chunk_size - 1) // chunk_size}")


