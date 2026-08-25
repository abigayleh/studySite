# studySite

Static study pages. No build step — serve the folder and open the hub:

```bash
python3 -m http.server 8080   # then http://localhost:8080/
```

## Pages

| File | Contents |
|---|---|
| `index.html` | Study Hub — landing page linking to every page |
| `aws.html` | AWS Certified Developer Associate (DVA-C02) field manual |
| `hl7fhir.html` | HL7 FHIR Foundational Implementer field guide |
| `Cruise.html` | Girls Trip Europe cruise — three sailings compared |
| `switcher.js` | Shared pill that switches between the hub and every page |

Progress meters and quiz state live in each page's `localStorage`, per browser.

## Hosting (GitHub Pages)

The folder deploys as-is — `.nojekyll` keeps Pages from post-processing it.

```bash
gh repo create studySite --public --source=. --push
```

Then **Settings → Pages → Deploy from branch → `master` / `(root)`**. The site
lands at `https://<user>.github.io/studySite/`.
