import { useState } from 'react'
import { PullCord } from 'pullcord'
import 'pullcord/pullcord.css'
import { DeskFolio } from './deskfolio/deskfolio'
import './deskfolio/deskfolio.css'
import './App.css'
import { StickerCoffee, StickerTerminal, StickerFloppy, StickerRocket, StickerShipped } from './deskfolio/stickers.tsx'

export default function App() {
  const [lightsOn, setLightsOn] = useState(true)

  return (
    <div className={lightsOn ? 'room' : 'room room--dark'}>
      <DeskFolio />
      <div className="sticker" style={{position:'absolute', top:'10%', left:'8%'}}><StickerCoffee /></div>
      <div className="sticker" style={{position:'absolute', top:'35%', right:'4%'}}><StickerTerminal /></div>
      <div className="sticker" style={{position:'absolute', bottom:'15%', left:'6%'}}><StickerFloppy /></div>
      <div className="sticker" style={{position:'absolute', top:'50%', right:'6%'}}><StickerRocket /></div>
      <div className="sticker" style={{position:'absolute', bottom:'10%', right:'12%'}}><StickerShipped /></div>
      <div className="room-dim" aria-hidden="true" />
      <PullCord
        onPull={() => setLightsOn((on) => !on)}
        pulled={!lightsOn}
        ariaLabel="Toggle the room light"
      />
    </div>
  )
}
