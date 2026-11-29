# Bay Kava AEO kit

Drop-in pages, schema and llms.txt for baykava.com. Start with
[`AEO-REPORT.md`](AEO-REPORT.md), then [`INTEGRATION.md`](INTEGRATION.md).

```bash
npm install
npm run build
npx next start -p 3111 &
npm run check
```

`app/layout.tsx` and `app/page.tsx` are a preview harness, not part of the kit.
