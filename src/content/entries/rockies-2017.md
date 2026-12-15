---
kind: journal
title: The Rockies
short: Rockies
summary: Nine days in the Canadian Rockies in July 2017, from Banff into Yoho, up the Icefields Parkway to Jasper, and back down to Lake O'Hara.
date: 2017-07-07
place: Canadian Rockies
draft: false
cover:
  src: rockies-2017/img_3037.jpg
  width: 4000
  height: 2666
  alt: "Two people on a rock above Lake O'Hara and Mary Lake, the peaks beyond in the late sun."
  taken: "2017-07-14"
  camera: "Canon EOS 6D"
  lens: "EF24-105mm f/4L IS USM"
  settings: "24mm · f/9 · 1/50s · ISO 100"
map: rockies
# Names on the map that are not stops.
landmarks:
  - { name: Jasper, lat: 52.873, lon: -118.081 }
  - { name: Lake Louise, lat: 51.425, lon: -116.177 }
  - { name: Alberta, lat: 52.45, lon: -116.0 }
  - { name: British Columbia, lat: 51.75, lon: -117.55 }
route:
  - place: Banff
    lat: 51.178
    lon: -115.571
    label: right
    dates: 7 July
    text: "Into the mountains at Banff: Lake Minnewanka and Two Jack Lake in the afternoon, then west along the Bow Valley Parkway."
    about: |
      Banff is Canada's oldest national park, set aside in 1885 after railway workers came upon hot springs in a cave on the side of Sulphur Mountain.

      Lake Minnewanka, "Water of the Spirits" to the Stoney Nakoda, is partly made: dams in 1912 and 1941 raised it by about 30 m and drowned the little resort village of Minnewanka Landing, whose foundations divers still visit.

      Morant's Curve, where the railway bends along the Bow, is named after Nicholas Morant, the Canadian Pacific photographer who spent decades making pictures of trains on it for the company's posters.
    rows:
      - img_9526
      - [img_9528, img_9539]
      - img_9551
      - text: "Two Jack Lake, next door."
      - img_9562
      - [img_9560, img_9574, img_9575]
      - text: "West along the Bow Valley Parkway, past an elk in the grass and the railway at Morant's Curve."
      - [img_9582, img_9587]
      - img_9604
      - [img_9612, img_9617]
      - img_9644
      - img_9658
  - place: Wapta Falls
    lat: 51.204
    lon: -116.585
    by: road
    via: [[51.399, -116.127]]
    label: left
    dates: 9 July
    text: "Over the divide into Yoho, and an evening walk to Wapta Falls on the Kicking Horse River."
    about: |
      Wapta Falls is the biggest waterfall on the Kicking Horse River: the whole river drops about 30 m over a ledge some 150 m wide.

      The river got its name near here in 1858. James Hector, the geologist of the Palliser Expedition, was kicked in the chest by his packhorse and knocked out cold, and the story goes that his men had begun to dig his grave by the time he came round.

      Wapta is the Stoney word for river.
    rows:
      - img_0416
      - [img_0358, img_0381]
      - img_0382
      - [img_0392, img_0402]
      - [img_0421, img_0427]
      - img_0454
      - text: "Back across the river flats in the last of the light."
      - [img_0473, img_0505]
      - [img_0526, img_0529]
      - img_0534
      - [img_0551, img_0572]
  - place: Sherbrooke Lake
    lat: 51.455
    lon: -116.385
    by: road
    label: right
    dates: 10 July
    text: "A morning by the river, then up past Sherbrooke Lake to the meadows and waterfalls above it, under low cloud."
    about: |
      Sherbrooke Lake sits in a hanging valley just west of Kicking Horse Pass, where the railway and the highway cross the Continental Divide.

      Coming down from the pass into Yoho, the first railway ran straight down the Big Hill, a 4.5% grade, the steepest of any main line in North America. Runaways and wrecks were common until 1909, when the Spiral Tunnels looped the line through the mountains on either side of the valley to ease it.

      Long freight trains are longer than the tunnels, so from the viewpoint on the highway you can see one coming out of the mountain above its own tail going in.
    # A trail map of its own (scripts/hike.py): walks routed along the trails
    # through waypoints typed by hand (trailheads, passes, lakes), never photo GPS.
    hike:
      box: [-116.425, 51.435, -116.335, 51.488]
      labels: [Sherbrooke Lake, Wapta Lake, Paget Peak, Mount Ogden]
      walks:
        - name: Sherbrooke Lake and the valley above
          date: 10 July
          back: true
          points: [[51.4413, -116.3525], [51.4640, -116.3885], [51.4790, -116.4025]]
    rows:
      - img_0682
      - [img_0602, img_0642]
      - [img_0718, img_0746, img_0756]
      - img_0765
      - [img_0766, img_0800, img_0806]
      - img_0809
      - [img_0811-edit, img_0844]
      - [img_0850, img_0883, img_0888]
      - text: "Evening under Cathedral Crags, and the Kicking Horse at dusk."
      - [img_0963, img_0946]
      - [img_0988, img_0998, img_1001]
  - place: Takakkaw Falls
    lat: 51.4998
    lon: -116.4747
    by: road
    label: above
    dates: 11 July
    text: "Up the Yoho Valley to Takakkaw Falls, and on along the river on foot to Laughing Falls and Twin Falls."
    about: |
      Takakkaw Falls drops more than 300 m from the lip of the valley, 254 m of it in its main fall: one of the highest waterfalls in Canada. Its name is Cree, roughly "it is magnificent".

      It is fed by the Daly Glacier, on the Waputik Icefield above, so it runs hardest on hot summer afternoons and slows to a trickle by winter.

      Yoho is also a Cree expression of awe and wonder. Further up the valley, the Twin Falls Tea House was built by the Canadian Pacific Railway in 1923–24 and still runs without electricity.
    # A trail map of its own (scripts/hike.py): walks routed along the trails
    # through waypoints typed by hand (trailheads, passes, lakes), never photo GPS.
    hike:
      box: [-116.545, 51.493, -116.465, 51.552]
      labels: [Takakkaw Falls, Point Lace Falls, Laughing Falls, Twin Falls, Lake Duchesnay, Marpole Lake, Takakkaw Peak]
      walks:
        - name: Laughing Falls and Twin Falls
          date: 11 July
          back: true
          points: [[51.4977, -116.4830], [51.5300, -116.5075], [51.5425, -116.5265], [51.5452, -116.5337]]
    rows:
      - [img_1004, img_1016, img_1026]
      - [img_1033, img_1055]
      - [img_1087, img_1105, img_1122, img_1128]
      - text: "Laughing Falls, and Twin Falls further on."
      - [img_1147, img_1157, img_1168]
      - [img_1169, img_1187]
      - [img_1207, img_1223, img_1306]
      - text: "The long walk out."
      - [img_1351, img_1362]
      - [img_1371, img_1448]
  - place: Emerald Lake
    lat: 51.443
    lon: -116.533
    by: road
    label: left
    dates: 11 July
    text: "The Kicking Horse at the Natural Bridge, then Emerald Lake as the light went, hazy and perfectly still, and the Natural Bridge again in the dark."
    about: |
      Emerald Lake gets its colour from rock flour: rock ground as fine as dust by glaciers and washed into the lake, where it hangs in the water and scatters the green and blue of the light.

      It was found by outsiders in 1882, when the guide Tom Wilson went looking for his horses, which had strayed. The same summer Stoney guides had taken him to Lake Louise.

      Just down the road, the Kicking Horse River has worn its way under a ledge of limestone: the Natural Bridge.
    rows:
      - [img_1465, img_1477]
      - img_1494
      - text: "Emerald Lake at dusk."
      - img_1592
      - [img_1507, img_1521]
      - img_1540
      - [img_1570, img_1554]
      - [img_1601, img_1586, img_1632]
      - [img_1669, img_1685]
  - place: Moraine Lake
    lat: 51.3217
    lon: -116.186
    by: road
    label: right
    dates: 12 July
    text: "Moraine Lake in the morning, under the Valley of the Ten Peaks."
    about: |
      Moraine Lake sat on the back of the Canadian twenty-dollar bill in the 1969 and 1979 series.

      Its name is a mistake. The explorer Walter Wilcox, in 1899, took the great pile of rubble at its outlet for a glacial moraine. Most of it is a rockslide, come down from the Tower of Babel beside it.

      The Valley of the Ten Peaks behind it was first numbered in Stoney, one to ten; most of the peaks have since been given English names.
    rows:
      - img_1719
      - [img_1701, img_1733, img_1742]
      - [img_1787-edit, img_1789]
  - place: Peyto Lake
    lat: 51.7175
    lon: -116.5125
    by: road
    label: right
    dates: 12 July
    text: "North up the Icefields Parkway: Peyto Lake from the lookout, then Waterfowl Lake under Mount Chephren."
    about: |
      Peyto Lake is named after Bill Peyto, an English-born mountain guide and later park warden, known for his temper and his skill in the backcountry, who is said to have camped by it.

      Its colour, like the other glacial lakes, is rock flour, washed down from the Peyto Glacier. The lookout is just below Bow Summit, the highest point on the Icefields Parkway.
    rows:
      - [img_1850, img_1883, img_1903]
      - img_1906
      - [img_1919, img_1971]
  - place: Sunwapta Falls
    lat: 52.532
    lon: -117.645
    by: road
    label: left
    dates: 12 July
    text: "A waterfall by the road, and Sunwapta Falls in its canyon."
    about: |
      Sunwapta is Stoney for turbulent water. Here the Sunwapta River turns sharply and drops into a narrow limestone canyon on its way to the Athabasca.

      The Icefields Parkway, which links Lake Louise and Jasper along the Divide, was built from 1931 to 1940 as a Depression relief project, much of it by hand, and opened in 1940.
    rows:
      - [img_1981, img_1994]
  - place: Maligne Lake
    lat: 52.7265
    lon: -117.6405
    by: road
    via: [[52.905, -118.035]]
    label: right
    dates: 12 July
    text: "On past Jasper to Maligne Lake for the evening."
    about: |
      Maligne Lake, about 22 km long, is the largest natural lake in the Canadian Rockies. The name is French for wicked, given in 1846 by the missionary Pierre-Jean De Smet to the river that drains it, for how hard it was to cross.

      Mary Schäffer reached it in 1908, following a map drawn from memory by the Stoney guide Samson Beaver, and her account made it known. The red and white boathouse was built in 1928 by the outfitter Curly Phillips.

      Medicine Lake, on the way down, all but disappears every autumn. It drains through sinkholes in its bed into one of the largest underground river systems known, and the water comes back up kilometres away, in Maligne Canyon and the lakes near Jasper.
    rows:
      - [img_2035, img_2025]
      - [img_2050, img_2077]
      - text: "Sunset and stars on the way back down, at Medicine Lake."
      - [img_2104, img_2113]
      - [img_2142, img_2145]
  - place: Athabasca Falls
    lat: 52.6645
    lon: -117.8835
    by: road
    label: left
    dates: 13 July
    text: "Heading back south: a dock on a still lake in the morning, then Athabasca Falls."
    about: |
      Athabasca Falls is not high, about 23 m, but the whole Athabasca River goes over it, through a gap in a ledge of hard quartzite, and has cut a narrow canyon and smooth potholes into the softer rock below.

      The river runs north from the Columbia Icefield and, by way of the Mackenzie, ends in the Arctic Ocean.
    rows:
      - img_2161
      - [img_2171, img_2186]
  - place: Columbia Icefield
    lat: 52.219
    lon: -117.234
    by: road
    label: right
    dates: 13 July
    text: "The Columbia Icefield, and up Wilcox Pass for the view back over the glaciers, with bighorn sheep on the snow."
    about: |
      The Columbia Icefield is the largest in the Rockies, more than 200 square kilometres of ice along the Continental Divide. Its meltwater runs to three oceans: the Pacific by the Columbia, the Arctic by the Athabasca, and the Atlantic by the North Saskatchewan and Hudson Bay.

      The Athabasca Glacier, the tongue of it you can walk up to, has shrunk back more than 1.5 km in the last 125 years and is still losing several metres a year. Signs along the path mark where its edge was.

      Wilcox Pass is named after Walter Wilcox, who went over it in 1896. The glacier then reached across the valley floor, and the pass was the way around it.
    # A trail map of its own (scripts/hike.py): walks routed along the trails
    # through waypoints typed by hand (trailheads, passes, lakes), never photo GPS.
    hike:
      box: [-117.255, 52.203, -117.18, 52.241]
      labels: [Wilcox Pass, Sunwapta Lake, {name: Athabasca Glacier, kind: glacier, at: [52.2055, -117.2425]}]
      walks:
        - name: Wilcox Pass
          date: 13 July
          back: true
          points: [[52.2204, -117.1892], [52.2362, -117.2135]]
    rows:
      - img_2225
      - [img_2264, img_2267]
      - text: "Up Wilcox Pass."
      - [img_2282, img_2298]
      - img_2307
      - [img_2314, img_2324, img_2351]
      - img_2377
      - [img_2397, img_2442]
      - img_2451
      - img_2470
      - img_2485
      - text: "Then south down the parkway in the evening."
      - [img_2539, img_2567]
      - img_2569
      - img_2586-edit
  - place: "Lake O'Hara"
    lat: 51.356
    lon: -116.336
    by: road
    label: below
    dates: 14–15 July
    text: "Two days at Lake O'Hara: up to Lake McArthur and back around the bowl to Opabin Prospect, high over Mary Lake and Lake O'Hara, and the next day the Alpine Circuit, around the lake by its high ledges."
    about: |
      No private cars go up the road to Lake O'Hara. The way in is a Parks Canada bus with a strictly limited number of seats a day, or 11 km on foot, a limit that keeps the area as quiet and unworn as it is.

      Most of the trails around the lake were laid out and built by two men, Tommy Link and Lawrence Grassi, an Italian-born coal miner turned trail builder. The stone steps on the climb to Lake Oesa are Grassi's.

      Lake McArthur is named after J. J. McArthur, a Dominion Land Surveyor who mapped these mountains in the 1880s and 1890s.
    voice: "We knew Lake O'Hara was a bucket-list spot, but it's almost impossible to get a reservation for the bus in. Early in the trip we met a nice couple at a campsite who told us the trick was to be flexible and just keep calling for cancellations. We took their advice, and got in at the tail end of our trip."
    # A trail map of its own (scripts/hike.py): walks routed along the trails
    # through waypoints typed by hand (trailheads, passes, lakes), never photo GPS.
    hike:
      box: [-116.366, 51.329, -116.296, 51.371]
      labels: [Lake O'Hara, Mary Lake, Schaffer Lake, Lake McArthur, Lake Oesa, Opabin Lake, Wiwaxy Gap, McArthur Pass, Yukness Mountain, {name: Opabin Prospect, kind: view, at: [51.3497, -116.3286]}]
      walks:
        - name: Lake McArthur and Opabin Prospect
          date: 14 July
          points: [[51.3573, -116.3386], [51.3484, -116.3496], [51.3372, -116.3466], [51.3492, -116.3494], [51.3469, -116.3400], [51.3467, -116.3291], [51.3497, -116.3286], [51.3530, -116.3341], [51.3558, -116.3410]]
        - name: The Alpine Circuit
          date: 15 July
          points: [[51.3573, -116.3386], [51.3654, -116.3246], [51.3617, -116.3156], [51.3555, -116.3089], [51.3512, -116.3208], [51.3432, -116.3162], [51.3494, -116.3232], [51.3545, -116.3355]]
    rows:
      - [img_2694, img_2648]
      - [img_2713, img_2737, img_2755]
      - img_2789
      - [img_2843, img_2892]
      - img_3037
      - text: "Evening along the lakeshore."
      - [img_3046, img_3074, img_3081]
      - img_3088
      - [img_3092, img_3102]
      - [img_3117, img_3143, img_3164]
      - text: "The next day, the Alpine Circuit: up by Wiwaxy, over to Lake Oesa, along the Yukness Ledges and back down by Opabin."
      - img_3200
      - [img_3185, img_3222]
      - img_3228
      - [img_3287, img_3299]
      - [img_3338, img_3346]
      - img_3380
      - [img_3419, img_3435]
      - [img_3486, img_3509]
      - [img_3518, img_3568, img_3583]
      - img_3627
      - img_3638
      - [img_3643, img_3666]
      - img_3691
      - [img_3698, img_3708, img_3722]
      - text: "The last evening."
      - [img_3737, img_3760]
photos:
  - src: rockies-2017/img_9526.jpg
    width: 4000
    height: 2666
    alt: "A woman standing on a rock above Lake Minnewanka, its blue water running back between the mountains."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/100s · ISO 100"
  - src: rockies-2017/img_9528.jpg
    width: 2667
    height: 4000
    alt: "Two people sitting on a little beach in a cove of grey rock, the lake running back between the mountains."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/125s · ISO 100"
  - src: rockies-2017/img_9539.jpg
    width: 4000
    height: 2666
    alt: "People along the shore of Lake Minnewanka by the boat dock, a long line of forest and peaks beyond."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/9 · 1/100s · ISO 100"
  - src: rockies-2017/img_9551.jpg
    width: 4000
    height: 2666
    alt: "A ground squirrel sitting up on a rock."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/4.5 · 1/4000s · ISO 6400"
  - src: rockies-2017/img_9562.jpg
    width: 4000
    height: 2666
    alt: "Two Jack Lake, a little island of spruce off the point and Mount Rundle behind."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "60mm · f/4.5 · 1/4000s · ISO 800"
  - src: rockies-2017/img_9560.jpg
    width: 2667
    height: 4000
    alt: "Two paddleboarders far out on Two Jack Lake under the mountains."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "80mm · f/4.5 · 1/4000s · ISO 400"
  - src: rockies-2017/img_9574.jpg
    width: 2667
    height: 4000
    alt: "A paddler in an orange inflatable boat on the green water of Two Jack Lake."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/10 · 1/100s · ISO 200"
  - src: rockies-2017/img_9575.jpg
    width: 2666
    height: 4000
    alt: "Looking down through the shrubs to Two Jack Lake's beach and a pair of red chairs."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "28mm · f/10 · 1/40s · ISO 100"
  - src: rockies-2017/img_9582.jpg
    width: 4000
    height: 2666
    alt: "A bull elk with antlers in velvet, standing in the long grass by the road."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/4 · 1/100s · ISO 160"
  - src: rockies-2017/img_9587.jpg
    width: 2666
    height: 4000
    alt: "The Bow Valley Parkway curving through the forest under Castle Mountain, a camper coming the other way."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "97mm · f/9 · 1/80s · ISO 320"
  - src: rockies-2017/img_9604.jpg
    width: 4000
    height: 2666
    alt: "A creek running over rounded stones in the forest."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/20 · 1s · ISO 100"
  - src: rockies-2017/img_9612.jpg
    width: 4000
    height: 2666
    alt: "A man walking away down the middle of the railway line through the forest."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/22 · 1/2s · ISO 100"
  - src: rockies-2017/img_9617.jpg
    width: 4000
    height: 2666
    alt: "A stream running fast over its stony bed, the mountains beyond the trees."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/14 · 1/5s · ISO 100"
  - src: rockies-2017/img_9644.jpg
    width: 4000
    height: 2666
    alt: "A red freight train rounding the bend of the Bow River at Morant's Curve, the peaks behind."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/5 · 1/125s · ISO 100"
  - src: rockies-2017/img_9658.jpg
    width: 4000
    height: 2666
    alt: "A man standing in a meadow of daisies, a wide valley opening between the mountains."
    taken: "2017-07-07"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/160s · ISO 100"
  - src: rockies-2017/img_0416.jpg
    width: 4000
    height: 2666
    alt: "Wapta Falls across the river, the logjam at its foot and the mountains above."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/9 · 1/60s · ISO 100"
  - src: rockies-2017/img_0358.jpg
    width: 4000
    height: 2667
    alt: "A woman on the edge of the canyon above Wapta Falls, its spray rising in front of the mountains."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/14 · 1s · ISO 100"
  - src: rockies-2017/img_0381.jpg
    width: 2667
    height: 4000
    alt: "Two people crossing the logjam below Wapta Falls."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/18 · 2s · ISO 100"
  - src: rockies-2017/img_0382.jpg
    width: 4000
    height: 2666
    alt: "A woman standing on the logjam in the river below Wapta Falls."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/18 · 2s · ISO 100"
  - src: rockies-2017/img_0392.jpg
    width: 2666
    height: 4000
    alt: "The clear, shallow river below Wapta Falls, its stones showing through the water."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/20 · 2s · ISO 100"
  - src: rockies-2017/img_0402.jpg
    width: 4000
    height: 2667
    alt: "The river running away from the falls along a stony shore."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/25s · ISO 100"
  - src: rockies-2017/img_0421.jpg
    width: 2667
    height: 4000
    alt: "A rainbow in the spray of Wapta Falls, driftwood piled on the shore below."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 100"
  - src: rockies-2017/img_0427.jpg
    width: 4000
    height: 2667
    alt: "A woman in silhouette on the trail above the falls, the evening light behind her."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/30s · ISO 160"
  - src: rockies-2017/img_0454.jpg
    width: 4000
    height: 2667
    alt: "Evening sun through the forest on the walk back."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/4000s · ISO 6400"
  - src: rockies-2017/img_0473.jpg
    width: 4000
    height: 2666
    alt: "The Kicking Horse River spread wide and shallow over its gravel bed in the evening."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/30s · ISO 160"
  - src: rockies-2017/img_0505.jpg
    width: 4000
    height: 2667
    alt: "Pink flowers on the riverbank, the last light on the mountain above."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/20 · 3.2s · ISO 100"
  - src: rockies-2017/img_0526.jpg
    width: 2666
    height: 4000
    alt: "Pink flowers along a channel of the river, a still pool holding the evening sky."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/22 · 1.3s · ISO 100"
  - src: rockies-2017/img_0529.jpg
    width: 4000
    height: 2667
    alt: "The last sun on the forest across the river flats, the clouds reflected in a pool."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/13 · 1/1s · ISO 100"
  - src: rockies-2017/img_0534.jpg
    width: 4000
    height: 2667
    alt: "The braided river spreading across its valley, a row of peaks in the distance."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "45mm · f/9 · 1/40s · ISO 100"
  - src: rockies-2017/img_0551.jpg
    width: 4000
    height: 2666
    alt: "A trailer crossing the bridge over the river, the mountain above it lit by the last sun."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/4000s · ISO 100"
  - src: rockies-2017/img_0572.jpg
    width: 2666
    height: 4000
    alt: "Campers parked under the trees at dusk, a mountain rising above them."
    taken: "2017-07-09"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "47mm · f/11 · 1/50s · ISO 2500"
  - src: rockies-2017/img_0682.jpg
    width: 4000
    height: 2666
    alt: "The trail along the shore of Sherbrooke Lake, its water a bright turquoise, snowy peaks at its head."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/11 · 1/60s · ISO 100"
  - src: rockies-2017/img_0602.jpg
    width: 2667
    height: 4000
    alt: "The milky river spreading across its wide gravel flats under a hazy mountain wall."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "88mm · f/10 · 1/125s · ISO 100"
  - src: rockies-2017/img_0642.jpg
    width: 4000
    height: 2666
    alt: "Someone at a picnic table under a pair of spruces beside the river, the mountains behind."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "45mm · f/10 · 1/50s · ISO 100"
  - src: rockies-2017/img_0718.jpg
    width: 2667
    height: 4000
    alt: "Sunken logs under clear water at the head of the lake."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/11 · 1/80s · ISO 100"
  - src: rockies-2017/img_0746.jpg
    width: 2667
    height: 4000
    alt: "The creek tumbling down its gorge, the turquoise lake far below."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "32mm · f/11 · 1/40s · ISO 100"
  - src: rockies-2017/img_0756.jpg
    width: 4000
    height: 2666
    alt: "A woman sitting in the grass beside a milky creek."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/11 · 1/40s · ISO 100"
  - src: rockies-2017/img_0765.jpg
    width: 4000
    height: 2666
    alt: "A green meadow ringed by forest, a cliffed peak under heavy cloud."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "60mm · f/11 · 1/60s · ISO 160"
  - src: rockies-2017/img_0766.jpg
    width: 2667
    height: 4000
    alt: "A thin waterfall falling down a forested cliff."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/11 · 1/100s · ISO 200"
  - src: rockies-2017/img_0800.jpg
    width: 2666
    height: 4000
    alt: "The creek rushing down through the forest, a peak beyond the trees."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/10 · 1/8s · ISO 200"
  - src: rockies-2017/img_0806.jpg
    width: 4000
    height: 2667
    alt: "The creek rushing over boulders through the forest."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/6s · ISO 320"
  - src: rockies-2017/img_0809.jpg
    width: 4000
    height: 2666
    alt: "A woman walking into a wide green meadow, the valley closing in under low cloud."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/11 · 1/40s · ISO 320"
  - src: rockies-2017/img_0811-edit.jpg
    width: 2666
    height: 4000
    alt: "A stream winding through the meadow toward snowy peaks."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "60mm · f/11 · 1/30s · ISO 320"
  - src: rockies-2017/img_0844.jpg
    width: 4000
    height: 2667
    alt: "A man sitting on a log above the gorge, the creek running down the valley to the lake."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/18 · 1s · ISO 100"
  - src: rockies-2017/img_0850.jpg
    width: 2666
    height: 4000
    alt: "A waterfall pouring down a rocky chute in the forest."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/20 · 1/2s · ISO 100"
  - src: rockies-2017/img_0883.jpg
    width: 4000
    height: 2666
    alt: "Bleached logs piled at the end of the lake, the snowy peaks beyond under cloud."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/8 · 1/30s · ISO 100"
  - src: rockies-2017/img_0888.jpg
    width: 2666
    height: 4000
    alt: "A tangle of bleached logs at the lake's edge, the water turquoise beyond."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/8 · 1/30s · ISO 100"
  - src: rockies-2017/img_0963.jpg
    width: 2666
    height: 4000
    alt: "A log lodge lit up at dusk under the cliffs of Cathedral Crags."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "50mm · f/9 · 5s · ISO 200"
  - src: rockies-2017/img_0946.jpg
    width: 4000
    height: 2667
    alt: "A trailer under the trees, the mountain above catching the evening light."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 8000"
  - src: rockies-2017/img_0988.jpg
    width: 2666
    height: 4000
    alt: "A creek running through the forest at dusk, a peak glowing above the trees."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1s · ISO 800"
  - src: rockies-2017/img_0998.jpg
    width: 2666
    height: 4000
    alt: "The Kicking Horse River blurred white in the dusk, a fallen spruce on its bank."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 13s · ISO 400"
  - src: rockies-2017/img_1001.jpg
    width: 4000
    height: 2666
    alt: "A cabin in the forest at night, a lamp lit over its door."
    taken: "2017-07-10"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 3.2s · ISO 400"
  - src: rockies-2017/img_1004.jpg
    width: 2667
    height: 4000
    alt: "Takakkaw Falls dropping from the cliff above the forest."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "32mm · f/9 · 1/125s · ISO 100"
  - src: rockies-2017/img_1016.jpg
    width: 2667
    height: 4000
    alt: "A man on the rocks by the river, Takakkaw Falls beyond."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/6.3 · 1/400s · ISO 100"
  - src: rockies-2017/img_1026.jpg
    width: 4000
    height: 2667
    alt: "The Yoho River rushing over rocks, a peak half hidden in the cloud."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/18 · 1/2s · ISO 100"
  - src: rockies-2017/img_1033.jpg
    width: 2667
    height: 4000
    alt: "Two people standing on a rock in the river below Takakkaw Falls."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/11 · 1/3s · ISO 100"
  - src: rockies-2017/img_1055.jpg
    width: 4000
    height: 2667
    alt: "Takakkaw Falls seen from down the valley, its spray drifting off the cliff."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "50mm · f/10 · 1/160s · ISO 100"
  - src: rockies-2017/img_1087.jpg
    width: 2666
    height: 4000
    alt: "A woman standing on a rock among tall spruces in the forest."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/10 · 1/40s · ISO 320"
  - src: rockies-2017/img_1105.jpg
    width: 2666
    height: 4000
    alt: "A man climbing over a log below a waterfall spilling down stepped rock."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/20 · 1s · ISO 100"
  - src: rockies-2017/img_1122.jpg
    width: 4000
    height: 2666
    alt: "The Yoho River, milky green, running between walls of spruce."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "50mm · f/10 · 1/100s · ISO 100"
  - src: rockies-2017/img_1128.jpg
    width: 2667
    height: 4000
    alt: "A woman on a footbridge over the rushing river, the forest behind."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/10 · 1/50s · ISO 100"
  - src: rockies-2017/img_1147.jpg
    width: 2666
    height: 4000
    alt: "Laughing Falls pouring into a churning pool."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/10 · 1/5s · ISO 100"
  - src: rockies-2017/img_1157.jpg
    width: 2666
    height: 4000
    alt: "Two people, one in an orange jacket, standing on the rocks below Laughing Falls."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/11 · 1/5s · ISO 100"
  - src: rockies-2017/img_1168.jpg
    width: 2667
    height: 4000
    alt: "A man in an orange jacket on the rocks beside the lower falls, Twin Falls pouring from the cliff above."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "28mm · f/10 · 1/1s · ISO 100"
  - src: rockies-2017/img_1169.jpg
    width: 2667
    height: 4000
    alt: "Two people on the ledge below Twin Falls."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "28mm · f/10 · 1/1s · ISO 100"
  - src: rockies-2017/img_1187.jpg
    width: 4000
    height: 2667
    alt: "Twin Falls spilling off the cliff, a hiker in orange on the rocks below."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/10 · 1/40s · ISO 100"
  - src: rockies-2017/img_1207.jpg
    width: 2666
    height: 4000
    alt: "A woman in silhouette under the trees, Twin Falls in the mist beyond."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "32mm · f/10 · 1/30s · ISO 160"
  - src: rockies-2017/img_1223.jpg
    width: 2666
    height: 4000
    alt: "The river roaring through a narrow gorge in the forest."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/10 · 1/60s · ISO 100"
  - src: rockies-2017/img_1306.jpg
    width: 4000
    height: 2666
    alt: "A man in an orange jacket on a boulder by the river, Laughing Falls behind."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/18 · 1/6s · ISO 100"
  - src: rockies-2017/img_1351.jpg
    width: 4000
    height: 2666
    alt: "A hiker far down a straight trail through the forest."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/8 · 1/60s · ISO 100"
  - src: rockies-2017/img_1362.jpg
    width: 4000
    height: 2667
    alt: "A woman walking along a boardwalk across a wide bed of stones."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/8 · 1/50s · ISO 100"
  - src: rockies-2017/img_1371.jpg
    width: 2667
    height: 4000
    alt: "A man looking back from the boardwalk over the stony riverbed."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/8 · 1/40s · ISO 100"
  - src: rockies-2017/img_1448.jpg
    width: 4000
    height: 2667
    alt: "A car on the road down the valley, the peaks hazy beyond."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "55mm · f/9 · 1/60s · ISO 200"
  - src: rockies-2017/img_1465.jpg
    width: 2666
    height: 4000
    alt: "The Kicking Horse River surging between rocks, a peak in the haze above."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/30s · ISO 100"
  - src: rockies-2017/img_1477.jpg
    width: 4000
    height: 2666
    alt: "The river tumbling between big grey boulders, the valley hazy beyond."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/20 · 1/3s · ISO 100"
  - src: rockies-2017/img_1494.jpg
    width: 4000
    height: 2667
    alt: "A fallen log across the boulders in the rushing river."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/20 · 1/5s · ISO 100"
  - src: rockies-2017/img_1592.jpg
    width: 4000
    height: 2666
    alt: "The lodge on Emerald Lake reflected in the still water, rings spreading where a fish rose."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 640"
  - src: rockies-2017/img_1507.jpg
    width: 4000
    height: 2667
    alt: "The café at Emerald Lake, yellow umbrellas on its stone terrace over the green water."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 500"
  - src: rockies-2017/img_1521.jpg
    width: 2667
    height: 4000
    alt: "Emerald Lake still and hazy at dusk, reeds at its edge."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/30s · ISO 200"
  - src: rockies-2017/img_1540.jpg
    width: 3443
    height: 2295
    alt: "A young man in a backwards cap, the green water of Emerald Lake behind him."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "75mm · f/4 · 1/60s · ISO 400"
  - src: rockies-2017/img_1570.jpg
    width: 4000
    height: 2666
    alt: "A young woman with her hair tied up, smiling, the green lake behind her."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "70mm · f/4 · 1/60s · ISO 200"
  - src: rockies-2017/img_1554.jpg
    width: 2666
    height: 4000
    alt: "A woman stretching at the end of the dock, the lake and the mountains in the haze."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "28mm · f/4 · 1/60s · ISO 100"
  - src: rockies-2017/img_1601.jpg
    width: 2667
    height: 4000
    alt: "The lodge on Emerald Lake seen through spruce boughs across the dark water."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "80mm · f/9 · 1/60s · ISO 1250"
  - src: rockies-2017/img_1586.jpg
    width: 2667
    height: 4000
    alt: "Red canoes tied up at the dock, the lodge on its point among the spruces."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 500"
  - src: rockies-2017/img_1632.jpg
    width: 2666
    height: 4000
    alt: "Emerald Lake clear and still at dusk, the lodge across the water under the mountain."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/7.1 · 1/30s · ISO 1000"
  - src: rockies-2017/img_1669.jpg
    width: 2667
    height: 4000
    alt: "The lodge lit up across the lake at dusk, its trees reflected in the water."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/30s · ISO 2000"
  - src: rockies-2017/img_1685.jpg
    width: 2667
    height: 4000
    alt: "The Kicking Horse River forcing its way through the Natural Bridge in a slot of white water."
    taken: "2017-07-11"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/3s · ISO 250"
  - src: rockies-2017/img_1719.jpg
    width: 4000
    height: 2667
    alt: "Moraine Lake still as a mirror under the Ten Peaks."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: rockies-2017/img_1701.jpg
    width: 2667
    height: 4000
    alt: "A man on the rock pile above Moraine Lake, the Valley of the Ten Peaks beyond."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/30s · ISO 100"
  - src: rockies-2017/img_1733.jpg
    width: 2666
    height: 4000
    alt: "Feet dangling over the turquoise water of Moraine Lake."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/30s · ISO 125"
  - src: rockies-2017/img_1742.jpg
    width: 2667
    height: 4000
    alt: "A lone paddleboarder, small on Moraine Lake below the cliffs."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/9 · 1/50s · ISO 100"
  - src: rockies-2017/img_1787-edit.jpg
    width: 2667
    height: 4000
    alt: "The logjam at the outlet of Moraine Lake, the peaks beyond."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/30s · ISO 100"
  - src: rockies-2017/img_1789.jpg
    width: 4000
    height: 2667
    alt: "Red and orange canoes at the dock on Moraine Lake."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "28mm · f/9 · 1/30s · ISO 125"
  - src: rockies-2017/img_1850.jpg
    width: 2667
    height: 4000
    alt: "Feet dangling over the drop to Peyto Lake, far below in its valley."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: rockies-2017/img_1883.jpg
    width: 2666
    height: 4000
    alt: "Two people on the rocks above Peyto Lake, its water a milky turquoise."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/80s · ISO 100"
  - src: rockies-2017/img_1903.jpg
    width: 2666
    height: 4000
    alt: "Waterfowl Lake under Mount Chephren, sedges in the shallows."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: rockies-2017/img_1906.jpg
    width: 4000
    height: 2667
    alt: "A wide grey river under hazy peaks along the Icefields Parkway."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "70mm · f/9 · 1/160s · ISO 100"
  - src: rockies-2017/img_1919.jpg
    width: 4000
    height: 2667
    alt: "Motorcycles coming down the Icefields Parkway under a big sky."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/7.1 · 1/100s · ISO 100"
  - src: rockies-2017/img_1971.jpg
    width: 4000
    height: 2666
    alt: "A man in silhouette walking along a ridge, a snowy peak behind him in the haze."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "67mm · f/9 · 1/160s · ISO 100"
  - src: rockies-2017/img_1981.jpg
    width: 2667
    height: 4000
    alt: "A waterfall stepping down over ledges of rock among the trees."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/20 · 1/2s · ISO 100"
  - src: rockies-2017/img_1994.jpg
    width: 2667
    height: 4000
    alt: "Sunwapta Falls pouring into its narrow canyon, logs fallen across the gap."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/16 · 1/5s · ISO 100"
  - src: rockies-2017/img_2035.jpg
    width: 2667
    height: 4000
    alt: "The red and white boathouse on Maligne Lake, red canoes at its dock and a peak behind."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "65mm · f/10 · 1/80s · ISO 250"
  - src: rockies-2017/img_2025.jpg
    width: 4000
    height: 2666
    alt: "A figure on a low cliff over the water, the stony shore in the evening light."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/10 · 1/160s · ISO 100"
  - src: rockies-2017/img_2050.jpg
    width: 4000
    height: 2666
    alt: "Maligne Lake at dusk, its far end lost between the mountains."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/10 · 1/80s · ISO 100"
  - src: rockies-2017/img_2077.jpg
    width: 2666
    height: 4000
    alt: "The empty road back through the forest under a jagged ridge."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "58mm · f/10 · 1/60s · ISO 400"
  - src: rockies-2017/img_2104.jpg
    width: 4000
    height: 2667
    alt: "The last pink of the sunset over the lake, tufts of grass in the shallows."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 800"
  - src: rockies-2017/img_2113.jpg
    width: 2666
    height: 4000
    alt: "Stones in the shallows of the lake at dusk, a pink sky low over the trees."
    taken: "2017-07-12"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/10 · 1/30s · ISO 2500"
  - src: rockies-2017/img_2142.jpg
    width: 4000
    height: 2667
    alt: "Stars over the lake between two dark spruces."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 15s · ISO 1600"
  - src: rockies-2017/img_2145.jpg
    width: 2667
    height: 4000
    alt: "Stars over the dark lakeshore after midnight."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 15s · ISO 1600"
  - src: rockies-2017/img_2161.jpg
    width: 4000
    height: 2666
    alt: "A man standing at the end of a dock on a lake as still as glass, clouds and a peak reflected in it."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/50s · ISO 100"
  - src: rockies-2017/img_2171.jpg
    width: 4000
    height: 2667
    alt: "A man at the end of the dock, the clouds doubled in the still lake and the forest beyond."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/100s · ISO 100"
  - src: rockies-2017/img_2186.jpg
    width: 2666
    height: 4000
    alt: "Athabasca Falls pouring into its gorge, a mountain behind."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/20 · 1/5s · ISO 100"
  - src: rockies-2017/img_2225.jpg
    width: 4000
    height: 2667
    alt: "The Sunwapta River braiding across its valley under the peaks."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "58mm · f/9 · 1/125s · ISO 100"
  - src: rockies-2017/img_2264.jpg
    width: 4000
    height: 2666
    alt: "Two people posing with a white car at the Columbia Icefield, the glaciers behind."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/100s · ISO 100"
  - src: rockies-2017/img_2267.jpg
    width: 2666
    height: 4000
    alt: "In black and white, the meltwater stream running from the snout of the Athabasca Glacier."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "50mm · f/9 · 1/125s · ISO 100"
  - src: rockies-2017/img_2282.jpg
    width: 4000
    height: 2666
    alt: "In black and white, a woman with her arms out on a ridge above the icefield."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "28mm · f/9 · 1/80s · ISO 100"
  - src: rockies-2017/img_2298.jpg
    width: 4000
    height: 2667
    alt: "A woman with her arms raised on the skyline between two glaciers."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/9 · 1/160s · ISO 100"
  - src: rockies-2017/img_2307.jpg
    width: 4000
    height: 2666
    alt: "A woman with a red pack walking up toward a dark peak on Wilcox Pass."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "73mm · f/9 · 1/80s · ISO 100"
  - src: rockies-2017/img_2314.jpg
    width: 2666
    height: 4000
    alt: "A woman crossing a stream in the alpine meadow below a long grey ridge."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 160"
  - src: rockies-2017/img_2324.jpg
    width: 2667
    height: 4000
    alt: "Hikers strung out along the trail across the green pass."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "67mm · f/9 · 1/80s · ISO 100"
  - src: rockies-2017/img_2351.jpg
    width: 4000
    height: 2666
    alt: "A man on a rock at the edge of the pass, the valley and the parkway far below."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "58mm · f/9 · 1/80s · ISO 100"
  - src: rockies-2017/img_2377.jpg
    width: 4000
    height: 2666
    alt: "Two people looking across to the Athabasca Glacier and the road winding below it."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "32mm · f/9 · 1/125s · ISO 100"
  - src: rockies-2017/img_2397.jpg
    width: 4000
    height: 2667
    alt: "A hiker small on the skyline of the meadow, a pale peak beyond."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "47mm · f/11 · 1/50s · ISO 100"
  - src: rockies-2017/img_2442.jpg
    width: 4000
    height: 2667
    alt: "A man in an orange jacket on top of a boulder in the alpine meadow."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/11 · 1/80s · ISO 100"
  - src: rockies-2017/img_2451.jpg
    width: 4000
    height: 2667
    alt: "Two hikers tiny at the foot of a great grey mountain."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/4 · 1/4000s · ISO 800"
  - src: rockies-2017/img_2470.jpg
    width: 4000
    height: 2667
    alt: "A herd of bighorn sheep crossing a snowfield on the pass, the glaciers behind."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "80mm · f/11 · 1/100s · ISO 100"
  - src: rockies-2017/img_2485.jpg
    width: 4000
    height: 2666
    alt: "A woman standing in the meadow, the icefield in cloud behind her."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/11 · 1/30s · ISO 200"
  - src: rockies-2017/img_2539.jpg
    width: 4000
    height: 2667
    alt: "The North Saskatchewan River braiding across its gravel flats under the mountains."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/9 · 1/60s · ISO 100"
  - src: rockies-2017/img_2567.jpg
    width: 2667
    height: 4000
    alt: "Stones in the clear shallows of a lake, a peak at its far end."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: rockies-2017/img_2569.jpg
    width: 4000
    height: 2666
    alt: "Clear water over stones at the edge of a lake, sedges along its shore and peaks beyond."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/100s · ISO 100"
  - src: rockies-2017/img_2586-edit.jpg
    width: 4000
    height: 2666
    alt: "The Icefields Parkway curving away under a snow-streaked mountain."
    taken: "2017-07-13"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "60mm · f/9 · 1/100s · ISO 100"
  - src: rockies-2017/img_2694.jpg
    width: 2667
    height: 4000
    alt: "A woman standing on a point of rock at Lake McArthur, the glacier on the mountain across the water."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4.5 · 1/320s · ISO 100"
  - src: rockies-2017/img_2648.jpg
    width: 4000
    height: 2667
    alt: "A hiker climbing over a boulder field, snowy peaks behind."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: rockies-2017/img_2713.jpg
    width: 2667
    height: 4000
    alt: "Two people at the water's edge of Lake McArthur under Mount Biddle."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/125s · ISO 100"
  - src: rockies-2017/img_2737.jpg
    width: 2666
    height: 4000
    alt: "Bare feet in the clear, cold water of Lake McArthur."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/80s · ISO 100"
  - src: rockies-2017/img_2755.jpg
    width: 2667
    height: 4000
    alt: "A man standing on a boulder at the edge of Lake McArthur."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/80s · ISO 100"
  - src: rockies-2017/img_2789.jpg
    width: 4000
    height: 2666
    alt: "A man on a rock above Lake McArthur, its whole basin and glacier behind him."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/7.1 · 1/125s · ISO 100"
  - src: rockies-2017/img_2843.jpg
    width: 4000
    height: 2667
    alt: "The trail winding through larches and snow patches under a great peak."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/50s · ISO 100"
  - src: rockies-2017/img_2892.jpg
    width: 2667
    height: 4000
    alt: "A man looking down from the rocks to a turquoise lake in the valley far below."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/200s · ISO 100"
  - src: rockies-2017/img_3037.jpg
    width: 4000
    height: 2666
    alt: "Two people on a rock above Lake O'Hara and Mary Lake, the peaks beyond in the late sun."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/50s · ISO 100"
  - src: rockies-2017/img_3046.jpg
    width: 2667
    height: 4000
    alt: "A still pool among larches, the sky reflected in it."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: rockies-2017/img_3074.jpg
    width: 2666
    height: 4000
    alt: "Evening light on the peaks above a stream through the rocks and larches."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "32mm · f/9 · 1/50s · ISO 400"
  - src: rockies-2017/img_3081.jpg
    width: 4000
    height: 2667
    alt: "The last sun on the peaks over Lake O'Hara, its shore in shadow."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/9 · 1/40s · ISO 100"
  - src: rockies-2017/img_3088.jpg
    width: 4000
    height: 2666
    alt: "A stream running out through the meadow, the last sun on the peaks above."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 100"
  - src: rockies-2017/img_3092.jpg
    width: 2667
    height: 4000
    alt: "Clear water over stones in a little lake, jagged peaks reflected beyond."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 100"
  - src: rockies-2017/img_3102.jpg
    width: 4000
    height: 2667
    alt: "A stream winding through the larches toward a distant pointed peak."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "47mm · f/9 · 1/50s · ISO 100"
  - src: rockies-2017/img_3117.jpg
    width: 2666
    height: 4000
    alt: "A cascade tumbling between boulders in the evening."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/20 · 1/5s · ISO 100"
  - src: rockies-2017/img_3143.jpg
    width: 4000
    height: 2666
    alt: "A man walking the boardwalk along the shore of Lake O'Hara, the sun bursting through the spruces."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/10 · 1/40s · ISO 200"
  - src: rockies-2017/img_3164.jpg
    width: 2666
    height: 4000
    alt: "Lake O'Hara in the evening, a pointed peak at its far end."
    taken: "2017-07-14"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "28mm · f/10 · 1/30s · ISO 250"
  - src: rockies-2017/img_3200.jpg
    width: 4000
    height: 2667
    alt: "A man on a rock pinnacle above the turquoise water of Lake O'Hara."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/10 · 1/30s · ISO 125"
  - src: rockies-2017/img_3185.jpg
    width: 4000
    height: 2667
    alt: "Two people on a ledge above the valley, the walls of Mount Huber across it."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "58mm · f/10 · 1/60s · ISO 160"
  - src: rockies-2017/img_3222.jpg
    width: 2667
    height: 4000
    alt: "A hiker in red tiny on the scree slope above a long valley."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "75mm · f/10 · 1/60s · ISO 160"
  - src: rockies-2017/img_3228.jpg
    width: 4000
    height: 2667
    alt: "Hikers on the trail along the ledges, Lake Oesa in its basin below the glaciers."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "32mm · f/10 · 1/60s · ISO 100"
  - src: rockies-2017/img_3287.jpg
    width: 4000
    height: 2666
    alt: "A woman in a cap sitting on the scree, snowy peaks behind her."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "65mm · f/4 · 1/800s · ISO 100"
  - src: rockies-2017/img_3299.jpg
    width: 4000
    height: 2666
    alt: "A man in silhouette on the ridge, snowy peaks beyond."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/4 · 1/1000s · ISO 100"
  - src: rockies-2017/img_3338.jpg
    width: 2667
    height: 4000
    alt: "A woman with a red pack scrambling up the scree, Lake O'Hara far below."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: rockies-2017/img_3346.jpg
    width: 4000
    height: 2666
    alt: "A hiker with arms raised on the ledge trail, the glaciered peaks across the gulf."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/9 · 1/100s · ISO 100"
  - src: rockies-2017/img_3380.jpg
    width: 4000
    height: 2667
    alt: "A hiker on the rocks above the basin of Lake Oesa, the glacier beyond."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/9 · 1/60s · ISO 100"
  - src: rockies-2017/img_3419.jpg
    width: 4000
    height: 2666
    alt: "Hikers crossing the rock above Lake Oesa, its water turquoise under the snowfields."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/125s · ISO 100"
  - src: rockies-2017/img_3435.jpg
    width: 4000
    height: 2666
    alt: "Two people on a crag of the ridge under a clear sky, the peaks beyond."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/200s · ISO 100"
  - src: rockies-2017/img_3486.jpg
    width: 2666
    height: 4000
    alt: "A man on a rock in the shallows of Lake Oesa, the peaks rising straight from its far shore."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: rockies-2017/img_3509.jpg
    width: 4000
    height: 2666
    alt: "Hikers small on a snowfield in the col, the trail climbing beside it."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/100s · ISO 100"
  - src: rockies-2017/img_3518.jpg
    width: 2666
    height: 4000
    alt: "Rust-coloured stones under clear water, the falls and glacier above Lake Oesa."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: rockies-2017/img_3568.jpg
    width: 2666
    height: 4000
    alt: "A hiker on the ledges, the blue of Lake Oesa beyond under the cliffs."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "92mm · f/9 · 1/80s · ISO 100"
  - src: rockies-2017/img_3583.jpg
    width: 2667
    height: 4000
    alt: "A man on a boulder high over Lake O'Hara, Mount Odaray across the valley."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "50mm · f/9 · 1/50s · ISO 100"
  - src: rockies-2017/img_3627.jpg
    width: 4000
    height: 2666
    alt: "A woman in a red shirt looking down on Lake O'Hara from the Yukness Ledges."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/400s · ISO 100"
  - src: rockies-2017/img_3638.jpg
    width: 4000
    height: 2666
    alt: "Lake O'Hara from high above, a startling turquoise against the dark forest."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/9 · 1/125s · ISO 400"
  - src: rockies-2017/img_3643.jpg
    width: 4000
    height: 2666
    alt: "A woman in red picking her way down the rocks, Lake O'Hara below."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: rockies-2017/img_3666.jpg
    width: 2666
    height: 4000
    alt: "A woman in red on the trail, a great tower of rock and snow above her."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "82mm · f/9 · 1/100s · ISO 320"
  - src: rockies-2017/img_3691.jpg
    width: 4000
    height: 2667
    alt: "A clear stream winding through a green meadow toward a distant peak."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/9 · 1/100s · ISO 100"
  - src: rockies-2017/img_3698.jpg
    width: 4000
    height: 2667
    alt: "A woman walking the trail through a green meadow under a craggy peak."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/9 · 1/50s · ISO 100"
  - src: rockies-2017/img_3708.jpg
    width: 2666
    height: 4000
    alt: "A creek pouring white over the boulders in the forest."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/20 · 1/4s · ISO 100"
  - src: rockies-2017/img_3722.jpg
    width: 2666
    height: 4000
    alt: "A cascade in the forest, the sun breaking through the trees above."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/18 · 1/8s · ISO 100"
  - src: rockies-2017/img_3737.jpg
    width: 2666
    height: 4000
    alt: "A jagged peak in the dusk between dark spruces."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/9 · 1/40s · ISO 2000"
  - src: rockies-2017/img_3760.jpg
    width: 2666
    height: 4000
    alt: "A fallen tree reaching out into a dark lake at dusk, a pointed peak catching the last light."
    taken: "2017-07-15"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/18 · 20s · ISO 100"
---

Nine days in the mountains in July 2017, with friends: Banff, then over the divide into
Yoho for waterfalls and green lakes, north up the Icefields Parkway to Jasper and
back, and two days at the end at Lake O'Hara.
