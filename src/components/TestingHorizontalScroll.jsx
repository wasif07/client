import React from 'react';

const logos = [
  'https://img.youtube.com/vi/WpW36ldAqnM/maxresdefault.jpg',
  'https://img.youtube.com/vi/-sAOWhvheK8/maxresdefault.jpg',
  'https://img.youtube.com/vi/1pHDWnXmK7Y/maxresdefault.jpg',
  'https://img.youtube.com/vi/umiKiW4En9g/maxresdefault.jpg',
  'https://img.youtube.com/vi/1pHDWnXmK7Y/maxresdefault.jpg',
  'https://img.youtube.com/vi/1pHDWnXmK7Y/maxresdefault.jpg',
  'https://img.youtube.com/vi/1pHDWnXmK7Y/maxresdefault.jpg',
  'https://img.youtube.com/vi/1pHDWnXmK7Y/maxresdefault.jpg',
];

const TestingHorizontalScroll = () => {
  return (
    <div className="w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
      <div className="flex animate-infinite-scroll">
        {[...logos, ...logos].map((src, index) => (
          <div key={index} className="mx-8 flex-shrink-0">
            <img src={src} alt="logo" className="h-40 w-auto rounded-xl shadow-lg" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestingHorizontalScroll;
