export const eras = [
  { id: 1, name: "Origins & Scottish Reformation", shortName: "Scottish Reformation", dateRange: "1560–1638", color: [201,168,76], hexColor: "#C9A84C", description: "John Knox returns from Geneva to lead the Scottish Reformation. The Scottish Parliament abolishes papal authority, adopts the Scots Confession, and establishes Presbyterian church government with kirk sessions, presbyteries, synods, and a General Assembly.", keyTheme: "Presbyterian foundations" },
  { id: 2, name: "Covenanting Era", shortName: "Covenanting", dateRange: "1638–1690", color: [138,79,125], hexColor: "#8A4F7D", description: "The National Covenant (1638) and Solemn League and Covenant (1643) define a generation. The Westminster Assembly produces the Confession, Catechisms, and Directory. The 'Killing Times' under Charles II and James VII see hundreds of Covenanters martyred.", keyTheme: "Covenant and martyrdom" },
  { id: 3, name: "Establishment & Expansion", shortName: "Establishment", dateRange: "1690–1843", color: [86,130,89], hexColor: "#568259", description: "The Revolution Settlement re-establishes Presbyterianism in Scotland. In America, the Great Awakening divides Presbyterians into Old Side and New Side. Princeton Seminary is founded (1812). Presbyterianism becomes a major force in American life.", keyTheme: "Transatlantic growth" },
  { id: 4, name: "Divisions & Global Mission", shortName: "Global Mission", dateRange: "1843–1929", color: [163,75,75], hexColor: "#A34B4B", description: "The Disruption of 1843 splits the Church of Scotland. The Free Church sends missionaries worldwide. Princeton Seminary defends Reformed orthodoxy under Hodge, Warfield, and Machen. Korean Presbyterianism explodes in revival.", keyTheme: "Division and mission" },
];

export const eraIndex = {};
eras.forEach(e => { eraIndex[e.id] = e; });

