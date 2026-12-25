(() => {
  const $ = (id) => document.getElementById(id);

  // Example club: the vote counts are invented and the page labels them as such.
  const books = [
    { title: "Piranesi", author: "Susanna Clarke", votes: 2 },
    { title: "Kindred", author: "Octavia E. Butler", votes: 2 },
    { title: "The Remains of the Day", author: "Kazuo Ishiguro", votes: 1 },
  ];

  // Three evenings in the coming weeks, so the example never shows past dates.
  const dates = [10, 15, 21].map((days) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  });

  $("books").innerHTML = books.map((b, i) => `
    <label class="option">
      <input type="radio" name="vote" value="${i}">
      <span><strong>${b.title}</strong><small>${b.author}</small></span>
      <span class="count"></span>
      <span class="bar" aria-hidden="true"><i></i></span>
    </label>`).join("");

  $("dates").innerHTML = dates.map((d, i) =>
    `<label><input type="radio" name="date" value="${i}">${d}</label>`).join("");

  function render() {
    const vote = document.querySelector('input[name="vote"]:checked');
    const date = document.querySelector('input[name="date"]:checked');
    const tally = books.map((b, i) => b.votes + (vote && Number(vote.value) === i ? 1 : 0));
    const total = tally.reduce((a, b) => a + b, 0);

    document.querySelectorAll(".option").forEach((el, i) => {
      el.querySelector(".count").textContent = tally[i] === 1 ? "1 vote" : `${tally[i]} votes`;
      el.querySelector(".bar i").style.width = `${(tally[i] / total) * 100}%`;
    });

    // Name every leader, since a vote can leave books level.
    const top = Math.max(...tally);
    const leaders = books.filter((_, i) => tally[i] === top).map((b) => b.title);

    let text = "Cast your vote to see which book is ahead.";
    if (vote) {
      text = leaders.length > 1
        ? `It's a tie between ${new Intl.ListFormat("en-GB").format(leaders)}.`
        : `${leaders[0]} is ahead.`;
      text += date ? ` You can make ${dates[date.value]}.` : " Now choose an evening.";
    } else if (date) {
      text = `You can make ${dates[date.value]}. Now vote for a book.`;
    }
    $("result").textContent = text;
  }

  $("demo").addEventListener("change", render);
  $("demo").hidden = false;
  render();

  // There is no server behind this page, so the club is only kept in this browser.
  const form = $("form");
  const club = $("club");

  function setError(show) {
    $("club-error").hidden = !show;
    club.setAttribute("aria-invalid", String(show));
  }

  function showDone(data) {
    $("done-title").textContent = `${data.club} has its first page.`;
    $("done-text").textContent =
      (data.book ? `First suggestion: ${data.book}. ` : "") +
      "This preview saves it in this browser only. No invitations have been sent.";
    form.hidden = true;
    $("done").hidden = false;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = { club: club.value.trim(), book: $("book").value.trim() };
    setError(!data.club);
    if (!data.club) return club.focus();
    try { localStorage.setItem("pagewell-club", JSON.stringify(data)); } catch {}
    showDone(data);
    $("done").focus();
  });

  club.addEventListener("input", () => setError(false));

  $("again").addEventListener("click", () => {
    $("done").hidden = true;
    form.hidden = false;
    club.focus();
  });

  try {
    const saved = JSON.parse(localStorage.getItem("pagewell-club"));
    if (saved?.club) {
      club.value = saved.club;
      $("book").value = saved.book || "";
      showDone(saved);
    }
  } catch {}
})();
