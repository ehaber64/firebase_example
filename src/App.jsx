import { useEffect, useState } from "react";
import { db } from "./firebase_example";
import { ref, set, onValue } from "firebase/database";

function App() {
    const [text, setText] = useState("");
    const [savedText, setSavedText] = useState("");
    const [status, setStatus] = useState("");

    useEffect(() => {
        const textRef = ref(db, "sharedText");

        const unsubscribe = onValue(textRef, (snapshot) => {
            const value = snapshot.val();
            if (value !== null) {
                setSavedText(value);
            } else {
                setSavedText("(nothing saved yet)");
            }
        });

        return () => unsubscribe();
    }, []);

    const handleSave = async () => {
        try {
            await set(ref(db, "sharedText"), text);
            setStatus("Saved to Firebase.");
        } catch (error) {
            console.error(error);
            setStatus("Error saving to Firebase.");
        }
    };

    return (
        <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
            <h1>Firebase Textbox Test</h1>

            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type something here..."
                style={{
                    width: "100%",
                    maxWidth: "600px",
                    height: "180px",
                    fontSize: "16px",
                    padding: "10px",
                    boxSizing: "border-box"
                }}
            />

            <br /><br />

            <button
                onClick={handleSave}
                style={{
                    padding: "10px 20px",
                    fontSize: "16px",
                    cursor: "pointer"
                }}
            >
                Update Firebase
            </button>

            <p>{status}</p>

            <h2>Current saved value in Firebase:</h2>
            <div
                style={{
                    maxWidth: "600px",
                    padding: "12px",
                    border: "1px solid #ccc",
                    minHeight: "60px",
                    whiteSpace: "pre-wrap"
                }}
            >
                {savedText}
            </div>
        </div>
    );
}

export default App;