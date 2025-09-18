import React from 'react'
import img1 from "../../assets/img-7.jpg"
import img2 from "../../assets/img-10.webp"
import img3 from "../../assets/img-9.jpg"
import img4 from "../../assets/img-8.webp"



export default function Movies() {

    const moviesData = [
        {
            id: 1,
            title: "The Last Horizon",
            year: 2022,
            description: "A crew of astronauts discovers a hidden planet beyond the solar system.",
            poster: img1
        },
        {
            id: 2,
            title: "Shadows of Time",
            year: 2021,
            description: "A family struggles to reconcile with their past while moving into a new era.",
            poster: img3
        },
        {
            id: 3,
            title: "Crimson Storm",
            year: 2023,
            description: "An undercover agent must stop a dangerous cartel before it’s too late.",
            poster: img4

        },
        {
            id: 4,
            title: "Whispers",
            year: 2020,
            description: "A journalist investigates a series of mysterious disappearances in a small",
            poster: img2
        }
    ]
    return (
        <div className='d-flex flex-wrap justify-content-center align-items-center my-5'>
            {
                moviesData.map((movie) => (
                    <Movie key={movie.id} {...movie}></Movie>
                ))
            }

        </div>
    )
}
