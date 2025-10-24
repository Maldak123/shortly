import React from "react";
import ApiInput from "./apiView/ApiInput";
import Statistics from "./Statistics";

const Main = () => {
  return (
    <div>
      <main className="w-full px-8 flex flex-col gap-20 text-lg">
        <section>
          <div className="flex">
            <img src="/images/illustration-working.svg" alt="" className="" />
          </div>

          <div className="text-center flex flex-col gap-6 items-center">
            <h1 className="text-4xl font-bold text-[hsl(255,11%,22%)]">
              More than just shorter links
            </h1>

            <p className="text-[hsl(257,7%,63%)] leading-7">
              Build your brand's recognition and get detailed insights on how
              your links are performing.
            </p>

            <button className="bg-[hsl(180,66%,49%)] px-9 py-3 text-white rounded-full w-fit">Get Started</button>
          </div>
        </section>

        <section>
            <ApiInput />
        </section>

        <section>
            <Statistics />
        </section>
      </main>
    </div>
  );
};

export default Main;
