"""Build one deterministic tree GLB. Python stdlib and Node.js are sufficient."""
import argparse
from pathlib import Path
import shutil
import subprocess


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("id", help="Full asset ID, starting with trees-proc-")
    parser.add_argument("output", type=Path, help="Destination GLB file")
    args = parser.parse_args()
    node = shutil.which("node")
    if not node:
        parser.exit(2, "Node.js 18+ is required on PATH.\n")
    subprocess.run([node, str(Path(__file__).with_name("generate.mjs").resolve()),
                    args.id, str(args.output.resolve())], check=True)


if __name__ == "__main__":
    main()
