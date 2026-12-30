import json
from pathlib import Path

import yaml


ROOT = Path(__file__).resolve().parent
RAW_SETS = ROOT / "raw-sets"
OUTPUT = ROOT / "cards.js"


def main():
    sets = []
    for path in sorted(RAW_SETS.glob("*.yaml")):
        with path.open(encoding="utf-8") as source:
            data = yaml.safe_load(source)
        if not isinstance(data, dict):
            raise ValueError(f"{path.name} must contain a YAML mapping")
        data["id"] = path.stem
        sets.append(data)

    OUTPUT.write_text(
        "window.DOMINION_SETS = "
        + json.dumps(sets, ensure_ascii=True, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print(f"Wrote {len(sets)} sets to {OUTPUT.name}")


if __name__ == "__main__":
    main()
