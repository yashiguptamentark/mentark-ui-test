"""Apply BSc Physics Y3 options in batches."""
import re
import sys

def split_options_file(file_path, chunk_size=50):
    """Split options file into chunks."""
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Split by double newlines (each option block)
    blocks = [b.strip() for b in content.split('\n\n') if b.strip()]
    
    chunks = []
    for i in range(0, len(blocks), chunk_size):
        chunk = '\n\n'.join(blocks[i:i+chunk_size])
        chunks.append(chunk)
    
    return chunks

if __name__ == '__main__':
    file_path = 'chunks/bsc_physics/y3/options.sql'
    chunks = split_options_file(file_path, chunk_size=50)
    print(f"Total chunks: {len(chunks)}")
    for i, chunk in enumerate(chunks):
        print(f"\n--- Chunk {i+1} ({len(chunk.split('INSERT INTO'))-1} options) ---")
        print(chunk[:500] + "..." if len(chunk) > 500 else chunk)


