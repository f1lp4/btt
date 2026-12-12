// Övningar (visas under 📁 Exercises i biblioteket). artist: Exercise, genre = övningstyp (engelska namn, se EX_ORDER i index.html).
// Allmän musikteori: ackordgrepp och skalor är standardformer, inga låtar. Id:n får inte ändras (framstegen sparas per id).
window.SONGS.push(

// ---------- Chord changes ----------
{id:'t-byte-ad', text:`titel: Chord change: A – D
artist: Exercise
genre: Chord changes
bpm: 60
takt: 4
slag: D.D.D.D.
not: Two common open chords. Keep the fingers that can stay close to the strings between the changes.
| A | A | D | D | x4
| A | D | A | D | x2`},
{id:'t-byte-ae', text:`titel: Chord change: E – A
artist: Exercise
genre: Chord changes
bpm: 60
takt: 4
slag: D.D.D.D.
not: E and A have almost the same shape, moved one string. Move the whole hand as one unit.
| E | E | A | A | x4
| E | A | E | A | x2`},
{id:'t-byte-gem', text:`titel: Chord change: G – Em
artist: Exercise
genre: Chord changes
bpm: 64
takt: 4
slag: D.D.D.D.
not: Lift only the fingers you need – Em is an easy landing from G.
| G | G | Em | Em | x4
| G | Em | G | Em | x2`},
{id:'t-byte-amc', text:`titel: Chord change: Am – C
artist: Exercise
genre: Chord changes
bpm: 64
takt: 4
slag: D.D.D.D.
not: Index and middle finger stay put – only the ring finger moves.
| Am | Am | C | C | x4
| Am | C | Am | C | x2`},
{id:'t-byte-dbm', text:`titel: Chord change: D – Bm
artist: Exercise
genre: Chord changes
bpm: 56
takt: 4
slag: D.D.D.D.
not: Bm is often the first barre chord. Start slowly; on Easy, Bm is swapped for Bm7 automatically.
| D | D | Bm | Bm | x4
| D | Bm | D | Bm | x2`},
{id:'t-byte-cf', text:`titel: Chord change: C – F
artist: Exercise
genre: Chord changes
bpm: 56
takt: 4
slag: D.D.D.D.
not: F is the classic stumbling block. On Easy, F becomes Fmaj7 – practise that first, then switch to the full F.
| C | C | F | F | x4
| C | F | C | F | x2`},
{id:'t-byte-ett-per-slag', text:`titel: Fast changes: G – C – D (one per beat)
artist: Exercise
genre: Chord changes
bpm: 50
takt: 4
slag: D.D.D.D.
not: Change chord on every beat. Raise the tempo step by step once it sits.
| G C D G | x4
| C G D C | x4`},

// ---------- Chord progressions ----------
{id:'t-prog-1564-g', text:`titel: The four-chord progression in G (G – D – Em – C)
artist: Exercise
genre: Chord progressions
bpm: 76
takt: 4
slag: D.DU.UDU
not: Degrees I–V–vi–IV, the most common progression in modern pop. The same four chords carry hundreds of songs.
| G | D | Em | C | x4`},
{id:'t-prog-1564-c', text:`titel: The four-chord progression in C (C – G – Am – F)
artist: Exercise
genre: Chord progressions
bpm: 76
takt: 4
slag: D.DU.UDU
not: The same I–V–vi–IV as in G, now in C major with F as the challenge.
| C | G | Am | F | x4`},
{id:'t-prog-1564-d', text:`titel: The four-chord progression in D (D – A – Bm – G)
artist: Exercise
genre: Chord progressions
bpm: 76
takt: 4
slag: D.DU.UDU
not: Degrees I–V–vi–IV in D major. Bm is a barre chord.
| D | A | Bm | G | x4`},
{id:'t-prog-6415', text:`titel: Minor start: Am – F – C – G
artist: Exercise
genre: Chord progressions
bpm: 80
takt: 4
slag: D.DU.UDU
not: Degrees vi–IV–I–V – the same chords as the four-chord progression but starting on minor, which sounds more melancholic.
| Am | F | C | G | x4`},
{id:'t-prog-50tal', text:`titel: The 50s progression: G – Em – C – D
artist: Exercise
genre: Chord progressions
bpm: 72
takt: 4
slag: D.DU.UDU
not: Degrees I–vi–IV–V, the "doo-wop" progression.
| G | Em | C | D | x4
| C | Am | F | G | x2`},
{id:'t-prog-cirkel', text:`titel: Circle progression: C – Am – Dm – G7
artist: Exercise
genre: Chord progressions
bpm: 72
takt: 4
slag: D.D.DUDU
not: Degrees I–vi–ii–V7. G7 pulls back towards C – listen to how it "wants to go home".
| C | Am | Dm | G7 | x4`},
{id:'t-prog-145-a', text:`titel: Three-chord rock: A – D – E
artist: Exercise
genre: Chord progressions
bpm: 96
takt: 4
slag: D.D.DUDU
not: Degrees I–IV–V, the foundation of rock, country and folk.
| A | A | D | D | A | A | E | D | x2
| A | D | E | A | x2`},
{id:'t-blues-a', text:`titel: 12-bar blues in A
artist: Exercise
genre: Chord progressions
bpm: 80
takt: 4
slag: D.DUD.DU
not: The classic blues form with 7th chords: four bars of I, two of IV, two of I, then V–IV–I–V (turnaround).
| A7 | A7 | A7 | A7 |
| D7 | D7 | A7 | A7 |
| E7 | D7 | A7 | E7 |
| A7 | A7 | A7 | A7 |
| D7 | D7 | A7 | A7 |
| E7 | D7 | A7 | A7 |`},
{id:'t-blues-e', text:`titel: 12-bar blues in E
artist: Exercise
genre: Chord progressions
bpm: 84
takt: 4
slag: D.DUD.DU
not: The same blues form in E: E7, A7 and B7. B7 is the hardest shape here.
| E7 | E7 | E7 | E7 |
| A7 | A7 | E7 | E7 |
| B7 | A7 | E7 | B7 |
| E7 | E7 | E7 | E7 |
| A7 | A7 | E7 | E7 |
| B7 | A7 | E7 | E7 |`},
{id:'t-prog-andalus', text:`titel: Andalusian cadence: Am – G – F – E
artist: Exercise
genre: Chord progressions
bpm: 84
takt: 4
slag: D.DU.UDU
not: A descending minor progression with a Spanish/flamenco feel. The E major chord at the end creates the tension.
| Am | G | F | E | x4`},
{id:'t-prog-moll', text:`titel: Minor pop: Em – C – G – D
artist: Exercise
genre: Chord progressions
bpm: 88
takt: 4
slag: D.DU.UDU
not: Degrees i–VI–III–VII in E minor. Open chords only.
| Em | C | G | D | x4`},
{id:'t-prog-251', text:`titel: The jazz ii–V–I: Dm7 – G7 – Cmaj7
artist: Exercise
genre: Chord progressions
bpm: 70
takt: 4
slag: D.D.D.D.
not: The basic phrase of jazz. Listen to how the chords glide into each other.
| Dm7 | G7 | Cmaj7 | Cmaj7 | x4`},
{id:'t-prog-kanon', text:`titel: The Canon progression in D
artist: Exercise
genre: Chord progressions
bpm: 70
takt: 4
slag: D.DU.UDU
not: Eight chords, two per bar: D – A – Bm – F#m – G – D – G – A. Good practice for fast changes and barre chords.
| D A | Bm F#m | G D | G A | x4`},
{id:'t-prog-sus', text:`titel: Sus colours: D – Dsus4 – Dsus2 / A – Asus4 – Asus2
artist: Exercise
genre: Chord progressions
bpm: 72
takt: 4
slag: D.DU.UDU
not: Add and remove one finger to colour the chord. The basic shape stays put.
| D | Dsus4 | D | Dsus2 | x2
| A | Asus4 | A | Asus2 | x2`},

// ---------- Strumming & rhythm ----------
{id:'t-slag-fjardedel', text:`titel: Strum 1: quarter notes
artist: Exercise
genre: Strumming & rhythm
bpm: 70
takt: 4
slag: D.D.D.D.
not: One downstroke per beat. Count 1-2-3-4 out loud.
| G | G | C | C | D | D | G | G | x2`},
{id:'t-slag-attondel', text:`titel: Strum 2: eighth notes down-up
artist: Exercise
genre: Strumming & rhythm
bpm: 70
takt: 4
slag: DUDUDUDU
not: The hand keeps moving down-up like a pendulum. Count "1 and 2 and".
| G | G | C | C | D | D | G | G | x2`},
{id:'t-slag-pop', text:`titel: Strum 3: the pop strum D – DU – UDU
artist: Exercise
genre: Strumming & rhythm
bpm: 72
takt: 4
slag: D.DU.UDU
not: The most common strum pattern. The hand still swings all the time – it just misses the strings on the empty beats.
| G | G | C | C | D | D | G | G | x2`},
{id:'t-slag-rock', text:`titel: Strum 4: the rock strum D – D – DUDU
artist: Exercise
genre: Strumming & rhythm
bpm: 84
takt: 4
slag: D.D.DUDU
not: Two straight downstrokes, then eighth notes.
| A | A | D | D | E | D | A | A | x2`},
{id:'t-slag-blues', text:`titel: Strum 5: shuffle feel D – DU – D – DU
artist: Exercise
genre: Strumming & rhythm
bpm: 80
takt: 4
slag: D.DUD.DU
not: Accent the downstrokes. Add a little "swing" once it sits.
| E7 | E7 | A7 | A7 | B7 | A7 | E7 | E7 | x2`},
{id:'t-slag-vals', text:`titel: Strum 6: waltz in three
artist: Exercise
genre: Strumming & rhythm
bpm: 90
takt: 3
slag: D.D.D.
not: Three strums per bar, accent the one: ONE-two-three.
| G | G | C | C | D | D | G | G | x2`},
{id:'t-slag-vals2', text:`titel: Strum 7: waltz with upstrokes
artist: Exercise
genre: Strumming & rhythm
bpm: 90
takt: 3
slag: D.DUDU
not: Three-four time with eighth notes on two and three.
| Am | Am | Dm | Dm | E | E | Am | Am | x2`},

// ---------- Barre & power chords ----------
{id:'t-pc-e', text:`titel: Power chords: E5 – G5 – A5
artist: Exercise
genre: Barre & power chords
bpm: 90
takt: 4
slag: D.D.D.D.
not: Two- or three-finger shapes on the low strings. Mute the other strings with your hand.
| E5 | G5 | A5 | A5 | x2
| E5 | G5 | A5 G5 | E5 | x2`},
{id:'t-pc-a', text:`titel: Power chords: A5 – C5 – D5 – F5
artist: Exercise
genre: Barre & power chords
bpm: 90
takt: 4
slag: D.D.D.D.
not: The same shape moved along the neck. Keep the shape still and move the whole hand.
| A5 | C5 | D5 | D5 | A5 | C5 | F5 D5 | A5 | x2`},
{id:'t-pc-rak', text:`titel: Power chords in eighth notes
artist: Exercise
genre: Barre & power chords
bpm: 100
takt: 4
slag: DDDDDDDD
not: Downstrokes only, eighth notes – classic punk/rock rhythm.
| E5 | E5 | C5 | D5 | x2
| A5 | A5 | G5 | D5 | x2`},
{id:'t-barre-f', text:`titel: Barre: F – C – G
artist: Exercise
genre: Barre & power chords
bpm: 60
takt: 4
slag: D.D.D.D.
not: The full F barre. Roll the index finger slightly onto its side and press close to the fret.
| F | F | C | C | G | G | F | F | x2
| F | C | G | C | x2`},
{id:'t-barre-moll', text:`titel: Minor barre chords: Bm – F#m – C#m
artist: Exercise
genre: Barre & power chords
bpm: 60
takt: 4
slag: D.D.D.D.
not: The A-shape barre (Bm, C#m) and the E-shape barre (F#m).
| Bm | Bm | F#m | F#m | x2
| Bm | C#m | F#m | Bm | x2`},
{id:'t-barre-bb', text:`titel: Barre: F – Bb – C – Gm
artist: Exercise
genre: Barre & power chords
bpm: 60
takt: 4
slag: D.D.D.D.
not: Four barre chords in F major. Switch between the E shape (F, Gm) and the A shape (Bb, C).
| F | Bb | C | F | x2
| Gm | Bb | C | F | x2`},

// ---------- Picking & arpeggios ----------
{id:'t-arp-c-am-f-g', text:`titel: Picking: C – Am – F – G (bass – 3 – 2 – 1)
artist: Exercise
genre: Picking & arpeggios
bpm: 70
takt: 4
not: Hold the chord and pick one string at a time: the bass, then the G, B and e strings. F is played as the small F shape (xx3211).
[C]
tab: | 5:3 3:0 2:1 1:0 | x2
[Am]
tab: | 5:0 3:2 2:1 1:0 | x2
[F]
tab: | 4:3 3:2 2:1 1:1 | x2
[G]
tab: | 6:3 3:0 2:0 1:3 | x2`},
{id:'t-arp-em-g-d-c', text:`titel: Picking: Em – G – D – C (eighth notes)
artist: Exercise
genre: Picking & arpeggios
bpm: 66
takt: 4
not: Eight notes per bar: bass, G, B, e, B, G, B, e.
tab: | 6:0 3:0 2:0 1:0 2:0 3:0 2:0 1:0 |
tab: | 6:3 3:0 2:0 1:3 2:0 3:0 2:0 1:3 |
tab: | 4:0 3:2 2:3 1:2 2:3 3:2 2:3 1:2 |
tab: | 5:3 3:0 2:1 1:0 2:1 3:0 2:1 1:0 |
tab: | 6:0 3:0 2:0 1:0 2:0 3:0 2:0 1:0 |
tab: | 6:3 3:0 2:0 1:3 2:0 3:0 2:0 1:3 |
tab: | 4:0 3:2 2:3 1:2 2:3 3:2 2:3 1:2 |
tab: | 5:3 3:0 2:1 1:0 2:1 3:0 2:1 1:0 |`},
{id:'t-arp-vaxelbas', text:`titel: Alternating bass: C and G (boom-chick)
artist: Exercise
genre: Picking & arpeggios
bpm: 70
takt: 4
not: The bass on 1 and 3 alternates between two strings, treble strings on 2 and 4 – the basis of country and folk picking.
[C]
tab: | 5:3 2:1 4:2 2:1 | x2
[G]
tab: | 6:3 2:0 4:0 2:0 | x2
[C]
tab: | 5:3 2:1 4:2 2:1 | 5:3 2:1 4:2 2:1 | 6:3 2:0 4:0 2:0 | 5:3 2:1 . . |`},
{id:'t-arp-ackord-plock', text:`titel: Chords + picking: strum and pick
artist: Exercise
genre: Picking & arpeggios
bpm: 72
takt: 4
not: Switch between strumming the chord and picking it – like in many songs on Hard level.
[Strum]
| Am | C | G | Em |
[Pick]
tab: | 5:0 3:2 2:1 1:0 | 5:3 3:0 2:1 1:0 | 6:3 3:0 2:0 1:3 | 6:0 3:0 2:0 1:0 |
[Strum]
| Am | C | G | Em |
[Pick]
tab: | 5:0 3:2 2:1 1:0 | 5:3 3:0 2:1 1:0 | 6:3 3:0 2:0 1:3 | 6:0 3:0 2:0 1:0 |`},

// ---------- Scales & pentatonics ----------
{id:'t-penta-am-box1', text:`titel: A minor pentatonic, box 1 (fret 5)
artist: Exercise
genre: Scales & pentatonics
bpm: 70
takt: 4
not: The most used scale in rock and blues. Index finger on fret 5, little finger on fret 8. Notes: A, C, D, E, G.
[Up]
tab: | 6:5 6:8 5:5 5:7 | 4:5 4:7 3:5 3:7 | 2:5 2:8 1:5 1:8 |
[Down]
tab: | 1:8 1:5 2:8 2:5 | 3:7 3:5 4:7 4:5 | 5:7 5:5 6:8 6:5 |`},
{id:'t-penta-am-box1-snabb', text:`titel: A minor pentatonic, box 1 – eighth notes
artist: Exercise
genre: Scales & pentatonics
bpm: 72
takt: 4
not: The same box as before but twice as dense. Alternate up- and downstrokes with the pick.
tab: | 6:5 6:8 5:5 5:7 4:5 4:7 3:5 3:7 | 2:5 2:8 1:5 1:8 1:5 2:8 2:5 3:7 | 3:5 4:7 4:5 5:7 5:5 6:8 6:5 . | x2`},
{id:'t-penta-am-box2', text:`titel: A minor pentatonic, box 2 (fret 7)
artist: Exercise
genre: Scales & pentatonics
bpm: 66
takt: 4
not: The next box up the neck. It starts on the note C, where box 1 ends on the low E string.
[Up]
tab: | 6:8 6:10 5:7 5:10 | 4:7 4:10 3:7 3:9 | 2:8 2:10 1:8 1:10 |
[Down]
tab: | 1:10 1:8 2:10 2:8 | 3:9 3:7 4:10 4:7 | 5:10 5:7 6:10 6:8 |`},
{id:'t-penta-sekvens', text:`titel: Pentatonic sequence in groups of three
artist: Exercise
genre: Scales & pentatonics
bpm: 60
takt: 4
not: A minor pentatonic box 1 in groups of three notes (1-2-3, 2-3-4 …). A classic technique exercise that sounds like a solo.
tab: | 6:5 6:8 5:5 6:8 | 5:5 5:7 5:5 5:7 | 4:5 5:7 4:5 4:7 | 4:5 4:7 3:5 4:7 |
tab: | 3:5 3:7 3:5 3:7 | 2:5 3:7 2:5 2:8 | 2:5 2:8 1:5 2:8 | 1:5 1:8 . . |`},
{id:'t-penta-lick', text:`titel: Blues phrases in A minor pentatonic
artist: Exercise
genre: Scales & pentatonics
bpm: 76
takt: 4
not: Short phrases from box 1 to play over a blues in A. Listen to how they land on A.
tab: | 1:8 1:5 2:8 2:5 | 3:7 . 3:5 . | 1:5 2:8 2:5 3:7 | 3:5 . . . |
tab: | 3:7 2:5 2:8 2:5 | 3:7 3:5 4:7 . | 4:7 3:5 3:7 2:5 | 4:7 . . . |`},
{id:'t-bluesskala-a', text:`titel: A blues scale (pentatonic + blue note)
artist: Exercise
genre: Scales & pentatonics
bpm: 66
takt: 4
not: Minor pentatonic with one extra note, Eb (the "blue note"), on the A string fret 6 and the G string fret 8.
[Up]
tab: | 6:5 6:8 5:5 5:6 | 5:7 4:5 4:7 3:5 | 3:7 3:8 2:5 2:8 | 1:5 1:8 . . |
[Down]
tab: | 1:8 1:5 2:8 2:5 | 3:8 3:7 3:5 4:7 | 4:5 5:7 5:6 5:5 | 6:8 6:5 . . |`},
{id:'t-penta-em-oppen-snabb', text:`titel: E minor pentatonic, open – eighth notes
artist: Exercise
genre: Scales & pentatonics
bpm: 72
takt: 4
not: The open E minor pentatonic scale (same notes as G major pentatonic) up and down in eighth notes.
tab: | 6:0 6:3 5:0 5:2 4:0 4:2 3:0 3:2 | 2:0 2:3 1:0 1:3 1:0 2:3 2:0 3:2 | 3:0 4:2 4:0 5:2 5:0 6:3 6:0 . | x2`},
{id:'t-skala-c', text:`titel: C major scale, open position
artist: Exercise
genre: Scales & pentatonics
bpm: 66
takt: 4
not: C, D, E, F, G, A, B, C – the basis of all music theory. One finger per fret.
[Up]
tab: | 5:3 4:0 4:2 4:3 | 3:0 3:2 2:0 2:1 |
[Down]
tab: | 2:1 2:0 3:2 3:0 | 4:3 4:2 4:0 5:3 |`},
{id:'t-skala-g', text:`titel: G major scale, open position
artist: Exercise
genre: Scales & pentatonics
bpm: 66
takt: 4
not: G, A, B, C, D, E, F#, G. F# is on the D string, fret 4.
[Up]
tab: | 6:3 5:0 5:2 5:3 | 4:0 4:2 4:4 3:0 |
[Down]
tab: | 3:0 4:4 4:2 4:0 | 5:3 5:2 5:0 6:3 |`},

// ---------- Finger exercises ----------
{id:'t-finger-1234', text:`titel: Finger exercise 1-2-3-4 (chromatic)
artist: Exercise
genre: Finger exercises
bpm: 60
takt: 4
not: One finger per fret: index finger fret 1, middle 2, ring 3, little finger 4. Warm-up and finger strength.
tab: | 6:1 6:2 6:3 6:4 | 5:1 5:2 5:3 5:4 | 4:1 4:2 4:3 4:4 | 3:1 3:2 3:3 3:4 | 2:1 2:2 2:3 2:4 | 1:1 1:2 1:3 1:4 |
tab: | 1:4 1:3 1:2 1:1 | 2:4 2:3 2:2 2:1 | 3:4 3:3 3:2 3:1 | 4:4 4:3 4:2 4:1 | 5:4 5:3 5:2 5:1 | 6:4 6:3 6:2 6:1 |`},
{id:'t-finger-1324', text:`titel: Finger exercise 1-3-2-4
artist: Exercise
genre: Finger exercises
bpm: 56
takt: 4
not: The same idea but in the order 1-3-2-4 – trains finger independence.
tab: | 6:1 6:3 6:2 6:4 | 5:1 5:3 5:2 5:4 | 4:1 4:3 4:2 4:4 | 3:1 3:3 3:2 3:4 | 2:1 2:3 2:2 2:4 | 1:1 1:3 1:2 1:4 |`},
{id:'t-finger-vandring', text:`titel: Finger exercise: walk up the neck
artist: Exercise
genre: Finger exercises
bpm: 60
takt: 4
not: 1-2-3-4 on the e string, then move up one fret and repeat. Trains position shifts.
tab: | 1:1 1:2 1:3 1:4 | 1:2 1:3 1:4 1:5 | 1:3 1:4 1:5 1:6 | 1:4 1:5 1:6 1:7 |
tab: | 1:5 1:6 1:7 1:8 | 1:4 1:5 1:6 1:7 | 1:3 1:4 1:5 1:6 | 1:2 1:3 1:4 1:5 |`}
);
