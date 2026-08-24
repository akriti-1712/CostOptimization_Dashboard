# Cloud Cost Optimization Dashboard

A lightweight, browser-based dashboard for visualizing monthly cloud spending and surfacing practical cost-optimization reminders.

## Features

- Displays monthly cloud costs from January through June in a responsive bar chart.
- Provides cloud cost optimization tips, including managing unused instances, storage, and snapshots.
- Shows a budget alert when spending exceeds 80% of the allocated budget.

## Tech Stack

- HTML5
- CSS3
- JavaScript
- [Chart.js](https://www.chartjs.org/) (loaded from a CDN)

## Run Locally

1. Clone or download this project.
2. Open `index.html` in any modern web browser.

No build process or package installation is required. An internet connection is needed to load Chart.js from the CDN.

## Project Structure

```text
.
├── index.html  # Dashboard layout and Chart.js CDN import
├── style.css   # Page and card styling
├── script.js   # Monthly cost chart configuration
└── README.md
```

## Customize the Chart Data

Edit the `labels` and `data` arrays in `script.js` to use your own monthly cloud spending figures:

```js
labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
data: [200, 300, 250, 400, 350, 500]
```

## Future Improvements

- Connect to cloud-provider billing APIs for live usage data.
- Add configurable budgets and threshold-based alerts.
- Include cost breakdowns by service, region, or resource.
- Add filters and exportable reports.

