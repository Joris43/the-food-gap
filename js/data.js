/* données du graphique, dans l'ordre des années */

// Les 22 années, de la plus ancienne à la plus récente
// YEARS[0] = "2003-04", YEARS[21] = "2024-25"
const YEARS = ["2003-04", "2004-05", "2005-06", "2006", "2007", "2008", "2009", "2010", "2011", "2012", "2013", "2014", "2015-16", "2016-17", "2017-18", "2018-19", "2019-20", "2020-21", "2021-22", "2022-23", "2023-24", "2024-25"];

// Un aliment = un titre, une unité et 3 listes de 22 valeurs
// (une valeur par année, dans le même ordre que YEARS)
const FOODS = {
  fruit: {
    title: "Britain's richest households have cut their fruit by 30% since 2003",
    subtitle: "Fruit bought per person per week (grams), 3-year average, UK",
    unit: "g",          // unité affichée
    decimals: 0,        // chiffres après la virgule
    poorest: [937.5, 954.21, 980.37, 1015.47, 1040.7, 995.59, 949.02, 884.36, 856.42, 842.23, 856.22, 866.39, 869.99, 875.42, 918.12, 922.84, 943.72, 948.99, 974.58, 925.31, 892.29, 880.99],
    richest: [1560.67, 1568.75, 1580.39, 1626.24, 1662.92, 1617.48, 1536.37, 1465.54, 1448.96, 1440.22, 1419.69, 1387.9, 1359.77, 1330.39, 1267.05, 1214.76, 1179.37, 1236.16, 1225.99, 1197.8, 1106.8, 1091.24],
    all: [1179.06, 1181.83, 1212.49, 1250.88, 1289.89, 1257.31, 1202.88, 1151.64, 1133.28, 1121.41, 1116.02, 1099.73, 1094.42, 1097.86, 1098.05, 1103.21, 1087.26, 1106.91, 1081.79, 1041.5, 977.94, 957.95]
  },
  veg: {
    title: "Rich and poor households alike are buying fewer vegetables than before the pandemic",
    subtitle: "Vegetables (excluding potatoes) bought per person per week (grams), 3-year average, UK",
    unit: "g",
    decimals: 0,
    poorest: [968.41, 977.29, 993.82, 1005.7, 1030.75, 993.72, 977, 936.08, 917.92, 910.61, 935.47, 938.92, 937.01, 879.16, 909.26, 933.59, 985.2, 1021.34, 1027.63, 1036.64, 951.62, 918.51],
    richest: [1251.65, 1256.81, 1282.99, 1316.97, 1348.93, 1350.63, 1333.98, 1308.38, 1293.13, 1278, 1269.43, 1282.49, 1303.1, 1323.92, 1332.73, 1327.52, 1319.49, 1372.92, 1358.23, 1335.81, 1226.53, 1202.24],
    all: [1088.43, 1091.26, 1110.86, 1130.6, 1143.89, 1130.02, 1117.79, 1104.72, 1094.64, 1089.04, 1088.1, 1085.44, 1089.13, 1097.5, 1114.59, 1129.61, 1133.58, 1179.51, 1160.06, 1136.31, 1046.84, 1027.42]
  },
  fish: {
    title: "The poorest households now buy a quarter less fish than in 2003",
    subtitle: "Fish bought per person per week (grams), 3-year average, UK",
    unit: "g",
    decimals: 0,
    poorest: [148.15, 149.69, 154.25, 159.87, 157.64, 150.97, 139.55, 133.14, 128.24, 123.9, 125.35, 126.78, 124.12, 116.93, 116.39, 120.79, 132.65, 134.09, 135.63, 126.52, 119.02, 111.43],
    richest: [179.8, 179.98, 186.57, 192.36, 199.32, 198.2, 190.74, 180.23, 175.94, 173.95, 171.33, 168.22, 168.12, 167.19, 162.8, 160.29, 159.57, 168.68, 164.87, 157.84, 143.24, 142.82],
    all: [156.11, 156.36, 160.54, 165.08, 167.57, 165.38, 161.22, 156.14, 151.36, 146.79, 145.17, 144.17, 144.13, 141.81, 139.98, 140.25, 143.3, 148.1, 144.92, 137.79, 127.06, 123.44]
  },
  bread: {
    title: "The poorest households buy 44% less bread than they did in 2003",
    subtitle: "Bread bought per person per week (grams), 3-year average, UK",
    unit: "g",
    decimals: 0,
    poorest: [781.56, 757.3, 744.88, 728.62, 719.85, 697.66, 681.25, 657.94, 648.59, 639.37, 630.06, 594.88, 564.68, 540.81, 543.15, 537.8, 535.63, 507.15, 498.17, 477.74, 469.19, 438.97],
    richest: [691.5, 672.29, 643.59, 636.38, 630.85, 629.54, 615.93, 605.56, 596.15, 581.34, 569.32, 540.28, 520.08, 493.27, 480.15, 468.14, 467.2, 480.48, 466.97, 463.79, 431.06, 419.29],
    all: [753.25, 728.18, 709.58, 697.54, 691.11, 677, 664.74, 650.62, 637.8, 624.04, 614.66, 592.49, 568.05, 543.64, 534.57, 527.02, 524.8, 515.65, 497.56, 477.27, 459.21, 450.1]
  },
  soft: {
    title: "Poorer households now buy fewer soft drinks than richer ones",
    subtitle: "Soft drinks bought per person per week (millilitres), 3-year average, UK",
    unit: "ml",
    decimals: 0,
    poorest: [1649.55, 1714.59, 1721.75, 1732.18, 1657.73, 1632.23, 1626.44, 1665.9, 1651.86, 1641.05, 1583.14, 1558.9, 1489.75, 1531.59, 1496.04, 1592.49, 1600.88, 1686.74, 1568.43, 1470.45, 1310.48, 1308.79],
    richest: [1641.38, 1692, 1683.95, 1665.8, 1577.44, 1602.92, 1530.05, 1591.17, 1579.8, 1555.15, 1518.67, 1493.24, 1497.16, 1456.2, 1350.01, 1326.62, 1363.89, 1618.68, 1638.37, 1606.22, 1511.5, 1454.55],
    all: [1799.73, 1830.28, 1817.67, 1778.92, 1728.95, 1716.95, 1675.48, 1689.03, 1673.05, 1657.98, 1638.84, 1611.29, 1587.27, 1573.59, 1559.67, 1584.54, 1600.36, 1702.04, 1712.03, 1651.96, 1565.58, 1492.64]
  },
  spend: {
    title: "In real terms, the poorest households spend a tenth less on food than before the pandemic",
    subtitle: "Spending on food and soft drinks for the home, per person per week, at 2024-25 prices (£), 3-year average, UK",
    unit: "£",
    decimals: 2,
    poorest: [31.31, 32.18, 33.04, 33.31, 33.13, 32.37, 31.38, 30.39, 29.36, 29.2, 28.73, 28.67, 28.32, 28.29, 29.34, 30.06, 31.55, 33, 33.14, 31.99, 28.99, 28.25],
    richest: [47.26, 47.73, 48.51, 49.12, 49.63, 48.31, 46.71, 45.15, 44.22, 43.67, 43.16, 43.36, 43.37, 43.84, 43.79, 44.24, 44.25, 47.19, 46.78, 44.92, 40.66, 39.07],
    all: [38.2, 38.78, 39.35, 39.72, 39.78, 38.99, 37.99, 37.04, 36.28, 35.87, 35.41, 35.27, 35.23, 35.77, 36.55, 37.27, 37.58, 38.97, 38.57, 37.21, 34.34, 33.36]
  }
};

/* Textes du panneau pour certaines années */
// ex. EVENTS["2008"] donne la phrase de 2008
const EVENTS = {
  '2008': 'Global food price crisis: UK food prices rise 9% in a year.',
  '2018-19': 'The soft drinks industry levy, a tax on sugary drinks, starts in April 2018.',
  '2020-21': 'COVID-19: lockdowns close restaurants, cafes and pubs.',
  '2022-23': "Food prices rise 14% in a year after Russia's invasion of Ukraine.",
  '2023-24': 'Food inflation peaks at 19.1% in April 2023.',
  '2024-25': 'Latest data. Food inflation falls back to about 2%.'
};

/* Repères sur le graphique */
// index = position de l'année dans YEARS
const MARKERS = [
  { label: 'COVID', index: YEARS.indexOf('2020-21'), type: 'band' },
  { label: 'Ukraine war', index: YEARS.indexOf('2022-23'), type: 'line' }
];
