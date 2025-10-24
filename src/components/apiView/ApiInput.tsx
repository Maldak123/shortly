import React, { useState } from "react";

const ApiInput = () => {
  const [inputValue, setInputValue] = useState<string>();

  return (
    <div>
      <div className="flex w-full flex-col gap-3 rounded-lg bg-[hsl(257,27%,26%)] bg-[url(/images/bg-shorten-mobile.svg)] bg-top-right bg-no-repeat p-5">
        <input
          type="text"
          name="shorten"
          value={inputValue}
          className="w-full rounded-sm bg-white p-3 text-base text-[hsl(255,11%,22%)] outline-0"
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Shorten a link here..."
        />
        <button className="w-full rounded-sm bg-[hsl(180,66%,49%)] p-3 text-center font-bold text-white">
          Shorten It!
        </button>
      </div>
    </div>
  );
};

export default ApiInput;
