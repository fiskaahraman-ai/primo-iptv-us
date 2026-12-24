'use client';
import { Fragment, ViewTransition, startTransition, useState } from 'react';
import { activePlans, screenOptions, fmt, perMonth, planName, included } from '@/config/pricing';
import { waLink } from '@/config/site';
import { IconCheck } from './Icons';

// The 1/2/3-screens switch re-keys the cards inside a React <ViewTransition>, so prices cross-fade where supported.
const Swap = ViewTransition || Fragment;
const base3 = (screens) => activePlans.find((p) => p.months === 3).prices[screens];

export default function PricingCards({ idPrefix = 'plans', defaultScreens = 1 }) {
  const [screens, setScreens] = useState(defaultScreens);
  const choose = (n) => startTransition(() => setScreens(n));

  return (
    <div className="pmo-plans">
      <div className="pmo-switch-row">
        <p className="pmo-switch-label" id={`${idPrefix}-label`}>How many screens play together</p>
        <div className="pmo-switch" role="radiogroup" aria-labelledby={`${idPrefix}-label`}>
          {screenOptions.map((n) => (
            <button key={n} type="button" role="radio" aria-checked={screens === n} className={`pmo-switch-opt${screens === n ? ' pmo-on' : ''}`} onClick={() => choose(n)}>
              {n} {n === 1 ? 'screen' : 'screens'}
            </button>
          ))}
        </div>
      </div>

      <Swap key={screens} {...(ViewTransition ? { default: 'auto' } : {})}>
        <div className="pmo-plan-grid">
          {activePlans.map((p) => {
            const price = p.prices[screens];
            const full = base3(screens) * (p.months / 3);
            const saving = p.months === 3 ? 0 : Math.round((1 - price / full) * 100);
            const discountSave = screens === 2 ? p.prices[1] * 2 - price : 0;
            const msg = `Hello Primo IPTV, I would like the ${p.months}-month plan for ${screens} ${screens === 1 ? 'screen' : 'screens'} (${fmt(price)}).`;
            return (
              <article key={p.id} className={`pmo-plan${p.recommended ? ' pmo-pick' : ''}`}>
                <div className="pmo-plan-head">
                  <h3>IPTV plan for {planName(p.months)}</h3>
                  {p.recommended ? <span className="pmo-badge">Recommended</span> : p.months === 3 ? <span className="pmo-badge pmo-badge--soft">First step</span> : null}
                </div>
                <p className="pmo-plan-price"><span>{fmt(price)}</span> total</p>
                <p className="pmo-plan-month">{perMonth(price, p.months)} a month</p>
                <p className="pmo-plan-note">
                  {saving > 0 ? `Save ${saving}% against the 3-month plan` : 'The shortest plan, same lineup'}
                  {discountSave > 0 ? `. 10% off for 2 screens: save ${fmt(discountSave)}` : ''}
                </p>
                <ul className="pmo-plan-list">
                  <li><IconCheck width={18} height={18} />{screens} {screens === 1 ? 'screen' : 'screens'} at once</li>
                  {included.map((t) => (<li key={t}><IconCheck width={18} height={18} />{t}</li>))}
                </ul>
                <a className={`pmo-btn${p.recommended ? '' : ' pmo-btn--line'}`} href={waLink(msg)} target="_blank" rel="noopener noreferrer">Get started</a>
              </article>
            );
          })}
        </div>
      </Swap>
    </div>
  );
}
