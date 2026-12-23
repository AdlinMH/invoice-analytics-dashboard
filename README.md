# Invoice Analytics Dashboard

A dashboard that shows which invoices, projects and budget codes are paid or still open. Built with Next.js, TypeScript and D3.js.

**Live demo:** https://invoice-analytics-dashboard-nine.vercel.app

All data is fictional. It is created by `scripts/generate-sample-data.mjs`.

## Features

- Pie, stacked bar and grouped bar charts drawn with D3.js
- Totals for paid and unpaid invoices
- Filters for this month, this year or a custom date range, kept in the URL
- API routes that read an Excel workbook and calculate the totals
- A table view of the source data

## How it works

1. The filters update the URL query.
2. TanStack Query requests the matching data from the Next.js API routes.
3. The routes read `src/app/data-sources/spreadsheet-1.xlsx`, filter the rows and return the totals.
4. The D3 functions in `src/lib/utils.ts` draw the charts.

## Run it

Requires Node.js 20 or newer and Yarn 1.

```bash
yarn install
yarn dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `yarn test` | Runs the unit, API and chart tests |
| `yarn lint` | Checks and fixes code style |
| `yarn build` | Creates a production build |
| `yarn generate:data` | Creates the sample workbook again |

## Background

I first built this in March 2024 as a technical assessment for a job application, and wrote the application code myself. In December 2026 I used an AI coding assistant (Claude) to prepare this version: new sample data, more tests, fixes for the tooltip and date filter, updated packages and a better mobile layout.

## Credits

The bar charts are adapted from two D3 Graph Gallery examples: [stacked bar chart with tooltip](https://d3-graph-gallery.com/graph/barplot_stacked_hover.html) and [grouped bar chart](https://d3-graph-gallery.com/graph/barplot_grouped_basicWide.html). I changed them to use typed invoice data from the API and the dashboard's filters.

## Known limits

- "This Month" and "This Year" use today's date, so they can be empty when the sample data gets old.
- Data comes from one workbook. There is no database or login.