export const locations = [
  { id: "edinburgh", name: "Edinburgh", modernName: "Edinburgh, Scotland", region: "Scotland", lat: 55.951, lng: -3.189, significance: "major", eras: [1,2,3,4], events: [
    { era: 1, order: 1, year: 1560, title: "Scottish Reformation Parliament", description: "Knox leads the Reformation Parliament which abolishes papal authority, adopts the Scots Confession, and establishes the First Book of Discipline. Edinburgh becomes the center of Scottish Presbyterianism.", figure: "John Knox" },
    { era: 4, order: 1, year: 1843, title: "The Disruption", description: "Thomas Chalmers leads 474 ministers out of the Church of Scotland over the issue of patronage, founding the Free Church of Scotland. The 'Disruption' is the defining event of 19th-century Scottish church history.", figure: "Thomas Chalmers" },
  ]},
  { id: "st-andrews", name: "St Andrews", modernName: "St Andrews, Fife", region: "Scotland", lat: 56.340, lng: -2.795, significance: "major", eras: [1], events: [
    { era: 1, order: 2, year: 1559, title: "Knox Preaches at St Andrews", description: "Knox preaches a series of electrifying sermons at St Andrews that spark iconoclasm and reform across Fife. His preaching at the university church becomes a turning point in the Scottish Reformation.", figure: "John Knox" },
  ]},
  { id: "geneva", name: "Geneva", modernName: "Geneva, Switzerland", region: "Switzerland", lat: 46.204, lng: 6.144, significance: "major", eras: [1], events: [
    { era: 1, order: 3, year: 1556, title: "Knox in Geneva", description: "Knox serves as pastor to the English exile congregation in Geneva and studies Calvin's church government. He calls Geneva 'the most perfect school of Christ since the Apostles.' The Genevan model profoundly shapes Scottish Presbyterianism.", figure: "John Knox" },
  ]},
  { id: "perth", name: "Perth", modernName: "Perth, Scotland", region: "Scotland", lat: 56.396, lng: -3.437, significance: "moderate", eras: [1], events: [
    { era: 1, order: 4, year: 1559, title: "Perth Riots", description: "After Knox preaches against idolatry at St John's Kirk, Perth erupts in reforming iconoclasm. Religious houses are sacked and images destroyed. Perth becomes the first major Scottish town to embrace the Reformation.", figure: "John Knox" },
  ]},
  { id: "aberdeen", name: "Aberdeen", modernName: "Aberdeen, Scotland", region: "Scotland", lat: 57.150, lng: -2.094, significance: "moderate", eras: [1], events: [
    { era: 1, order: 5, year: 1560, title: "Reformation Comes to Aberdeen", description: "Aberdeen, initially resistant, gradually accepts the Reformation. The university produces notable Reformed scholars. The region develops a distinctive tradition of northeast Scottish Presbyterianism.", figure: null },
  ]},
  { id: "stirling", name: "Stirling", modernName: "Stirling, Scotland", region: "Scotland", lat: 56.119, lng: -3.937, significance: "moderate", eras: [1], events: [
    { era: 1, order: 6, year: 1578, title: "Andrew Melville's Second Book of Discipline", description: "Andrew Melville, 'the second founder of Scottish Presbyterianism', presents the Second Book of Discipline, asserting the 'two kingdoms' doctrine — that Christ alone is Head of the Church, not the monarch.", figure: "Andrew Melville" },
  ]},
  { id: "zurich", name: "Zurich", modernName: "Zurich, Switzerland", region: "Switzerland", lat: 47.377, lng: 8.541, significance: "moderate", eras: [1], events: [
    { era: 1, order: 7, year: 1519, title: "Reformed Roots", description: "Zwingli's reformation in Zurich establishes foundational Reformed principles that would later shape Presbyterianism through Calvin's development of Reformed theology and church government.", figure: null },
  ]},
  { id: "greyfriars", name: "Greyfriars Kirk", modernName: "Edinburgh, Scotland", region: "Scotland", lat: 55.947, lng: -3.191, significance: "major", eras: [2], events: [
    { era: 2, order: 1, year: 1638, title: "National Covenant Signed", description: "On 28 February 1638, thousands gather at Greyfriars Kirk to sign the National Covenant, pledging to resist Charles I's attempt to impose episcopal worship on Scotland. Copies circulate across the country for mass signing.", figure: "Alexander Henderson" },
  ]},
  { id: "glasgow", name: "Glasgow", modernName: "Glasgow, Scotland", region: "Scotland", lat: 55.861, lng: -4.250, significance: "major", eras: [2], events: [
    { era: 2, order: 2, year: 1638, title: "Glasgow General Assembly", description: "The Glasgow General Assembly of 1638, chaired by Alexander Henderson, abolishes episcopacy in Scotland, deposes bishops, and reasserts full Presbyterian government. It is the most consequential Assembly since the Reformation.", figure: "Alexander Henderson" },
  ]},
  { id: "westminster", name: "Westminster", modernName: "Westminster, London", region: "England", lat: 51.499, lng: -0.125, significance: "major", eras: [2], events: [
    { era: 2, order: 3, year: 1643, title: "Westminster Assembly", description: "The Westminster Assembly convenes to reform the Church of England along Presbyterian lines. Scottish commissioners including Samuel Rutherford and Alexander Henderson play crucial roles. The Assembly produces the Westminster Standards.", figure: "Samuel Rutherford" },
  ]},
  { id: "bothwell", name: "Bothwell Bridge", modernName: "Bothwell, South Lanarkshire", region: "Scotland", lat: 55.807, lng: -4.084, significance: "moderate", eras: [2], events: [
    { era: 2, order: 4, year: 1679, title: "Battle of Bothwell Bridge", description: "A Covenanter army of 6,000 is routed by government forces under the Duke of Monmouth. 1,200 prisoners are held in Greyfriars Kirkyard. The defeat devastates organized Covenanter resistance.", figure: null },
  ]},
  { id: "drumclog", name: "Drumclog", modernName: "Near Strathaven, Lanarkshire", region: "Scotland", lat: 55.629, lng: -3.922, significance: "moderate", eras: [2], events: [
    { era: 2, order: 5, year: 1679, title: "Covenanter Victory at Drumclog", description: "A conventicle of armed Covenanters defeats a government dragoon force led by John Graham of Claverhouse at Drumclog. It is the Covenanters' greatest military victory.", figure: null },
  ]},
  { id: "airds-moss", name: "Airds Moss", modernName: "Near Auchinleck, Ayrshire", region: "Scotland", lat: 55.458, lng: -3.770, significance: "moderate", eras: [2], events: [
    { era: 2, order: 6, year: 1680, title: "Richard Cameron Killed", description: "Richard Cameron, 'the Lion of the Covenant', is killed at the Battle of Airds Moss. His followers, the 'Cameronians', maintain the most uncompromising Covenanting witness through the Killing Times.", figure: "Richard Cameron" },
  ]},
  { id: "sanquhar", name: "Sanquhar", modernName: "Sanquhar, Dumfries & Galloway", region: "Scotland", lat: 55.371, lng: -3.927, significance: "moderate", eras: [2], events: [
    { era: 2, order: 7, year: 1680, title: "Sanquhar Declaration", description: "Richard Cameron publicly reads the Sanquhar Declaration, disowning Charles II as king and declaring war on his tyranny. It is the most radical political statement of the Covenanting movement.", figure: "Richard Cameron" },
  ]},
  { id: "belfast", name: "Belfast", modernName: "Belfast, Northern Ireland", region: "Ireland", lat: 54.597, lng: -5.930, significance: "moderate", eras: [2], events: [
    { era: 2, order: 8, year: 1642, title: "Scots-Irish Presbyterianism", description: "Scottish settlers establish Presbyterian churches across Ulster. The first Irish presbytery is formed in 1642. Ulster Presbyterianism becomes a distinct tradition, later transplanted to the American frontier.", figure: null },
  ]},
  { id: "leiden", name: "Leiden", modernName: "Leiden, Netherlands", region: "Netherlands", lat: 52.160, lng: 4.494, significance: "moderate", eras: [2], events: [
    { era: 2, order: 9, year: 1650, title: "Scottish Exiles in Leiden", description: "Scottish Presbyterian ministers and students take refuge in Leiden during periods of persecution, connecting with Dutch Reformed theology and bringing continental influences back to Scotland.", figure: null },
  ]},
  { id: "philadelphia", name: "Philadelphia", modernName: "Philadelphia, PA", region: "United States", lat: 39.952, lng: -75.164, significance: "major", eras: [3], events: [
    { era: 3, order: 1, year: 1706, title: "First American Presbytery", description: "Francis Makemie organizes the first American presbytery in Philadelphia with seven ministers. This becomes the foundation of organized Presbyterianism in North America.", figure: null },
  ]},
  { id: "log-college", name: "Log College", modernName: "Warminster, PA", region: "United States", lat: 40.214, lng: -75.048, significance: "moderate", eras: [3], events: [
    { era: 3, order: 2, year: 1726, title: "William Tennent's Log College", description: "William Tennent establishes his 'Log College' in Pennsylvania to train revivalist ministers. The school, though humble, produces leaders of the Great Awakening including his sons Gilbert and William Jr.", figure: "William Tennent" },
  ]},
  { id: "princeton", name: "Princeton", modernName: "Princeton, NJ", region: "United States", lat: 40.349, lng: -74.659, significance: "major", eras: [3,4], events: [
    { era: 3, order: 3, year: 1812, title: "Princeton Seminary Founded", description: "Archibald Alexander founds Princeton Theological Seminary. Under Alexander, Charles Hodge, and B.B. Warfield, Princeton becomes the intellectual headquarters of Reformed orthodoxy in America.", figure: "Archibald Alexander" },
    { era: 4, order: 2, year: 1929, title: "Machen Leaves Princeton", description: "J. Gresham Machen leaves Princeton Seminary after its reorganization and founds Westminster Theological Seminary in Philadelphia, continuing the Old Princeton tradition of confessional Reformed theology.", figure: "J. Gresham Machen" },
  ]},
  { id: "charlotte", name: "Charlotte", modernName: "Charlotte, NC", region: "United States", lat: 35.227, lng: -80.843, significance: "moderate", eras: [3], events: [
    { era: 3, order: 4, year: 1775, title: "Mecklenburg Declaration", description: "Scots-Irish Presbyterians in Mecklenburg County adopt resolutions declaring independence from Britain — among the earliest such declarations in the colonies. Presbyterian influence on American democracy is profound.", figure: null },
  ]},
  { id: "pittsburgh", name: "Pittsburgh", modernName: "Pittsburgh, PA", region: "United States", lat: 40.441, lng: -79.996, significance: "moderate", eras: [3], events: [
    { era: 3, order: 5, year: 1802, title: "Western Expansion", description: "Pittsburgh becomes a gateway for Presbyterian expansion into the American West. Pittsburgh Theological Seminary (founded 1794 as Service Seminary) trains ministers for the frontier.", figure: null },
  ]},
  { id: "richmond", name: "Richmond", modernName: "Richmond, VA", region: "United States", lat: 37.541, lng: -77.436, significance: "moderate", eras: [4], events: [
    { era: 4, order: 3, year: 1861, title: "Southern Presbyterians", description: "The Presbyterian Church in the Confederate States is organized in Richmond. After the war, it continues as the PCUS (Southern Presbyterians), maintaining a distinct theological identity until reunion in 1983.", figure: null },
  ]},
  { id: "inverness", name: "Inverness", modernName: "Inverness, Scotland", region: "Scotland", lat: 57.478, lng: -4.224, significance: "moderate", eras: [3], events: [
    { era: 3, order: 6, year: 1800, title: "Highland Presbyterianism", description: "Inverness serves as the center of Highland Presbyterianism, where Gaelic-speaking ministers maintain a deeply pietistic Reformed tradition that resists Enlightenment influences.", figure: null },
  ]},
  { id: "dundee", name: "Dundee", modernName: "Dundee, Scotland", region: "Scotland", lat: 56.462, lng: -2.970, significance: "moderate", eras: [3], events: [
    { era: 3, order: 7, year: 1836, title: "Robert Murray McCheyne", description: "Robert Murray McCheyne becomes minister of St Peter's, Dundee, at age 23. His brief but extraordinary ministry (he dies at 29) makes him one of the most beloved figures in Scottish Presbyterian history.", figure: null },
  ]},
  { id: "seoul", name: "Seoul", modernName: "Seoul, South Korea", region: "Korea", lat: 37.567, lng: 126.978, significance: "major", eras: [4], events: [
    { era: 4, order: 4, year: 1884, title: "Korean Presbyterianism Begins", description: "Presbyterian missionaries arrive in Korea. The Korean Presbyterian Church becomes one of the largest and most dynamic in the world, with a distinctive theology blending Scottish Reformed orthodoxy and Korean spirituality.", figure: null },
  ]},
  { id: "pyongyang", name: "Pyongyang", modernName: "Pyongyang, North Korea", region: "Korea", lat: 39.019, lng: 125.738, significance: "moderate", eras: [4], events: [
    { era: 4, order: 5, year: 1907, title: "Pyongyang Revival", description: "The Great Pyongyang Revival of 1907 transforms Korean Christianity. Mass confession, repentance, and evangelistic zeal make Pyongyang 'the Jerusalem of the East' before the division of Korea.", figure: null },
  ]},
  { id: "calabar", name: "Calabar", modernName: "Calabar, Nigeria", region: "Nigeria", lat: 4.976, lng: 8.348, significance: "moderate", eras: [4], events: [
    { era: 4, order: 6, year: 1846, title: "Scottish Mission to Calabar", description: "The United Presbyterian Church sends missionaries to Calabar in present-day Nigeria. Mary Slessor becomes the most famous of these missionaries, serving for 39 years.", figure: null },
  ]},
  { id: "blantyre", name: "Blantyre", modernName: "Blantyre, Malawi", region: "Malawi", lat: -15.786, lng: 35.006, significance: "moderate", eras: [4], events: [
    { era: 4, order: 7, year: 1876, title: "Livingstone's Legacy", description: "The Church of Scotland establishes a mission station at Blantyre, Malawi, named after David Livingstone's birthplace. The Presbyterian tradition takes deep root in Malawi.", figure: null },
  ]},
  { id: "dunedin", name: "Dunedin", modernName: "Dunedin, New Zealand", region: "New Zealand", lat: -45.879, lng: 170.500, significance: "moderate", eras: [4], events: [
    { era: 4, order: 8, year: 1848, title: "Free Church Settlement", description: "Scottish Free Church settlers found Dunedin (from the Gaelic name for Edinburgh) as a thoroughly Presbyterian settlement. The city's university, schools, and civic institutions reflect Scottish Presbyterian values.", figure: null },
  ]},
  { id: "new-york", name: "New York City", modernName: "New York, NY", region: "United States", lat: 40.713, lng: -74.006, significance: "moderate", eras: [3], events: [
    { era: 3, order: 8, year: 1750, title: "American Presbyterian Growth", description: "New York becomes a center of American Presbyterianism. The Synod of New York and the College of New Jersey (Princeton) represent the growing institutional strength of colonial Presbyterians.", figure: null },
  ]},
];

