# AIMORA website

[Platform overview](https://aimora-dev.github.io/) · [Switching study](https://aimora-dev.github.io/switching/) · [Engineering manual](https://aimora-dev.github.io/AIMORAResources/) · [Access and licensing](https://github.com/AIMORA-dev/.github/blob/main/ACCESS.md)

This repository publishes the AIMORA power system simulation website through GitHub Pages. The [engineering manual](https://github.com/AIMORA-dev/AIMORAResources/tree/main/docs) is maintained separately.

## Explore capacitor bank switching

Select a breaker pole to inspect the bus voltage, bank voltage and their difference. The [silent replay](switching/switching.mp4) shows all three poles over 50 ms. Use the [notebook](switching/Switching.ipynb) to change the recording window.

The figures use [archived simulation samples](https://github.com/AIMORA-dev/AIMORAResources/tree/5c4c791/AIMORACases/examples/classic_emtp/case0007_capacitor_bank_recovery_voltage). The [public workflow](https://github.com/AIMORA-dev/.github/actions/runs/53046314998) checked the voltage differences and ran the notebook. The [homepage cover](waveform.png) is decorative.

## Site files

- [AI guide](ai/index.html) and [benchmark template](downloads/benchmark.md)
- [Product navigation](navigation.css) holds site-only adjustments. The shared theme files stay identical to the manual copies.

- [Engineering studies](studies/index.html) and [archived data license](studies/CASE-LICENSE.txt)
- [Downloads](downloads/index.html) and [report template](downloads/report.md)

- [Homepage](index.html) and [shared styles](site.css)
- [Switching study](switching/index.html) and [plot controls](switching/study.css)
- [Website license](LICENSE) and [case attribution](https://github.com/AIMORA-dev/AIMORAResources/blob/5c4c791/AIMORACases/examples/classic_emtp/SOURCE.md)

## Appearance

Choose System, Light or Dark in the header. The website and manual share the browser preference on aimora-dev.github.io. The manual also supports its additional code themes. When changing [brand.css](brand.css) or [theme.js](theme.js), keep the copies in [the manual assets](https://github.com/AIMORA-dev/AIMORAResources/tree/main/docs/src/assets) identical so both sites can build independently.

## Using AI tools

AI tools and agents may help you learn AIMORA, run studies and build noncommercial projects. Commercial use, including commercial AI training, needs written permission. Keep license and attribution notices, and do not use AI to bypass activation or obtain the private solver. See the [AI use policy](https://github.com/AIMORA-dev/.github/blob/main/AI-USE.md).

## Before publishing

Run `python3 .github/check-site.py` from this checkout. With sibling source repositories, run `python3 .github/check-site.py ../AIMORAResources ../AIMORASkills` to check the shared theme and case records as well. These offline checks cover product navigation, local files, anchors and sitemap entries. Verify the deployed manual and Center routes separately.

[Product site checks](https://github.com/AIMORA-dev/aimora-dev.github.io/actions/workflows/check-site.yml) run on pull requests and pushes to main. They read only the shared assets from the public manual and Skills repositories. Use **Run workflow** to check changes made in those repositories between website updates. The job checks source files. Pages publishes separately.
