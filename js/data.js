/* Lucky or Yucky – game data: items, characters, themes. */
window.LOY = window.LOY || {};

/*
  type:  good | bad | silly
  d:     change to the mood meter (0–100)
  act:   eat | drink | wear | ride | hold | bomb | slip | spicy | potion | monster | mouse | alpaca | grow | shrink | fly
  place: for fly – the place (assets/bg/places/<place>-w/-t.webp) the ticket takes you to
  slot:  for wear/hold: head | face | body | back | feet | hand
  size:  1 small, 2 medium, 3 big      (hint: container size)
  wt:    1 light, 2 normal, 3 heavy    (hint: container sinks / floats)
  tags:  hot (steam), smelly (flies), and a sound heard when inspecting:
         rattle | slosh | squeak | tick
*/
LOY.ITEMS = [
  // ---- food & drink ----
  { id: 'pizza',          cat: 'food', name: 'פיצה חמה',            type: 'good',  d: 10,  act: 'eat',   size: 1, wt: 1, tags: ['hot'],             line: 'ממממ! עוד משולש!' },
  { id: 'gross-sandwich', cat: 'food', name: 'כריך מעופש',           type: 'bad',   d: -11, act: 'eat',   size: 1, wt: 1, tags: ['smelly'],          line: 'איכס! מי שם את זה פה?!' },
  { id: 'milkshake',      cat: 'food', name: 'מילקשייק',             type: 'good',  d: 9,   act: 'drink', size: 2, wt: 1, tags: ['slosh', 'cold', 'fragile'],           line: 'סלררררפ!' },
  { id: 'green-smoothie', cat: 'food', name: 'שייק ירוק חשוד',        type: 'bad',   d: -9,  act: 'drink', size: 2, wt: 1, tags: ['slosh', 'cold'],           line: 'בוווררפ... למה הוא מבעבע?' },
  { id: 'burger',         cat: 'food', name: 'המבורגר ענק',          type: 'good',  d: 11,  act: 'eat',   size: 2, wt: 2, tags: ['hot'],             line: 'זה ההמבורגר של החיים שלי!' },
  { id: 'ice-cream',      cat: 'food', name: 'גלידה',                type: 'good',  d: 8,   act: 'eat',   size: 2, wt: 1, tags: ['cold'],                  line: 'קר! קר! טעים!' },
  { id: 'birthday-cake',  cat: 'food', name: 'עוגת יום הולדת',        type: 'good',  d: 10,  act: 'eat',   size: 2, wt: 2, tags: ['fragile'],                  line: 'יום הולדת שמח לי!' },
  { id: 'stinky-fish',    cat: 'food', name: 'דג מסריח',             type: 'bad',   d: -12, act: 'eat',   size: 2, wt: 2, tags: ['smelly'],          line: 'פוווו! זה עוד זז?' },
  { id: 'broccoli',       cat: 'food', name: 'ברוקולי מבושל',        type: 'bad',   d: -6,  act: 'eat',   size: 2, wt: 2, tags: [],                  line: 'בטעם של... בריאות.' },
  { id: 'donut',          cat: 'food', name: 'סופגנייה',             type: 'good',  d: 8,   act: 'eat',   size: 1, wt: 1, tags: [],                  line: 'סוכר! סוכר!' },
  { id: 'green-jelly',    cat: 'food', name: 'ג\'לי רוטט',            type: 'silly', d: 1,   act: 'eat',   size: 2, wt: 2, tags: ['slime'],                  line: 'הוא... זז לי בפה.' },
  { id: 'orange-juice',   cat: 'food', name: 'מיץ תפוזים',           type: 'good',  d: 7,   act: 'drink', size: 2, wt: 1, tags: ['slosh', 'fragile'],           line: 'סחוט טרי!' },

  { id: 'spaghetti',     cat: 'food', name: 'ספגטי עם קציצות',  type: 'good',  d: 10,  act: 'eat',   size: 2, wt: 2, tags: ['hot'],             line: 'מממ, כמו של סבתא!' },
  { id: 'sushi',         cat: 'food', name: 'מגש סושי',          type: 'good',  d: 9,   act: 'eat',   size: 2, wt: 2, tags: ['cold'],            line: 'עוד רול אחד... ועוד אחד...' },
  { id: 'hot-chocolate', cat: 'food', name: 'שוקו חם עם מרשמלו', type: 'good',  d: 8,   act: 'drink', size: 1, wt: 1, tags: ['hot', 'fragile', 'slosh'], line: 'אהההה, חם ומתוק.' },
  { id: 'popcorn',       cat: 'food', name: 'קערת פופקורן',     type: 'good',  d: 7,   act: 'eat',   size: 2, wt: 1, tags: ['rattle'],          line: 'מישהו שם סרט?' },
  { id: 'burnt-toast',   cat: 'food', name: 'טוסט שרוף',         type: 'bad',   d: -8,  act: 'eat',   size: 1, wt: 1, tags: ['hot'],             line: 'טעם של פחם. בדיוק כמו פחם.' },
  { id: 'onion',         cat: 'food', name: 'בצל חי',            type: 'bad',   d: -7,  act: 'eat',   size: 1, wt: 2, tags: [], cry: true,      line: 'אני לא בוכה, זה הבצל!' },
  { id: 'spoiled-milk',  cat: 'food', name: 'חלב מקולקל',        type: 'bad',   d: -11, act: 'drink', size: 2, wt: 2, tags: ['smelly', 'slosh', 'fragile'], line: 'למה יש בו גושים?!' },
  { id: 'blue-cheese',   cat: 'food', name: 'גבינה כחולה מסריחה', type: 'bad',   d: -10, act: 'eat',   size: 1, wt: 2, tags: ['smelly'],          line: 'זה ריח של גרביים!' },
  { id: 'lollipop',      cat: 'food', name: 'סוכריה על מקל ענקית', type: 'good', d: 7,   act: 'eat',   size: 2, wt: 1, tags: [],                  line: 'לק לק לק!' },
  { id: 'hot-dog',       cat: 'food', name: 'נקניקייה עם חרדל',  type: 'good',  d: 9,   act: 'eat',   size: 2, wt: 1, tags: ['hot'],             line: 'כמו במגרש!' },
  { id: 'sardines',      cat: 'food', name: 'קופסת סרדינים',     type: 'bad',   d: -9,  act: 'eat',   size: 1, wt: 2, tags: ['smelly', 'slosh'], line: 'הם מסתכלים עליי...' },
  { id: 'chocolate',     cat: 'food', name: 'חפיסת שוקולד',      type: 'good',  d: 9,   act: 'eat',   size: 1, wt: 1, tags: [],                  line: 'שוקולד!!! הכל שלי!' },

  // ---- vehicles ----
  { id: 'sports-car',      cat: 'ride', name: 'מכונית ספורט',          type: 'good',  d: 12,  act: 'ride', size: 3, wt: 3, tags: [],          line: 'ווווום! תפנו את הכביש!' },
  { id: 'mountain-bike',   cat: 'ride', name: 'אופני הרים',            type: 'good',  d: 9,   act: 'ride', size: 3, wt: 2, tags: [],          line: 'יאללה לשטח!' },
  { id: 'kids-bike',       cat: 'ride', name: 'אופני ילדים עם גלגלי עזר', type: 'silly', d: -2,  act: 'ride', size: 2, wt: 1, tags: [],          line: 'הברכיים שלי באוזניים...' },
  { id: 'kick-scooter',    cat: 'ride', name: 'קורקינט',               type: 'good',  d: 6,   act: 'ride', size: 2, wt: 1, tags: [],          line: 'זום זום!' },
  { id: 'skateboard',      cat: 'ride', name: 'סקייטבורד',             type: 'good',  d: 6,   act: 'ride', size: 1, wt: 1, tags: [],          line: 'תראו אותי! ...אאוץ\'' },
  { id: 'shopping-cart',   cat: 'ride', name: 'עגלת סופר',             type: 'silly', d: 0,   act: 'ride', size: 2, wt: 2, tags: ['rattle'],  line: 'מבצע! אחד ועוד אחד!' },
  { id: 'rusty-bike',      cat: 'ride', name: 'אופניים חלודים עם פנצ\'ר', type: 'bad',   d: -9,  act: 'ride', size: 3, wt: 2, tags: ['rattle'],  line: 'פששששש... וגם חורק.' },
  { id: 'tricycle',        cat: 'ride', name: 'תלת-אופן',              type: 'silly', d: -2,  act: 'ride', size: 2, wt: 1, tags: [],          line: ['אני... ספורטאי?', 'אני... ספורטאית?'] },
  { id: 'gold-motorcycle', cat: 'ride', name: 'אופנוע זהב',            type: 'good',  d: 12,  act: 'ride', size: 3, wt: 3, tags: [],          line: ['אני מלך הכביש!', 'אני מלכת הכביש!'] },
  { id: 'toy-car',         cat: 'ride', name: 'מכונית צעצוע',          type: 'silly', d: -3,  act: 'ride', size: 1, wt: 1, tags: [],          line: 'ביקשתי מכונית. לא כזאת.' },
  { id: 'unicycle',        cat: 'ride', name: 'חד-אופן',               type: 'silly', d: 2,   act: 'ride', size: 2, wt: 1, tags: [],          line: ['וואו וואו וואו... נופל!', 'וואו וואו וואו... נופלת!'] },
  { id: 'duck-float',      cat: 'ride', name: 'גלגל ים ברווז',          type: 'silly', d: 2,   act: 'ride', size: 2, wt: 1, tags: ['squeak'],  line: 'איפה הבריכה?' },

  // ---- clothes ----
  { id: 'gold-suit',        cat: 'wear', name: 'חליפת זהב',        type: 'good',  d: 10, act: 'wear', slot: 'body', size: 2, wt: 1, tags: [],         line: ['אני נוצץ!', 'אני נוצצת!'] },
  { id: 'bunny-pajamas',    cat: 'wear', name: 'פיג\'מת ארנב',      type: 'silly', d: -2, act: 'wear', slot: 'body', size: 2, wt: 1, tags: [],         line: 'קוראים לי עכשיו שפני.' },
  { id: 'holey-socks',      cat: 'wear', name: 'גרביים עם חורים',  type: 'bad',   d: -7, act: 'wear', slot: 'feet', size: 1, wt: 1, tags: ['smelly'], line: 'הבוהן מציצה...' },
  { id: 'crown',            cat: 'wear', name: 'כתר',              type: 'good',  d: 12, act: 'wear', slot: 'head', size: 1, wt: 3, tags: ['fragile'],         line: 'השתחוו בפניי!' },
  { id: 'sunglasses',       cat: 'wear', name: 'משקפי שמש',        type: 'good',  d: 6,  act: 'wear', slot: 'face', size: 1, wt: 1, tags: ['fragile'],         line: 'יותר מדי קול בשבילכם.' },
  { id: 'reindeer-sweater', cat: 'wear', name: 'סוודר עם איל',     type: 'bad',   d: -6, act: 'wear', slot: 'body', size: 2, wt: 2, tags: [],         line: 'סבתא סרגה את זה... בשבילי?' },
  { id: 'tutu',             cat: 'wear', name: 'טוטו',             type: 'silly', d: 0,  act: 'wear', slot: 'body', size: 2, wt: 1, tags: [],         line: 'פירואט!' },
  { id: 'clown-shoes',      cat: 'wear', name: 'נעלי ליצן',        type: 'silly', d: -1, act: 'wear', slot: 'feet', size: 2, wt: 2, tags: ['squeak'], line: 'סקוויק סקוויק' },
  { id: 'superhero-cape',   cat: 'wear', name: 'גלימת גיבור על',   type: 'good',  d: 9,  act: 'wear', slot: 'back', size: 2, wt: 1, tags: [],         line: 'למעלה, למעלה והלאה!' },
  { id: 'top-hat',          cat: 'wear', name: 'כובע צילינדר',     type: 'good',  d: 7,  act: 'wear', slot: 'head', size: 2, wt: 1, tags: [],         line: 'ערב טוב, גבירותיי ורבותיי.' },
  { id: 'rain-boots',       cat: 'wear', name: 'מגפי גשם',         type: 'silly', d: 2,  act: 'wear', slot: 'feet', size: 2, wt: 2, tags: [],         line: ['שלוליות, אני בא!', 'שלוליות, אני באה!'] },
  { id: 'baby-bonnet',      cat: 'wear', name: 'כובע תינוק',       type: 'silly', d: -3, act: 'wear', slot: 'head', size: 1, wt: 1, tags: [],         line: 'גוגו גאגא...' },

  { id: 'pirate-hat',       cat: 'wear', name: 'כובע פיראטים',      type: 'good',  d: 8,  act: 'wear', slot: 'head', size: 2, wt: 1, tags: [],         line: 'אהוי, מלחים!' },
  { id: 'astronaut-helmet', cat: 'wear', name: 'קסדת אסטרונאוט',    type: 'good',  d: 10, act: 'wear', slot: 'head', size: 3, wt: 3, tags: ['fragile'], line: 'יוסטון, אין לנו בעיה!' },
  { id: 'chef-hat',         cat: 'wear', name: 'כובע שף',           type: 'silly', d: 3,  act: 'wear', slot: 'head', size: 2, wt: 1, tags: [],         line: 'מי רוצה חביתה?' },
  { id: 'viking-helmet',    cat: 'wear', name: 'קסדת ויקינגים',     type: 'good',  d: 7,  act: 'wear', slot: 'head', size: 2, wt: 3, tags: [],         line: 'אוווווו! לקרב!' },
  { id: 'tiara',            cat: 'wear', name: 'נזר נוצץ',          type: 'good',  d: 9,  act: 'wear', slot: 'head', size: 1, wt: 1, tags: ['fragile'], line: ['קוראים לי הוד מעלתו!', 'קוראים לי הוד מעלתה!'] },
  { id: 'cowboy-hat',       cat: 'wear', name: 'כובע בוקרים',       type: 'good',  d: 6,  act: 'wear', slot: 'head', size: 2, wt: 1, tags: [],         line: 'יי-הא!' },
  { id: 'disguise-glasses', cat: 'wear', name: 'משקפי תחפושת',      type: 'silly', d: 1,  act: 'wear', slot: 'face', size: 1, wt: 1, tags: [],         line: 'אף אחד לא יזהה אותי עכשיו.' },
  { id: 'snorkel-mask',     cat: 'wear', name: 'מסכת שנורקל',       type: 'silly', d: 0,  act: 'wear', slot: 'face', size: 1, wt: 1, tags: [],         line: 'בלוב... איפה הים?' },
  { id: 'smelly-boots',     cat: 'wear', name: 'מגפיים מסריחים',    type: 'bad',   d: -8, act: 'wear', slot: 'feet', size: 2, wt: 2, tags: ['smelly'], line: 'משהו גר בתוכם.' },
  { id: 'banana-costume',   cat: 'wear', name: 'תחפושת בננה',       type: 'silly', d: -2, act: 'wear', slot: 'body', size: 3, wt: 1, tags: [],         line: 'אני... בננה.' },
  { id: 'tropical-shirt',   cat: 'wear', name: 'חולצת הוואי',       type: 'good',  d: 6,  act: 'wear', slot: 'body', size: 2, wt: 1, tags: [],         line: 'מצב רוח של חופש!' },
  { id: 'gold-medal',       cat: 'wear', name: 'מדליית זהב',        type: 'good',  d: 11, act: 'wear', slot: 'neck', size: 1, wt: 3, tags: [],         line: 'מקום ראשון!' },

  // ---- places (the whole background changes to the place you got) ----
  { id: 'villa',       cat: 'home', name: 'וילה עם בריכה',  type: 'good',  d: 14,  act: 'home', size: 3, wt: 3, tags: [],         line: 'יש לי בריכה!!!' },
  { id: 'palace',      cat: 'home', name: 'ארמון מלכותי',   type: 'good',  d: 16,  act: 'home', size: 3, wt: 3, tags: [],         line: ['תקראו לי הוד מעלתו!', 'תקראו לי הוד מעלתה!'] },
  { id: 'beach',       cat: 'home', name: 'חוף טרופי',      type: 'good',  d: 13,  act: 'home', size: 3, wt: 2, tags: ['hot'],    line: 'שמש, ים, ואין שיעורי בית!' },
  { id: 'cloud',       cat: 'home', name: 'בית על ענן',     type: 'good',  d: 11,  act: 'home', size: 3, wt: 1, tags: [],         line: ['אני גר על ענן! רק לא להסתכל למטה.', 'אני גרה על ענן! רק לא להסתכל למטה.'] },
  { id: 'mountains',   cat: 'home', name: 'נוף הרים',       type: 'good',  d: 9,   act: 'home', size: 3, wt: 3, tags: ['cold'],   line: 'איזה אוויר! איזה נוף!' },
  { id: 'room-nice',   cat: 'home', name: 'חדר חדש ונקי',   type: 'good',  d: 7,   act: 'home', size: 2, wt: 2, tags: [],         line: 'סוף סוף מיטה נורמלית.' },
  { id: 'jungle',      cat: 'home', name: "ג'ונגל",          type: 'silly', d: 2,   act: 'home', size: 3, wt: 2, tags: ['alive'],  line: 'מישהו שמע קוף?' },
  { id: 'mars',        cat: 'home', name: 'מאדים',          type: 'silly', d: 3,   act: 'home', size: 3, wt: 3, tags: [],         line: 'היי, יש פה וויפיי?' },
  { id: 'igloo',       cat: 'home', name: 'איגלו בשלג',     type: 'silly', d: -3,  act: 'home', size: 3, wt: 2, tags: ['cold'],   line: 'קר לי באף!' },
  { id: 'classroom',   cat: 'home', name: 'כיתה',           type: 'bad',   d: -7,  act: 'home', size: 3, wt: 2, tags: [],         line: 'רגע, יש מבחן היום?!' },
  { id: 'graveyard',   cat: 'home', name: 'בית קברות',      type: 'bad',   d: -9,  act: 'home', size: 3, wt: 3, tags: [],         line: 'שמעתי משהו... לא, לא שמעתי כלום.' },
  { id: 'prison',      cat: 'home', name: 'תא כלא',         type: 'bad',   d: -11, act: 'home', size: 3, wt: 3, tags: ['rattle'], line: ["אני חף מפשע! זה היה הג'וק!", "אני חפה מפשע! זה היה הג'וק!"] },
  { id: 'room-ruined', cat: 'home', name: 'חדר הרוס',       type: 'bad',   d: -12, act: 'home', size: 3, wt: 2, tags: ['smelly'], line: 'מי גר פה לפניי, דינוזאור?' },
  { id: 'dungeon',     cat: 'home', name: 'צינוק',          type: 'bad',   d: -13, act: 'home', size: 3, wt: 3, tags: ['rattle'], line: 'הלו? ...הלו? ...רק הד.' },

  // ---- pets (stand next to the avatar) ----
  { id: 'puppy',         cat: 'pet', name: 'גור כלבים',       type: 'good',  d: 12,  act: 'pet', size: 2, wt: 2, tags: ['alive', 'claws'], sfx: 'bark', line: 'הב הב! חבר חדש!' },
  { id: 'kitten',        cat: 'pet', name: 'חתלתול',          type: 'good',  d: 10,  act: 'pet', size: 2, wt: 1, tags: ['alive', 'claws'], sfx: 'meow', line: 'מיאו! הוא מגרגר!' },
  { id: 'skunk',         cat: 'pet', name: 'בואש עצבני',      type: 'bad',   d: -12, act: 'pet', size: 2, wt: 2, tags: ['alive', 'smelly'], line: 'פייייי! מי הזמין בואש?' },
  { id: 'pet-rock',      cat: 'pet', name: 'אבן מחמד',        type: 'silly', d: 1,   act: 'pet', size: 1, wt: 3, tags: [],                 line: 'הוא לא עושה כלום. מושלם.' },
  { id: 'goldfish',      cat: 'pet', name: 'דג זהב באקווריום', type: 'good',  d: 6,   act: 'pet', size: 2, wt: 2, tags: ['alive', 'slosh', 'fragile'], line: 'בלוב בלוב!' },
  { id: 'goose',         cat: 'pet', name: 'אווז צועק',       type: 'bad',   d: -9,  act: 'pet', size: 3, wt: 2, tags: ['alive'], sfx: 'honk', line: 'הוא נושך!! הוא נושך!!' },
  { id: 'hamster',       cat: 'pet', name: 'אוגר בגלגל',      type: 'good',  d: 7,   act: 'pet', size: 2, wt: 1, tags: ['alive', 'squeak'], line: 'רץ ורץ ולא מגיע לשום מקום.' },
  { id: 'snail',         cat: 'pet', name: 'חילזון ריר',       type: 'silly', d: -1,  act: 'pet', size: 1, wt: 1, tags: ['alive', 'slime'], line: 'עד שהוא יגיע אליי יעבור שבוע.' },
  { id: 'baby-dragon',   cat: 'pet', name: 'דרקון תינוק',     type: 'good',  d: 15,  act: 'pet', size: 3, wt: 3, tags: ['alive', 'claws', 'hot'], sfx: 'roar', line: 'יש לי דרקון!!! רק אל תשרוף כלום!' },
  { id: 'cockroach',     cat: 'pet', name: 'ג\'וק עם כובע',    type: 'bad',   d: -11, act: 'pet', size: 1, wt: 1, tags: ['alive'],          line: 'עם כובע זה עדיין ג\'וק!' },
  { id: 'unicorn-plush', cat: 'pet', name: 'בובת חד-קרן',     type: 'good',  d: 6,   act: 'pet', size: 2, wt: 1, tags: [],                 line: 'רכה כמו ענן!' },
  { id: 'tarantula',     cat: 'pet', name: 'טרנטולה שעירה',    type: 'bad',   d: -12, act: 'pet', size: 2, wt: 1, tags: ['alive', 'claws'], line: 'שמונה רגליים זה יותר מדי רגליים!' },

  // ---- toys & gadgets (held) ----
  { id: 'smartphone',      cat: 'toy', name: 'סמארטפון חדש',      type: 'good',  d: 11, act: 'hold', slot: 'hand', size: 1, wt: 1, tags: ['fragile'], line: 'רגע, רק סלפי אחד!' },
  { id: 'game-controller', cat: 'toy', name: 'שלט קונסולה',       type: 'good',  d: 9,  act: 'hold', slot: 'hand', size: 1, wt: 1, tags: [],          line: ['עוד שלב אחד ואני הולך לישון.', 'עוד שלב אחד ואני הולכת לישון.'] },
  { id: 'brick-phone',     cat: 'toy', name: 'טלפון לבנה עתיק',   type: 'silly', d: -2, act: 'hold', slot: 'hand', size: 2, wt: 3, tags: [],          line: 'הלו? יש פה קליטה?' },
  { id: 'drone',           cat: 'toy', name: 'רחפן',              type: 'good',  d: 10, act: 'hold', slot: 'hand', size: 2, wt: 1, tags: ['fragile'], line: 'המראה!' },
  { id: 'broken-robot',    cat: 'toy', name: 'רובוט שבור',        type: 'bad',   d: -8, act: 'hold', slot: 'hand', size: 2, wt: 2, tags: ['rattle'],  line: 'איפה היד שלו?' },
  { id: 'yo-yo',           cat: 'toy', name: 'יו-יו',             type: 'silly', d: 2,  act: 'hold', slot: 'hand', size: 1, wt: 1, tags: [],          line: 'למטה... למעלה... למטה...' },
  { id: 'jack-in-box',     cat: 'toy', name: 'ליצן קופץ',         type: 'bad',   d: -7, act: 'hold', slot: 'hand', size: 2, wt: 2, tags: ['tick'],    line: 'אאאאא! למה הוא מחייך ככה?!' },
  { id: 'bubble-wand',     cat: 'toy', name: 'מקל בועות',         type: 'good',  d: 6,  act: 'hold', slot: 'hand', size: 1, wt: 1, tags: ['slosh'],   line: 'בועות! בועות!' },
  { id: 'whoopee-cushion', cat: 'toy', name: 'כרית נפיחות',       type: 'silly', d: 1,  act: 'hold', slot: 'hand', size: 1, wt: 1, tags: [], sfx: 'fart', line: 'זה לא אני! זו הכרית!' },
  { id: 'vr-headset',      cat: 'toy', name: 'משקפי מציאות מדומה', type: 'good',  d: 10, act: 'wear', slot: 'face', size: 2, wt: 2, tags: ['fragile'], line: 'וואו, אני בחלל!' },
  { id: 'calculator',      cat: 'toy', name: 'מחשבון אפור',       type: 'bad',   d: -6, act: 'hold', slot: 'hand', size: 1, wt: 1, tags: [],          line: 'יאללה, שיעורי בית...' },
  { id: 'kite',            cat: 'toy', name: 'עפיפון',            type: 'good',  d: 7,  act: 'hold', slot: 'hand', size: 3, wt: 1, tags: [],          line: 'רק צריך קצת רוח!' },

  // ---- surprises ----
  { id: 'coin',         cat: 'misc', name: 'מטבע זהב',      type: 'good',  d: 7,   act: 'hold',   slot: 'hand', size: 1, wt: 3, tags: ['rattle'], line: ['עשיר!', 'עשירה!'] },
  { id: 'heart',        cat: 'misc', name: 'לב ענק',        type: 'good',  d: 9,   act: 'hold',   slot: 'hand', size: 2, wt: 1, tags: [],         line: 'אוהבים אותי!' },
  { id: 'star',         cat: 'misc', name: 'כוכב',          type: 'good',  d: 8,   act: 'hold',   slot: 'hand', size: 2, wt: 1, tags: [],         line: ['אני כוכב!', 'אני כוכבת!'] },
  { id: 'bomb',         cat: 'misc', name: 'פצצה',          type: 'bad',   d: -12, act: 'bomb',               size: 2, wt: 3, tags: ['tick'],   line: 'בום!!! ...אני בסדר.' },
  { id: 'potion',       cat: 'misc', name: 'שיקוי מסתורי',  type: 'silly', d: 0,   act: 'potion',             size: 1, wt: 1, tags: ['slosh', 'fragile'],  line: 'אה... למה אני בצבע אחר?' },
  { id: 'rubber-duck',  cat: 'misc', name: 'ברווז גומי',    type: 'silly', d: 2,   act: 'hold',   slot: 'hand', size: 1, wt: 1, tags: ['squeak'], line: 'קוואק!' },
  { id: 'banana-peel',  cat: 'misc', name: 'קליפת בננה',    type: 'bad',   d: -8,  act: 'slip',               size: 1, wt: 1, tags: ['smelly'], line: 'וואאאא—טראח!' },
  { id: 'trophy',       cat: 'misc', name: 'גביע',          type: 'good',  d: 11,  act: 'hold',   slot: 'hand', size: 2, wt: 3, tags: [],         line: ['אני האלוף!', 'אני האלופה!'] },
  { id: 'magnet',       cat: 'misc', name: 'מגנט',          type: 'silly', d: 1,   act: 'hold',   slot: 'hand', size: 1, wt: 2, tags: ['rattle'], line: 'למה כל המזלגות נדבקים אליי?' },
  { id: 'alpaca-potion', cat: 'misc', name: 'שיקוי אלפקה',   type: 'silly', d: 1,   act: 'alpaca',             size: 1, wt: 1, tags: ['slosh', 'fragile'], line: 'מה?! הפכתי לאלפקה!' },
  { id: 'grow-mushroom', cat: 'misc', name: 'פטריית ענק',   type: 'good',  d: 7,   act: 'grow',               size: 2, wt: 1, tags: [], line: ['אני ענק!', 'אני ענקית!'] },
  { id: 'shrink-pill',  cat: 'misc', name: 'גלולה מכווצת',  type: 'silly', d: -3,  act: 'shrink',             size: 1, wt: 1, tags: ['rattle'], line: ['אני קטנטן!', 'אני קטנטנה!'] },
  { id: 'ticket-paris', cat: 'misc', name: 'טיסה לפריז',      type: 'good', d: 12,  act: 'fly', place: 'paris',       size: 1, wt: 1, tags: [], line: 'בונז׳ור! קרואסון בבקשה!' },
  { id: 'ticket-seychelles', cat: 'misc', name: 'טיסה לאיי סיישל', type: 'good', d: 14, act: 'fly', place: 'seychelles', size: 1, wt: 1, tags: [], line: ['איי סיישל! אני לא חוזר הביתה!', 'איי סיישל! אני לא חוזרת הביתה!'] },
  { id: 'ticket-usa',   cat: 'misc', name: 'טיסה לארצות הברית', type: 'good', d: 11, act: 'fly', place: 'usa',         size: 1, wt: 1, tags: [], line: 'הלו ניו יורק! איפה הנקניקיות?' },
  { id: 'ticket-prison', cat: 'misc', name: 'כרטיס לכלא',     type: 'bad',  d: -12, act: 'fly', place: 'prison',      size: 1, wt: 1, tags: [], line: 'רגע, זו לא הייתה טיסה לפריז?!' },
  { id: 'ticket-north-korea', cat: 'misc', name: 'טיסה לצפון קוריאה', type: 'bad', d: -13, act: 'fly', place: 'north-korea', size: 1, wt: 1, tags: [], line: 'אה... יש פה כרטיס חזור?' },
  { id: 'monster',      cat: 'misc', name: 'מפלצת ענקית',   type: 'bad',   d: -10, act: 'monster',            size: 3, wt: 3, tags: ['alive', 'claws'], line: 'הצילווו! היא רודפת אחריי!' },
  { id: 'mouse',        cat: 'misc', name: 'עכבר קטן',      type: 'silly', d: -4,  act: 'mouse',              size: 1, wt: 1, tags: ['alive', 'squeak'], line: 'עכבר!!! איייי! תורידו אותו!' },
  { id: 'chili-pepper', cat: 'misc', name: 'פלפל חריף',     type: 'bad',   d: -8,  act: 'spicy',              size: 1, wt: 1, tags: ['hot'],         line: 'חם! חם! חם! מים!' }
];

