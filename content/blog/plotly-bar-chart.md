---
title: "Floating, Grouped, Stacked Bar Charts in PlotlyJS"
date: '2026-01-09'
description: 'Building a banded range chart Plotly has no built-in trace for, using bar base and offsetgroup.'
type: 'code'
img: '/plotly-floating-bars.png'
featured: true
---

::ContentH1
Floating, Grouped, Stacked Bar Charts in PlotlyJS
::

::SubTitle
Building a grouped, banded range chart from plain bar traces, with no spacer segments and no special cases for negative values
::

![Grouped range chart comparing hours to resolve for "Our team" and "All teams" across four quarters. Each bar floats from the minimum to the maximum, with a solid band for the middle 50% and a dark line at the median.](/plotly-floating-bars.png){.rounded-xl .border .border-gray-200 .mb-8}

::Paragraph
A recent project needed a chart that compares two groups across several time periods. For each group and period, it had to show the whole spread of the data at a glance:
::

::Indent
- **Floating bars** that start at the minimum, not at zero
- **Two shaded bands**: a light band for the full range (minimum to maximum) and a solid band for the middle 50% (25th to 75th percentile)
- **A median marker** inside each bar
- **Grouped bars**, one per group, side by side in each period
- **Negative values** handled correctly
::

::ContentH2
Why not a box plot?
::

::Paragraph
Plotly does have a `box` trace, and it accepts precomputed statistics (`q1`, `median`, `q3`, `lowerfence`, `upperfence`). If whiskers work for your design, use it. Ours called for filled bands all the way from the minimum to the maximum, and a box plot always draws that outer range as thin whisker lines. So I built the chart from bars instead.
::

::ContentH2
The idea: one bar per band
::

::Paragraph
Plotly bar traces accept a `base`: the value a bar starts from. With `base`, a bar can float anywhere on the axis, so each band becomes its own bar. `base` is where the band starts, and `y` is its height. Two more settings do the rest:
::

::Indent
- `offsetgroup` puts every band of a series in the same horizontal slot, so the bands line up as one bar.
- `barmode: 'group'` places each series' slot side by side.
::

::ContentH2
The data
::

::CodeBlock
```ts
interface Row {
  label: string;   // x-axis category, e.g. 'Q1'
  min: number;
  p25: number;
  median: number;
  p75: number;
  max: number;
}

interface Series {
  name: string;    // e.g. 'Our team'
  color: string;
  rows: Row[];
}
```
::

::CodeDescription
One row per period, already summarized. The chart never sees the raw data points, which keeps the chart code small and easy to test.
::

::ContentH2
Building the bands
::

::CodeBlock
```ts
function bandTraces({ name, color, rows }: Series) {
  const x = rows.map(r => r.label);

  // One bar per band: `base` is where it starts, `y` is its height.
  const band = (from: keyof Row, to: keyof Row, opacity: number, extra = {}) => ({
    type: 'bar',
    x,
    base: rows.map(r => r[from]),
    y: rows.map(r => (r[to] as number) - (r[from] as number)),
    offsetgroup: name,        // same slot for every band of this series
    legendgroup: name,
    marker: { color, opacity },
    hoverinfo: 'skip',
    showlegend: false,
    ...extra
  });

  return [
    band('min', 'p25', 0.4),
    band('p25', 'median', 1, { name, showlegend: true }),
    band('median', 'p75', 1),
    band('p75', 'max', 0.4)
  ];
}
```
::

::CodeDescription
Each series becomes four bar traces: light outer bands and solid inner bands. Only one inner band appears in the legend, so each series gets a single colored legend entry.
::

::ContentH2
Adding the median
::

::Paragraph
A bar is the wrong tool for a line. Instead, the median is a scatter trace using Plotly's `line-ew` marker, a short horizontal line. Since plotly.js 2.24, scatter traces support `offsetgroup` too. With `scattermode: 'group'`, each marker lands in the center of its series' bar.
::

::CodeBlock
```ts
function medianTrace({ name, rows }: Series) {
  return {
    type: 'scatter',
    mode: 'markers',
    x: rows.map(r => r.label),
    y: rows.map(r => r.median),
    offsetgroup: name,          // lines up with this series' bars
    legendgroup: name,
    showlegend: false,
    marker: { symbol: 'line-ew', size: 24, line: { width: 3, color: '#111827' } },
    customdata: rows.map(r => [r.min, r.p25, r.p75, r.max]),
    hovertemplate:
      `<b>${name}</b><br>` +
      'Median: %{y}<br>' +
      'Middle 50%: %{customdata[1]} to %{customdata[2]}<br>' +
      'Range: %{customdata[0]} to %{customdata[3]}' +
      '<extra></extra>'
  };
}
```
::

::CodeDescription
The median trace also owns the tooltip. `customdata` passes in the other percentiles, and the band traces skip hover entirely, so each bar shows one tooltip instead of five.
::

::ContentH2
Putting it together
::

::CodeBlock
```ts
const data = series.flatMap(s => [...bandTraces(s), medianTrace(s)]);

const layout = {
  barmode: 'group',
  scattermode: 'group',
  hovermode: 'x',
  bargap: 0.35,
  bargroupgap: 0.12,
  yaxis: { title: { text: 'Hours to resolve' }, zeroline: true }
};

Plotly.newPlot('chart', data, layout, { displayModeBar: false });
```
::

::CodeDescription
In Vue, pass `data` and `layout` to whichever Plotly wrapper you use, or call `Plotly.newPlot` in `onMounted`.
::

::ContentH2
Negative values come for free
::

::Paragraph
Because every band has an explicit start and height, negative values need no special handling. A band from −12 to −6 is simply `base: -12` with a height of `6`. The same code, given data that crosses zero, draws this:
::

![The same chart with data that crosses zero. Bands float above and below the zero line, and one bar sits entirely below it.](/plotly-floating-bars-negative.png){.rounded-xl .border .border-gray-200 .mb-8}

::ContentH2
Lessons learned
::

::Indent
- **Check the trace reference before reaching for a workaround.** The common approach to floating bars is a transparent spacer segment, which needs special cases as soon as values go negative. `base` does the same job without them.
- **Shape the data before it reaches the chart.** The chart code only maps summarized rows to traces.
- **Use the right primitive for each mark.** Bars for ranges, a marker for the median.
- **Let one trace own the tooltip.** Skipping hover on decorative traces keeps the interaction clean.
::

::ContentH2
Conclusion
::

::Paragraph
When a charting library doesn't have the chart you need, it often has the pieces. Here, about 50 lines of trace-building code produce a chart Plotly has no single trace for, and the code stays simple enough to change when the design does.
::

::Paragraph
Let me know if you found this useful. Feel free to reach out to me with any questions on :LinkedinLink.
::
