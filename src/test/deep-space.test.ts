import { describe, expect, it } from "vitest";
import { CATEGORIES, DESTINATIONS, NAVIGATION_SPEEDS } from "../universe/data/destinations";
import { flightAxes, galaxyParticles } from "../universe/lib/deepSpace";
describe('Deep space rules',()=>{
  it('offers all five destination groups, with Solar System secondary',()=>{expect(CATEGORIES).toEqual(['Galaxies','Nebulae','Black Holes','Star Clusters','Stars']);expect(new Set(DESTINATIONS.map(d=>d.category))).toEqual(new Set(CATEGORIES));expect(DESTINATIONS.some(d=>d.id==='solar-system')).toBe(false);});
  it('includes selectable Andromeda, nebula, cluster and black hole',()=>{expect(DESTINATIONS.map(d=>d.id)).toEqual(expect.arrayContaining(['andromeda','orion','pleiades','black-hole']));});
  it('maps keyboard flight forward, right and up with cancelling opposites',()=>{expect(flightAxes(new Set(['KeyW','KeyD','KeyE']))).toEqual({forward:1,right:1,up:1});expect(flightAxes(new Set(['KeyW','KeyS','KeyA','KeyD','KeyQ','KeyE']))).toEqual({forward:0,right:0,up:0});});
  it('has bounded positive navigation speed settings',()=>{expect(NAVIGATION_SPEEDS).toEqual([.5,1,2,4]);});
  it('makes repeatable finite galaxy geometry within its illustrative radius',()=>{const a=galaxyParticles(100,23,26),b=galaxyParticles(100,23,26);expect(a.positions).toEqual(b.positions);expect(a.positions.length).toBe(300);for(let i=0;i<100;i++){const x=a.positions[i*3],z=a.positions[i*3+2];if(x===undefined||z===undefined)throw new Error('Missing position');expect(Number.isFinite(x)).toBe(true);expect(Math.hypot(x,z)).toBeLessThanOrEqual(26);}});
});
