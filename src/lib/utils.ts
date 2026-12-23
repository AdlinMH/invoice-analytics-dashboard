import { type ClassValue, clsx } from "clsx"
import * as d3 from "d3"
import { twMerge } from "tailwind-merge"

import { TBarPlot, TPiePlot, TStackBarPlot } from "./shared-types"
import { convertToCapitalCase } from "./utils-strings"
import { formatCurrency } from "./utils-numbers"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// baseURL Test Cases:
//  * window.location.origin
//  * subdomain.domain.com
//  * localhost:3000
export function getHost (baseURL?: string) {
  let { origin } = window.location
  const trailingBackSlash = /\/$/g.test(origin) ? "" : "/"
  const baseURL_ = `${origin}${trailingBackSlash}${baseURL || ""}`
  return baseURL_
}

// Pie Plot
export const initPiePlot = (svgId: string, rows: TPiePlot[] | undefined, style?: Record<string, string>) => {
  // Step 1
  const svg = d3.select(svgId)
  const width = +svg.attr("width")
  const height = +svg.attr("height")
  const radius = Math.min(width, height) / 2.2

  // Step 2: Remove existing content
  svg.selectAll("*").remove()

  // Step 3: Data
  if (!rows) return

  // Step 4: Color scale
  const color = d3.scaleOrdinal(["rgb(74 222 128)", "rgb(239 68 68)"])

  // Step 5: Pie layout
  const pie = d3.pie<TPiePlot>().value((d) => d.value)

  // Step 6: Arc generator
  const arc = d3.arc<d3.PieArcDatum<TPiePlot>>()
    .innerRadius(0)
    .outerRadius(radius)

  // Step 7: Render slices
  const g = svg.append("g").attr("transform", `translate(${width / 2},${height / 2})`)

  const arcs = g.selectAll("path")
    .data(pie(rows))
    .enter().append("g")

  arcs.append("path")
    .attr("fill", (d) => color(d.data.name))
    .attr("d", arc)

  // Step 8: Render labels
  arcs.append("text")
    .attr("transform", (d) => `translate(${arc.centroid(d)})`)
    .attr("dy", "0.35em")
    .attr("fill", "white")
    .text((d) => `${d.data.name} (${d.data.value})`)
    .style("text-anchor", "middle")
    .style("font-family", "Arial")
    .style("font-size", style?.fontSize || "16px")
    .style("font-weight", style?.fontWeight || "600")
}

// Stack Bar Plot
export const initStackBarPlot = (svgId: string, divWrapperId: string, data: TStackBarPlot[] | undefined) => {
  // Set the dimensions and margins of the graph
  const margin = { top: 20, right: 30, bottom: 5, left: 80 }

  // Append the SVG object to the body of the page
  const svg = d3.select(`#${svgId}`)
  const width = +svg.attr("width") // - margin.left - margin.right
  const height = +svg.attr("height") - margin.top - margin.bottom

  // Remove existing content
  svg.selectAll("*").remove()

  if (!data || data.length === 0) return

  svg
    .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

  // Parse the data
  // Subgroups are the keys after "group": paid and unpaid
  const dataKeys = Object.keys(data?.[0])
  const subgroups = dataKeys.slice(1)
  const maxYAxisDomain = (data[0][dataKeys[1]] as number) + (data[0][dataKeys[2]] as number)

  // Groups are the X axis labels
  const groups = data.map((d) => d.group as string)

  // Add X axis
  const x = d3.scaleBand()
    .domain(groups)
    .range([0, width])
    .padding(0.6)
  svg.append("g")
    .attr("transform", `translate(0, ${height})`)
    .call(d3.axisBottom(x).tickSizeOuter(0))

  // Add Y axis
  const y = d3.scaleLinear()
    .domain([0, maxYAxisDomain])
    .range([height, margin.top])
  svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y).ticks(10, ",f").tickFormat(d3.format("$,.2f")))

  // Color palette = one color per subgroup
  const color = d3.scaleOrdinal()
    .domain(subgroups)
    .range(["rgb(74 222 128)", "rgb(239 68 68)"])

  // Stack the data
  const stackedData = d3.stack()
    // @ts-ignore
    .keys(subgroups)(data)

  // Create a tooltip
  const wrapper = d3.select<HTMLDivElement, unknown>(`#${divWrapperId}`)
  // Reuse one tooltip, so redrawing the chart does not add another
  const tooltip = wrapper
    .selectAll<HTMLDivElement, null>(".tooltip")
    .data([null])
    .join("div")
    .style("opacity", 0)
    .style("pointer-events", "none")
    .attr("class", "tooltip")
    .style("background-color", "white")
    .style("border", "solid")
    .style("border-width", "1px")
    .style("border-radius", "5px")
    .style("padding", "10px")
    .style("position", "absolute")
    .style("width", "230px")
    .style("height", "70px")

  const mouseover = function(_event: any, d: { data: { [x: string]: any } }) {
    // @ts-ignore
    const subgroupName = d3.select(this.parentNode)?.datum()?.key
    const subgroupValue = d?.data?.[subgroupName]
    tooltip
      .html("<strong>" + convertToCapitalCase(subgroupName) + "</strong><br />" + formatCurrency(subgroupValue))
      .style("opacity", 1)
  }

  const mousemove = function(event: MouseEvent, _d: any) {
    const [left, top] = d3.pointer(event, wrapper.node())
    tooltip
      .style("left", `${left + 12}px`)
      .style("top", `${top + 12}px`)
  }

  const mouseleave = function(_event: any, _d: any) {
    tooltip
      .style("opacity", 0)
  }

  // Show the bars
  svg.append("g")
    .selectAll("g")
    .data(stackedData)
    .join("g")
    // @ts-ignore
    .attr("fill", (d) => color(d.key))
    .selectAll("rect")
    .data((d) => d)
    .join("rect")
    // @ts-ignore
    .attr("x", (d) => x(d.data.group))
    .attr("y", (d) => y(d[1]))
    .attr("height", (d) => y(d[0]) - y(d[1]))
    .attr("width", x.bandwidth())
    .attr("stroke", "grey")
    .on("mouseover", mouseover)
    .on("mousemove", mousemove)
    .on("mouseleave", mouseleave)
}

