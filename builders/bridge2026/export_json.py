"""bridge_data.py의 모든 데이터를 JSON 파일로 저장"""
import sys
import json
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bridge_data as bd

out = {
    'PROJECT': bd.PROJECT,
    'WHY_NOW': bd.WHY_NOW,
    'VISION': bd.VISION,
    'OBJECTIVES': bd.OBJECTIVES,
    'TRACKS': bd.TRACKS,
    'ROADMAP': bd.ROADMAP,
    'COUNTERPARTS': bd.COUNTERPARTS,
    'KR_COUNTERPARTS': bd.KR_COUNTERPARTS,
    'BUDGET_PERSONAL': bd.BUDGET_PERSONAL,
    'BUDGET_ORGANIZATIONAL': bd.BUDGET_ORGANIZATIONAL,
    'RISKS': bd.RISKS,
    'SUCCESS_METRICS': bd.SUCCESS_METRICS,
    'DELIVERABLES': bd.DELIVERABLES,
}

target = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'bridge_data.json')
with open(target, 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, indent=2)
print(f"Saved: {target} ({os.path.getsize(target)/1024:.1f} KB)")
