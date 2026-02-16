import app from "#app";
import playlist from "#db/playlist";

app.listen(3000, () => {
  console.log("Listening on port 3000.");
});

app.get("/", (req, res) => {
  res.send("You've reached the Playlist API!");
});

app.get("/playlist", (req, res) => {
  res.send(playlist);
});

app.get("/playlist/:id", (req, res) => {
  const { id } = req.params;
  const number = playlist[id];
  if (number === undefined) {
    return res.status(404).send("That song does not exist in the playlist.");
  }
  res.send(number);
});
