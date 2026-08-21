import json
import re

transcript_path = r"C:\Users\Hp\.gemini\antigravity-ide\brain\f49771c4-690d-44ed-9bd4-b655572cc758\.system_generated\logs\transcript.jsonl"

lines_dict = {}

try:
    with open(transcript_path, "r", encoding="utf-8") as f:
        for line in f:
            try:
                data = json.loads(line.strip())
                if data.get("type") == "VIEW_FILE" or "output" in data.get("content", ""):
                    # Sometime it's in content
                    pass
                # The actual tool response is typically in type="TOOL_RESPONSE" or type="GREP_SEARCH" etc
                # We can just run a regex over the entire file to find line patterns: "123: some code"
                content = data.get("content", "")
                if isinstance(content, str) and "ChallengeWorkspace.tsx" in content:
                    for l in content.split('\n'):
                        match = re.match(r"^(\d+):\s(.*)", l)
                        if match:
                            num = int(match.group(1))
                            lines_dict[num] = match.group(2)
            except Exception as e:
                pass

    print(f"Recovered {len(lines_dict)} unique lines.")
    if lines_dict:
        print(f"Min line: {min(lines_dict.keys())}, Max line: {max(lines_dict.keys())}")
        
    # See if there are gaps
    missing = []
    if lines_dict:
        for i in range(1, max(lines_dict.keys()) + 1):
            if i not in lines_dict:
                missing.append(i)
    if missing:
        print(f"Missing lines: {missing[:20]} ... ({len(missing)} total)")
        
except Exception as e:
    print("Error:", e)
