// import React, { useState,useRef, useEffect } from 'react'
// import { Code } from 'lucide-react'
// import Userbox from '../components/Userbox';
// import OwnEditor from '../components/OwnEditor';
// import { initSocket } from '../Socket';
// import Actions from '../Actions';
// import {useLocation} from "react-router-dom"
// import toast from 'react-hot-toast';
// import { useNavigate } from 'react-router-dom';
// import { useParams } from 'react-router-dom';

// function CodeEditor() {



//   const socketRef = useRef(null);
//   const location = useLocation();

//   const navigate = useNavigate();

//   const roomId = useParams().roomId;

//   const [clients,setClients] = useState([]);


//   const copyRoomId = () => {

//     try
//     {
//       navigator.clipboard.writeText(roomId);
//       toast.success("Copied room ID to clipboard");
//     }
//     catch(err)
//     { 
//       toast.error("failed to copy the room id")
//     }
    
//   };

//   const leaveRoom = () => {
//   if (socketRef.current) {
//     socketRef.current.emit(Actions.DISCONNECTED, {
//       socketId: socketRef.current.id,
//       username: location.state?.name,
//     });
//     socketRef.current.disconnect();
//   }
//   navigate("/");
// };




//   useEffect(()=>
//   { 
//     const init = async()=>
//     {
//       socketRef.current = await initSocket();

//       socketRef.current.on("connect_error", (err)=> handleError(err));
//       socketRef.current.on("connect_failed", (err)=> handleError(err));

//       function handleError(err)
//       {
//         console.log("socket error:", err);
//         toast.error("Socket connection failed, try again later.");
//         navigate("/");
//       }

//       console.log("frotend codeeditor line 37 userbame is ",location.state?.name);
      

//       socketRef.current.emit (Actions.JOIN , {
//         roomId,
//         username:location.state?.name
//       })

//       socketRef.current.on(Actions.JOINED,({allClients,username,sockerId})=>
//       {
//         if(username != location.state?.name)
//         {
//           toast.success(`${username} joined the room `)
//           console.log(`${username} joined line no 52 in codeeditor fronted`);
//         }

//         setClients(allClients);
//       })

//       socketRef.current.on(Actions.DISCONNECTED, ({socketId,username}) =>
//       {
//         toast.success(`${username} left the room `)
//         setClients((prevClients) => {
//           return prevClients.filter((client) => client.socketId !== socketId);
//         }); 
//       } )

//     }

//     init();
//   },[])

//   // const [clients, setClients] = useState([
//   //   { sockerId: 1, username: "robin" },
//   //   { sockerId: 2, username: "bob" },
//   //   { sockerId: 3, username: "tom" },
//   // ]);

//   return (
//     <div className="flex">
//       {/* left part */}
//       <div className="w-70 h-screen flex flex-col justify-between bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 p-4">
        
//         {/* top content */}
//         <div>
//           <div className="flex items-center mb-4">
//             <div className="w-10 h-10 bg-gradient-to-r mr-3 from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
//               <Code className="w-6 h-6 text-white" />
//             </div>
//             <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
//               CodeCollab
//             </span>
//           </div>

//           <h3 className="text-white font-bold mb-3">Connected</h3>
//           <div className="flex flex-wrap gap-4">
//             {clients.map((eachClient) => (
//               <Userbox username={eachClient.username} key={eachClient.socketId} />
//             ))}
//           </div>
//         </div>

//         {/* bottom buttons */}
//         <div className="flex flex-col gap-2">
//           <button onClick={copyRoomId} className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg">
//             Copy
//           </button>
//           <button onClick={leaveRoom} className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg">
//             Leave
//           </button>
//         </div>
//       </div>

//       {/* right part */}
//       <div className="w-full h-screen bg-blue-950 text-white p-4">
//         <OwnEditor socketRef={socketRef} roomId={roomId} />
//       </div>
//     </div>
//   )
// }

// export default CodeEditor




import React, { useState, useRef, useEffect } from "react";
import { Code } from "lucide-react";
import Userbox from "../components/Userbox";
import OwnEditor from "../components/OwnEditor";
import { initSocket } from "../Socket";
import Actions from "../Actions";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

function CodeEditor() {
  const socketRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const roomId = useParams().roomId;

  const [clients, setClients] = useState([]);

  // ✅ Copy Room ID
  const copyRoomId = () => {
    try {
      navigator.clipboard.writeText(roomId);
      toast.success("Copied room ID to clipboard");
    } catch (err) {
      toast.error("Failed to copy the room ID");
    }
  };

  // ✅ Leave Room (manual button)
  const leaveRoom = () => {
    if (socketRef.current) {
      socketRef.current.emit(Actions.DISCONNECTED, {
        socketId: socketRef.current.id,
        username: location.state?.name,
      });
      socketRef.current.disconnect();
    }
    navigate("/");
  };

  useEffect(() => {
    const init = async () => {
      socketRef.current = await initSocket();

      socketRef.current.on("connect_error", handleError);
      socketRef.current.on("connect_failed", handleError);

      function handleError(err) {
        console.log("socket error:", err);
        toast.error("Socket connection failed, try again later.");
        navigate("/");
      }

      console.log("frontend CodeEditor username:", location.state?.name);

      socketRef.current.emit(Actions.JOIN, {
        roomId,
        username: location.state?.name,
      });

      socketRef.current.on(Actions.JOINED, ({ allClients, username }) => {
        if (username !== location.state?.name) {
          toast.success(`${username} joined the room`);
        }
        setClients(allClients);
      });

      socketRef.current.on(Actions.DISCONNECTED, ({ socketId, username }) => {
        toast.success(`${username} left the room`);
        setClients((prev) =>
          prev.filter((client) => client.socketId !== socketId)
        );
      });
    };

    init();

    // ✅ Cleanup runs when component unmounts (going back to home / refresh)
    return () => {
      if (socketRef.current) {
        socketRef.current.emit(Actions.DISCONNECTED, {
          socketId: socketRef.current.id,
          username: location.state?.name,
        });
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, []);

  return (
    <div className="flex">
      {/* left part */}
      <div className="w-70 h-screen flex flex-col justify-between bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 p-4">
        {/* top content */}
        <div>
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-gradient-to-r mr-3 from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <Code className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              CodeCollab
            </span>
          </div>

          <h3 className="text-white font-bold mb-3">Connected</h3>
          <div className="flex flex-wrap gap-4">
            {clients.map((eachClient) => (
              <Userbox
                username={eachClient.username}
                key={eachClient.socketId}
              />
            ))}
          </div>
        </div>

        {/* bottom buttons */}
        <div className="flex flex-col gap-2">
          <button
            onClick={copyRoomId}
            className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
          >
            Copy
          </button>
          <button
            onClick={leaveRoom}
            className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            Leave
          </button>
        </div>
      </div>

      {/* right part */}
      <div className="w-full h-screen bg-blue-950 text-white p-4">
        <OwnEditor socketRef={socketRef} roomId={roomId} />
      </div>
    </div>
  );
}

export default CodeEditor;
