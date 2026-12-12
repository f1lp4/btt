// Låtbibliotek. Format: se hjälptexten under "Edit" i spelet.
// venue: 1–6 och boss: ja/nej styr karriärläget. Låtar utan venue syns bara i biblioteket.
// Övningar: artist "Exercise" (även "Övning" fungerar), genre = övningstyp på engelska (se EX_ORDER i index.html).
window.SONGS = [
{id:'b-skiss', text:`titel: Exercise: D, Em, A, F
artist: Exercise (from the sketch)
genre: Chord changes
bpm: 70
takt: 4
not: F is a barre chord and harder than the others.
| D | Em | A A A . | F | x4`},
{id:'b-gcd', text:`titel: Exercise: G, C, D
artist: Exercise
genre: Chord changes
bpm: 60
takt: 4
not: The classic first chord change. Lower the speed if it is too fast.
| G | G | C | C | D | D | G | G | x3`},
{id:'b-tab-penta', text:`titel: Exercise: Tabs – E minor pentatonic scale
artist: Exercise
genre: Scales & pentatonics
bpm: 70
takt: 4
not: Your first tab exercise. The notes of the scale are E, G, A, B and D. Play one note at a time and let it ring.
[Up]
tab: | 6:0 6:3 | 5:0 5:2 | 4:0 4:2 | 3:0 3:2 | 2:0 2:3 | 1:0 1:3 |
[Down]
tab: | 1:3 1:0 | 2:3 2:0 | 3:2 3:0 | 4:2 4:0 | 5:2 5:0 | 6:3 6:0 |
[Faster]
tab: | 6:0 6:3 5:0 5:2 | 4:0 4:2 3:0 3:2 | 2:0 2:3 1:0 1:3 | 1:0 . . . |`},
{id:'b-tab-mix', text:`titel: Exercise: Riff + chords
artist: Exercise
genre: Picking & arpeggios
bpm: 72
takt: 4
not: Switch between a simple riff and chords – like in many real songs.
[Riff]
tab: | 6:0 6:3 5:0 5:2 | 6:0 6:3 5:0 . | x2
[Chords]
| Em | G | D | A |
[Riff]
tab: | 6:0 6:3 5:0 5:2 | 6:0 6:3 5:0 . | x2
[Chords]
| Em | G | D | Em |`},
{id:'b-emam', text:`titel: Exercise: Em, Am
artist: Exercise
genre: Chord changes
bpm: 60
takt: 4
not: Two shapes with almost the same form – a good start.
| Em | Em | Am | Am | x6`}
];
