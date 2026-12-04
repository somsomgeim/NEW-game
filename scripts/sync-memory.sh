#!/usr/bin/env bash
# Claude 계정(클로드1 ~/.claude, 클로드2 ~/.claude-sub; 클로드3 ~/.claude-sub3 포함)의 이 프로젝트 메모리를 맞춘다.
# 사용: bash scripts/sync-memory.sh <원본 계정 폴더 이름: .claude | .claude-sub | .claude-sub3>
# 원본의 memory 폴더를 나머지 둘에 덮어쓴다(덮기 전 백업을 C:/ArcaneScratch/memory-backup/<시각>/ 에 둔다).
set -euo pipefail
SRC="${1:-.claude-sub}"
KEY="C--Users-JAEWAN-projects-new-game-lab"
HOME_DIR="/c/Users/JAEWAN"
STAMP="$(date +%Y%m%d-%H%M%S)"
for acct in .claude .claude-sub .claude-sub3; do  # 클로드3은 구현에서 뺐지만(K-74) 메모리는 맞춘다(사용자 11-19)
  if [ "$acct" = "$SRC" ]; then
    continue
  fi
  dst="$HOME_DIR/$acct/projects/$KEY/memory"
  mkdir -p "$dst"
  bak="/c/ArcaneScratch/memory-backup/$STAMP/$acct"
  mkdir -p "$bak"
  cp -r "$dst/." "$bak/" 2>/dev/null || true
  cp -r "$HOME_DIR/$SRC/projects/$KEY/memory/." "$dst/"
  echo "synced $SRC -> $acct ($(ls "$dst" | wc -l) files, backup $bak)"
done
