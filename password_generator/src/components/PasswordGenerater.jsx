import { useState, useCallback, useEffect, useRef } from 'react'

const PasswordGenerater = () => {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  const ref = useRef()

  const generatePassword =  useCallback(() =>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
      
    }

    setPassword(pass)


  }, [length, numberAllowed, charAllowed, setPassword])

  const handleCopy = () => {
    ref.current?.select()
    window.navigator.clipboard.writeText(password)
  }

  useEffect(() => {
    generatePassword()
  }, [length, numberAllowed, charAllowed, generatePassword])

  return (
    <div className="w-full h-screen bg-slate-950 flex justify-center">
      <div className="w-1/3 p-3 my-5  rounded-xl shadow-xl text-purple-500">
      <h1 className='text-xl text-center mb-5'>Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input ref={ref} type="text" className="outline-none w-full py-1 px-3" placeholder="Password" readOnly value={password} />
          <button onClick={handleCopy} className="outline-none bg-blue-700 hover:bg-blue-300 duration-200 text-white px-3 py-0.5 shrink-0">
            Copy
          </button>
        </div>
        <div className="flex flex-wrap items-center shadow rounded-lg gap-4 mb-4">
          <div>
            <input
              type="range"
              min={8}
              max={20}
              className="mx-1"
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
            <label>Range {length}</label>
          </div>
          <div>
            <input type="checkbox" className="mx-1" defaultChecked={setNumberAllowed} onChange={() => setNumberAllowed((prev) => !prev)} />
            <label>Number</label>
          </div>
          <div>
            <input type="checkbox" className="mx-1" defaultChecked={setCharAllowed} onChange={() => setCharAllowed((prev) => !prev)} />
            <label>Character</label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordGenerater;
