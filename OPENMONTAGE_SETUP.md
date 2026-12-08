# OpenMontage setup — Peculiar Artefact

Upstream repository: https://github.com/OpenMontageInc/OpenMontage (the original calesthio/OpenMontage URL redirects here).
Pinned revision: 4b5c6d96a37d0e271737e51ba7e1ec4627eb5957

Run:
```bash
bash scripts/bootstrap-openmontage.sh
```
Then read `vendor/OpenMontage/README.md`, `AGENT_GUIDE.md`, `PROJECT_CONTEXT.md`, `docs/ARCHITECTURE.md`, and `docs/PROVIDERS.md`.

OpenMontage documents Python 3.10+, FFmpeg, and Node.js 22.23.4+ (or supported 24/26 patched releases); its normal setup is `make setup`. Its tool registry is the source of truth:
```bash
cd vendor/OpenMontage
python -m pip install -r requirements.txt
python -c "from tools.tool_registry import registry; import json; registry.discover(); print(json.dumps(registry.support_envelope(), indent=2))"
python -c "from tools.tool_registry import registry; import json; registry.discover(); print(json.dumps(registry.provider_menu(), indent=2))"
make test-contracts
```

Important: the bootstrap script downloads the upstream source into the current workspace; it does not install OpenMontage inside ChatGPT or make GitHub Actions an autonomous AI agent. Production still requires a coding agent to read the pipeline manifests and stage skills, execute the stages, and honor human approval gates. Optional providers need credentials and may incur charges; never commit API keys. The existing Remotion workflow remains a separate legacy renderer until deliberately migrated and validated.