// Bar Plot
export const initBarPlot = (svgId: string, divWrapperId: string, data: TBarPlot[] | undefined) => {
  // Set the dimensions and margins of the graph
  const margin = { top: 10, right: 30, bottom: 90, left: 50 }

  // Append the SVG object to the body of the page
  const svg = d3.select(`#${svgId}`)
  const width = +svg.attr("width") - margin.left - margin.right
  const height = +svg.attr("height") - margin.top - margin.bottom

  // Remove existing content
  svg.selectAll("*").remove()

  if (!data || data.length === 0) return

  const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

  // Parse the data
  // Subgroups are the keys after "group": paid and unpaid invoice counts
  const dataKeys = Object.keys(data[0])
  const subgroups = dataKeys.slice(1)
  const maxYAxisDomain = data.reduce((acc, item) => {
      const tmp = (item[dataKeys[1]] as number) + (item[dataKeys[2]] as number)
      return Math.max(tmp, acc || 0)
  }, 0)

  // Groups are the X axis labels: project names or budget codes
  const groups = data.map((d) => d.group as string)

  // X axis
  const x = d3.scaleBand()
      .domain(groups)
      .range([0, width])
      .padding(0.2)
  g.append("g")
      .attr("transform", `translate(0, ${height})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .attr("transform", "translate(-10,0)rotate(-45)")
      .style("text-anchor", "end")

  // Add Y axis
  const y = d3.scaleLinear()
      .domain([0, maxYAxisDomain + 2])
      .range([height, 0])
  g.append("g")
      .call(d3.axisLeft(y))

  // Second scale: places the paid and unpaid bars side by side within each group
  const xSubgroup = d3.scaleBand()
      .domain(subgroups)
      .range([0, x.bandwidth()])
      .padding(0.05)

  // Color palette = one color per subgroup
  const color = d3.scaleOrdinal()
      .domain(subgroups)
      .range(["rgb(74 222 128)", "rgb(239 68 68)"])

  // Show the bars
  g.selectAll(".barGroup")
      .data(data)
      .join("g")
      .attr("class", "barGroup")
      // @ts-ignore
      .attr("transform", (d) => `translate(${x(d.group)}, 0)`)
      .selectAll("rect")
      .data(function (d) { return subgroups.map(function (key) { return { key: key, value: d[key] } }) })
      .join("rect")
      // @ts-ignore
      .attr("x", (d) => xSubgroup(d.key))
      // @ts-ignore
      .attr("y", (d) => y(d.value))
      .attr("width", xSubgroup.bandwidth())
      // @ts-ignore
      .attr("height", (d) => height - y(d.value))
      // @ts-ignore
      .attr("fill", (d) => color(d.key))
}
