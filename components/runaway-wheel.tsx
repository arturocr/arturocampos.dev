const spokes = [0, 30, 60, 90, 120, 150];

// Drawn around 0,0 so it spins on its own axle
const Wheel = () => (
  <g fill='none'>
    <circle
      className='stroke-gray-800'
      r='53'
      strokeDasharray='5 3.33'
      strokeWidth='5'
    />
    <circle className='stroke-gray-800' r='48' strokeWidth='8' />
    <circle className='stroke-middle' r='42' strokeWidth='3' />
    <g className='stroke-gray-400' strokeWidth='1.25'>
      {spokes.map(angle => (
        <path d='M-41 0H41' key={angle} transform={`rotate(${angle})`} />
      ))}
    </g>
    <circle className='fill-white stroke-gray-800' r='5' strokeWidth='3' />
  </g>
);

// A mountain bike that just lost its front wheel. Without motion it shows how
// the story ends: the fork on the ground and the wheel down the trail.
const RunawayWheel = () => (
  <svg
    aria-hidden
    className='w-full h-auto overflow-visible'
    viewBox='0 0 760 290'
  >
    <path
      className='fill-secondary/10'
      d='M0 266V170Q90 70 190 130T370 110Q470 10 580 100T760 130V266Z'
    />

    {/* Trail sign */}
    <path className='stroke-primary' d='M702 266V120' strokeWidth='7' />
    <path
      className='fill-accent stroke-primary'
      d='M652 98H734L754 121L734 144H652Z'
      strokeLinejoin='round'
      strokeWidth='4'
    />
    <text
      className='font-mono font-bold fill-primary'
      fontSize='38'
      textAnchor='middle'
      x='695'
      y='133'
    >
      404
    </text>

    {/* Ground */}
    <g className='stroke-primary' strokeLinecap='round' strokeWidth='4'>
      <path d='M2 267H758' />
      <path d='M60 280H84M250 279H262M420 281H452M560 279H570M640 281H662' />
    </g>

    {/* Where the wheel bounced */}
    <path
      className='stroke-gray-400 motion-safe:animate-trail'
      d='M362 262Q458 172 501 262Q530 222 544 262Q552 248 559 262'
      fill='none'
      strokeDasharray='1 9'
      strokeLinecap='round'
      strokeWidth='3'
    />

    {/* Bike, tipped over its rear axle */}
    <g className='origin-[150px_210px] rotate-[16.5deg] motion-safe:animate-fork-drop'>
      <g transform='translate(150 210)'>
        <Wheel />
      </g>
      <g fill='none' strokeLinecap='round' strokeLinejoin='round'>
        {/* Chain */}
        <path
          className='stroke-gray-500'
          d='M150 202L214 202M150 218L214 226'
          strokeWidth='2'
        />
        {/* Seat post and saddle */}
        <path
          className='stroke-gray-800'
          d='M199 156L191 122'
          strokeWidth='5'
        />
        <path
          className='stroke-gray-800'
          d='M172 117Q188 121 212 119'
          strokeWidth='8'
        />
        {/* Fork */}
        <path
          className='stroke-gray-400'
          d='M289 138L308 178'
          strokeWidth='6'
        />
        <path
          className='stroke-gray-800'
          d='M306 172L324 209L329 210'
          strokeWidth='9'
        />
        {/* Frame */}
        <path
          className='stroke-secondary'
          d='M150 210L200 162M150 210L214 214'
          strokeWidth='5'
        />
        <path
          className='stroke-secondary'
          d='M214 214L199 156L283 126M214 214L288 136'
          strokeWidth='8'
        />
        <path
          className='stroke-secondary'
          d='M282 122L289 138'
          strokeWidth='11'
        />
        {/* Stem and handlebar */}
        <path
          className='stroke-gray-800'
          d='M281 118L278 110L290 105'
          strokeWidth='6'
        />
        <path className='stroke-gray-800' d='M290 105L274 99' strokeWidth='8' />
        {/* Cranks */}
        <circle
          className='fill-white stroke-gray-800'
          cx='214'
          cy='214'
          r='11'
          strokeWidth='4'
        />
        <path
          className='stroke-gray-800'
          d='M190 214H238M182 214H198M230 214H246'
          strokeWidth='5'
        />
      </g>
    </g>

    {/* The one that got away */}
    <g transform='translate(580 210)'>
      <g className='motion-safe:animate-wheel-hop'>
        <g className='motion-safe:animate-wheel-roll'>
          <Wheel />
        </g>
      </g>
    </g>
  </svg>
);

export default RunawayWheel;