export const routes = [
  { era: 1, path: [[6.144, 46.204], [-2.795, 56.340], [-3.189, 55.951], [-3.437, 56.396]] },
  { era: 2, path: [[-3.191, 55.947], [-4.250, 55.861], [-0.125, 51.499]] },
  { era: 2, path: [[-3.189, 55.951], [-3.922, 55.629], [-4.084, 55.807], [-3.770, 55.458], [-3.927, 55.371]] },
  { era: 3, path: [[-75.164, 39.952], [-75.048, 40.214], [-74.659, 40.349], [-74.006, 40.713]] },
  { era: 3, path: [[-75.164, 39.952], [-79.996, 40.441], [-80.843, 35.227]] },
  { era: 4, path: [[-3.189, 55.951], [8.348, 4.976], [35.006, -15.786], [170.500, -45.879]] },
  { era: 4, path: [[-3.189, 55.951], [126.978, 37.567], [125.738, 39.019]] },
];

export const figures = [
  { id: "knox", name: "John Knox", years: "c. 1514–1572", role: "Father of Scottish Presbyterianism", bio: "Former galley slave who led the Scottish Reformation, establishing Presbyterian government. His 'History of the Reformation in Scotland' remains a primary source." },
  { id: "calvin", name: "John Calvin", years: "1509–1564", role: "Theological Foundation", bio: "Genevan reformer whose 'Institutes' and church government model became the theological bedrock of Presbyterianism worldwide." },
  { id: "melville", name: "Andrew Melville", years: "1545–1622", role: "Second Founder of Presbyterianism", bio: "Told James VI that he was 'God's silly vassal' and asserted the 'two kingdoms' doctrine — that Christ alone is Head of the Church." },
  { id: "rutherford", name: "Samuel Rutherford", years: "c. 1600–1661", role: "Lex Rex Author", bio: "St Andrews professor whose 'Lex Rex' argued law is king (not king is law). The book was publicly burned but its ideas influenced constitutional government." },
  { id: "henderson", name: "Alexander Henderson", years: "c. 1583–1646", role: "National Covenant Drafter", bio: "Drafted the National Covenant and chaired the Glasgow Assembly. As a Scottish commissioner at Westminster, he shaped the confession that bears that assembly's name." },
  { id: "cameron", name: "Richard Cameron", years: "c. 1648–1680", role: "The Lion of the Covenant", bio: "Field preacher who maintained the most uncompromising Covenanting witness. Killed at Airds Moss. The Cameronian regiment was later named in his honor." },
  { id: "renwick", name: "James Renwick", years: "1662–1688", role: "Last Covenanter Martyr", bio: "The last Covenanter to be executed, hanged in Edinburgh at age 26. Within months, the Revolution of 1688 brought the religious freedom he died for." },
  { id: "tennent", name: "William Tennent", years: "1673–1746", role: "Log College Founder", bio: "Irish-born minister who founded the 'Log College' in Pennsylvania, training revivalist preachers who shaped the Great Awakening." },
  { id: "witherspoon", name: "John Witherspoon", years: "1723–1794", role: "Princeton President & Founding Father", bio: "Scottish minister who became president of Princeton and the only clergyman to sign the Declaration of Independence." },
  { id: "alexander", name: "Archibald Alexander", years: "1772–1851", role: "Princeton Seminary Founder", bio: "Founded Princeton Theological Seminary in 1812, establishing the institution that would define Reformed orthodoxy in America for over a century." },
  { id: "hodge", name: "Charles Hodge", years: "1797–1878", role: "Princeton Theologian", bio: "Taught at Princeton for 56 years, training over 3,000 ministers. His 3-volume 'Systematic Theology' became the standard Reformed textbook." },
  { id: "chalmers", name: "Thomas Chalmers", years: "1780–1847", role: "Free Church Leader", bio: "Led the Disruption of 1843, founding the Free Church of Scotland. His vision combined evangelical zeal with social reform." },
  { id: "warfield", name: "B.B. Warfield", years: "1851–1921", role: "Princeton Defender of Orthodoxy", bio: "Last of the great Princeton theologians, defending biblical inerrancy and Reformed orthodoxy against modernism." },
  { id: "machen", name: "J. Gresham Machen", years: "1881–1937", role: "Westminster Seminary Founder", bio: "Left Princeton after its reorganization and founded Westminster Seminary and the OPC, continuing confessional Presbyterianism." },
  { id: "edwards", name: "Jonathan Edwards", years: "1703–1758", role: "Great Awakening Theologian", bio: "America's greatest theologian, whose preaching at Northampton and writings on revival shaped the Great Awakening and Reformed theology." },
];

