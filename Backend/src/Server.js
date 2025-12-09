import express from "express"
import http from "http"
import {Server} from "socket.io"
import Actions from "./Actions.js"

const app = express();
const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

server.listen(PORT , ()=> console.log("listening on port number hello this is shannu"))

const io = new Server(server)
const socketList={};


const getAllConnectedClients =  (roomId)=>
{
    return Array.from(io.sockets.adapter.rooms.get(roomId) || []).map( (eachsocketId) =>
    {
        return {
            socketId:eachsocketId,
            username:socketList[eachsocketId]
        }
    }  ) 

}


// io.on("connection" , (socket)=>
// {
//     console.log("socket connnected",socket.id);

//     socket.on(Actions.JOIN,(room)=>
//     {
//         // console.log("line 36 username is ",room.username);
//         // console.log("server sdifniwrnfn",room.roomId);
        
//         socketList[socket.id] = room.username;

//         socket.join(room.roomId);

//         const allClients = getAllConnectedClients(room.roomId);
//         console.log(allClients);

//         allClients.forEach(({socketId})=>
//         {
//             io.to(socketId).emit(Actions.JOINED,{
//                 allClients,
//                 username:room.username,
//                 socketId:socket.id
//             })
//         })  
        
//     })

//     socket.on(Actions.CODE_CHANGE,({roomId,code}) =>
//     {
//         // console.log("recevinsnnsfsdfs",code);
        
//         socket.in(roomId).emit(Actions.CODE_CHANGE,{code})
//     } )

    
//     socket.on("disconnecting",()=>
//     {
//         const rooms = [...socket.rooms];

//         rooms.forEach((roomId)=>
//         {
//             socket.in(roomId).emit(Actions.DISCONNECTED,
//                 {
//                     socketId:socket.id,
//                     username:socketList[socket.id]
//                 }
//             )
//         })

//         delete socketList[socket.id];
//     })
    
// }) 




const roomCode = {}; // store latest code per room

io.on("connection", (socket) => {
    console.log("socket connected", socket.id);

    socket.on(Actions.JOIN, (room) => {
        socketList[socket.id] = room.username;
        socket.join(room.roomId);

        const allClients = getAllConnectedClients(room.roomId);

        allClients.forEach(({ socketId }) => {
            io.to(socketId).emit(Actions.JOINED, {
                allClients,
                username: room.username,
                socketId: socket.id,
            });
        });

        // ✅ Send existing code to the new user
        if (roomCode[room.roomId]) {
            socket.emit(Actions.CODE_CHANGE, { code: roomCode[room.roomId] });
        }
    });

    socket.on(Actions.CODE_CHANGE, ({ roomId, code }) => {
        roomCode[roomId] = code; // ✅ save latest code
        socket.in(roomId).emit(Actions.CODE_CHANGE, { code });
    });

    socket.on("disconnecting", () => {
        const rooms = [...socket.rooms];
        rooms.forEach((roomId) => {
            socket.in(roomId).emit(Actions.DISCONNECTED, {
                socketId: socket.id,
                username: socketList[socket.id],
            });
        });
        delete socketList[socket.id];
    });
});





