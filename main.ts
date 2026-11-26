// Entry for make.fun's "The Meeting That Should Have Been an Email"
// bounty: a single line of plain text, at most 200 characters, that
// is one joke about a meeting that should have been an email. The
// joke grants the meeting one redeeming quality — without it, nobody
// would ever have discovered the mute button, the agenda, or the
// will to live — so the punchline is that the meeting's only value
// was teaching everyone how to endure meetings. Running the program
// prints the line, and nothing else.

/** The meeting's one redeeming quality: endurance training. */
function jokeLine(): string {
  const meeting =
    "This meeting could have been an email, but then nobody would have discovered the mute button, the agenda, or the will to live.";
  return meeting;
}

console.log(jokeLine());
