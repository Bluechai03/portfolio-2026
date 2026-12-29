# Hero traffic

Paper cars and scooters drive on a flat road, a bridge, a ramp and a butterfly interchange, like the ones in Dubai, and Anna works on a laptop in a café beside the road.

## Sub-features

- `traffic-drives` moves the lanes both ways, and brings each vehicle back around.
- `traffic-butterfly` sends cars around the four loops, which climb from the road on the ground to a bridge. They go over the bridge in the middle on one road and under it on the other.
- `traffic-scale` keeps a scooter under half as long as a car, and the café about as wide as a car.
- `traffic-night` turns on the headlights and the glow of the café at night.
- `traffic-less-motion` keeps everything still for a visitor who asked for less motion.

## How to get to it (user POV)

- Open the home page. On a short laptop screen the lower half of the road can be cut off; scroll down a little to see it.

## Driving it with control.mjs

- **Driving.** Run `$C open / --at 2026-12-28T12:20:00+04:00`, `$C traffic`, `sleep 2` and `$C traffic`. Some numbers in `vehiclesX` go up and some go down. `isTyping` is `true`.
- **Night.** Run `$C open / --at 2026-12-28T21:00:00+04:00` and `$C shot hero-traffic/night`. The picture shows the headlights.
- **On a phone.** Run `$C open / --screen phone --at 2026-12-28T12:20:00+04:00` and `$C shot hero-traffic/phone`. The whole café is on the screen.
- **Less motion.** Run `$C open / --reduced-motion`, `$C traffic`, `sleep 1` and `$C traffic`. `vehiclesX` stays the same and `isTyping` is `false`.

## Gotchas

- `vehiclesX` jumps from one side to the other when a vehicle comes back around.
