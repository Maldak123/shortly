import React from "react";

const Statistics = () => {
  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col gap-8 text-center">
        <h2 className="text-2xl font-bold">Advanced Statistics</h2>

        <p className="text-base leading-7 text-[hsl(257,7%,63%)]">
          Track how your links are performing across the web with our advanced
          statistics dashboard.
        </p>
      </div>

      <div>
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <div className="relative h-fit w-fit p-5">
            <img
              src="/images/icon-brand-recognition.svg"
              className="relative z-999 size-10"
              alt=""
            />
            <div className="absolute inset-0 h-full w-full rounded-full bg-[hsl(257,27%,26%)]"></div>
          </div>

          <div className="mb-14 flex flex-col gap-4">
            <h3 className="text-xl font-bold">Brand Recognition</h3>

            <p className="px-4 text-base leading-7 text-[hsl(257,7%,63%)]">
              Boost your brand recognition with each click. Generic links don't
              mean a thing. Branded links help instil confidence in your
              content.
            </p>
          </div>

          <div className="relative h-fit w-fit p-5">
            <img
              src="/images/icon-brand-recognition.svg"
              className="relative z-999 size-10"
              alt=""
            />
            <div className="absolute -top-10 left-1/2 h-14 w-2 -translate-x-1/2 bg-[hsl(180,66%,49%)]"></div>

            <div className="absolute inset-0 h-full w-full rounded-full bg-[hsl(257,27%,26%)]"></div>
          </div>

          <div className="mb-14 flex flex-col gap-4">
            <h3 className="text-xl font-bold">Brand Recognition</h3>

            <p className="px-4 text-base leading-7 text-[hsl(257,7%,63%)]">
              Boost your brand recognition with each click. Generic links don't
              mean a thing. Branded links help instil confidence in your
              content.
            </p>
          </div>

          <div className="relative h-fit w-fit p-5">
            <img
              src="/images/icon-brand-recognition.svg"
              className="relative z-999 size-10"
              alt=""
            />
            <div className="absolute -top-10 left-1/2 h-14 w-2 -translate-x-1/2 bg-[hsl(180,66%,49%)]"></div>

            <div className="absolute inset-0 h-full w-full rounded-full bg-[hsl(257,27%,26%)]"></div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold">Brand Recognition</h3>

            <p className="px-4 text-base leading-7 text-[hsl(257,7%,63%)]">
              Boost your brand recognition with each click. Generic links don't
              mean a thing. Branded links help instil confidence in your
              content.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
