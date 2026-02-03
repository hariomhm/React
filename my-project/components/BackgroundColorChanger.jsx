import { useState } from "react";

const BackgroundColorChanger = () => {
  const [color, setColor] = useState("olive");

  return (
    <div
      className="w-full h-full duration-700"
      style={{ backgroundColor: color }}
    >
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-full">
          <button
            className="outline-none rounded-full px-4"
            style={{ backgroundColor: "red" }}
            onClick={() => console.log("hhhhhhhhhhhhhhhhhh")}
          >
            Red
          </button>
          <button
            className="outline-none rounded-full px-4"
            style={{ backgroundColor: "green" }}
            onClick={() => setColor("green")}
          >
            Green
          </button>
          <button
            className="outline-none rounded-full px-4"
            style={{ backgroundColor: "blue" }}
            onClick={() => setColor("blue")}
          >
            Blue
          </button>
          <button
            className="outline-none rounded-full px-4"
            style={{ backgroundColor: "olive" }}
            onClick={() => setColor("olive")}
          >
            Olive
          </button>
          <button
            className="outline-none rounded-full px-4"
            style={{ backgroundColor: "purple" }}
            onClick={() => setColor("purple")}
          >
            Purple
          </button>
          <button
            className="outline-none rounded-full px-4"
            style={{ backgroundColor: "pink" }}
            onClick={() => setColor("pink")}
          >
            Pink
          </button>
          <button
            className="outline-none rounded-full px-4"
            style={{ backgroundColor: "brown" }}
            onClick={() => setColor("brown")}
          >
            Brown
          </button>
          <button
            className="outline-none rounded-full px-4"
            style={{ backgroundColor: "beige" }}
            onClick={() => setColor("beige")}
          >
            Beige
          </button>
          <button
            className="outline-none rounded-full px-4"
            style={{ backgroundColor: "grey" }}
            onClick={() => setColor("grey")}
          >
            Grey
          </button>
          <button
            className="outline-none rounded-full px-4"
            style={{ backgroundColor: "skyblue" }}
            onClick={() => setColor("skublue")}
          >
            Skyblue
          </button>
        </div>
      </div>
    </div>
  );
};

export default BackgroundColorChanger;
