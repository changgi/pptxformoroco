"""모로코 디지털 트랜스포메이션 배경 보고서 → DOCX
- 표지 + 6개 Part + 부록
- Malgun Gothic + US Letter + Navy/Gold/Red
- 페이지 헤더·푸터·페이지번호
"""
import json
import sys
sys.path.insert(0, '/home/claude/morocco')

# JSON으로 데이터 export 먼저
from digital_morocco_data import (
    LAWS, STRATEGY_2030, ANM_2025,
    KOREA_MOROCCO_PARALLELS, KYLE_TRACKS_X0_MAPPING
)
from mmsp_methodology_data import (
    MMSP_GUIDE, MMSP_5_STEPS, KYLE_X_MMSP_MATRIX, MMSP_CONTACTS
)
from dpa_ogp_data import (
    CORRECTIONS, MOROCCO_DIGITAL_KPI_2024, DIGITAL_POLICY_ECOSYSTEM,
    MMSP_FIELD_CONTACTS, ADDITIONAL_SOURCES
)

data = {
    "laws": LAWS,
    "strategy": STRATEGY_2030,
    "anm": ANM_2025,
    "timeline": KOREA_MOROCCO_PARALLELS,
    "tracks": KYLE_TRACKS_X0_MAPPING,
    "mmsp_guide": MMSP_GUIDE,
    "mmsp_steps": MMSP_5_STEPS,
    "kyle_mmsp_matrix": KYLE_X_MMSP_MATRIX,
    "mmsp_contacts": MMSP_CONTACTS,
    "corrections": CORRECTIONS,
    "kpi": MOROCCO_DIGITAL_KPI_2024,
    "ecosystem": DIGITAL_POLICY_ECOSYSTEM,
    "field_contacts": MMSP_FIELD_CONTACTS,
    "additional_sources": ADDITIONAL_SOURCES,
}

with open('/home/claude/morocco/dt_report_data.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print(f"Exported data:")
print(f"  laws: {len(data['laws'])}")
print(f"  strategy axes: {len(data['strategy']['axes'])}")
print(f"  ANM announcements: {len(data['anm']['announcements'])}")
print(f"  timeline: {len(data['timeline'])}")
print(f"  tracks: {len(data['tracks'])}")
