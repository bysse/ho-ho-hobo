#!/usr/bin/env python3
"""Copy labelled clips into audio/<label>.wav and write audio/manifest.json.

Label clips with the spoken words, e.g. "sju", "kvart över" or "klockan är";
the game joins words with "_" to find a clip. Usage: apply_labels.py labels.json"""
import json, os, re, shutil, sys
root = os.path.dirname(os.path.abspath(__file__))
out = os.path.join(root, "audio"); os.makedirs(out, exist_ok=True)
seen = {}
for c in json.load(open(sys.argv[1])):
    label = c["label"].strip().lower()
    if not label or label == "-":
        continue
    name = re.sub(r"[^a-z0-9åäö_-]+", "_", label).strip("_")
    seen[name] = seen.get(name, 0) + 1
    if seen[name] > 1:
        name += f"_{seen[name]}"
    shutil.copy(os.path.join(root, "clips", c["file"]), os.path.join(out, name + ".wav"))
    print(f"{c['file']} -> audio/{name}.wav")
names = sorted(f[:-4] for f in os.listdir(out) if f.endswith(".wav"))
json.dump(names, open(os.path.join(out, "manifest.json"), "w"), ensure_ascii=False, indent=1)
print(f"wrote audio/manifest.json ({len(names)} clips)")
