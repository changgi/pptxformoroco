import sys, json, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import playbook_data as pb

with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'playbook_data.json'), 'w', encoding='utf-8') as f:
    json.dump(pb.PLAYBOOK, f, ensure_ascii=False, indent=2)
print("Saved playbook_data.json")
