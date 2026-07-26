import { useState, useCallback, useEffect,useRef } from "react";

function App() {
  const [length, setlength] = useState(8);
  const [numberAllowed, setnumberAllowed] = useState(false);
  const [characterAllowed, setcharacterAllowed] = useState(false);
  const [password, setpassword] = useState("");

  // Useref hook 
  const passwordref=useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMONPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (characterAllowed) str += "@_-#$%&~+=";
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str[char];
    }
    setpassword(pass);
  }, [length, numberAllowed, characterAllowed, setpassword]);

  const copyPasswordToClipBoard=useCallback(()=>{
    passwordref.current?.select();
    passwordref.current?.setSelectionRange(0,101);
    window.navigator.clipboard.writeText(password);
  },[password])



  useEffect(() => {
    passwordGenerator();
  }, [length, characterAllowed, numberAllowed, passwordGenerator]);

  return (
    <>
      <div className="w-full  max-w-md mx-auto shadow-md rounded-lg px-6 py-7 my-10 text-orange-700 text-xl font-bold  bg-gray-800 ">
        <h1 className="text-white text-center mb-10">Password Generator</h1>
        <div className="flex shadow-md rounded-lg overflow-hidden mb-6 ">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 bg-white "
            placeholder="Password"
            readOnly
            ref={passwordref}
          ></input>
          <button className="outline-none bg-blue-700 text-white px-3 py-1 shrink-0" onClick={copyPasswordToClipBoard}>
            Copy
          </button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={8}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setlength(e.target.value);
              }}
            />
            <label>Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              id="numallowed"
              className="cursor-pointer"
              onChange={(e) => {
                setnumberAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="numallowed" className="cursor-pointer">
              Numbers
            </label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              id="charallowed"
              className="cursor-pointer"
              onChange={(e) => {
                setcharacterAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="charallowed" className="cursor-pointer">
              Characters
            </label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
