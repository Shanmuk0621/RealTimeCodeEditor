
import React, { useEffect, useRef } from "react";
import CodeMirror from "codemirror";
import Actions from "../Actions";

// Import order: base → theme → addons → modes
import "codemirror/lib/codemirror.css";
import "codemirror/theme/dracula.css";
import "codemirror/mode/javascript/javascript";
import "codemirror/addon/edit/closetag";
import "codemirror/addon/edit/closebrackets";

function OwnEditor({ socketRef, roomId }) {
  const editorRef = useRef(null);

  useEffect(() => {
    async function just() {
      if (editorRef.current) return; // ✅ prevents double init in StrictMode

      editorRef.current = CodeMirror.fromTextArea(
        document.getElementById("realtimecodeEditor"),
        {
          theme: "dracula",
          mode: { name: "javascript", json: true },
          autoCloseTags: true,
          autoCloseBrackets: true,
          lineNumbers: true,
        }
      );

      // when user types → emit code
      editorRef.current.on("change", (instance, changes) => {
        const {origin} = changes
        const code = instance.getValue();

        if (origin !== "setValue") {

                  

          if (socketRef?.current) {

            // console.log("hai hai hai ",code);
            

            socketRef.current.emit(Actions.CODE_CHANGE, {
              roomId,
              code,
            });
          }
        }
      });

      editorRef.current.setSize("100%", "95%");
    }

    just();
  }, []);

  useEffect(() => {
    if (!socketRef?.current) return;

    socketRef.current.on(Actions.CODE_CHANGE, ({ code }) => {

      console.log("line no 70 code is ",code);
      

      if (code != null && editorRef.current) {
        const currentCode = editorRef.current.getValue();
        if (code !== currentCode) {
          editorRef.current.setValue(code);
        }
      }
    });

    // cleanup listener on unmount
    return () => {
      socketRef.current?.off(Actions.CODE_CHANGE);
    };
  }, [socketRef.current, roomId]);

  return (
    <textarea
      id="realtimecodeEditor"
      // defaultValue="// Start coding here..."
    />
  );
}

export default OwnEditor;