LOY.ITEMS.forEach(it => {
  const dir = { food: 'food', ride: 'vehicles', wear: 'clothes', misc: 'misc', home: 'home', pet: 'pets', toy: 'toys' }[it.cat];
  it.img = 'assets/items/' + dir + '/' + it.id + (it.cat === 'home' ? '.webp' : '.png');
  const place = it.cat === 'home' ? it.id : it.place;
  if (place) { it.bgw = 'assets/bg/places/' + place + '-w.webp'; it.bgt = 'assets/bg/places/' + place + '-t.webp'; }
  if (it.act === 'ride') it.slot = 'ride';
  if (it.act === 'pet') it.slot = 'pet';
});

LOY.THEMES = {
  food: 'סבב ארוחת ערב',
  ride: 'יוצאים לטיול',
  wear: 'מסיבת תחפושות',
  misc: 'סבב הפתעות',
  home: 'עוברים מקום',
  pet: 'מאמצים חבר',
  toy: 'חנות צעצועים'
};

/* Characters: drawn in code by avatar.js. s = size relative to an adult. */
LOY.CHARS = [
  { id: 'boy', g: 'm',     name: 'ילד',     kind: 'human', s: .78, skin: '#f2c9a0', hair: 'short',    hairC: '#5b3a1e', top: '#3b82f6', pants: '#374151' },
  { id: 'girl', img: 'assets/avatars/girl', g: 'f',    name: 'ילדה',    kind: 'human', s: .78, skin: '#f5d0b0', hair: 'pigtails', hairC: '#a0522d', top: '#f97316', pants: '#2563eb' },
  { id: 'teenb', g: 'm',   name: 'נער',     kind: 'human', s: .92, skin: '#d9a273', hair: 'spiky',    hairC: '#222222', top: '#10b981', pants: '#1f2937' },
  { id: 'teeng', g: 'f',   name: 'נערה',    kind: 'human', s: .92, skin: '#f0c4a0', hair: 'pony',     hairC: '#d9a441', top: '#ef4444', pants: '#1e3a8a' },
  { id: 'man', img: 'assets/avatars/man', g: 'm',     name: 'איש',     kind: 'human', s: 1,   skin: '#c68b5e', hair: 'short',    hairC: '#2b1b10', top: '#0ea5e9', pants: '#334155', beard: true },
  { id: 'woman', img: 'assets/avatars/woman', g: 'f',   name: 'אישה',    kind: 'human', s: 1,   skin: '#f1c7a0', hair: 'long',     hairC: '#3b2314', top: '#e11d48', pants: '#1f2937' },
  { id: 'grandma', g: 'f', name: 'סבתא',    kind: 'human', s: .95, skin: '#efc6a3', hair: 'bun',      hairC: '#d4d4d4', top: '#8b5cf6', pants: '#475569', glasses: true },
  { id: 'grandpa', g: 'm', name: 'סבא',     kind: 'human', s: .95, skin: '#f1c7a0', hair: 'bald',     hairC: '#eeeeee', top: '#2f6f8f', pants: '#4b5563', glasses: true, mustache: true },
  { id: 'bear', img: 'assets/avatars/bear', g: 'm',    name: 'דובי',    kind: 'animal', s: .9,  top: '#b07a45', belly: '#e8c79a', ears: 'round',  nose: '#3a2a1a' },
  { id: 'cat', g: 'm',     name: 'חתול',    kind: 'animal', s: .85, top: '#f0a04b', belly: '#fde7c8', ears: 'pointy', nose: '#e0607a', whiskers: true, stripes: true },
  { id: 'dog', g: 'm',     name: 'כלב',     kind: 'animal', s: .88, top: '#d9b38c', belly: '#f5e6d3', ears: 'floppy', nose: '#222222', earC: '#8b5a2b' },
  { id: 'parrot', g: 'm',  name: 'תוכי',    kind: 'parrot', s: .85, top: '#22c55e', belly: '#facc15', wing: '#3b82f6' },
  { id: 'meerkat', g: 'f', name: 'סוריקטה', kind: 'meerkat', s: .95, top: '#c99a5e', belly: '#ecd2a4' },
  // only reachable through the alpaca potion
  { id: 'alpaca', img: 'assets/avatars/alpaca', g: 'f', hidden: true, name: 'אלפקה', kind: 'animal', s: .95, fy: .07, top: '#f3e6cc' }
];

/* Swatches for "change details": shirt colour for people, fur colour for animals. */
LOY.SWATCHES = {
  human:   ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#111827'],
  animal:  ['#b07a45', '#f0a04b', '#d9b38c', '#9ca3af', '#f5f5f4', '#4b5563', '#7c3f1d'],
  parrot:  ['#22c55e', '#ef4444', '#3b82f6', '#f59e0b', '#14b8a6', '#a855f7', '#f472b6'],
  meerkat: ['#c99a5e', '#a3734a', '#d6b37a', '#8d8d8d', '#e2c290', '#6b4a2a', '#b88848']
};

LOY.ROUNDS = 20;
