async function runAgain() {
  let req = 0;
  //   818ae1d
  //   mine 7941d6dd
  while (req <= 996) {
    let url = `https://www.omdbapi.com/?apikey=${"818ae1d"}&s=${encodeURIComponent("dark")}`;
    const response = await fetch(url);
    console.log(await response.json(), req);
    req++;
  }
}
runAgain();