export const timeline = [
  { year: 1519, era: 1, title: "Reformed Roots in Zurich", locationId: "zurich", locationName: "Zurich" },
  { year: 1556, era: 1, title: "Knox in Geneva", locationId: "geneva", locationName: "Geneva" },
  { year: 1559, era: 1, title: "Knox at St Andrews", locationId: "st-andrews", locationName: "St Andrews" },
  { year: 1560, era: 1, title: "Scottish Reformation", locationId: "edinburgh", locationName: "Edinburgh" },
  { year: 1578, era: 1, title: "Second Book of Discipline", locationId: "stirling", locationName: "Stirling" },
  { year: 1638, era: 2, title: "National Covenant Signed", locationId: "greyfriars", locationName: "Greyfriars Kirk" },
  { year: 1638, era: 2, title: "Glasgow General Assembly", locationId: "glasgow", locationName: "Glasgow" },
  { year: 1642, era: 2, title: "Ulster Presbyterianism", locationId: "belfast", locationName: "Belfast" },
  { year: 1643, era: 2, title: "Westminster Assembly", locationId: "westminster", locationName: "Westminster" },
  { year: 1679, era: 2, title: "Battle of Drumclog", locationId: "drumclog", locationName: "Drumclog" },
  { year: 1679, era: 2, title: "Bothwell Bridge", locationId: "bothwell", locationName: "Bothwell Bridge" },
  { year: 1680, era: 2, title: "Sanquhar Declaration", locationId: "sanquhar", locationName: "Sanquhar" },
  { year: 1680, era: 2, title: "Cameron at Airds Moss", locationId: "airds-moss", locationName: "Airds Moss" },
  { year: 1706, era: 3, title: "First American Presbytery", locationId: "philadelphia", locationName: "Philadelphia" },
  { year: 1726, era: 3, title: "Tennent's Log College", locationId: "log-college", locationName: "Log College" },
  { year: 1775, era: 3, title: "Mecklenburg Declaration", locationId: "charlotte", locationName: "Charlotte" },
  { year: 1812, era: 3, title: "Princeton Seminary Founded", locationId: "princeton", locationName: "Princeton" },
  { year: 1836, era: 3, title: "McCheyne in Dundee", locationId: "dundee", locationName: "Dundee" },
  { year: 1843, era: 4, title: "The Disruption", locationId: "edinburgh", locationName: "Edinburgh" },
  { year: 1846, era: 4, title: "Calabar Mission", locationId: "calabar", locationName: "Calabar" },
  { year: 1848, era: 4, title: "Dunedin Founded", locationId: "dunedin", locationName: "Dunedin" },
  { year: 1876, era: 4, title: "Blantyre Mission", locationId: "blantyre", locationName: "Blantyre" },
  { year: 1884, era: 4, title: "Korea Mission Begins", locationId: "seoul", locationName: "Seoul" },
  { year: 1907, era: 4, title: "Pyongyang Revival", locationId: "pyongyang", locationName: "Pyongyang" },
  { year: 1929, era: 4, title: "Machen Leaves Princeton", locationId: "princeton", locationName: "Princeton" },
];