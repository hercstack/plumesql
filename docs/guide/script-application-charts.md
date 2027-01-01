---
outline: [2, 2]
title: "Examples with charts and formats"
description: "Ready scripts to copy and change: cards, a dashboard of charts, a pivot table, a world map, a heatmap, a calendar, a forecast, customer groups, flows, distributions, a treemap, small charts and bars inside cells."
---

# Examples with charts and formats

More [small applications](./script-applications) to copy, these with something to look at. For lists, forms and buttons, see [Example applications](./script-application-examples).

The charts are extensions from the [Marketplace](./extensions). Install the ones an example names first: click the name in the script, or search for it in the Extensions tab. Without the extension the query still runs and shows its rows. Many charts load their drawing library from `cdn.jsdelivr.net`: the first one is stopped, and **Allow cdn.jsdelivr.net** in the Console lets it through. [Formats in the cells](#formats-in-the-cells) needs none.

| To show | Start from | Extensions |
|---|---|---|
| A few large numbers | [Cards](#cards) | `kpi-cards` |
| Several charts and tables on one page | [Dashboard of charts](#dashboard-of-charts) | `kpi-cards`, `echarts`, `world-map` |
| What makes most of a total | [Largest first](#largest-first) | `pareto` |
| Rows by columns, as in a spreadsheet | [Pivot table](#pivot-table) | `pivot` |
| Values by country | [World map](#world-map) | `world-map` |
| The busy hours of the week | [Heatmap](#heatmap) | `plot-heatmap` |
| Every day of a year | [Calendar](#calendar) | `plot-calendar` |
| What comes next | [Forecast](#forecast) | `forecast`, `echarts` |
| Good customers and lost ones | [Customer groups](#customer-groups) | `rfm`, `chartjs` |
| How much goes from where to where | [Flows](#flows) | `sankey` |
| How values are spread | [Distribution](#distribution) | `plot-boxplot` |
| What takes up the disk | [Disk use](#disk-use) | `treemap`, `byte-sizes` |
| A small chart in every row | [Trends in rows](#trends-in-rows) | `sparklines` |
| Bars, tags and colors in cells | [Formats in the cells](#formats-in-the-cells) | none |

> [!IMPORTANT]
> The examples need the sample database [Pagila](https://github.com/devrimgunduz/pagila), except [Disk use](#disk-use), which runs on any database. PlumeSQL can get it for you in Docker: open **System**, then **Servers**, **Get a server**, **A sample database**.

**Add Example Applications…** in the Command Palette adds these and [the others](./script-application-examples) to Global Files as ready scripts.

## Cards

One row for each week. The cards show the last one, and the change since the week before it.

```sql
-- @description The last week in numbers
-- @face run
-- @toolbar Last week
-- @readonly
-- @var until "Up to", "2022-07-25"
-- @extension kpi-cards beside
-- @inputs values=takings,payments,customers, compare=previous row, labels='Takings, Payments, Customers'
select date_trunc('week', payment_date)::date as week,
       sum(amount) as takings, count(*) as payments, count(distinct customer_id) as customers
from payment
where payment_date >= $until::date - 84 and payment_date < $until::date
group by 1
order by 1;
```

![Weeks with their takings, and beside them cards with the last week and its change](/media/example-cards.webp)

## Dashboard of charts

Several queries, and each draws its own chart in its own place on the page. The period is asked once for all of them.

```sql
-- @description Takings: cards, over time, by country and by film
-- @face run
-- @toolbar Takings
-- @readonly
-- @var since "From", "2022-01-01"
-- @var until "To, not included", "2023-01-01"

-- @extension kpi-cards only
-- @inputs values=takings,payments,customers,average, labels='Takings, Payments, Customers, Average payment'
select sum(amount) as takings, count(*) as payments,
       count(distinct customer_id) as customers, round(avg(amount), 2) as average
from payment
where payment_date >= $since::date and payment_date < $until::date;

-- @extension echarts as "By week" open
-- @inputs kind=area, x=week, series=takings
select date_trunc('week', payment_date)::date as week, sum(amount) as takings
from payment
where payment_date >= $since::date and payment_date < $until::date
group by 1
order by 1;

-- @extension world-map as "By country" beside
-- @inputs region=country, value=takings
-- @format takings = fmt.currency(value, 'USD')
select co.country, sum(p.amount) as takings
from payment p
join customer c on c.customer_id = p.customer_id
join address a on a.address_id = c.address_id
join city ci on ci.city_id = a.city_id
join country co on co.country_id = ci.country_id
where p.payment_date >= $since::date and p.payment_date < $until::date
group by co.country
order by takings desc;

-- @format takings = fmt.currency(value, 'USD')
select f.title, sum(p.amount) as takings
from payment p
join rental r on r.rental_id = p.rental_id
join inventory i on i.inventory_id = r.inventory_id
join film f on f.film_id = i.film_id
where p.payment_date >= $since::date and p.payment_date < $until::date
group by f.film_id, f.title
order by takings desc
limit 20;
```

![Cards for the totals, a chart of the weeks, and a map beside the countries' rows, one under another](/media/script-application-dashboard.webp)

`open` and `only` draw the chart in place of the rows, `beside` next to them. A query without an extension shows its rows. The button with the bars in a result's header switches between the chart, the rows and both. Drag the line between two results to give one more room.

## Largest first

Bars from the largest down, with a line that adds them up: how few of the countries make most of the money.

```sql
-- @description Where most of the money comes from
-- @face result
-- @var since "Payments since", "2022-01-01"
-- @extension pareto open
-- @inputs category=country, value=takings, n=15
select co.country, sum(p.amount) as takings
from payment p
join customer c on c.customer_id = p.customer_id
join address a on a.address_id = c.address_id
join city ci on ci.city_id = a.city_id
join country co on co.country_id = ci.country_id
where p.payment_date >= $since::date
group by co.country
order by takings desc;
```

![Countries as bars from the largest, with a line for their share of the total](/media/example-largest-first.webp)

## Pivot table

The query gives one row for each rating and month. The extension turns the months into columns and adds the totals.

```sql
-- @description Rentals by rating and month
-- @face result
-- @var since "From", "2022-01-01"
-- @var until "To, not included", "2023-01-01"
-- @var store "Shop", "all"
-- @choices store all, 1, 2
-- @extension pivot open
-- @inputs rows=rating, cols=month, value=rentals, agg=sum
select f.rating::text as rating, to_char(r.rental_date, 'YYYY-MM') as month, count(*) as rentals
from rental r
join inventory i on i.inventory_id = r.inventory_id
join film f on f.film_id = i.film_id
where r.rental_date >= $since::date and r.rental_date < $until::date
  and ($store = 'all' or i.store_id::text = $store)
group by 1, 2
order by month, rating;
```

![Ratings down, months across, and totals on both sides](/media/example-pivot-table.webp)

## World map

The map stands beside the rows. It knows a country by its name or its ISO code. **Customers** opens the country's customers.

```sql
-- @description Customers and takings by country
-- @face result
-- @var show "Color by", "customers"
-- @choices show customers, takings
-- @hide country_id
-- @extension world-map beside
-- @inputs region=country, value=value
-- @allow join-repeats
select co.country_id, co.country,
       case $show when 'customers' then count(distinct c.customer_id) else sum(p.amount) end as value
from country co
join city ci on ci.country_id = co.country_id
join address a on a.city_id = ci.city_id
join customer c on c.address_id = a.address_id
left join payment p on p.customer_id = c.customer_id
group by co.country_id, co.country
order by value desc nulls last;

-- @open Customers
-- @on country
select c.customer_id, c.first_name, c.last_name, ci.city, c.email
from customer c
join address a on a.address_id = c.address_id
join city ci on ci.city_id = a.city_id
where ci.country_id = $country_id
order by ci.city, c.last_name;
```

![Countries with their customers on the left, the map colored by them on the right](/media/script-application-map.webp)

## Heatmap

Two categories make a grid, and the number decides the color of a field.

```sql
-- @description When the shops are busy
-- @face result
-- @var since "From", "2022-01-01"
-- @var until "To, not included", "2023-01-01"
-- @extension plot-heatmap open
-- @inputs x=hour, y=weekday, value=rentals, agg=sum, scheme=oranges
select to_char(rental_date, 'ID Dy') as weekday,
       to_char(rental_date, 'HH24') as hour,
       count(*) as rentals
from rental
where rental_date >= $since::date and rental_date < $until::date
group by 1, 2
order by 1, 2;
```

![Days of the week by hours, darker where more was rented](/media/example-heatmap.webp)

`ID` puts the number of the day before its name, so Monday comes first.

## Calendar

```sql
-- @description Takings day by day
-- @face result
-- @var year "Year", "2022"
-- @extension plot-calendar open
-- @inputs date=day, value=takings
select payment_date::date as day, sum(amount) as takings
from payment
where extract(year from payment_date) = $year::int
group by 1
order by 1;
```

![A square for every day of the year, darker where the takings were higher](/media/example-calendar.webp)

## Forecast

Two extensions in a row: the first continues the numbers, the second draws them.

```sql
-- @description Takings for the weeks ahead
-- @face result
-- @var since "Weeks from", "2022-01-31"
-- @var until "Known up to", "2022-07-25"
-- @extension forecast | echarts open
-- @inputs forecast: time=week, value=takings, horizon=8
-- @inputs echarts: kind=line, x=time, series=actual,forecast,low,high
select date_trunc('week', payment_date)::date as week, sum(amount) as takings
from payment
where payment_date >= $since::date and payment_date < $until::date
group by 1
order by 1;
```

![Weekly takings as a line, then the forecast with its low and high](/media/example-forecast.webp)

End on a whole week: a week with half of its days reads as a fall.

## Customer groups

The `rfm` extension scores customers by how recently, how often and for how much they buy, and names the groups. `chartjs` draws how many customers each group has.

```sql
-- @description Champions, loyal customers and lost ones
-- @face result
-- @var since "Payments since", "2022-01-01"
-- @extension rfm | chartjs open
-- @inputs rfm: customer=customer, time=payment_date, value=amount, output=segments
-- @inputs chartjs: kind=doughnut, category=segment, series=customers
select c.first_name || ' ' || c.last_name as customer, p.payment_date, p.amount
from payment p
join customer c on c.customer_id = p.customer_id
where p.payment_date >= $since::date;
```

![A ring of customer groups, from Champions to Lost](/media/example-customer-groups.webp)

For the list of the customers with their scores, take out `| chartjs`, its `@inputs` line and `output=segments`.

## Flows

A row is a flow: its stages from left to right, and how wide it is.

```sql
-- @description From ratings through shops to staff
-- @face result
-- @var year "Year", "2022"
-- @extension sankey open
-- @inputs path=rating,shop,staff, value=rentals
select f.rating::text as rating, 'Shop ' || i.store_id as shop,
       s.first_name || ' ' || s.last_name as staff, count(*) as rentals
from rental r
join inventory i on i.inventory_id = r.inventory_id
join film f on f.film_id = i.film_id
join staff s on s.staff_id = r.staff_id
where extract(year from r.rental_date) = $year::int
group by 1, 2, 3
order by rentals desc;
```

![Bands from the ratings through the two shops to their staff](/media/example-flows.webp)

## Distribution

An average hides the extremes. A box plot shows the middle half of the values, the median and the ones far away.

```sql
-- @description How long films are, by category
-- @face result
-- @var rating "Rating", "all"
-- @choices rating all, G, PG, PG-13, R, NC-17
-- @extension plot-boxplot open
-- @inputs value=length, group=category
-- @allow join-repeats
select c.name as category, f.title, f.length
from film f
join film_category fc on fc.film_id = f.film_id
join category c on c.category_id = fc.category_id
where $rating = 'all' or f.rating::text = $rating
order by c.name, f.length;
```

![A box for each category: the shortest film, the longest and the middle half](/media/example-distribution.webp)

## Disk use

For any database. The treemap draws a rectangle for each table, and in the rows `byte-sizes` writes the size in KB, MB or GB.

```sql
-- @description The largest tables
-- @face result
-- @readonly
-- @var top "Tables", "50"
-- @extension byte-sizes, treemap beside
-- @inputs path=schema,name, value=total_size
select n.nspname::text as schema, c.relname::text as name,
       pg_total_relation_size(c.oid) as total_size,
       pg_indexes_size(c.oid) as index_size,
       c.reltuples::bigint as about_rows
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where c.relkind in ('r', 'm') and n.nspname not in ('pg_catalog', 'information_schema')
order by total_size desc
limit $top::int;
```

![Tables with their sizes, and beside them each as a rectangle of that size](/media/example-disk-use.webp)

## Trends in rows

`array_agg` collects a film's months into one cell, and `sparklines` draws them as a small line.

```sql
-- @description Films and how their rentals move
-- @face result
-- @var word "Title contains", ""
-- @extension sparklines
select f.title, sum(m.rentals) as rentals,
       array_agg(m.rentals order by m.month) as by_month
from film f
join (
  select i.film_id, date_trunc('month', r.rental_date) as month, count(*)::int as rentals
  from rental r
  join inventory i on i.inventory_id = r.inventory_id
  group by 1, 2
) m on m.film_id = f.film_id
where f.title ilike '%' || $word || '%'
group by f.film_id, f.title
order by rentals desc
limit 100;
```

![Films with a small line in each row for the rentals by month](/media/example-trends-in-rows.webp)

## Formats in the cells

No extension: every look is a formula of [`@format`](../annotations/format). A tag for the rating, a bar as long as the number, colors for a price, and the categories beside the title, from a hidden column.

```sql
-- @description The film list, easier to read
-- @face result
-- @var word "Title contains", ""
-- @hide categories
-- @format title = { value, html: '<b>' + fmt.escape(value) + '</b> <small>' + fmt.escape(row.categories) + '</small>' }
-- @format rating = fmt.tag(value)
-- @format length = { value: value + ' min', style: 'background: linear-gradient(to right, color-mix(in srgb, var(--accent) 30%, transparent) ' + value / 2 + '%, transparent 0)' }
-- @format rental_rate = { ...fmt.currency(value, 'USD'), class: value < 1 ? 'fmt-ok' : value > 4 ? 'fmt-bad' : 'fmt-warn' }
-- @format last_rented = fmt.ago(value)
select f.title, c.categories, f.rating, f.length, f.rental_rate,
       (select max(r.rental_date) from rental r join inventory i on i.inventory_id = r.inventory_id
        where i.film_id = f.film_id) as last_rented
from film f
left join (
  select fc.film_id, string_agg(c.name, ', ' order by c.name) as categories
  from film_category fc
  join category c on c.category_id = fc.category_id
  group by fc.film_id
) c on c.film_id = f.film_id
where f.title ilike '%' || $word || '%'
order by f.title;
```

![Titles with categories, ratings as tags, lengths as bars and rates in colors](/media/example-formats-in-the-cells.webp)

[Grid rules and formulas](../reference/grid-rules) lists the helpers, the classes and what a formula reads.

## Change one for your tables

- The names in [`@inputs`](../annotations/inputs) are the names of the query's columns. Rename both together.
- `open` starts on the chart, `beside` puts it next to the rows, `only` leaves the rows out.
- Let PostgreSQL group and count. A chart of some hundred rows is drawn at once, and the query is what you can check.
- Every chart's own page in the Marketplace lists its inputs. If you leave one out and the chart needs it, it asks.

## Related

- [Example applications](./script-application-examples) - lists, forms, queues and buttons
- [A script as an application](./script-applications)
- [Results](./results)
