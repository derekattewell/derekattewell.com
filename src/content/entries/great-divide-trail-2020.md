---
kind: journal
title: The Great Divide Trail
short: Great Divide Trail
summary: A week on foot along the Great Divide Trail at the end of summer 2020, from Kananaskis past Mount Assiniboine and through Sunshine Meadows.
date: 2020-08-29
place: Canadian Rockies
cover:
  src: great-divide-trail-2020/gdt-55.jpg
  width: 4000
  height: 2667
  alt: "Lake Magog, Sunburst Peak and Mount Assiniboine from the ridge above, hikers on the path below."
  taken: "2020-09-01"
  camera: "Canon EOS 6D"
  lens: "EF24-105mm f/4L IS USM"
  settings: "24mm · f/9 · 1/60s · ISO 100"
map: canadian-rockies
# Names on the map that are not stops.
landmarks:
  - { name: Mount Assiniboine, lat: 50.84, lon: -115.74 }
  - { name: Alberta, lat: 50.8, lon: -115.0 }
  - { name: British Columbia, lat: 50.72, lon: -116.0 }
route:
  - place: Mount Shark
    lat: 50.848
    lon: -115.408
    label: below
    dates: 29–30 August
    text: "In from the Mount Shark trailhead in Kananaskis on a grey afternoon, and a first night on the shore of Watridge Lake, under a pointed peak."
    about: |
      The Mount Shark trailhead, at the south end of the Spray Lakes in Kananaskis, is the back door into Mount Assiniboine, and the way the Great Divide Trail goes in.

      Mount Shark was named in 1917 for HMS Shark, a British destroyer sunk at the Battle of Jutland the year before. It is one of more than twenty peaks in this part of the Rockies named for the ships and admirals of that battle.

      Just past Watridge Lake, Karst Spring pours out of a wall of rock at the northern tip of Mount Shark: water that has drained down through caves in the limestone beneath the mountain.
    # A trail map of its own (scripts/hike.py): the day's walk routed along the
    # trails through waypoints typed by hand (campgrounds, passes), never photo GPS.
    hike:
      box: [-115.44, 50.836, -115.368, 50.868]
      labels:
        - Karst Spring
        - {name: Camp on Watridge Lake, kind: camp, at: [50.8505, -115.4275]}
      walks:
        - name: Mount Shark trailhead to Watridge Lake
          date: 29 August
          points: [[50.8598, -115.3797], [50.8505, -115.4275]]
    rows:
      - gdt-1
      - [gdt-2, gdt-3]
      - video: shark-lake.mp4
        poster: shark-lake.jpg
        height: 1078
        alt: "Looking along the muddy edge of the lake to the pointed peak, under a low grey sky."
        caption: "The lake under the peak."
      - [gdt-4, gdt-5]
      - video: shark-creek.mp4
        poster: shark-creek.jpg
        height: 1078
        alt: "A creek pouring white over mossy rocks in the dark forest."
        caption: "The creek by camp."
      - gdt-7
      - [gdt-6, gdt-8]
      - [gdt-9, gdt-10, gdt-11]
  - place: Marvel Lake
    lat: 50.883
    lon: -115.559
    by: foot
    label: right
    dates: 30–31 August
    text: "A long day of forest, creeks and very blue water, then a camp in the trees."
    about: |
      Marvel Lake fills a long, deep trough below the Continental Divide in Banff National Park, its colour from fine rock flour ground by glaciers and carried down in the meltwater.

      The way in follows Bryant Creek, a long-used route to Mount Assiniboine, before the climb to Wonder Pass on the Alberta–British Columbia border.
    # A trail map of its own (scripts/hike.py): the day's walk routed along the
    # trails through waypoints typed by hand (campgrounds, passes), never photo GPS.
    hike:
      box: [-115.545, 50.843, -115.414, 50.902]
      labels:
        - Watridge Lake
        - Owl Lake
        - Marvel Lake
        - Spray Lakes Reservoir
        - Mount Turner
        - Cone Mountain
        - {name: Marvel Lake camp, kind: camp, at: [50.8928, -115.5177]}
      walks:
        - name: Watridge Lake to Marvel Lake
          date: 30 August
          points: [[50.8505, -115.4275], [50.8761, -115.4777], [50.8928, -115.5177]]
    rows:
      - [gdt-12, gdt-13]
      - video: marvel-meadow.mp4
        poster: marvel-meadow.jpg
        height: 1078
        alt: "Following the others across a sunny meadow toward a lake and the mountains."
        caption: "Across the meadow."
      - [gdt-14, gdt-15]
      - video: marvel-shore.mp4
        poster: marvel-shore.jpg
        height: 1078
        alt: "Friends on the shore of the turquoise lake, the sun high over the peaks and glittering on the water."
        caption: "On the shore of Marvel Lake."
      - [gdt-16, gdt-17]
      - [gdt-19, gdt-20]
      - text: "Then up the hillside, with the lake below."
      - gdt-22
      - [gdt-23, gdt-24]
      - video: marvel-hillside.mp4
        poster: marvel-hillside.jpg
        height: 1078
        alt: "Hikers crossing a broad slope of grey scree below rocky peaks and big clouds."
        caption: "Across the scree."
      - [gdt-25, gdt-26]
  - place: Lake Magog
    lat: 50.906
    lon: -115.636
    by: foot
    via: [[50.8925, -115.5944]]
    label: left
    dates: 31 August
    text: "Over the top and down through the meadows to Lake Magog, Mount Assiniboine going in and out of the cloud."
    about: |
      At 3,618 m, Mount Assiniboine is the highest peak in the Canadian Rockies south of the Canadian Pacific Railway line, a sharp pyramid often compared to the Matterhorn.

      George Dawson of the Geological Survey of Canada named it in 1885: the day he first saw it, a plume of cloud trailed from the summit like the smoke rising over the tipis of the Assiniboine people.

      It was first climbed in 1901 by James Outram with the Swiss guides Christian Bohren and Christian Häsler. Assiniboine Lodge, built near Lake Magog in 1928 with the Canadian Pacific Railway, was the first backcountry ski lodge in the Canadian Rockies, and the park around it was set aside by British Columbia in 1922.
    # A trail map of its own (scripts/hike.py): the day's walk routed along the
    # trails through waypoints typed by hand (campgrounds, passes), never photo GPS.
    hike:
      box: [-115.654, 50.862, -115.503, 50.921]
      labels:
        - Marvel Lake
        - Lake Gloria
        - Wonder Pass
        - Lake Magog
        - Mount Assiniboine
        - Wonder Peak
        - {name: Lake Magog camp, kind: camp, at: [50.9044, -115.6392]}
      walks:
        - name: Over Wonder Pass to Lake Magog
          date: 31 August
          points: [[50.8928, -115.5177], [50.8925, -115.5944], [50.9044, -115.6392]]
    rows:
      - [gdt-27, gdt-29]
      - [gdt-28, gdt-30]
      - [gdt-31, gdt-32]
      - [gdt-33, gdt-34]
      - [gdt-35, gdt-36]
      - video: magog-meadows.mp4
        poster: magog-meadows.jpg
        height: 1078
        alt: "A trail winding through open meadow toward grey peaks under heavy cloud."
        caption: "Down through the meadows."
      - [gdt-37, gdt-38]
      - text: "The evening by the lake."
      - [gdt-39, gdt-40]
      - video: magog-shore.mp4
        poster: magog-shore.jpg
        height: 1078
        alt: "Walking the stony beach of Lake Magog, friends ahead, cloud over the peaks across the water."
        caption: "Along the shore in the evening."
      - [gdt-41, gdt-43]
      - gdt-42
      - [gdt-45, gdt-47]
      - gdt-48
  - place: Nub Peak
    lat: 50.931
    lon: -115.658
    by: foot
    via: [[50.91, -115.65]]
    passing: true
    label: left
  - place: Og Lake
    lat: 50.95
    lon: -115.636
    by: foot
    label: right
    dates: 1 September
    text: "Up onto the ridge above the lakes under Sunburst Peak and back down past them, then a long valley to Og Lake, and on through the grey rock of the Valley of the Rocks to camp in the Golden Valley."
    about: |
      The climb to the Nub gives the classic view of Mount Assiniboine: Lake Magog, Sunburst Lake and Cerulean Lake laid out below the peak.

      Gog, Magog and Og, the names of the lakes and peaks here, come from the Bible: Og was a giant king of Bashan, and Gog and Magog a prince and his land in the Book of Ezekiel.

      Past Og Lake the trail crosses the Valley of the Rocks, a long valley strewn with the boulders of an ancient rockslide, then drops into the Golden Valley at the foot of Citadel Pass.
    # A trail map of its own (scripts/hike.py): the day's walk routed along the
    # trails through waypoints typed by hand (campgrounds, passes), never photo GPS.
    hike:
      box: [-115.722, 50.898, -115.596, 51.003]
      labels:
        - Lake Magog
        - Cerulean Lake
        - Elizabeth Lake
        - Nub Peak
        - {name: Og Lake, kind: lake, at: [50.9488, -115.6323]}
        - {name: Valley of the Rocks, kind: area, at: [50.9668, -115.6427]}
        - {name: Golden Valley, kind: area, at: [50.9848, -115.6906]}
        - {name: Porcupine camp, kind: camp, at: [50.9949, -115.7036]}
      walks:
        - name: Over the Nub to the Golden Valley
          date: 1 September
          points: [[50.9044, -115.6392], [50.9158, -115.6482], [50.9213, -115.6502], [50.931, -115.658], [50.9222, -115.6615], [50.9203, -115.6604], [50.9488, -115.6323], [50.972, -115.655], [50.9949, -115.7036]]
    rows:
      - [gdt-49, gdt-50]
      - video: og-boardwalk.mp4
        poster: og-boardwalk.jpg
        height: 1078
        alt: "A boardwalk through a meadow toward a rocky peak, then the trail on through the grass."
        caption: "Out along the boardwalk."
      - gdt-51
      - text: "Up onto the ridge."
      - gdt-52
      - gdt-55
      - gdt-56
      - video: og-ridge-view.mp4
        poster: og-ridge-view.jpg
        height: 1078
        alt: "Friends on the rocky ridge top, Mount Assiniboine, Sunburst Peak and the lakes below."
        caption: "The view from the ridge."
      - [gdt-54, gdt-57]
      - [gdt-58, gdt-59]
      - [gdt-62, gdt-66]
      - [gdt-64, gdt-72]
      - [gdt-65, gdt-67]
      - [gdt-70, gdt-71]
      - [gdt-73, gdt-74]
      - [gdt-76, gdt-77]
      - gdt-80
      - [gdt-79, gdt-81]
      - [gdt-82, gdt-85]
      - video: og-ridge-walk.mp4
        poster: og-ridge-walk.jpg
        height: 1078
        alt: "Hikers spread out across a slope of flat grey stones, a range of peaks beyond."
        caption: "Over the stones."
      - [gdt-86, gdt-89]
      - gdt-90
      - text: "Then down the valley to Og Lake."
      - [gdt-91, gdt-92]
      - video: og-valley.mp4
        poster: og-valley.jpg
        height: 1078
        alt: "Following a hiker down a trail through a long, open green valley."
        caption: "Down the valley."
      - [gdt-93, gdt-95]
      - [gdt-94, gdt-96]
      - [gdt-97, gdt-98]
      - [gdt-101, gdt-103]
      - [gdt-104, gdt-106]
      - text: "Then on through the Valley of the Rocks, and down into the Golden Valley to camp."
  - place: Citadel Pass
    lat: 51.019
    lon: -115.711
    by: foot
    via: [[50.985, -115.67]]
    passing: true
    label: left
  - place: Sunshine Meadows
    lat: 51.063
    lon: -115.783
    by: foot
    label: right
    dates: 2 September
    text: "Through the larches and over a pass, then miles of open meadow, boulders and small lakes."
    about: |
      From the Golden Valley the trail climbs to Citadel Pass, on the border of Mount Assiniboine Provincial Park, and back into Banff National Park.

      Sunshine Meadows lie right on the Continental Divide, across the border of Alberta and British Columbia. Snow covers them from October to the middle of June, so the flowers have only a few weeks of summer.

      Mount Howard Douglas, above the meadows, is named for Howard Douglas, superintendent of the park in the late 1890s, who did much to enlarge it.
    # A trail map of its own (scripts/hike.py): the day's walk routed along the
    # trails through waypoints typed by hand (campgrounds, passes), never photo GPS.
    hike:
      box: [-115.827, 50.978, -115.655, 51.081]
      labels:
        - {name: Porcupine camp, kind: camp, at: [50.9949, -115.7036]}
        - Citadel Pass
        - Howard Douglas Lake
        - Rock Isle Lake
        - {name: Golden Valley, kind: area, at: [50.9848, -115.6906]}
        - Fatigue Mountain
      walks:
        - name: Citadel Pass to Sunshine Meadows
          date: 2 September
          points: [[50.9949, -115.7036], [51.019, -115.711], [51.037, -115.7468], [51.0643, -115.7814]]
    rows:
      - [gdt-108, gdt-109]
      - gdt-110
      - video: sunshine-meadow.mp4
        poster: sunshine-meadow.jpg
        height: 1078
        alt: "Walking behind a hiker across a wide golden meadow toward low mountains."
        caption: "Into Sunshine Meadows."
      - [gdt-111, gdt-112]
      - gdt-114
      - [gdt-117, gdt-118]
      - [gdt-119, gdt-120]
      - [gdt-121, gdt-123]
      - video: sunshine-lake.mp4
        poster: sunshine-lake.jpg
        height: 1078
        alt: "Hikers along the edge of a small lake in the meadow, under white clouds."
        caption: "Past the lakes."
      - [gdt-124, gdt-125]
      - [gdt-127, gdt-128]
      - [gdt-129, gdt-130]
      - gdt-133
      - [gdt-134, gdt-136]
      - video: sunshine-lookout.mp4
        poster: sunshine-lookout.jpg
        height: 1078
        alt: "The view from the deck over the meadows, forest and small lakes, mountains on the skyline."
        caption: "From the lookout."
      - [gdt-137, gdt-138]
      - text: "And on to camp."
      - [gdt-139, gdt-140, gdt-141]
  - place: Egypt Lake
    lat: 51.099
    lon: -115.911
    by: foot
    via: [[51.08, -115.83], [51.092, -115.867]]
    label: below
    dates: 3–4 September
    text: "Another pass through the larches, down to a camp in a meadow under a wall of rock, and an evening wandering between the lakes."
    about: |
      Simpson Pass is named for Sir George Simpson, governor of the Hudson's Bay Company, whose party made the first recorded crossing of it in 1841, on his journey around the world.

      Healy Pass was named by George Dawson in 1884 for John Jerome Healy, who with his partners staked copper claims along Healy Creek below. The larches on its slopes are subalpine larch, a conifer that turns gold and drops its needles every autumn.

      Egypt Lake, Scarab Lake, Mummy Lake, the Pharaoh Peaks and the Sphinx: the names here all follow one Egyptian theme.
    # A trail map of its own (scripts/hike.py): the day's walk routed along the
    # trails through waypoints typed by hand (campgrounds, passes), never photo GPS.
    hike:
      box: [-115.912, 51.055, -115.767, 51.119]
      labels:
        - Rock Isle Lake
        - Grizzly Lake
        - Larix Lake
        - Simpson Pass
        - Healy Pass
        - Egypt Lake
        - Monarch Ramparts
        - {name: Egypt Lake camp, kind: camp, at: [51.1086, -115.8981]}
      walks:
        - name: Healy Pass to Egypt Lake
          date: 3 September
          points: [[51.0643, -115.7814], [51.0796, -115.8306], [51.092, -115.867], [51.1086, -115.8981]]
    rows:
      - [gdt-142, gdt-143]
      - [gdt-144, gdt-145]
      - video: egypt-larches.mp4
        poster: egypt-larches.jpg
        height: 1078
        alt: "A trail winding through meadow and larches, hikers ahead."
        caption: "Through the larches."
      - gdt-146
      - [gdt-149, gdt-148]
      - video: egypt-creek.mp4
        poster: egypt-creek.jpg
        height: 1078
        alt: "A creek winding through the meadow below a big block of grey rock."
        caption: "The creek below the rock."
      - text: "The evening."
      - [gdt-150, gdt-151]
      - [gdt-152, gdt-153]
      - gdt-154
      - [gdt-156, gdt-157]
      - text: "And the next morning."
      - [gdt-158, gdt-162]
      - gdt-161
  - place: Ball Pass
    lat: 51.126
    lon: -115.989
    by: foot
    via: [[51.11, -115.928], [51.12, -115.942]]
    label: above
    dates: 4 September
    text: "The last day: up and over, down a long slope of scree to a still lake, over one more pass under a glacier, and the long walk out through burned forest to the road."
    about: |
      Ball Pass crosses the Continental Divide from Banff National Park in Alberta to Kootenay National Park in British Columbia, under Mount Ball and its glaciers.

      James Hector of the Palliser expedition named Mount Ball for John Ball, the British under-secretary for the colonies, who helped the expedition get its funding and equipment.

      The forest down Hawk Creek burned in 2003, in fires that took about an eighth of Kootenay National Park.
    # A trail map of its own (scripts/hike.py): the day's walk routed along the
    # trails through waypoints typed by hand (campgrounds, passes), never photo GPS.
    hike:
      box: [-116.077, 51.069, -115.879, 51.149]
      labels:
        - Egypt Lake
        - Scarab Lake
        - Haiduk Lake
        - Ball Pass
        - Haiduk Peak
        - {name: Whistling Pass, kind: pass, at: [51.1105, -115.9285]}
        - {name: Ball Pass Junction, kind: camp, at: [51.1352, -115.9689]}
      walks:
        - name: Whistling Pass and Ball Pass to the road
          date: 4 September
          points: [[51.1086, -115.8981], [51.11, -115.928], [51.12, -115.942], [51.1352, -115.9689], [51.126, -115.989], [51.084, -116.058]]
    rows:
      - video: ball-morning.mp4
        poster: ball-morning.jpg
        height: 1078
        alt: "Following a hiker with a red pack along a boardwalk through a meadow in the morning."
        caption: "Setting off in the morning."
      - [gdt-163, gdt-164]
      - gdt-165
      - [gdt-166, gdt-167]
      - [gdt-168, gdt-169]
      - gdt-170
      - [gdt-172, gdt-173]
      - [gdt-175, gdt-176]
      - video: ball-scree.mp4
        poster: ball-scree.jpg
        height: 1078
        alt: "Coming down a long slope of boulders and scree into the valley, peaks along the far side."
        caption: "Down the scree."
      - gdt-177
      - [gdt-179, gdt-181, gdt-182]
      - [gdt-186, gdt-188]
      - [gdt-189, gdt-190]
      - video: ball-lake.mp4
        poster: ball-lake.jpg
        height: 1078
        alt: "Walking the shore of a perfectly still lake, the pale peaks mirrored in it."
        caption: "The still lake."
      - [gdt-184, gdt-191]
      - [gdt-192, gdt-193]
      - video: ball-meadow.mp4
        poster: ball-meadow.jpg
        height: 1078
        alt: "Following the others along a thin trail across an open meadow."
        caption: "On through the meadow."
      - text: "Over the last pass."
      - [gdt-194, gdt-197]
      - [gdt-198, gdt-199, gdt-202]
      - [gdt-200, gdt-205]
      - gdt-203
      - [gdt-208, gdt-209]
      - [gdt-211, gdt-213]
      - video: ball-walk-out.mp4
        poster: ball-walk-out.jpg
        height: 1078
        alt: "The last of the trail through grass beside the highway, the mountains behind."
        caption: "The walk out to the road."
      - gdt-214
  - place: Highway 93
    lat: 51.084
    lon: -116.058
    by: foot
    passing: true
    label: left
