'use client'

import { CartesianGrid, Legend, Line, LineChart, XAxis, YAxis, Tooltip } from 'recharts';

const data = [
    { year: '1990', count: 978646 },
    { year: '1991', count: 1176318 },
    { year: '1992', count: 1142916 },
    { year: '1993', count: 1737426 },
    { year: '1994', count: 1052905 },
    { year: '1995', count: 1737009 },
    { year: '1996', count: 1900591 },
    { year: '1997', count: 995147 },
    { year: '1998', count: 510246 },
    { year: '1999', count: 606136 },
    { year: '2000', count: 1831613 },
    { year: '2001', count: 1984261 },
    { year: '2002', count: 429347 },
    { year: '2003', count: 1170359 },
    { year: '2004', count: 919250 },
    { year: '2005', count: 709198 },
    { year: '2006', count: 1391679 },
    { year: '2007', count: 442989 },
    { year: '2008', count: 1083319 },
    { year: '2009', count: 672002 },
    { year: '2010', count: 631493 },
    { year: '2011', count: 852603 },
    { year: '2012', count: 1361399 },
    { year: '2013', count: 312556 },
    { year: '2014', count: 2052845 },
    { year: '2015', count: 1489851 },
    { year: '2016', count: 924131 },
    { year: '2017', count: 805662 },
    { year: '2018', count: 1284960 },
    { year: '2019', count: 459811 },
    { year: '2020', count: 1287441 },
    { year: '2021', count: 1012990 },
    { year: '2022', count: 2945882 },
    { year: '2023', count: 1246753 },
    { year: '2024', count: 2001100 },
    { year: '2025', count: 1222276 }
  ];

export default function Chart() {
  return (
    <LineChart style={{ width: '100%', aspectRatio: 1.618, maxWidth: 550 }} responsive data={data}>
      <CartesianGrid />
      <Line dataKey="count" />
      <XAxis dataKey="year" />
      <YAxis />
      <Legend />
      <Tooltip />
    </LineChart>
  );
}   