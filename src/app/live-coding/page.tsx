"use client"

import React, { useEffect, useState } from 'react'

export default function page() {

    const [data, setData] = useState('');
    useEffect(() => {
            const fetchData = async () => {
                try {
                    const response = await fetch('https://www.random.org/strings/?num=10&len=32&upperalpha=on&unique=off&format=plain');
                     const result = await response.json();
                    console.log(result)
                    setData(result);
                } catch (error) {
                    console.log(error)
                }
            }

            fetchData()
        })
  return (
    <div>
        <p>{data}</p>
    </div>

  )
}
