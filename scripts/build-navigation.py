"""Generate the sidebar script used when pages are opened directly from disk."""

import json
from pathlib import Path

includes = Path(__file__).resolve().parents[1] / "includes"
source = (includes / "navigation.html").read_text(encoding="utf-8")
lines = ",\n".join(
    f"  {json.dumps(line, ensure_ascii=False)}" for line in source.splitlines()
)
(includes / "navigation.generated.js").write_text(
    "// Generated from navigation.html by scripts/build-navigation.py.\n"
    f'const localNavigationHtml = [\n{lines}\n].join("\\n");\n',
    encoding="utf-8",
)
