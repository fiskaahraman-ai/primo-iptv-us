'use client';
import { useState } from 'react';
import Link from '@/components/Link';
import { plannerDevices } from '@/config/planner';
import { activePlans, screenOptions, fmt, perMonth } from '@/config/pricing';
import { waLink } from '@/config/site';
import { IconClock } from './Icons';

const p3 = activePlans.find((p) => p.months === 3);
const p12 = activePlans.find((p) => p.months === 12);

// The signature element: pick a device and the screens, get a plan, a price and a timed first night.
export default function Planner() {
  const [dev, setDev] = useState('firestick');
  const [screens, setScreens] = useState(1);
  const d = plannerDevices.find((x) => x.id === dev);
  const total = 2 + d.min[0] + d.min[1] + 3;
  const msg = `Hello Primo IPTV, I would like to start with the 3-month plan for ${screens} ${screens === 1 ? 'screen' : 'screens'} (${fmt(p3.prices[screens])}). My device is ${d.label}.`;
  const timeline = [
    { t: 'Minute 0', x: 'Send the plan message. Your login arrives in the same chat.', m: 2 },
    { t: 'Next', x: d.install, m: d.min[0] },
    { t: 'Then', x: `Enter the login (${d.login}).`, m: d.min[1] },
    { t: 'Last', x: 'Open one live channel, then the TV guide, then one film.', m: 3 },
  ];
  return (
    <div className="pmo-planner">
      <div className="pmo-planner-in">
        <fieldset className="pmo-fs">
          <legend>1. What will you watch on first?</legend>
          <div className="pmo-chips">
            {plannerDevices.map((x) => (
              <label key={x.id} className={`pmo-chip${dev === x.id ? ' pmo-on' : ''}`}>
                <input type="radio" name="planner-device" value={x.id} checked={dev === x.id} onChange={() => setDev(x.id)} />
                <span>{x.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="pmo-fs">
          <legend>2. How many screens play at the same time?</legend>
          <div className="pmo-chips pmo-chips--row">
            {screenOptions.map((n) => (
              <label key={n} className={`pmo-chip${screens === n ? ' pmo-on' : ''}`}>
                <input type="radio" name="planner-screens" value={n} checked={screens === n} onChange={() => setScreens(n)} />
                <span>{n} {n === 1 ? 'screen' : 'screens'}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="pmo-planner-out" aria-live="polite">
        <p className="pmo-eyebrow">Your first night on {d.label}</p>
        <p className="pmo-planner-plan">
          Start with <strong>3 months for {fmt(p3.prices[screens])}</strong>. If it suits you, the 12-month plan is {fmt(p12.prices[screens])}, which is {perMonth(p12.prices[screens], 12)} a month.
        </p>
        <ol className="pmo-timeline">
          {timeline.map((s) => (
            <li key={s.t}><span className="pmo-time"><IconClock width={16} height={16} />{s.t}</span><span>{s.x} <em>About {s.m} min</em></span></li>
          ))}
        </ol>
        <p className="pmo-planner-total">Plan on about {total} minutes of your own time.</p>
        <div className="pmo-planner-actions">
          <a className="pmo-btn" href={waLink(msg)} target="_blank" rel="noopener noreferrer">Get started</a>
          <Link className="pmo-btn pmo-btn--line" href={d.guide}>Open the {d.label} guide</Link>
        </div>
      </div>
    </div>
  );
}
