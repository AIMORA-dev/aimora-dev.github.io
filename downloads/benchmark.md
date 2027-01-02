# AIMORA benchmark record

Record ID and revision · Author · Independent evaluator · Decision date

## Freeze before execution

Identify the engineering question, circuit, initial state, event schedule, units, bases, valid operating range and excluded effects. Record exact input and reference file hashes, source, permission to publish, comparison method and evaluator. Record the independent reference tool, version, assumptions and uncertainty. Explain how its derivation is independent of AIMORA. Archived AIMORA output can establish a regression baseline only. Keep the evaluator’s second case sealed until the build is frozen.

| Channel and sign | Window and sample grid | Reference | Metric and units | Absolute tolerance | Relative tolerance | Near-zero rule |
|---|---|---|---|---|---|---|
| | | | | | | |

Agree on interpolation, timing offsets, event discontinuities, ties, tolerances and failure conditions before reviewing the output. Never change a threshold after seeing a failure without recording a new revision.

## Reproduce

Record case ID, project digest, engine and solver build IDs, component manifest, OS, CPU, memory, thread count, runtime settings, solver method, step, output spacing, stopping conditions, initialization, seeds and exact commands. Remove credentials, customer paths and license data.

## Observe

| Channel | Reference | AIMORA result | Error | Event time | Worst sample | Decision | Evidence file and SHA-256 |
|---|---:|---:|---:|---:|---:|---|---|
| | | | | | | | |

Report setup and solve time separately, peak memory, repeat count, hardware and warnings. Label missing data and incomplete runs. Distinguish archived samples from a new calculation and sampled extrema from continuous bounds.

## Decide

Record pass, fail or inconclusive for each declared criterion. Missing reference data, unknown runtime identity or an incomplete run cannot establish a pass. Include limitations, independent review, unresolved discrepancies and the steps needed to reproduce the result.
