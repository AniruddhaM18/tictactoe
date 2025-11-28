import { WebSocketServer } from 'ws';
import { GameManager } from './GameManager.js';

const wss = new WebSocketServer({ port: 8080 });

const gameManager = new GameManager();

wss.on('connection', function connection(ws) {
  console.log("User Connected");
  gameManager.addUser(ws);

  
  ws.on("close", () => {
    console.log("User Disconnected")
    gameManager.removeUser(ws)})

  ws.on("error", (err)=> {
    console.log("WebSocket error :", err)
  })

});
