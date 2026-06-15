# mab-review-app (정식형 · Vercel)

mAb 인과그래프의 GPT 해석을 전문가가 검수하는 **정식 리뷰 시스템**.
DB의 **300개 사전 생성 샘플**(GPT-5-mini 해석)을 읽어, 범주·타깃별로 필터링하며 적절/부적절을 판정합니다.

> 원래 STARG-LEE/mab-review-app(Streamlit)과 같은 기능을, **모든 앱을 Vercel로 통일**하기 위해
> 정적 프론트엔드 + Vercel 서버리스 함수 + MySQL로 구현했습니다.

## 구성
```
mab-review-app/
├── index.html        # 리뷰어 UI (필터·인과맥락·GPT해석·판정)
├── dashboard.html    # 📊 적절율·범주별·표·CSV
├── api/
│   ├── samples.js    # GET  mab_review_samples (300)
│   ├── review.js     # POST mab_review_results (INSERT/UPDATE)
│   └── results.js    # GET  결과 + 샘플 조인
└── package.json      # mysql2
```

## DB 환경변수 (Vercel ▸ Settings ▸ Environment Variables)
| 변수 | 예시 |
|---|---|
| `DB_HOST` | aiforalab.com |
| `DB_PORT` | 3306 |
| `DB_USER` / `DB_PASSWORD` | user / •••• |
| `DB_NAME` | abswitch |

테이블: `mab_review_samples`(sample_id, target_node, target_subcat, record_json, gpt_interpretation),
`mab_review_results`(review_id, sample_id, reviewer, verdict, feedback, reviewed_at).

## 배포 (Vercel)
Import → Settings에 DB 환경변수 입력 → Deploy. 검증 `/`, 대시보드 `/dashboard.html`.

© 2026 GenAIBiC.
