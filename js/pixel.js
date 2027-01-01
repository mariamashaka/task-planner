const COLORS = { a: '#0B5F78', b: '#FF8A1F', c: '#7CC9DD', w: '#FFFFFF' };
const ICONS = {
  sun: ['.....bb.....','.b...bb...b.','..b......b..','....bbbb....','...bbbbbb...','bb.bbbbbb.bb','bb.bbbbbb.bb','...bbbbbb...','....bbbb....','..b......b..','.b...bb...b.','.....bb.....'],
  moon: ['....cccc....','..cccc......','.cccc.......','.ccc......b.','cccc.....bbb','cccc......b.','ccccc.......','cccccc......','.ccccccc..cc','.cccccccccc.','..cccccccc..','....cccc....'],
  drop: ['.....aa.....','.....aa.....','....acca....','....acca....','...acccca...','..acwcccca..','..awccccca..','.acwcccccca.','.accccccaca.','.accccccaaa.','..accccaaa..','...aaaaaa...'],
  bowl: ['...c...c....','..c...c.....','...c...c....','............','aaaaaaaaaaaa','abbbbbbbbbba','abwbbbbbbbba','.abwbbbbbba.','.abbbbbbbba.','..abbbbbba..','...aaaaaa...','..aaaaaaaa..'],
  door: ['.aaaaaaaaa..','.abbbbbbba..','.abaaaaaba..','.abbbbbbba..','.abbbbbbba..','.abbbbbwwa..','.abbbbbwwa..','.abbbbbbba..','.abaaaaaba..','.abbbbbbba..','.abbbbbbba..','aaaaaaaaaaaa'],
  lens: ['............','....aaaa....','..aaccccaa..','.accwwcccca.','accwccccccca','accccaaaccca','accccaaaccca','acccccccccca','.acccccccca.','..aaccccaa..','....aaaa....','............'],
  tooth: ['..aaa..aaa..','.awwwaawwwa.','awwwwwwwwwwa','awcwwwwwwwwa','awcwwwwwwwwa','.awwwwwwwwa.','.awwwwwwwwa.','.awwwaawwwa.','.awwa..awwa.','..awa..awa..','..awa..awa..','...a....a...'],
  wash: ['.c....c...c.','............','...c....c...','..aaaaaaaa..','.abbbbbbbba.','abwbbbbbbbba','abbabbbbabba','abbbbbbbbbba','abbbaaaabbba','.abbbbbbbba.','..aaaaaaaa..','............'],
  shirt: ['...aa..aa...','..acaaaaca..','.acccccccca.','acccccccccca','acccbcccccca','aaaccccccaaa','..acccccca..','..acccccca..','..acccccca..','..acccccca..','..acccccca..','..aaaaaaaa..'],
  bag: ['....aaaa....','...a....a...','...a....a...','aaaaaaaaaaaa','abbbbbbbbbba','abbbbbbbbbba','aaaaawwaaaaa','abbbbwwbbbba','abbbbbbbbbba','abbbbbbbbbba','abbbbbbbbbba','aaaaaaaaaaaa'],
  shower: ['..aaaaa.....','..a...a.....','..a..aaa....','..a.aaaaa...','..a.........','..a.c.c.c...','..a.........','..a..c.c.c..','..a.........','..a.c.c.c...','..a.........','..a.........'],
  sport: ['............','............','.a........a.','aba......aba','aba......aba','abaaaaaaaaba','abaaaaaaaaba','aba......aba','aba......aba','.a........a.','............','............'],
  earring: ['....aaaa....','...a....a...','...a....a...','....a..a....','.....aa.....','.....bb.....','....bbbb....','...bbwbbb...','...bwbbbb...','...bbbbbb...','....bbbb....','.....bb.....'],
  broom: ['.........aa.','........aa..','.......aa...','......aa....','.....aa.....','....aa......','..aaaaa.....','..bbbbbb....','.bbbbbbb....','.bbbbbbb....','bb.bb.b.....','b..b..b.....'],
  sock: ['...aaaaa....','...awwwa....','...abbba....','...awwwa....','...abbba....','...abbbaa...','..abbbbbba..','.abbbbbbbba.','abbbbbbbbba.','abbbbbbbba..','.abbbbaaa...','..aaaa......'],
  star: ['.....bb.....','.....bb.....','....bbbb....','....bbbb....','bbbbbwbbbbbb','.bbbwbbbbbb.','..bbbbbbbb..','...bbbbbb...','..bbbbbbbb..','..bbb..bbb..','.bbb....bbb.','.b........b.'],
  book: ['............','.aaaa..aaaa.','abbbbaabbbba','abccbaabccba','abbbbaabbbba','abccbaabccba','abbbbaabbbba','abccbaabccba','abbbbaabbbba','aaaaaaaaaaaa','.....aa.....','............'],
  yoga: ['.....bb.....','....bbbb....','.....bb.....','....aaaa....','..aaaaaaaa..','.a..aaaa..a.','a...aaaa...a','b...aaaa...b','....a..a....','..aaa..aaa..','aaaaaaaaaaaa','.aaa....aaa.'],
  talk: ['.aaaaaaaaaa.','acccccccccca','acccccccccca','acbbcbbcbbca','acbbcbbcbbca','acccccccccca','acccccccccca','.aaaaaaaaaa.','..aca.......','..aa........','..a.........','............'],
  chart: ['a...........','a.......bbb.','a.......bbb.','a.......bbb.','a...ccc.bbb.','a...ccc.bbb.','a...ccc.bbb.','aaa.ccc.bbb.','aaa.ccc.bbb.','aaa.ccc.bbb.','aaa.ccc.bbb.','aaaaaaaaaaaa'],
  gear: ['.....aa.....','..a.aaaa.a..','.aaaaaaaaaa.','..aaa..aaa..','.aaa....aaa.','aaa......aaa','aaa......aaa','.aaa....aaa.','..aaa..aaa..','.aaaaaaaaaa.','..a.aaaa.a..','.....aa.....']
};
const ICON_NAMES = { sun: 'солнце', moon: 'луна', drop: 'капля', bowl: 'тарелка', door: 'дверь', lens: 'линза', tooth: 'зуб', wash: 'умывание', shirt: 'одежда', bag: 'сумка', shower: 'душ', sport: 'спорт', earring: 'серёжка', broom: 'метла', sock: 'носок', star: 'звезда', book: 'книга', gear: 'шестерёнка', yoga: 'йога', talk: 'разговор', chart: 'график' };
function icon(name, size = 40) {
  const map = ICONS[name] || ICONS.star;
  let r = '';
  map.forEach((line, y) => [...line].forEach((ch, x) => {
    const col = COLORS[ch];
    if (col) r += `<rect x="${x}" y="${y}" width="1.03" height="1.03" fill="${col}"/>`;
  }));
  return `<svg width="${size}" height="${size}" viewBox="0 0 12 12" aria-hidden="true">${r}</svg>`;
}
