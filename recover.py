import json
import os
import ast

transcript_path = r"C:\Users\Hp\.gemini\antigravity-ide\brain\f49771c4-690d-44ed-9bd4-b655572cc758\.system_generated\logs\transcript.jsonl"
target_file = r"d:\rohit\proofstack-dev\src\components\ChallengeWorkspace.tsx"

with open(target_file, "r", encoding="utf-8") as f:
    content = f.read().replace('\r\n', '\n')

edits_applied = 0
skipped_edits = 0
found_chunks = 0

def safe_parse(val):
    if isinstance(val, str):
        try:
            return json.loads(val)
        except:
            return val
    return val

try:
    with open(transcript_path, "r", encoding="utf-8") as f:
        for line in f:
            try:
                data = json.loads(line.strip())
                if data.get("type") == "PLANNER_RESPONSE" and "tool_calls" in data:
                    for tc in data["tool_calls"]:
                        if tc["name"] in ("multi_replace_file_content", "replace_file_content"):
                            args = tc.get("args", {})
                            target = safe_parse(args.get("TargetFile", ""))
                            
                            if "ChallengeWorkspace" in str(target):
                                if "react-resizable-panels" in str(args):
                                    skipped_edits += 1
                                    continue
                                
                                if tc["name"] == "multi_replace_file_content":
                                    chunks = safe_parse(args.get("ReplacementChunks", "[]"))
                                    if isinstance(chunks, str):
                                        chunks = safe_parse(chunks) # sometimes double encoded
                                        
                                    if isinstance(chunks, list):
                                        for chunk in chunks:
                                            found_chunks += 1
                                            target_content = str(chunk.get("TargetContent", "")).replace('\r\n', '\n')
                                            rep_content = str(chunk.get("ReplacementContent", "")).replace('\r\n', '\n')
                                            
                                            # If exact match fails, let's just log it
                                            if target_content in content:
                                                content = content.replace(target_content, rep_content, 1)
                                                edits_applied += 1
                                            else:
                                                print("Failed to match chunk:", repr(target_content[:50]))
                                elif tc["name"] == "replace_file_content":
                                    found_chunks += 1
                                    target_content = str(safe_parse(args.get("TargetContent", ""))).replace('\r\n', '\n')
                                    rep_content = str(safe_parse(args.get("ReplacementContent", ""))).replace('\r\n', '\n')
                                    if target_content in content:
                                        content = content.replace(target_content, rep_content, 1)
                                        edits_applied += 1
                                    else:
                                        print("Failed to match chunk:", repr(target_content[:50]))
            except Exception as e:
                pass

    print(f"Found {found_chunks} total chunks.")
    print(f"Successfully applied {edits_applied} historical edits.")
    print(f"Skipped {skipped_edits} broken edits.")
    
    with open(target_file, "w", encoding="utf-8", newline='\n') as f:
        f.write(content)

except Exception as e:
    print("Error:", e)