photos:
  - src: great-divide-trail-2020/gdt-1.jpg
    width: 4000
    height: 2667
    alt: "Five hikers with packs and trekking poles in a gravel parking lot, trucks and a camper behind, a mountain under heavy cloud."
    taken: "2020-08-29"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/8 · 1/200s · ISO 100"
  - src: great-divide-trail-2020/gdt-2.jpg
    width: 4000
    height: 2667
    alt: "Two hikers on the muddy shore of a lake under a grey sky, their reflections in a puddle, forest behind."
    taken: "2020-08-29"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/6.3 · 1/80s · ISO 100"
  - src: great-divide-trail-2020/gdt-3.jpg
    width: 4000
    height: 2667
    alt: "A hiker in a yellow jacket standing on a mudflat, looking across the lake at a pointed peak."
    taken: "2020-08-29"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/7.1 · 1/40s · ISO 100"
  - src: great-divide-trail-2020/gdt-4.jpg
    width: 2667
    height: 4000
    alt: "A creek pouring over moss-covered rocks in a dark forest, a hiker small in the trees above."
    taken: "2020-08-29"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/16 · 1s · ISO 100"
  - src: great-divide-trail-2020/gdt-5.jpg
    width: 4000
    height: 2667
    alt: "A smiling man in a cap, sunglasses and a yellow jacket, out of focus forest behind."
    taken: "2020-08-29"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "99mm · f/4 · 1/80s · ISO 250"
  - src: great-divide-trail-2020/gdt-6.jpg
    width: 2667
    height: 4000
    alt: "A pointed peak and clouds reflected in a still lake at dusk, tree roots on the bank in front."
    taken: "2020-08-29"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 125"
  - src: great-divide-trail-2020/gdt-7.jpg
    width: 4000
    height: 2667
    alt: "Morning: a pointed peak lit gold, reflected in a still lake with mist on the water."
    taken: "2020-08-30"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 100"
  - src: great-divide-trail-2020/gdt-8.jpg
    width: 4000
    height: 2667
    alt: "The same peak and lake in early light, logs lying in the shallows."
    taken: "2020-08-30"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/80s · ISO 100"
  - src: great-divide-trail-2020/gdt-9.jpg
    width: 4000
    height: 2667
    alt: "Silhouettes of hikers packing up by the lake in the morning, framed by dark trees."
    taken: "2020-08-30"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "47mm · f/9 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-10.jpg
    width: 4000
    height: 2667
    alt: "A man in a hood and beanie eating breakfast off a spoon at camp."
    taken: "2020-08-30"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/50s · ISO 100"
  - src: great-divide-trail-2020/gdt-11.jpg
    width: 4000
    height: 2667
    alt: "Two men by the lake, one smiling in a yellow jacket and beanie, the other in a black hood."
    taken: "2020-08-30"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/4 · 1/640s · ISO 100"
  - src: great-divide-trail-2020/gdt-12.jpg
    width: 2667
    height: 4000
    alt: "A clear creek running through mossy forest towards a grey mountain."
    taken: "2020-08-30"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/30s · ISO 200"
  - src: great-divide-trail-2020/gdt-13.jpg
    width: 4000
    height: 1759
    alt: "Hikers lying in the grass for lunch beside a small lake in a meadow, mountains beyond."
    taken: "2020-08-30"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/10 · 1/100s · ISO 100"
  - src: great-divide-trail-2020/gdt-14.jpg
    width: 4000
    height: 2667
    alt: "A hiker in red on the shore of a turquoise lake below a steep forested slope."
    taken: "2020-08-30"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/5.6 · 1/100s · ISO 400"
  - src: great-divide-trail-2020/gdt-15.jpg
    width: 4000
    height: 2667
    alt: "A young man with a headband and moustache, sunlight glittering on a turquoise lake behind him."
    taken: "2020-08-30"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "50mm · f/4 · 1/160s · ISO 100"
  - src: great-divide-trail-2020/gdt-16.jpg
    width: 4000
    height: 2667
    alt: "Four friends around a picnic table at camp, seen from above, pots, maps and mugs between them."
    taken: "2020-08-30"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/30s · ISO 100"
  - src: great-divide-trail-2020/gdt-17.jpg
    width: 4000
    height: 2667
    alt: "A bowl of dinner and an Ontario Parks enamel mug on a picnic table, a yellow spork beside it."
    taken: "2020-08-30"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "50mm · f/4 · 1/40s · ISO 500"
  - src: great-divide-trail-2020/gdt-19.jpg
    width: 4000
    height: 2096
    alt: "Early light on a long, still lake, cliffs and peaks reflected in it."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-20.jpg
    width: 4000
    height: 2667
    alt: "Hikers small on the shore of a dark green lake below a wall of forest."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/8 · 1/100s · ISO 1600"
  - src: great-divide-trail-2020/gdt-22.jpg
    width: 4000
    height: 2667
    alt: "A turquoise lake far below a grassy slope, with glaciated peaks beyond and hikers on the trail."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "47mm · f/4.5 · 1/250s · ISO 100"
  - src: great-divide-trail-2020/gdt-23.jpg
    width: 4000
    height: 2667
    alt: "Hikers on a narrow trail along a flowered hillside, the lake and rocky peaks behind."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "32mm · f/9 · 1/60s · ISO 100"
  - src: great-divide-trail-2020/gdt-24.jpg
    width: 4000
    height: 2667
    alt: "Hikers climbing a rocky trail through dead trees, a glacier in the cloud behind."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "65mm · f/9 · 1/100s · ISO 100"
  - src: great-divide-trail-2020/gdt-25.jpg
    width: 4000
    height: 2667
    alt: "Four hikers on a trail at a pass, against a bright cloudy sky."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/250s · ISO 100"
  - src: great-divide-trail-2020/gdt-26.jpg
    width: 4000
    height: 2667
    alt: "A smiling man in a cap, sunglasses and a red shirt with a big pack, the lake far below."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/9 · 1/125s · ISO 640"
  - src: great-divide-trail-2020/gdt-27.jpg
    width: 4000
    height: 2667
    alt: "A hiker on a path through a green meadow, peaks along the valley beyond."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/320s · ISO 100"
  - src: great-divide-trail-2020/gdt-28.jpg
    width: 4000
    height: 2667
    alt: "A man in a red shirt putting on his sunglasses in an alpine meadow."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/160s · ISO 100"
  - src: great-divide-trail-2020/gdt-29.jpg
    width: 4000
    height: 2667
    alt: "A meadow full of white seed heads, a valley and snowy peaks beyond."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 125"
  - src: great-divide-trail-2020/gdt-30.jpg
    width: 4000
    height: 2667
    alt: "Hikers resting on the grass in a wide valley, packs and poles around them."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/30s · ISO 100"
  - src: great-divide-trail-2020/gdt-31.jpg
    width: 2667
    height: 4000
    alt: "A man in a yellow jacket and beanie grinning, a jagged range behind him."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "60mm · f/4 · 1/100s · ISO 100"
  - src: great-divide-trail-2020/gdt-32.jpg
    width: 4000
    height: 2667
    alt: "A man in a black hooded jacket smiling, a valley and jagged peaks behind."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "45mm · f/4 · 1/80s · ISO 100"
  - src: great-divide-trail-2020/gdt-33.jpg
    width: 4000
    height: 2667
    alt: "An open larch forest with a grassy floor, distant peaks beyond."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/9 · 1/30s · ISO 100"
  - src: great-divide-trail-2020/gdt-34.jpg
    width: 4000
    height: 2667
    alt: "Hikers on a boardwalk across a meadow, a red-roofed cabin among the trees."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "58mm · f/9 · 1/50s · ISO 100"
  - src: great-divide-trail-2020/gdt-35.jpg
    width: 2667
    height: 4000
    alt: "Mount Assiniboine with its top in the cloud, a trail leading towards it through the trees."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "47mm · f/8 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-36.jpg
    width: 4000
    height: 2667
    alt: "Mount Assiniboine wrapped in cloud, snow and glacier on its face."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "73mm · f/8 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-37.jpg
    width: 4000
    height: 2667
    alt: "A ring of rocky peaks with snow on them, above forest and a green meadow."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "32mm · f/8 · 1/60s · ISO 100"
  - src: great-divide-trail-2020/gdt-38.jpg
    width: 4000
    height: 2667
    alt: "A man in a yellow hood squinting at the camera, a pointed mountain behind."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "55mm · f/4 · 1/200s · ISO 100"
  - src: great-divide-trail-2020/gdt-39.jpg
    width: 2667
    height: 4000
    alt: "Hikers on the shore of Lake Magog, Mount Assiniboine in the cloud above."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "45mm · f/9 · 1/50s · ISO 100"
  - src: great-divide-trail-2020/gdt-40.jpg
    width: 4000
    height: 2667
    alt: "Five hikers standing on a gravel beach at Lake Magog, dark peaks across the water."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: great-divide-trail-2020/gdt-41.jpg
    width: 4000
    height: 2667
    alt: "The sunlit end of the lake below a long, flat-topped mountain."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "73mm · f/9 · 1/60s · ISO 100"
  - src: great-divide-trail-2020/gdt-42.jpg
    width: 4000
    height: 2667
    alt: "Four friends with their arms around each other on the shore of Lake Magog, Mount Assiniboine behind."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "50mm · f/4 · 1/160s · ISO 100"
  - src: great-divide-trail-2020/gdt-43.jpg
    width: 4000
    height: 2667
    alt: "Four hikers from behind, looking across the lake at Mount Assiniboine."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 100"
  - src: great-divide-trail-2020/gdt-45.jpg
    width: 2667
    height: 4000
    alt: "A hiker in yellow alone on the beach, Mount Assiniboine and its glacier above the lake."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "47mm · f/9 · 1/50s · ISO 100"
  - src: great-divide-trail-2020/gdt-47.jpg
    width: 4000
    height: 2667
    alt: "Tents at a forest campsite in the last light, clouds lit pink above the trees."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-48.jpg
    width: 4000
    height: 2667
    alt: "A young deer grazing at the edge of the trees beside camp."
    taken: "2020-08-31"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "97mm · f/4 · 1/500s · ISO 5000"
  - src: great-divide-trail-2020/gdt-49.jpg
    width: 4000
    height: 2667
    alt: "Sunburst Peak over a small lake, a hiker in orange on the shore."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/50s · ISO 100"
  - src: great-divide-trail-2020/gdt-50.jpg
    width: 2667
    height: 4000
    alt: "A hiker in yellow standing at the edge of a lake below the steep face of Sunburst Peak."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "32mm · f/9 · 1/40s · ISO 100"
  - src: great-divide-trail-2020/gdt-51.jpg
    width: 4000
    height: 2667
    alt: "A hiker standing on a rocky point above a lake, a valley of peaks and glaciers beyond."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/50s · ISO 100"
  - src: great-divide-trail-2020/gdt-52.jpg
    width: 4000
    height: 2667
    alt: "Two hikers walking across the ridge towards Mount Assiniboine."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "60mm · f/4.5 · 1/2000s · ISO 250"
  - src: great-divide-trail-2020/gdt-54.jpg
    width: 4000
    height: 2667
    alt: "The view from the ridge: Sunburst Peak and the lakes, three friends sitting on the trail."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/50s · ISO 100"
  - src: great-divide-trail-2020/gdt-55.jpg
    width: 4000
    height: 2667
    alt: "Lake Magog, Sunburst Peak and Mount Assiniboine from the ridge above, hikers on the path below."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: great-divide-trail-2020/gdt-56.jpg
    width: 4000
    height: 1715
    alt: "A panorama from the ridge: lakes and forest below a wall of peaks."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: great-divide-trail-2020/gdt-57.jpg
    width: 4000
    height: 2667
    alt: "A hiker in a black hood and sunglasses grinning on the ridge."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/160s · ISO 100"
  - src: great-divide-trail-2020/gdt-58.jpg
    width: 4000
    height: 2667
    alt: "A hiker in black with a big pack against a grey sky, a lake in the valley far below."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/400s · ISO 100"
  - src: great-divide-trail-2020/gdt-59.jpg
    width: 4000
    height: 2667
    alt: "A hiker on the ridge, Mount Assiniboine and the lakes behind."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/200s · ISO 100"
  - src: great-divide-trail-2020/gdt-62.jpg
    width: 4000
    height: 2667
    alt: "Hikers scrambling up rocky ledges under a grey sky."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/200s · ISO 100"
  - src: great-divide-trail-2020/gdt-64.jpg
    width: 4000
    height: 2667
    alt: "A man in a yellow jacket and beanie laughing, lakes and peaks behind."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/4 · 1/250s · ISO 100"
  - src: great-divide-trail-2020/gdt-65.jpg
    width: 4000
    height: 2667
    alt: "Three hikers small on a long bare ridge."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/1000s · ISO 1600"
  - src: great-divide-trail-2020/gdt-66.jpg
    width: 2667
    height: 4000
    alt: "Black and white: a hiker in dark clothes with poles at the top of a rocky step."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "55mm · f/9 · 1/1000s · ISO 2500"
  - src: great-divide-trail-2020/gdt-67.jpg
    width: 4000
    height: 2667
    alt: "A hiker in black with poles on the ridge, peaks and cloud behind."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/640s · ISO 1600"
  - src: great-divide-trail-2020/gdt-70.jpg
    width: 4000
    height: 2667
    alt: "Hikers traversing a steep slope of loose rock, a valley below."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/1000s · ISO 2500"
  - src: great-divide-trail-2020/gdt-71.jpg
    width: 4000
    height: 2667
    alt: "A lone hiker on the crest of a rocky slope."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/1000s · ISO 1250"
  - src: great-divide-trail-2020/gdt-72.jpg
    width: 4000
    height: 2667
    alt: "A smiling man in sunglasses and a green jacket, Mount Assiniboine behind."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "70mm · f/4 · 1/250s · ISO 100"
  - src: great-divide-trail-2020/gdt-73.jpg
    width: 4000
    height: 2667
    alt: "A man in a yellow jacket and sunglasses smiling, mountains behind."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "67mm · f/4 · 1/320s · ISO 100"
  - src: great-divide-trail-2020/gdt-74.jpg
    width: 4000
    height: 2667
    alt: "A bowl of red and grey rock below the ridge."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/9 · 1/100s · ISO 100"
  - src: great-divide-trail-2020/gdt-76.jpg
    width: 4000
    height: 2667
    alt: "A hiker standing on a ridge of loose rock, ranges fading into the distance."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: great-divide-trail-2020/gdt-77.jpg
    width: 2667
    height: 4000
    alt: "Three hikers on the top of a broad slope of flat stones under heavy cloud."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-79.jpg
    width: 2667
    height: 4000
    alt: "Four friends on the ridge with Mount Assiniboine behind them."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "50mm · f/9 · 1/100s · ISO 100"
  - src: great-divide-trail-2020/gdt-80.jpg
    width: 4000
    height: 2667
    alt: "Five friends on the ridge with Mount Assiniboine, glaciers and the lakes behind them."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/100s · ISO 100"
  - src: great-divide-trail-2020/gdt-81.jpg
    width: 4000
    height: 2667
    alt: "Hikers walking down the ridge, Mount Assiniboine and the lakes ahead."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/800s · ISO 1000"
  - src: great-divide-trail-2020/gdt-82.jpg
    width: 2667
    height: 4000
    alt: "Hikers crossing a field of flat stones above a forested valley, a glaciated peak beyond."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/9 · 1/800s · ISO 1000"
  - src: great-divide-trail-2020/gdt-85.jpg
    width: 2667
    height: 4000
    alt: "Two hikers small on a slope of scree above a forested valley."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "50mm · f/9 · 1/60s · ISO 100"
  - src: great-divide-trail-2020/gdt-86.jpg
    width: 2667
    height: 4000
    alt: "A hiker standing on a rock, Mount Assiniboine and Sunburst Peak behind."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "50mm · f/4.5 · 1/250s · ISO 100"
  - src: great-divide-trail-2020/gdt-89.jpg
    width: 2667
    height: 4000
    alt: "Hikers walking down towards a turquoise lake in the forest."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "28mm · f/9 · 1/100s · ISO 100"
  - src: great-divide-trail-2020/gdt-90.jpg
    width: 4000
    height: 2667
    alt: "Hikers walking through larches towards a jagged peak."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-91.jpg
    width: 4000
    height: 2667
    alt: "A trail running down a green valley between forested slopes."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "58mm · f/4.5 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-92.jpg
    width: 2667
    height: 4000
    alt: "Hikers small on a winding trail in a long valley."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "100mm · f/4.5 · 1/160s · ISO 100"
  - src: great-divide-trail-2020/gdt-93.jpg
    width: 4000
    height: 2667
    alt: "Three friends sitting on a rock in a meadow, resting."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/250s · ISO 100"
  - src: great-divide-trail-2020/gdt-94.jpg
    width: 4000
    height: 2667
    alt: "A hiker far off in a wide grassy valley below a grey mountain."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "100mm · f/9 · 1/80s · ISO 160"
  - src: great-divide-trail-2020/gdt-95.jpg
    width: 4000
    height: 2667
    alt: "A man with a headband and moustache, a soft mountain behind."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "93mm · f/4 · 1/200s · ISO 100"
  - src: great-divide-trail-2020/gdt-96.jpg
    width: 4000
    height: 2667
    alt: "A hiker with a red pack on a trail through grey rock."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/30s · ISO 100"
  - src: great-divide-trail-2020/gdt-97.jpg
    width: 2667
    height: 4000
    alt: "A hiker with a red pack walking up a trail through low shrubs."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/9 · 1/40s · ISO 100"
  - src: great-divide-trail-2020/gdt-98.jpg
    width: 4000
    height: 2667
    alt: "Hikers walking along a valley floor of grey rock and grass."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/50s · ISO 100"
  - src: great-divide-trail-2020/gdt-101.jpg
    width: 4000
    height: 2667
    alt: "Hikers spread out across a slope of grey boulders."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "73mm · f/9 · 1/80s · ISO 200"
  - src: great-divide-trail-2020/gdt-103.jpg
    width: 4000
    height: 2667
    alt: "Og Lake below grey slabs, a rock in the water."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/60s · ISO 100"
  - src: great-divide-trail-2020/gdt-104.jpg
    width: 4000
    height: 2667
    alt: "Tents in the trees by Og Lake."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/50s · ISO 100"
  - src: great-divide-trail-2020/gdt-106.jpg
    width: 4000
    height: 2667
    alt: "Two hikers on the trail by Og Lake, one smiling at the camera with his arms crossed."
    taken: "2020-09-01"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/4 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-108.jpg
    width: 4000
    height: 2667
    alt: "Three hikers on a trail through a golden meadow, smiling."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/250s · ISO 100"
  - src: great-divide-trail-2020/gdt-109.jpg
    width: 4000
    height: 2667
    alt: "Two hikers in a wide meadow of larches and grass."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "58mm · f/4 · 1/250s · ISO 100"
  - src: great-divide-trail-2020/gdt-110.jpg
    width: 4000
    height: 2667
    alt: "A hiker with a red pack walking across a broad meadow towards distant peaks."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-111.jpg
    width: 4000
    height: 2667
    alt: "Four friends posing on the trail in an alpine meadow."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "60mm · f/5 · 1/400s · ISO 100"
  - src: great-divide-trail-2020/gdt-112.jpg
    width: 4000
    height: 2667
    alt: "Hikers in a line along a meadow trail."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-114.jpg
    width: 4000
    height: 2667
    alt: "Two hikers small in a meadow of young larches, a long valley and peaks beyond."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "67mm · f/9 · 1/100s · ISO 100"
  - src: great-divide-trail-2020/gdt-117.jpg
    width: 4000
    height: 2667
    alt: "Two hikers on the trail looking out over a wide valley of meadow and forest."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "50mm · f/9 · 1/60s · ISO 100"
  - src: great-divide-trail-2020/gdt-118.jpg
    width: 4000
    height: 2667
    alt: "A stony creek running through a meadow towards the mountains."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/9 · 1/50s · ISO 100"
  - src: great-divide-trail-2020/gdt-119.jpg
    width: 4000
    height: 2667
    alt: "A man in a teal jacket with a big grey pack, looking off to one side."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/4 · 1/800s · ISO 100"
  - src: great-divide-trail-2020/gdt-120.jpg
    width: 4000
    height: 2667
    alt: "Five hikers standing together in a golden meadow, a lake behind."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "32mm · f/9 · 1/100s · ISO 100"
  - src: great-divide-trail-2020/gdt-121.jpg
    width: 4000
    height: 2667
    alt: "A hiker coming up the trail, a small lake below and peaks behind."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "55mm · f/4 · 1/250s · ISO 100"
  - src: great-divide-trail-2020/gdt-123.jpg
    width: 4000
    height: 2667
    alt: "Four hikers bunched on a narrow trail through larches."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-124.jpg
    width: 4000
    height: 2667
    alt: "A hiker walking through a meadow of boulders below a long grey mountain."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "75mm · f/4 · 1/400s · ISO 100"
  - src: great-divide-trail-2020/gdt-125.jpg
    width: 4000
    height: 2667
    alt: "A hiker in black with poles striding across a sunny meadow."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/4 · 1/1000s · ISO 100"
  - src: great-divide-trail-2020/gdt-127.jpg
    width: 4000
    height: 2667
    alt: "A hiker with a red pack and sunglasses smiling in an open meadow."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "92mm · f/4 · 1/640s · ISO 100"
  - src: great-divide-trail-2020/gdt-128.jpg
    width: 4000
    height: 2667
    alt: "Two hikers in a meadow, one with a red pack and sunglasses, one in teal looking down."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/640s · ISO 100"
  - src: great-divide-trail-2020/gdt-129.jpg
    width: 4000
    height: 2667
    alt: "A long, dark mountain above an open meadow and a lake."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "60mm · f/4 · 1/320s · ISO 100"
  - src: great-divide-trail-2020/gdt-130.jpg
    width: 4000
    height: 2667
    alt: "Rock Isle Lake, its little island of trees, under a sky of white clouds."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/9 · 1/100s · ISO 100"
  - src: great-divide-trail-2020/gdt-133.jpg
    width: 4000
    height: 1656
    alt: "A panorama of Sunshine Meadows, small lakes among the trees."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/80s · ISO 100"
  - src: great-divide-trail-2020/gdt-134.jpg
    width: 4000
    height: 2667
    alt: "Four friends on a wooden viewing deck above Rock Isle Lake."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/80s · ISO 100"
  - src: great-divide-trail-2020/gdt-136.jpg
    width: 4000
    height: 2667
    alt: "A man with a headband and moustache looking straight at the camera, hazy mountains behind."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "73mm · f/4 · 1/320s · ISO 100"
  - src: great-divide-trail-2020/gdt-137.jpg
    width: 4000
    height: 2667
    alt: "A bearded man in a teal jacket looking off to one side, the meadows behind."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "65mm · f/4 · 1/200s · ISO 100"
  - src: great-divide-trail-2020/gdt-138.jpg
    width: 4000
    height: 2667
    alt: "Two hikers on a gravel path in the meadows, one smiling at the camera."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/250s · ISO 100"
  - src: great-divide-trail-2020/gdt-139.jpg
    width: 4000
    height: 2667
    alt: "Hikers walking down a rocky trail between larches."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/250s · ISO 100"
  - src: great-divide-trail-2020/gdt-140.jpg
    width: 4000
    height: 2667
    alt: "A man with a headband leaning on a table at camp in a green jacket."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/4 · 1/40s · ISO 400"
  - src: great-divide-trail-2020/gdt-141.jpg
    width: 4000
    height: 2667
    alt: "Two men cooking at the food lockers in camp, hoods up."
    taken: "2020-09-02"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/40s · ISO 640"
  - src: great-divide-trail-2020/gdt-142.jpg
    width: 4000
    height: 2667
    alt: "Three hikers on a trail across a meadow, a small lake and peaks beyond."
    taken: "2020-09-03"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/9 · 1/40s · ISO 160"
  - src: great-divide-trail-2020/gdt-143.jpg
    width: 4000
    height: 2667
    alt: "A friend pointing something out on the trail to the others, all with big packs."
    taken: "2020-09-03"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "28mm · f/4 · 1/160s · ISO 100"
  - src: great-divide-trail-2020/gdt-144.jpg
    width: 4000
    height: 2667
    alt: "Hikers on a trail through larches below a wall of rocky peaks."
    taken: "2020-09-03"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 160"
  - src: great-divide-trail-2020/gdt-145.jpg
    width: 4000
    height: 2667
    alt: "Two hikers in a meadow with young larches below a range of rocky peaks."
    taken: "2020-09-03"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "32mm · f/9 · 1/40s · ISO 100"
  - src: great-divide-trail-2020/gdt-146.jpg
    width: 4000
    height: 2667
    alt: "Five friends lined up on the trail in a meadow below the peaks."
    taken: "2020-09-03"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "28mm · f/9 · 1/60s · ISO 100"
  - src: great-divide-trail-2020/gdt-148.jpg
    width: 2667
    height: 4000
    alt: "A hiker on a rocky trail through the trees below a huge block of rock."
    taken: "2020-09-03"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/80s · ISO 100"
  - src: great-divide-trail-2020/gdt-149.jpg
    width: 4000
    height: 2667
    alt: "A trail through a meadow below a rocky ridge."
    taken: "2020-09-03"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/80s · ISO 100"
  - src: great-divide-trail-2020/gdt-150.jpg
    width: 2667
    height: 4000
    alt: "A hiker on a pile of logs at the end of a lake, a mountain behind."
    taken: "2020-09-03"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/30s · ISO 320"
  - src: great-divide-trail-2020/gdt-151.jpg
    width: 4000
    height: 2667
    alt: "A small dark lake ringed with trees, a fallen log in the water."
    taken: "2020-09-03"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/30s · ISO 160"
  - src: great-divide-trail-2020/gdt-152.jpg
    width: 2667
    height: 4000
    alt: "A man in a black hood and red cap grinning."
    taken: "2020-09-03"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/4 · 1/125s · ISO 500"
  - src: great-divide-trail-2020/gdt-153.jpg
    width: 2667
    height: 4000
    alt: "A man in a yellow jacket by a lake below a cliff streaked with snow."
    taken: "2020-09-03"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "50mm · f/4 · 1/80s · ISO 100"
  - src: great-divide-trail-2020/gdt-154.jpg
    width: 4000
    height: 2667
    alt: "A hiker standing among the trees, a mountain behind."
    taken: "2020-09-03"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "75mm · f/4 · 1/60s · ISO 200"
  - src: great-divide-trail-2020/gdt-156.jpg
    width: 2667
    height: 4000
    alt: "A hiker in yellow standing on a rock at the top of a waterfall, a lake and forest below."
    taken: "2020-09-03"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/500s · ISO 12800"
  - src: great-divide-trail-2020/gdt-157.jpg
    width: 2667
    height: 4000
    alt: "A hiker standing on a rock at the lip of a waterfall, a green lake below."
    taken: "2020-09-03"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "47mm · f/9 · 1/500s · ISO 12800"
  - src: great-divide-trail-2020/gdt-158.jpg
    width: 2667
    height: 4000
    alt: "The sky lit orange above the dark meadow at camp, two friends in silhouette."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/40s · ISO 200"
  - src: great-divide-trail-2020/gdt-161.jpg
    width: 4000
    height: 2667
    alt: "Morning light on a rocky peak above a meadow and a creek."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 640"
  - src: great-divide-trail-2020/gdt-162.jpg
    width: 4000
    height: 2667
    alt: "A peak catching the morning sun above a meadow, a small cabin among the trees."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/9 · 1/40s · ISO 320"
  - src: great-divide-trail-2020/gdt-163.jpg
    width: 4000
    height: 2667
    alt: "A hiker climbing a steep trail along a sunlit slope."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/30s · ISO 125"
  - src: great-divide-trail-2020/gdt-164.jpg
    width: 4000
    height: 2667
    alt: "Hikers small at the foot of dark cliffs and scree."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/4 · 1/400s · ISO 100"
  - src: great-divide-trail-2020/gdt-165.jpg
    width: 4000
    height: 2667
    alt: "A wide view from a pass: a valley below layered red and grey peaks."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/80s · ISO 100"
  - src: great-divide-trail-2020/gdt-166.jpg
    width: 2667
    height: 4000
    alt: "Looking down a long slope of scree to a lake in the valley."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "70mm · f/9 · 1/100s · ISO 100"
  - src: great-divide-trail-2020/gdt-167.jpg
    width: 4000
    height: 2667
    alt: "Five friends standing in a line on a rocky slope, the valley behind."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "28mm · f/9 · 1/50s · ISO 100"
  - src: great-divide-trail-2020/gdt-168.jpg
    width: 4000
    height: 2667
    alt: "A hiker on the rocks above the valley, peaks along the far side."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "28mm · f/9 · 1/50s · ISO 100"
  - src: great-divide-trail-2020/gdt-169.jpg
    width: 4000
    height: 2667
    alt: "A man in a dark hoodie squinting into the sun, peaks behind."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "50mm · f/4 · 1/400s · ISO 100"
  - src: great-divide-trail-2020/gdt-170.jpg
    width: 4000
    height: 1739
    alt: "A panorama from the top of a long slope of scree and rock."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/250s · ISO 800"
  - src: great-divide-trail-2020/gdt-172.jpg
    width: 4000
    height: 2667
    alt: "A smiling man in a maroon shirt on the scree, the valley and cliffs behind."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/250s · ISO 100"
  - src: great-divide-trail-2020/gdt-173.jpg
    width: 4000
    height: 2667
    alt: "A man in a black shirt and cap smiling on the scree, the valley behind."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/200s · ISO 100"
  - src: great-divide-trail-2020/gdt-175.jpg
    width: 4000
    height: 2667
    alt: "Hikers heading down the scree slope, cliffs and peaks along the valley."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/7.1 · 1/160s · ISO 100"
  - src: great-divide-trail-2020/gdt-176.jpg
    width: 2667
    height: 4000
    alt: "Two hikers looking down the scree slope into the valley."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/7.1 · 1/160s · ISO 100"
  - src: great-divide-trail-2020/gdt-177.jpg
    width: 4000
    height: 2667
    alt: "Two hikers with big packs on the scree, the valley and mountains ahead."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "67mm · f/9 · 1/100s · ISO 100"
  - src: great-divide-trail-2020/gdt-179.jpg
    width: 2667
    height: 4000
    alt: "Hikers working down through big boulders, peaks and the valley beyond."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "82mm · f/9 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-181.jpg
    width: 2667
    height: 4000
    alt: "Hikers spread down a slope of boulders."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "55mm · f/9 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-182.jpg
    width: 2667
    height: 4000
    alt: "Two hikers small at the bottom of the scree, a mountain with glaciers above."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/9 · 1/100s · ISO 100"
  - src: great-divide-trail-2020/gdt-184.jpg
    width: 4000
    height: 2667
    alt: "Hikers walking through a green meadow beside a creek."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/320s · ISO 100"
  - src: great-divide-trail-2020/gdt-186.jpg
    width: 4000
    height: 2667
    alt: "A lake below a long scree slope, two friends on the boulders by the water."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/125s · ISO 100"
  - src: great-divide-trail-2020/gdt-188.jpg
    width: 2667
    height: 4000
    alt: "A man standing on a boulder by the lake, arms up, peaks behind."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "90mm · f/4 · 1/800s · ISO 100"
  - src: great-divide-trail-2020/gdt-189.jpg
    width: 2667
    height: 4000
    alt: "A hiker in silhouette on a rock, mirrored in a perfectly still lake."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/40s · ISO 100"
  - src: great-divide-trail-2020/gdt-190.jpg
    width: 2667
    height: 4000
    alt: "Peaks reflected in the still lake, dark forest along the shore."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "28mm · f/9 · 1/60s · ISO 100"
  - src: great-divide-trail-2020/gdt-191.jpg
    width: 4000
    height: 2667
    alt: "Two hikers walking into a meadow in the forest, a peak ahead."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "70mm · f/9 · 1/80s · ISO 200"
  - src: great-divide-trail-2020/gdt-192.jpg
    width: 2667
    height: 4000
    alt: "Lunch on a picnic table: tortillas with cheese and salami, a friend presenting them."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/160s · ISO 100"
  - src: great-divide-trail-2020/gdt-193.jpg
    width: 4000
    height: 2667
    alt: "Hikers walking out of the trees into a meadow."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "82mm · f/9 · 1/100s · ISO 200"
  - src: great-divide-trail-2020/gdt-194.jpg
    width: 4000
    height: 2667
    alt: "A hiker with a red pack smiling on the rocks, red cliffs behind."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "85mm · f/4 · 1/640s · ISO 100"
  - src: great-divide-trail-2020/gdt-197.jpg
    width: 4000
    height: 2667
    alt: "Four hikers on bare rock slabs above a forested valley."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/640s · ISO 100"
  - src: great-divide-trail-2020/gdt-198.jpg
    width: 2667
    height: 4000
    alt: "A hiker in red small on the rocks, a mountain and its glacier above."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/4 · 1/640s · ISO 100"
  - src: great-divide-trail-2020/gdt-199.jpg
    width: 2667
    height: 4000
    alt: "A glacier spilling from the top of a layered mountain."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "32mm · f/4 · 1/400s · ISO 100"
  - src: great-divide-trail-2020/gdt-200.jpg
    width: 4000
    height: 2667
    alt: "A hiker on a rocky outcrop above a forested valley."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "35mm · f/9 · 1/60s · ISO 100"
  - src: great-divide-trail-2020/gdt-202.jpg
    width: 2667
    height: 4000
    alt: "Three friends dwarfed by a huge wall of layered rock and ice."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/4 · 1/1000s · ISO 100"
  - src: great-divide-trail-2020/gdt-203.jpg
    width: 4000
    height: 2667
    alt: "The long valley below, a hiker small on a rocky outcrop."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "40mm · f/9 · 1/60s · ISO 100"
  - src: great-divide-trail-2020/gdt-205.jpg
    width: 4000
    height: 2667
    alt: "A hiker standing on the end of a rocky outcrop over the valley."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "73mm · f/9 · 1/80s · ISO 100"
  - src: great-divide-trail-2020/gdt-208.jpg
    width: 4000
    height: 2667
    alt: "Four friends together on the edge of a rocky outcrop above the valley."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/9 · 1/100s · ISO 160"
  - src: great-divide-trail-2020/gdt-209.jpg
    width: 2667
    height: 4000
    alt: "Four friends on top of a pile of rock, mountains behind."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "105mm · f/9 · 1/100s · ISO 100"
  - src: great-divide-trail-2020/gdt-211.jpg
    width: 4000
    height: 2667
    alt: "Looking up at the dark trunks of burned trees against a blue sky."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/250s · ISO 100"
  - src: great-divide-trail-2020/gdt-213.jpg
    width: 4000
    height: 2667
    alt: "Burned trees standing against the sun."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/400s · ISO 100"
  - src: great-divide-trail-2020/gdt-214.jpg
    width: 4000
    height: 2667
    alt: "Five friends on the asphalt at the end of the trail, packs on the ground, burned trees behind."
    taken: "2020-09-04"
    camera: "Canon EOS 6D"
    lens: "EF24-105mm f/4L IS USM"
    settings: "24mm · f/9 · 1/125s · ISO 100"
---

A week on the Great Divide Trail at the end of August 2020. We started in
Kananaskis and walked north for seven days along the Continental Divide, past
Mount Assiniboine and through Sunshine Meadows.
