const express = require('express');
const { ExpressPeerServer } = require('peer');

const app = express();
app.enable('trust proxy');

app.get('/', (req, res) => {
  res.status(200).send('Skydreams PeerServer is running');
});

const PORT = process.env.PORT || 9000;
const server = app.listen(PORT, () => {
  console.log(`PeerServer listening on port ${PORT}`);
});

const peerServer = ExpressPeerServer(server, {
  path: '/peerjs',
  allow_discovery: false
});

app.use('/', peerServer);
