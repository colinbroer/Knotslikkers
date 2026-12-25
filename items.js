// KNOTSLIKKERS ITEM LIST - edit this file to change the chart.
// Each item is:  ["Item name", how many the group needs, [Knotserburg has, knotshoofd has, KnotsVocht has, Knots Korst has]]
// The last part is optional. Example: ["Abyssal whip", 3, [0,0,1,0]] means 3 are needed and the third account already has 1. A shorter list is fine.
// Each line like  ["Stage name", [ ...items... ]],  is one stage (a group of boxes with an arrow after it).
// Use the exact OSRS wiki item name so the icon can be found. Do NOT rename an item you have already ticked,
// because its saved counts are stored under its name. Add a new item instead and delete the old one.
// WIKI LINKS: clicking an item's picture or name opens https://oldschool.runescape.wiki/w/<item name>.
// If a link lands on the wrong page, add a line here:  "Name in the list": "Exact wiki page name",
const WIKI_PAGES = {
  "Easy combat achievements": "Combat Achievements",
  "Medium combat achievements": "Combat Achievements",
  "Hard combat achievements": "Combat Achievements",
  "Elite combat achievements": "Combat Achievements",
  "Master combat achievements": "Combat Achievements",
  "Grandmaster combat achievements": "Combat Achievements",
  "Elite achievement diaries": "Achievement Diary",
  "Serpentine helm (uncharged)": "Serpentine helm",
  "Blade of Saeldor": "Blade of Saeldor (inactive)",
  "Ascension crossbows": "Ascension crossbows"
};

const STAGES=[
["Already banked",[["Bow of Faerdhinen",3,[1,1,1]],["Fire cape",4,[1,1,1]],["Slayer helmet (i)",4,[1,1,1]],["Berserker ring (i)",4,[1,1,1]]]],
["Achievements",[["Easy combat achievements",4],["Medium combat achievements",4],["Hard combat achievements",4],["Elite combat achievements",4],["Master combat achievements",4],["Grandmaster combat achievements",4],["Elite achievement diaries",4]]],
["Misc unlocks",[["Dragon pickaxe",1],["Infinity boots",4,[1,0,0]],["Elite void top",4],["Elite void robe",4]]],
["Tormented Demons",[["Scorching bow",3,[0,0,1]],["Emberlight",3],["Purging staff",1],["Burning claw",2,[0,1,0]]]],
["General Graardor",[["Bandos chestplate",1],["Bandos tassets",1],["Bandos boots",1],["Bandos hilt",1]]],
["Kree'arra",[["Armadyl helmet",1],["Armadyl chestplate",1],["Armadyl chainskirt",1],["Armadyl hilt",1]]],
["Commander Zilyana",[["Armadyl crossbow",1],["Saradomin sword",1],["Saradomin's light",1],["Saradomin hilt",1]]],
["K'ril Tsutsaroth",[["Zamorakian hasta",1],["Steam battlestaff",1],["Zamorak hilt",1],["Godsword shard 1",1],["Godsword shard 2",1],["Godsword shard 3",1]]],
["Zenyte",[["Zenyte shard",9]]],
["Zulrah",[["Toxic blowpipe",3],["Serpentine helm (uncharged)",1],["Magic fang",1],["Trident of the swamp",1]]],
["Lizardman shamans",[["Dragon warhammer",1]]],
["Abyssal demons, Sire",[["Abyssal whip",4,[0,0,1]],["Abyssal dagger",1],["Bludgeon claw",1],["Bludgeon spine",1],["Bludgeon axon",1]]],
["Kraken, Smoke devil",[["Kraken tentacle",1],["Abyssal tentacle",1],["Occult necklace",4],["Smoke battlestaff",1]]],
["Grotesque Guardians",[["Granite gloves",1],["Granite ring",1],["Granite hammer",1],["Black tourmaline core",1]]],
["Doom of Mokhaiotl",[["Eye of Ayak",2,[0,0,1]],["Avernic treads",4],["Mokhaiotl cloth",1]]],
["Yama",[["Soulflame horn",1],["Oathplate helm",2],["Oathplate chest",2],["Oathplate legs",2]]],
["Cerberus",[["Primordial crystal",1],["Pegasian crystal",1],["Eternal crystal",1],["Smouldering stone",1]]],
["Alchemical Hydra",[["Hydra's claw",1],["Hydra tail",1],["Hydra leather",1],["Hydra's eye",1],["Hydra's fang",1],["Hydra's heart",1],["Dragon knife",1],["Dragon thrownaxe",1],["Ferocious gloves",1],["Brimstone ring",2]]],
["Araxxor, Sarachnis, Skotizo",[["Noxious blade",1],["Noxious point",1],["Noxious pommel",1],["Araxyte fang",1],["Sarachnis cudgel",1],["Dark claw",1]]],
["Wilderness bosses",[["Voidwaker hilt",1],["Voidwaker blade",1],["Voidwaker gem",1]]],
["Corrupted Gauntlet",[["Blade of Saeldor",1]]],
["Fortis Colosseum",[["Dizana's quiver",4]]],
["Maggot King",[["Crimson kisten",1],["Elder venator fang",1]]],
["Inferno",[["Infernal cape",4]]],
["Tombs of Amascut",[["Osmumten's fang",4],["Tumeken's shadow",1],["Masori mask (f)",1],["Masori body (f)",1],["Masori chaps (f)",1],["Lightbearer",2],["Elidinis' ward",1],["Thread of Elidinis",4]]],
["Desert Treasure II",[["Ultor ring",1],["Magus ring",1],["Venator ring",1],["Bellator ring",1],["Virtus mask",1],["Virtus robe top",1],["Virtus robe bottom",1]]],
["Phosani's Nightmare",[["Inquisitor's great helm",1],["Inquisitor's hauberk",1],["Inquisitor's plateskirt",1],["Inquisitor's mace",1],["Nightmare staff",1],["Eldritch orb",1],["Harmonised orb",1],["Volatile orb",1]]],
["Fractured Archive",[["Ascension crossbows",1],["Obligator",1],["Rondache",1],["Zorya's tome",1],["Zeal",4]]],
["Chambers of Xeric",[["Dexterous prayer scroll",4],["Arcane prayer scroll",4],["Twisted buckler",1],["Dinh's bulwark",1],["Twisted bow",1],["Dragon hunter crossbow",1],["Dragon claws",1],["Elder maul",1],["Kodai insignia",1],["Ancestral hat",1],["Ancestral robe top",1],["Ancestral robe bottom",1]]],
["Nex",[["Torva full helm",4],["Torva platebody",4],["Torva platelegs",4],["Zaryte crossbow",1],["Zaryte vambraces",1],["Nihil horn",1]]],
["Theatre of Blood",[["Scythe of Vitur",1],["Ghrazi rapier",1],["Sanguinesti staff",1],["Avernic defender hilt",4],["Justiciar faceguard",1],["Justiciar chestguard",1],["Justiciar legguards",1]]]
];
