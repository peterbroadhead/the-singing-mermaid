import * as React from "react"
import "../components/index.css"
import { Helmet } from 'react-helmet'
import Menu from "../components/menu.js"

import visualStory from "../components/Singing Mermaid Visual Story.pdf"


const SongsPage = () => {
  return (
    <main>
      <Helmet title="The Singing Mermaid - Book Now" defer={false} description="A play for children based on the original book The Singing Mermaid written by Julia Donaldson and illustrated by Lydia Monks."/>
      <Menu />
      <h1>Book your ticket for The Singing Mermaid</h1>
      <h3>If you’re coming to a Relaxed Performance or would like to know more about the story and the production, <a href={visualStory} target="_blank" rel="noreferrer"> click here.</a></h3>
      <ul className="shows">
        <li>
          <a href={"https://www.hulltruck.co.uk/whats-on/family/the-singing-mermaid/"} target="_blank" rel="noreferrer">
          <h3>Hull</h3> Hull Truck Theatre<br></br><span>Sat 13 - Sun 14 February 2027</span>
          </a>
        </li>
        <li>
          <a href={"https://www.theatrebythelake.com/event/the-singing-mermaid/"} target="_blank" rel="noreferrer">
          <h3>Keswick</h3> Theatre by the Lake<br></br><span>Tues 16 - Wed 17 February 2027</span>
          </a>
        </li>
        <li>
          <a href={"https://northernstage.co.uk/whats-on/the-singing-mermaid-2/"} target="_blank" rel="noreferrer">
          <h3>Newcastle upon Tyne</h3> Northern Stage<br></br><span>Fri 19 - Sun 21 February 2027</span>
          </a>
        </li>
        <li>
          <a href={"https://www.sheffieldtheatres.co.uk/events/the-singing-mermaid"} target="_blank" rel="noreferrer">
          <h3>Sheffield</h3> Montgomery Theatre<br></br><span>Wed 31 March - Thurs 1 April 2027</span>
          </a>
        </li>
        <li>
          <a href={"https://www.carriageworkstheatre.co.uk/whats-on/the-singing-mermaid-qsrt"} target="_blank" rel="noreferrer">
          <h3>Leeds</h3> Carriageworks<br></br><span>Wed 7 - Thurs 8 April 2027</span>
          </a>
        </li>
      </ul>
    </main>
  )
}

export default SongsPage
